// viewer.js : shows 3D models that you can turn with the mouse or a finger. Plain WebGL 2, no library.
//
//   const viewer = createViewer(canvas);              null if the browser can't do it
//   viewer.show([{ model, colour, moves }, ...]);     model: from readModel() in mesh.js, colour: "#f26a21"
//   viewer.start(true);                               back to the first view; true: one slow turn
//
// moves: a list of [turn about x, about y, about z, shift in x, y, z], done one after the other, in
// degrees and millimetres; z points up. The lamp doesn't turn with the model, so every side gets light.

import { STRIDE } from "./mesh.js";
import { SHADERS, program, shape } from "./shaders.js";

const RAD = Math.PI / 180;
const LENS = Math.tan(13 * RAD);                       // half of the picture's height, seen from 1 away
const FIRST = { yaw: -28 * RAD, pitch: 33 * RAD, zoom: 1, x: 0, y: 0 };
const SHADOW_SIZE = 2048;
const SPEED = .5;                                      // of the slow turn, in radians a second

// ---------------------------------------------------------------- matrices: 16 numbers, column by column

const multiply = (a, b) => {
  const m = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 4; k++) m[4 * c + r] += a[4 * k + r] * b[4 * c + k];
  return m;
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function move([ax, ay, az, x, y, z]) {
  const [sx, sy, sz] = [ax, ay, az].map(a => Math.sin(a * RAD)), [cx, cy, cz] = [ax, ay, az].map(a => Math.cos(a * RAD));
  return new Float32Array([cy * cz, cy * sz, -sy, 0,
    sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy, 0,
    cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy, 0, x, y, z, 1]);
}
function lookFrom(back, distance, target) {            // back: from the target to the eye, length 1
  const flat = Math.hypot(back[0], back[1]), right = [-back[1] / flat, back[0] / flat, 0], up = cross(back, right);
  return new Float32Array([right[0], up[0], back[0], 0, right[1], up[1], back[1], 0, right[2], up[2], back[2], 0,
    -dot(right, target), -dot(up, target), -dot(back, target) - distance, 1]);
}
const lens = (aspect, near, far, zoom, x, y) => new Float32Array([zoom / LENS / aspect, 0, 0, 0, 0, zoom / LENS, 0, 0,
  -x, -y, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]);
const lampLens = (half, far) => new Float32Array([1 / half, 0, 0, 0, 0, 1 / half, 0, 0, 0, 0, -2 / far, 0, 0, 0, -1, 1]);

// Where to look, and from how far, so that the items stay in the picture while they turn round once
function measure(items) {
  const low = [1e9, 1e9, 1e9], top = [-1e9, -1e9, -1e9];
  for (const { model: { points: p }, place: m } of items)
    for (let i = 0; i < p.length; i += 3)
      for (let k = 0; k < 3; k++) {
        const v = m[k] * p[i] + m[4 + k] * p[i + 1] + m[8 + k] * p[i + 2] + m[12 + k];
        if (v < low[k]) low[k] = v;
        if (v > top[k]) top[k] = v;
      }
  const middle = low.map((v, k) => (v + top[k]) / 2);
  const s = Math.sin(FIRST.pitch), c = Math.cos(FIRST.pitch);
  let wide = 0, above = 0, below = 0;                  // the distance that the farthest point to the side, above and below needs
  for (const { model: { points: p }, place: m } of items)
    for (let i = 0; i < p.length; i += 3) {
      const x = m[0] * p[i] + m[4] * p[i + 1] + m[8] * p[i + 2] + m[12] - middle[0];
      const y = m[1] * p[i] + m[5] * p[i + 1] + m[9] * p[i + 2] + m[13] - middle[1];
      const z = m[2] * p[i] + m[6] * p[i + 1] + m[10] * p[i + 2] + m[14] - middle[2], r = Math.sqrt(x * x + y * y);
      wide = Math.max(wide, r);
      above = Math.max(above, (z * c + r * s) / LENS + z * s - r * c);
      below = Math.max(below, (r * s - z * c) / LENS + z * s + r * c);
    }
  middle[2] += (above - below) / 2 * LENS / c;         // as much room above as below
  return { middle, wide, tall: (above + below) / 2, floor: low[2], size: Math.hypot(wide, Math.max(top[2] - middle[2], middle[2] - low[2])) };
}

// ---------------------------------------------------------------- the viewer

