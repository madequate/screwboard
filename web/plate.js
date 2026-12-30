// plate.js : draws a plate of any shape and size, with a thread in every hole.
//
// The sizes and the thread are those of scad/lib/system.scad, plate.scad and round-plate.scad, so a plate from here
// fits everything else. x points to the right, y to the back, and the top face is at z = 0.
//
//   const plan = design({ shape: "rectangle", spacing: 8, columns: 16, rows: 10 });      outline, holes, size
//   const { frame, hole } = draw(plan, true);     the plate without its holes, and one hole, as { points, triangles }
//   const mesh = whole(plan, frame, hole);        everything in one piece, for a file
//
// Settings: shape "rectangle", "l", "u" or "frame" with columns, rows and arm (all but the rectangle), or "round" with
// across, wheels, wheel and tyre. spacing is 8 or 8.33, text is optional

import { fill } from "./fill.js";
import { write } from "./letters.js";

const THICK = 6, EDGE = 7.9, BEVEL = .6;               // EDGE: from the last hole to the edge
const OUTER = 5, INNER = 2.5;                          // radius of the corners
const RIM = 7.3;                                       // from a hole to the edge of a round plate
const PITCH = 1.5, CORE = 2.6, DEPTH = .7, MOUTH = .9; // the thread; the hole opens up to CORE + MOUTH
const SIDES = 32;                                      // facets round a hole
const AXLE = 11, AIR = 2;                              // depth of a micro motor's shaft, room round a wheel
const TURN = 2 * Math.PI;

export const gap = spacing => spacing === 8 ? 8 : 25 / 3;
export const long = (holes, spacing) => gap(spacing) * (holes - 1) + 2 * EDGE;

// ---------------------------------------------------------------- outlines: points [x, y, nx, ny, letter], the plate lies to the left, n looks out of it

// corners: [x, y, radius], joined by straight lines with a right angle between them
function rounded(corners) {
  return corners.flatMap(([x, y, r], k) => {
    const [px, py] = corners.at(k - 1), [qx, qy] = corners[(k + 1) % corners.length];
    const ax = Math.sign(x - px), ay = Math.sign(y - py), bx = Math.sign(qx - x), by = Math.sign(qy - y);
    const side = ax * by - ay * bx, from = Math.atan2(-ax, ay), steps = side > 0 ? 18 : 9;      // side 1: a corner of the plate, -1: of a hole in it
    return Array.from({ length: steps + 1 }, (_, i) => {
      const w = from + side * i / steps * TURN / 4, nx = Math.cos(w), ny = Math.sin(w);
      return [x + (bx - ax) * r + side * r * nx, y + (by - ay) * r + side * r * ny, nx, ny];
    });
  });
}

// Letters on the longest edge that looks to the front (side -1) or to the back (1). Without room for them nothing happens
function engrave(line, text, side) {
  let best = -1, length = 0;
  line.forEach(([x, y, nx, ny], i) => {
    const [u, v, , my] = line[(i + 1) % line.length], l = Math.hypot(u - x, v - y);
    if (ny * side > .999 && my * side > .999 && l > length) [best, length] = [i, l];
  });
  const words = write(text, length - 1);
  if (best < 0 || !words) return false;
  const [x, y, nx, ny] = line[best], at = s => [x - ny * (length / 2 + s), y + nx * (length / 2 + s), nx, ny];
  line.splice(best + 1, 0, ...words.map(({ from, letter }) => [...at(from), letter]), at(words.at(-1).to));
  return true;
}
// Long straight edges in pieces as long as a hole is wide: the faces beside them get compact triangles
function divide(line, step) {
  return line.flatMap((p, i) => {
    const q = line[(i + 1) % line.length], pieces = p[4] ? 1 : Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
    return Array.from({ length: pieces }, (_, k) => k ? [p[0] + (q[0] - p[0]) * k / pieces, p[1] + (q[1] - p[1]) * k / pieces, p[2], p[3]] : p);
  });
}

