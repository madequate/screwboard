// fill.js : fills flat areas with triangles, for plate.js. Cuts off one ear after the other, the small ones first.

// > 0: c lies to the left of the way from a to b
const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const far = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const area = line => line.reduce((sum, [x, y], i) => {
  const [u, v] = line[(i + 1) % line.length];
  return sum + (x * v - u * y) / 2;
}, 0);

// lines: closed lines of points [x, y, number]. The area lies to their left, so outlines run counterclockwise and
// the edges of holes clockwise. Gives the numbers of the corners, three for each triangle, counterclockwise
export function fill(lines) {
  const outlines = [], holes = [];
  for (const line of lines) (area(line) > 0 ? outlines : holes).push(line);
  outlines.sort((a, b) => area(a) - area(b));          // the smallest first, so a hole finds the outline next to it
  const inside = outlines.map(() => []);
  for (const hole of holes) inside[outlines.findIndex(line => contains(line, hole[0]))].push(hole);
  return outlines.flatMap((line, k) => cutEars(join(line, inside[k])));
}

function contains(line, [x, y]) {
  let odd = false;
  line.forEach(([ax, ay], i) => {
    const [bx, by] = line[(i + 1) % line.length];
    if (ay > y !== by > y && x < ax + (y - ay) / (by - ay) * (bx - ax)) odd = !odd;
  });
  return odd;
}

// ---------------------------------------------------------------- a slit from the outline to every hole: one closed line is left

function join(line, holes) {
  const waiting = [...holes];
  for (let tries = 0; waiting.length; tries++) {
    if (tries > 999) throw new Error("A hole without a way to the outline");
    const hole = waiting.shift(), walls = [line, hole, ...waiting];
    let best = Infinity, from, to;
    line.forEach((a, i) => hole.forEach((b, k) => {
      const d = far(a, b);
      if (d < best && looksInside(line, i, b) && free(a, b, walls)) [best, from, to] = [d, i, k];
    }));
    if (best === Infinity) waiting.push(hole);         // another hole is in the way, that one goes first
    else line = [...line.slice(0, from + 1), ...hole.slice(to), ...hole.slice(0, to + 1), ...line.slice(from)];
  }
  return line;
}
// Does the way from corner i of the line to b start inside the area?
function looksInside(line, i, b) {
  const before = line.at(i - 1), a = line[i], after = line[(i + 1) % line.length];
  const left = turn(before, a, b) > 0, right = turn(a, after, b) > 0;
  return turn(before, a, after) > 0 ? left && right : left || right;
}
// Nothing crosses or touches the way from a to b
function free(a, b, lines) {
  return lines.every(line => line.every((p, i) => {
    const q = line[(i + 1) % line.length];
    if ([p, q].some(end => same(end, a) || same(end, b))) return !between(a, b, p) && !between(a, b, q);
    return turn(a, b, p) * turn(a, b, q) > 0 || turn(p, q, a) * turn(p, q, b) > 0;
  }));
}
const between = (a, b, p) => !same(p, a) && !same(p, b) && Math.abs(turn(a, b, p)) < 1e-9 && (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < 0;

// ---------------------------------------------------------------- one closed line into triangles

function cutEars(line) {
  const count = line.length, corners = [];
  const next = line.map((_, i) => (i + 1) % count), before = line.map((_, i) => (i + count - 1) % count);
  const ear = (i, a, b, c) => {
    if (turn(a, b, c) < 1e-9) return false;
    for (let k = next[next[i]]; k !== before[i]; k = next[k]) {
      const p = line[k];
      if (turn(a, b, p) > -1e-9 && turn(b, c, p) > -1e-9 && turn(c, a, p) > -1e-9 && !same(p, a) && !same(p, b) && !same(p, c)) return false;
    }
    return true;
  };
  let left = count, i = 0, idle = 0, limit = .1;       // limit: the longest cut so far. Short cuts make compact triangles
  while (left > 2) {
    const a = before[i], c = next[i];
    if ((left === 3 || far(line[a], line[c]) < limit) && ear(i, line[a], line[i], line[c])) {
      corners.push(line[a][2], line[i][2], line[c][2]);
      next[a] = c;
      before[c] = a;
      left--;
      idle = 0;
    } else if (++idle > left) {
      if (limit > 1e9) throw new Error("This area can't be filled");
      limit *= 2;
      idle = 0;
    }
    i = c;
  }
  return corners;
}