export function createViewer(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true });
  if (!gl) return null;

  let use, floor, target, onCard;                      // everything that lives on the graphics card
  function setUp() {
    use = Object.fromEntries(Object.entries(SHADERS).map(([name, source]) => [name, program(gl, source)]));
    floor = shape(gl, new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), [[3, gl.FLOAT, 0]]);
    onCard = new WeakMap();
    const map = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, map);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE);
    for (const [name, value] of [["COMPARE_MODE", "COMPARE_REF_TO_TEXTURE"], ["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"],
      ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + name], gl[value]);
    target = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
  }
  function drawing(model) {
    if (!onCard.has(model)) onCard.set(model, {
      body: shape(gl, model.corners, [[3, gl.FLOAT, 0], [3, gl.BYTE, 12], [4, gl.UNSIGNED_BYTE, 16]], STRIDE),
      lines: shape(gl, model.lines, [[3, gl.FLOAT, 0]])
    });
    return onCard.get(model);
  }

  let items = [], frame = null;                        // frame: from measure()
  let view = { ...FIRST }, turning = 0, waiting = 0, before = 0;
  const ask = () => { waiting ||= requestAnimationFrame(draw); };

  function draw(now) {
    waiting = 0;
    const ratio = Math.min(devicePixelRatio, 2);
    const width = Math.round(canvas.clientWidth * ratio), height = Math.round(canvas.clientHeight * ratio);
    if (!items.length || !width || !height || gl.isContextLost()) return;
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    if (turning > 0) {
      const step = Math.min(now - before, 50) / 1000 * SPEED * Math.min(1, turning + .1);
      view.yaw -= step;
      turning -= step;
      ask();
    }
    before = now;

    const { middle, wide, tall, floor: ground, size } = frame, aspect = width / height;
    const away = 1.12 * Math.max(Math.hypot(wide / LENS / aspect, wide * Math.cos(FIRST.pitch)), tall);
    const from = (yaw, pitch) => [Math.sin(yaw) * Math.cos(pitch), -Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)];
    const back = from(view.yaw, view.pitch), toLamp = from(view.yaw - 52 * RAD, 50 * RAD);
    const camera = multiply(lens(aspect, Math.max(away - 3 * size, away / 50), away + 3 * size, view.zoom, view.x, view.y), lookFrom(back, away, middle));
    const lamp = multiply(lampLens(1.9 * size, 6 * size), lookFrom(toLamp, 3 * size, middle));
    const eye = back.map((v, i) => middle[i] + v * away);

    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    for (const item of items) { use.shadow({ place: item.place, lamp }); drawing(item.model).body(gl.TRIANGLES); }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const item of items) {
      use.body({ place: item.place, colour: item.colour, camera, lamp, eye, toLamp });
      drawing(item.model).body(gl.TRIANGLES);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const item of items) { use.line({ place: item.place, camera }); drawing(item.model).lines(gl.LINES); }
    if (view.pitch > .03) {                            // from below you look through the floor
      use.floor({ camera, lamp, middle: [middle[0], middle[1], ground - size * .001], size });
      floor(gl.TRIANGLE_STRIP);
    }
  }

  // ---- turning, zooming, and moving the zoomed picture
  const limit = (v, low, top) => Math.min(top, Math.max(low, v));
  function turn(yaw, pitch) {
    turning = 0;
    view.yaw += yaw;
    view.pitch = limit(view.pitch + pitch, -85 * RAD, 89 * RAD);
    ask();
  }
  function zoom(factor, x = 0, y = 0, dx = 0, dy = 0) {  // x, y: the place that stays where it is, -1 to 1
    turning = 0;
    const old = view.zoom;
    view.zoom = limit(old * factor, 1, 9);
    const room = view.zoom - 1;
    view.x = limit(x + dx - (x - view.x) * view.zoom / old, -room, room);
    view.y = limit(y + dy - (y - view.y) * view.zoom / old, -room, room);
    ask();
  }
  const spot = (x, y) => {
    const box = canvas.getBoundingClientRect();
    return [(x - box.left) / box.width * 2 - 1, 1 - (y - box.top) / box.height * 2];
  };

  const fingers = new Map();
  let pinch = null;
  canvas.addEventListener("pointerdown", e => {
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    pinch = null;
    turn(0, 0);
  });
  canvas.addEventListener("pointermove", e => {
    const old = fingers.get(e.pointerId);
    if (!old) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 1) return turn((old[0] - e.clientX) * .009, (e.clientY - old[1]) * .009);
    const [a, b] = [...fingers.values()], wide = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const [x, y] = spot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    if (pinch) zoom(wide / pinch.wide, pinch.x, pinch.y, x - pinch.x, y - pinch.y);
    pinch = { wide, x, y };
  });
  for (const name of ["pointerup", "pointercancel"])
    canvas.addEventListener(name, e => { fingers.delete(e.pointerId); pinch = null; });
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), ...spot(e.clientX, e.clientY));
  }, { passive: false });
  canvas.addEventListener("dblclick", () => viewer.start());
  canvas.addEventListener("keydown", e => {
    const step = 10 * RAD;
    const act = { ArrowLeft: () => turn(step, 0), ArrowRight: () => turn(-step, 0), ArrowUp: () => turn(0, step),
      ArrowDown: () => turn(0, -step), "+": () => zoom(1.25), "=": () => zoom(1.25), "-": () => zoom(.8), 0: () => viewer.start() }[e.key];
    if (act && !e.metaKey && !e.ctrlKey) { e.preventDefault(); act(); }
  });
  canvas.addEventListener("webglcontextlost", e => e.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => { setUp(); ask(); });
  new ResizeObserver(ask).observe(canvas);

  const viewer = {
    show(list) {
      for (const { model } of items) if (model.once && onCard.has(model)) {      // the last preview of a plate somebody is still drawing
        for (const draw of Object.values(onCard.get(model))) draw.forget();
        onCard.delete(model);
      }
      items = list.map(({ model, colour = "#888888", moves = [] }) => ({
        model,
        colour: [1, 3, 5].map(i => parseInt(colour.slice(i, i + 2), 16) / 255),
        place: moves.map(move).reduce((all, m) => multiply(m, all), move([0, 0, 0, 0, 0, 0]))
      }));
      frame = measure(items);
      ask();
    },
    start(slowTurn = false) {
      view = { ...FIRST };
      turning = slowTurn && !matchMedia("(prefers-reduced-motion: reduce)").matches ? 2 * Math.PI : 0;
      before = performance.now();
      ask();
    }
  };
  setUp();
  return viewer;
}