// The round one: 240 facets, and a facet of its own for every letter
function disc(r, front, back) {
  const marks = [[front, -TURN / 4], [back, TURN / 4]].flatMap(([text, middle]) => {
    const words = write(text, r) ?? [];
    return words.map(({ from, to, letter }) => ({ from: middle + from / r, to: middle + to / r, letter }));
  });
  const free = Array.from({ length: 240 }, (_, i) => (i / 240 - .5) * TURN)
    .filter(w => !marks.some(({ from, to }) => w > from - .01 && w < to + .01)).map(w => ({ from: w }));
  const ends = marks.filter(({ to }) => !marks.some(({ from }) => Math.abs(from - to) < 1e-9)).map(({ to }) => ({ from: to }));
  return [...marks, ...ends, ...free].sort((a, b) => a.from - b.from)
    .map(({ from, letter }) => [r * Math.cos(from), r * Math.sin(from), Math.cos(from), Math.sin(from), letter]);
}

// ---------------------------------------------------------------- shapes

// Room for two wheels in a round plate. column: where the screws of the motors go. null: the plate is too small
export function wheelSlots({ spacing, across, wheel, tyre }) {
  const g = gap(spacing), r = across / 2, half = Math.sqrt((wheel / 2) ** 2 - (AXLE - THICK) ** 2) + AIR, wide = tyre + 2 * AIR - .5;
  const column = Math.floor((Math.sqrt(r * r - half * half) - 10 - wide - EDGE) / g), x = column * g + EDGE;
  return x > 27 ? { x, half, wide, column } : null;
}

function round(settings) {
  const { across, spacing, wheels, texts: [front, back] } = settings, g = gap(spacing), r = across / 2, n = Math.ceil(r / g);
  const slot = wheels && wheelSlots(settings);
  const holes = [];
  for (let i = -n; i <= n; i++) for (let j = -n; j < n; j++) {
    const x = Math.abs(g * i), y = Math.abs(g * (j + .5));
    if (Math.hypot(x, y) > r - RIM || slot && x >= slot.x - 5 && x <= slot.x + slot.wide + 5.5 && y <= slot.half + 6) continue;
    holes.push([i, j]);
  }
  const cut = (a, b, h) => rounded([[a, -h, 2], [a, h, 2], [b, h, 2], [b, -h, 2]]);
  const slots = slot ? [cut(slot.x, slot.x + slot.wide, slot.half), cut(-slot.x - slot.wide, -slot.x, slot.half)] : [];
  const written = Boolean(write(front, r));
  return { lines: [disc(r, written ? front : back, back), ...slots], holes, first: [0, g / 2], dots: [], size: [across, across], written };
}

function straight({ shape, spacing, columns, rows, arm, texts }) {
  const g = gap(spacing), a = -EDGE, b = g * (columns - 1) + EDGE, c = g * (rows - 1) + EDGE;            // from a to b and from a to c
  const p = g * (arm - 1) + EDGE, q = g * (columns - arm) - EDGE, s = g * (rows - arm) - EDGE;           // the edges inside
  const lines = {
    rectangle: [[[a, a, OUTER], [b, a, OUTER], [b, c, OUTER], [a, c, OUTER]]],
    l: [[[a, a, OUTER], [b, a, OUTER], [b, p, OUTER], [p, p, INNER], [p, c, OUTER], [a, c, OUTER]]],
    u: [[[a, a, OUTER], [b, a, OUTER], [b, c, OUTER], [q, c, OUTER], [q, p, INNER], [p, p, INNER], [p, c, OUTER], [a, c, OUTER]]],
    frame: [[[a, a, OUTER], [b, a, OUTER], [b, c, OUTER], [a, c, OUTER]], [[p, p, INNER], [p, s, INNER], [q, s, INNER], [q, p, INNER]]]
  }[shape].map(rounded);
  const missing = {
    rectangle: () => false,
    l: (i, j) => i >= arm && j >= arm,
    u: (i, j) => i >= arm && i < columns - arm && j >= arm,
    frame: (i, j) => i >= arm && i < columns - arm && j >= arm && j < rows - arm
  }[shape];
  const holes = [], dots = [];
  for (let i = 0; i < columns; i++) for (let j = 0; j < rows; j++) if (!missing(i, j)) holes.push([i, j]);
  for (let i = 4; i < columns; i += 5) dots.push([g * i, -5.5]);
  for (let j = 4; j < rows; j += 5) dots.push([-5.5, g * j]);
  const [front, back] = texts, both = engrave(lines[0], back, 1);
  const written = engrave(lines[0], both || front === back ? front : `${front} · ${back}`, -1);
  if (!written) engrave(lines[0], back, -1);
  return { lines: lines.map(line => divide(line, g)), holes, first: [0, 0], dots, size: [b - a, c - a], written };
}

