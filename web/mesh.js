// mesh.js : reads a binary STL file, or takes the triangles of plate.js, and prepares them for viewer.js

const CREASE = Math.cos(33 * Math.PI / 180);     // flatter edges are shaded round, sharper ones get a thin line
export const STRIDE = 20;                        // bytes for each corner: point 3 x float, normal 4 x int8, paint 4 x uint8

// buffer: the file as an ArrayBuffer. Gives
//   points   x, y, z of the three corners of every triangle
//   corners  the same with normals and colours, for the graphics card
//   lines    pairs of points: the sharp edges
export const readModel = buffer => prepare(readStl(buffer));
export function prepare({ points, paint = [] }) {
  const count = points.length / 3, triangles = count / 3;

  // which way each triangle looks, and how big it is (0: too thin to tell)
  const face = new Float32Array(3 * triangles), area = new Float32Array(triangles);
  for (let t = 0; t < triangles; t++) {
    const p = 9 * t;
    const ax = points[p + 3] - points[p], ay = points[p + 4] - points[p + 1], az = points[p + 5] - points[p + 2];
    const bx = points[p + 6] - points[p], by = points[p + 7] - points[p + 1], bz = points[p + 8] - points[p + 2];
    const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx;
    const long = Math.hypot(x, y, z), side = Math.max(Math.hypot(ax, ay, az), Math.hypot(bx, by, bz), Math.hypot(bx - ax, by - ay, bz - az));
    if (long < side * .02) continue;                   // thinner than .02 mm: nobody knows which way it looks
    area[t] = long;
    face[3 * t] = x / area[t];
    face[3 * t + 1] = y / area[t];
    face[3 * t + 2] = z / area[t];
  }
  const sharp = (a, b) => area[a] && area[b] && face[3 * a] * face[3 * b] + face[3 * a + 1] * face[3 * b + 1] + face[3 * a + 2] * face[3 * b + 2] < CREASE;

  // the same point in several triangles gets one number
  const known = new Map(), id = new Uint32Array(count);
  const step = v => Math.round(v * 250) + 100000;
  for (let c = 0; c < count; c++) {
    const key = (step(points[3 * c]) * 200001 + step(points[3 * c + 1])) * 200001 + step(points[3 * c + 2]);
    let n = known.get(key);
    if (n === undefined) known.set(key, n = known.size);
    id[c] = n;
  }

  // the triangles that meet at point n: meet[first[n]] to meet[first[n + 1] - 1]
  const first = new Uint32Array(known.size + 1), meet = new Uint32Array(count);
  for (const n of id) first[n + 1]++;
  for (let n = 0; n < known.size; n++) first[n + 1] += first[n];
  const next = first.slice();
  for (let c = 0; c < count; c++) meet[next[id[c]]++] = c / 3;

  // smooth normals: the mean of all triangles at this point that look nearly the same way
  const corners = new ArrayBuffer(STRIDE * count);
  const place = new Float32Array(corners), bytes = new Int8Array(corners), colours = new Uint8Array(corners);
  for (let c = 0; c < count; c++) {
    const t = Math.floor(c / 3);
    let x = 0, y = 0, z = 0;
    for (let i = first[id[c]]; i < first[id[c] + 1]; i++) {
      const other = meet[i];
      if (sharp(t, other)) continue;
      x += face[3 * other] * area[other];
      y += face[3 * other + 1] * area[other];
      z += face[3 * other + 2] * area[other];
    }
    const long = Math.hypot(x, y, z) / 127 || 1;
    const at = c * STRIDE;
    for (let k = 0; k < 3; k++) place[at / 4 + k] = points[3 * c + k];
    bytes[at + 12] = x / long;
    bytes[at + 13] = y / long;
    bytes[at + 14] = z / long;
    if (paint[t] & 0x8000) colours.set([10, 5, 0].map(bit => (paint[t] >> bit & 31) * 255 / 31).concat(255), at + 16);
  }

  // edges between two triangles that don't look the same way
  const seen = new Map(), lines = [];
  for (let c = 0; c < count; c++) {
    const t = Math.floor(c / 3), end = 3 * t + (c + 1) % 3;
    const key = Math.min(id[c], id[end]) * known.size + Math.max(id[c], id[end]);
    if (!seen.has(key)) seen.set(key, t);
    else if (sharp(t, seen.get(key)))
      for (const k of [c, end]) lines.push(points[3 * k], points[3 * k + 1], points[3 * k + 2]);
  }
  return { points, corners, lines: new Float32Array(lines) };
}

// A plate of plate.js: its frame, and the same hole at many places [x, y]. It is only shown once: the viewer forgets it after that
export function assemble({ frame, hole }, places) {
  const body = prepare(loose(frame)), piece = prepare(loose(hole));
  const a = body.corners.byteLength, b = piece.corners.byteLength, corners = new Uint8Array(a + b * places.length), numbers = new Float32Array(corners.buffer);
  const lines = new Float32Array(body.lines.length + piece.lines.length * places.length);
  corners.set(new Uint8Array(body.corners));
  lines.set(body.lines);
  places.forEach(([x, y], n) => {
    const start = a + b * n, line = body.lines.length + piece.lines.length * n;
    corners.set(new Uint8Array(piece.corners), start);
    for (let i = start / 4; i < (start + b) / 4; i += STRIDE / 4) { numbers[i] += x; numbers[i + 1] += y; }
    for (let i = 0; i < piece.lines.length; i += 3) {
      lines[line + i] = piece.lines[i] + x;
      lines[line + i + 1] = piece.lines[i + 1] + y;
      lines[line + i + 2] = piece.lines[i + 2];
    }
  });
  return { points: body.points, corners: corners.buffer, lines, once: true };
}
// Points of every triangle, one after the other. The letters get darker, only here, so people can read them
function loose({ points, triangles, letters = [] }) {
  const all = new Float32Array(3 * triangles.length), paint = new Uint16Array(triangles.length / 3);
  triangles.forEach((n, i) => { for (let k = 0; k < 3; k++) all[3 * i + k] = points[3 * n + k]; });
  for (const [from, to] of letters) paint.fill(0x8000 | 10 << 10 | 10 << 5 | 10, from / 3, to / 3);
  return { points: all, paint };
}

// paint: two bytes for every triangle. The files in web/models use them for the triangle's colour
// (highest bit set, then 5 bits each for red, green and blue), in all other files they are 0.
function readStl(buffer) {
  const view = new DataView(buffer), triangles = buffer.byteLength > 84 ? view.getUint32(80, true) : 0;
  if (!triangles || buffer.byteLength < 84 + 50 * triangles) throw new Error("This is not a binary STL file");
  const points = new Float32Array(9 * triangles), paint = new Uint16Array(triangles);
  for (let t = 0; t < triangles; t++) {
    for (let i = 0; i < 9; i++) points[9 * t + i] = view.getFloat32(84 + 50 * t + 12 + 4 * i, true);
    paint[t] = view.getUint16(84 + 50 * t + 48, true);
  }
  return { points, paint };
}