// The way from hole to hole stands in front and at the back. With a text of their own, that one is in front. written: there was room for it
export function design(settings) {
  const { shape, spacing, text } = settings, mark = `${spacing} mm`;
  const plan = (shape === "round" ? round : straight)({ ...settings, texts: [text || mark, mark] });
  return { ...plan, step: gap(spacing) };
}

// Weight in PETG with two walls and 15 % infill: a formula that fits twelve sliced plates of all shapes to 1.3 %
export function grams({ lines, holes }) {
  let area = 0, edge = 0;
  for (const line of lines) line.forEach(([x, y], i) => {
    const [u, v] = line[(i + 1) % line.length];
    area += (x * v - u * y) / 2;
    edge += Math.hypot(u - x, v - y);
  });
  return .00274 * area + .0494 * holes.length + .00473 * edge;
}

// ---------------------------------------------------------------- from the outline to triangles

const sheet = () => {
  const points = [], triangles = [];
  return { points, triangles, point: (x, y, z) => points.push(x, y, z) / 3 - 1 };
};

// The numbers of the four corners round every hole, shared with the holes beside it. Upper face, then lower face
function corners({ first, step }, point) {
  const known = new Map();
  return (i, j) => {
    const key = i * 4096 + j;
    if (!known.has(key)) known.set(key, [0, -THICK].map(z => point(first[0] + (i - .5) * step, first[1] + (j - .5) * step, z)));
    return known.get(key);
  };
}

// Everything except the holes: edge, letters, and the faces up to the squares round the holes
function drawFrame(plan) {
  const { points, triangles, point } = sheet(), corner = corners(plan, point), letters = [];      // letters: from where to where they are in the list of triangles
  // A flat face with cuts in it. edges: closed lines of [u, v, number], cuts: closed lines of [u, v]. at(u, v, depth): the place in space.
  // Gives the place in the list where the cuts start
  const face = (edges, at, cuts = [], depth = 0) => {
    const [top, floor] = [0, depth].map(d => cuts.map(line => line.map(([u, v]) => [u, v, point(...at(u, v, d))])));
    for (const n of fill([...edges, ...top.map(line => [...line].reverse())])) triangles.push(n);
    const start = triangles.length;
    for (const n of fill(floor)) triangles.push(n);
    top.forEach((line, k) => line.forEach(([, , a], i) => {
      const j = (i + 1) % line.length, b = line[j][2], c = floor[k][j][2], d = floor[k][i][2];
      triangles.push(a, b, c, a, c, d);
    }));
    return start;
  };

  // The upright edge, with a bevel above and below
  const rims = plan.lines.map(line => {
    const rings = line.map(([x, y, nx, ny]) => [[-THICK, BEVEL], [BEVEL - THICK, 0], [-BEVEL, 0], [0, BEVEL]].map(([z, d]) => [x - d * nx, y - d * ny, point(x - d * nx, y - d * ny, z)]));
    line.forEach(([x, y, , , letter], i) => {
      const a = rings[i], b = rings[(i + 1) % line.length];
      for (const k of [0, 1, 2]) if (k !== 1 || !letter) triangles.push(a[k][2], b[k][2], b[k + 1][2], a[k][2], b[k + 1][2], a[k + 1][2]);
      if (!letter) return;
      const l = Math.hypot(b[1][0] - x, b[1][1] - y), dx = (b[1][0] - x) / l, dy = (b[1][1] - y) / l, low = BEVEL - THICK, top = -BEVEL;
      const start = face([[[-l / 2, low, a[1][2]], [l / 2, low, b[1][2]], [l / 2, top, b[2][2]], [-l / 2, top, a[2][2]]]],
        (u, v, d) => [x + dx * (l / 2 + u) - dy * d, y + dy * (l / 2 + u) + dx * d, v],
        letter.map(line => line.map(([u, v]) => [u, v - THICK / 2])), .5);
      letters.push([start, triangles.length]);
    });
    return rings;
  });

  // The edge of the field of holes: every side of a square that no neighbour shares
  const sides = new Map();
  for (const [i, j] of plan.holes)
    for (const [a, b, c, d] of [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]]) {
      const from = [i + a, j + b], to = [i + c, j + d];
      if (!sides.delete(`${from}>${to}`)) sides.set(`${to}>${from}`, [to, from]);     // the other way round: seen from outside
    }
  const fields = [];
  while (sides.size) {
    const [[, [start, second]]] = sides, line = [];
    let before = start, at = second;
    do {                                               // always the leftmost way: where two squares meet at a corner, the faces beside it stay apart
      line.push(at);
      const [x, y] = at, dx = x - before[0], dy = y - before[1];
      const next = [[x - dy, y + dx], [x + dx, y + dy], [x + dy, y - dx]].find(to => sides.delete(`${at}>${to}`));
      [before, at] = [at, next];
    } while (`${before}>${at}` !== `${start}>${second}`);
    fields.push(line);
  }

  for (const top of [true, false]) {
    const edges = [...rims.map(rings => rings.map(ring => ring[top ? 3 : 0])),
      ...fields.map(line => line.map(([i, j]) => { const n = corner(i, j)[top ? 0 : 1]; return [points[3 * n], points[3 * n + 1], n]; }))];
    if (top) face(edges, (x, y, d) => [x, y, -d], plan.dots.map(([x, y]) => circle(x, y, .9, 24)), .4);
    else fill(edges).forEach((n, i, all) => triangles.push(all[i % 3 ? i + 3 - 2 * (i % 3) : i]));      // seen from below
  }
  return { points, triangles, corner, letters };
}
const circle = (x, y, r, sides) => Array.from({ length: sides }, (_, i) => [x + r * Math.cos(i / sides * TURN), y + r * Math.sin(i / sides * TURN)]);

// One hole at 0, 0, with the square of plate round it. The first 8 points are the corners: 4 above, 4 below
function drawHole(step, thread) {
  const { points, triangles, point } = sheet(), h = step / 2;
  for (const z of [0, -THICK]) for (const [x, y] of [[h, h], [-h, h], [-h, -h], [h, -h]]) point(x, y, z);
  const upright = Array.from({ length: SIDES }, (_, j) => {
    const w = j / SIDES, c = Math.cos(w * TURN), s = Math.sin(w * TURN);
    return (thread ? threadLine(w) : [[-THICK, 3.5], [.55 - THICK, 2.95], [-.55, 2.95], [0, 3.5]]).map(([z, r]) => ({ z, r, n: point(r * c, r * s, z) }));
  });
  upright.forEach((a, j) => {
    const b = upright[(j + 1) % SIDES], away = (p, q) => Math.hypot(p.z - q.z, p.r - q.r);
    for (let i = 0, k = 0; i < a.length - 1 || k < b.length - 1;) {      // up along both lines, always by the shorter way across
      if (k === b.length - 1 || i < a.length - 1 && away(a[i + 1], b[k]) <= away(a[i], b[k + 1])) triangles.push(a[i].n, a[++i].n, b[k].n);
      else triangles.push(a[i].n, b[k + 1].n, b[k++].n);
    }
    // the two faces: each corner sees a quarter of the hole, and between two corners is one more triangle
    const corner = Math.floor(4 * j / SIDES), last = (corner + 3) % 4;
    triangles.push(b.at(-1).n, a.at(-1).n, corner, a[0].n, b[0].n, corner + 4);
    if (j % (SIDES / 4) === 0) triangles.push(last, corner, a.at(-1).n, corner + 4, last + 4, a[0].n);
  });
  return { points, triangles };
}

// Upwards along the hole: [z, radius] wherever its shape changes. turn: the direction, 0 to 1
function threadLine(turn) {
  const wave = z => { const f = z / PITCH - turn; return 1 - Math.abs(2 * (f - Math.floor(f)) - 1); };
  const thread = z => CORE + DEPTH * Math.min(1, Math.max(0, (wave(z) - .1) / .8));
  const mouth = z => CORE + Math.max(0, z + MOUTH, MOUTH - THICK - z);
  const places = [-THICK, MOUTH - THICK, -MOUTH, 0];
  for (let k = -5; k < 1; k++) for (const m of [.05, .45, .55, .95]) places.push((k + m + turn) * PITCH);
  const z = places.filter(z => z >= -THICK && z <= 0).sort((a, b) => a - b);
  const line = z.flatMap((low, i) => {
    const top = z[i + 1] ?? low, a = thread(low) - mouth(low), b = thread(top) - mouth(top);
    return a * b < 0 ? [low, low + (top - low) * a / (a - b)] : [low];       // the thread comes out of the mouth, or goes into it
  }).map(z => [z, Math.max(thread(z), mouth(z))]);
  // without points that lie on the straight line between their neighbours, or on top of each other
  const kept = [line[0]];
  for (let i = 1; i < line.length - 1; i++) {
    const [p, q, r] = [kept.at(-1), line[i], line[i + 1]];
    if (q[0] - p[0] > .002 && r[0] - q[0] > .002 && Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) > 1e-6) kept.push(q);
  }
  return [...kept, line.at(-1)];
}

export function draw(plan, thread) {
  return { frame: drawFrame(plan), hole: drawHole(plan.step, thread) };
}
export const places = ({ holes, first, step }) => holes.map(([i, j]) => [first[0] + step * i, first[1] + step * j]);

// The frame and a hole at every place, in one piece
export function whole(plan, frame, hole) {
  const { corner } = frame, own = hole.points.length / 3 - 8, middle = places(plan);
  for (const [i, j] of plan.holes) for (const [a, b] of [[1, 1], [0, 1], [0, 0], [1, 0]]) corner(i + a, j + b);
  const start = frame.points.length / 3;
  const points = new Float32Array(3 * (start + own * middle.length)), triangles = new Uint32Array(frame.triangles.length + hole.triangles.length * middle.length);
  points.set(frame.points);
  triangles.set(frame.triangles);
  let p = 3 * start, t = frame.triangles.length;
  plan.holes.forEach(([i, j], k) => {
    const round = [[1, 1], [0, 1], [0, 0], [1, 0]].map(([a, b]) => corner(i + a, j + b)), base = start + k * own - 8;
    for (let n = 24; n < hole.points.length; n += 3) {
      points[p++] = hole.points[n] + middle[k][0];
      points[p++] = hole.points[n + 1] + middle[k][1];
      points[p++] = hole.points[n + 2];
    }
    for (const n of hole.triangles) triangles[t++] = n < 8 ? round[n % 4][n < 4 ? 0 : 1] : base + n;
  });
  return { points, triangles };
}
