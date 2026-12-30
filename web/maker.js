// maker.js : "Your own plate" on the catalogue page: the form, the preview and the two files.
// plate.js draws the plate, save.js writes the files. Nothing leaves the browser.

import { design, draw, whole, places, long, gap, grams, wheelSlots } from "./plate.js";
import { known, missing } from "./letters.js";
import { prepare, scatter } from "./mesh.js";
import { stl, threeMF } from "./save.js";

const START = { shape: "rectangle", spacing: 8, columns: 12, rows: 8, arm: 3, across: 144, wheels: false, wheel: 32, tyre: 7, text: "" };
const MOST = 40;                                       // holes in a row at most
const FREE = 4, CLEAR = 8;                             // what stays free on each side of the printer's bed, and beside a corner that the printer needs
const range = (v, low, top) => Math.min(Math.max(low, top), Math.max(low, v));
const clean = text => known(text).replace(/ +/g, " ").trim().slice(0, 60);

// stage: { viewer, files(list of buttons), numbers(text), note(text) } of catalogue.js
export function createMaker(form, stage) {
  const field = form.elements;
  let plate = { ...START }, plan, idle = 0, strange = "";      // strange: signs that somebody typed and that don't exist here

  // ---------------------------------------------------------------- what is possible

  // The printer's bed. Some printers keep the front left corner for themselves: x wide, y deep
  function bed() {
    const [wide, deep, x = 0, y = 0] = (field.bed.value || "400x400").split(/[x-]/).map(Number);
    return { wide, deep, x, y };
  }
  // Where the middle of the plate goes: the middle of the bed, or further back and to the right, if it would lie on that corner
  function spot() {
    const { wide, deep, x, y } = bed(), [w, d] = plan.size;
    const taken = x > 0 && plate.shape !== "round" && w > wide - 2 * (x + CLEAR) && d > deep - 2 * (y + CLEAR);
    return { taken, at: taken ? [wide - FREE - w / 2, deep - FREE - d / 2] : [wide / 2, deep / 2] };
  }
  function limit(p) {
    const { wide, deep, y } = bed(), fit = mm => Math.min(MOST, Math.floor((mm - 2 * FREE - long(1, p.spacing)) / gap(p.spacing) + 1e-6) + 1);
    const least = { u: [4, 2], frame: [4, 4] }[p.shape] ?? [2, 2];
    const columns = [least[0], fit(wide)], rows = [least[1], fit(deep)];
    p.columns = range(p.columns, ...columns);
    const short = y ? fit(deep - y - CLEAR + FREE) : MOST;        // next to a taken corner there is room for one long side, not for two
    if (p.columns > short) rows[1] = Math.min(rows[1], short);
    p.rows = range(p.rows, ...rows);
    const arm = [1, { l: Math.min(p.columns, p.rows) - 1, u: Math.min((p.columns - 2) >> 1, p.rows - 1), frame: (Math.min(p.columns, p.rows) - 2) >> 1 }[p.shape] ?? MOST];
    p.arm = range(p.arm, ...arm);
    const wheel = [28, 60], tyre = [5, 15], across = [50, Math.min(350, Math.floor(Math.min(wide, deep) / 2 - FREE) * 2)];
    p.wheel = range(p.wheel, ...wheel);
    p.tyre = range(p.tyre, ...tyre);
    if (p.shape === "round" && p.wheels) while (across[0] < across[1] && !wheelSlots({ ...p, across: across[0] })) across[0] += 2;
    p.across = range(p.across, ...across);
    return { columns, rows, arm, across, wheel, tyre };
  }

  // ---------------------------------------------------------------- the address: #your-plate?shape=l&holes=16x12&arm=4

  function read(address) {
    const said = new URLSearchParams(address), p = { ...START }, number = (key, old) => Number.parseFloat(said.get(key)) || old;
    if (["l", "u", "frame", "round"].includes(said.get("shape"))) p.shape = said.get("shape");
    if (said.get("spacing") === "8.33") p.spacing = 8.33;
    const [columns, rows] = (said.get("holes") ?? "").split("x").map(v => Number.parseInt(v)), [wheel, tyre] = (said.get("wheels") ?? "").split("x").map(Number.parseFloat);
    Object.assign(p, { columns: columns || p.columns, rows: rows || p.rows, arm: Math.round(number("arm", p.arm)), across: Math.round(number("across", p.across) / 2) * 2 });
    if (wheel) Object.assign(p, { wheels: true, wheel, tyre: tyre || p.tyre });
    p.text = clean(said.get("text") ?? "");
    return p;
  }
  function address(p) {
    const said = new URLSearchParams(), round = p.shape === "round";
    if (p.shape !== START.shape) said.set("shape", p.shape);
    if (p.spacing !== START.spacing) said.set("spacing", p.spacing);
    if (round) said.set("across", p.across); else said.set("holes", `${p.columns}x${p.rows}`);
    if (!round && p.shape !== "rectangle") said.set("arm", p.arm);
    if (round && p.wheels) said.set("wheels", `${p.wheel}x${p.tyre}`);
    if (p.text) said.set("text", p.text);
    return "#your-plate?" + said;
  }

  // ---------------------------------------------------------------- the form

  const mm = holes => `${holes} holes, ${Math.round(long(holes, plate.spacing))} mm`;
  const says = { columns: mm, rows: mm, arm: n => n === 1 ? "1 hole wide" : `${n} holes wide`, across: v => `${v} mm`, wheel: v => `${v} mm`, tyre: v => `${v} mm` };

  function show(fine) {
    const limits = limit(plate), { shape, wheels } = plate, round = shape === "round";
    for (const [key, [low, top]] of Object.entries(limits)) {
      Object.assign(field[key], { min: low, max: top, value: plate[key], disabled: low >= top });
      const text = says[key](plate[key]);
      field[key].setAttribute("aria-valuetext", text);
      field[key].closest("label").querySelector("output").textContent = text;
    }
    form.querySelector("#arms").textContent = shape === "frame" ? "Rim" : "Arms";
    field.shape.value = shape;
    field.spacing.value = plate.spacing;
    field.wheels.checked = wheels;
    if (field.text.value !== plate.text && document.activeElement !== field.text) field.text.value = plate.text;
    const now = [shape, round && wheels && "wheels"];
    for (const part of form.querySelectorAll("[data-for]")) part.hidden = !part.dataset.for.split(" ").some(name => now.includes(name));

    plan = design(plate);
    const { holes, size } = plan, thread = holes.length <= (fine ? 220 : 60);
    if (stage.viewer) {
      const { frame, hole } = draw(plan, thread);
      stage.viewer.show([{ model: scatter(prepare(loose(frame)), prepare(loose(hole)), places(plan)), colour: "#9fa4a7" }]);
    }
    stage.numbers(`${round ? plate.across : size.map(v => Math.round(v)).join(" × ")} mm, ${holes.length} holes, about ${Math.max(1, Math.round(grams(plan)))} g`);
    const board = size.map(v => Math.round(v - 23));   // the largest one that a corner piece and two wedges hold
    stage.note(strange ? `My box of letters has no ${strange}, so I left that out.` : plate.text && !plan.written ? "That's too long for this edge. It stays blank until you cut it down."
      : spot().taken ? "Your printer cuts its filament in the front left corner, so put this plate as far back and to the right as it goes."
      : shape === "rectangle" && Math.min(...board) > 9 ? `Holds boards up to ${board.join(" × ")} mm, with a corner piece and two wedges.` : "");
  }
  // Points of every triangle, one after the other. The letters get darker, only here, so people can read them
  const loose = ({ points, triangles, letters = [] }) => {
    const all = new Float32Array(3 * triangles.length), paint = new Uint16Array(triangles.length / 3);
    triangles.forEach((n, i) => { for (let k = 0; k < 3; k++) all[3 * i + k] = points[3 * n + k]; });
    for (const [from, to] of letters) paint.fill(0x8000 | 10 << 10 | 10 << 5 | 10, from / 3, to / 3);
    return { points: all, paint };
  };

  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", ({ target }) => {
    const { name, type, value, checked } = target;
    strange = name === "text" ? missing(value) : "";
    if (name === "text") plate.text = clean(value);
    else if (name !== "bed") plate[name] = type === "checkbox" ? checked : name === "shape" ? value : Number(value);
    show(false);
    clearTimeout(idle);
    idle = setTimeout(settle, 350);
  });
  function settle() {
    if (form.hidden || !location.hash.startsWith("#your-plate")) return;      // meanwhile another part is on the stage
    show(true);
    history.replaceState(null, "", address(plate));    // so the address in the browser is always this plate
    try { localStorage.setItem("bed", field.bed.value); } catch { /* then the printer has to be chosen again next time */ }
  }

  // ---------------------------------------------------------------- the files

  const kind = () => ({ l: "L-shape", u: "U-shape", frame: "frame" })[plate.shape];
  const title = () => plate.shape === "round" ? `Round plate, ${plate.across} mm across, a hole every ${plate.spacing} mm`
    : `Plate${kind() ? ` (${kind()})` : ""}, ${plate.columns} x ${plate.rows} holes, one every ${plate.spacing} mm`;
  const file = () => [plate.shape === "round" ? `round-plate-${plate.across}` : "plate", kind()?.toLowerCase(), plate.shape !== "round" && `${plate.columns}x${plate.rows}`, plate.spacing !== 8 && "8.33"].filter(Boolean).join("-");
  function save(data, ending) {
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(data), download: `${file()}.${ending}` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }
  async function busy(button, work) {
    const label = button.firstChild, old = label.textContent;
    button.disabled = true;
    label.textContent = "Cutting threads";
    await new Promise(resolve => setTimeout(resolve, 30));        // so the browser can show that first
    try { await work(); } catch (error) { console.error(error); stage.note("That didn't work. Try a smaller plate, or another browser."); }
    label.textContent = old;
    button.disabled = false;
  }
  const mesh = () => { const { frame, hole } = draw(plan, true); return whole(plan, frame, hole); };
  const link = () => location.href.split("#")[0] + address(plate);
  const buttons = [
    ["Print file", "3MF", button => busy(button, async () => save(await threeMF(mesh(), { title: title(), link: link(), at: field.bed.value ? spot().at : [125, 105] }), "3mf"))],
    ["Just the shape", "STL", button => busy(button, async () => save(new Blob([stl(mesh(), `Screwboard: ${title()}`)], { type: "model/stl" }), "stl"))],
    ["Copy link", "to this plate", async () => {
      try { await navigator.clipboard.writeText(link()); stage.note("Copied. Whoever opens it gets exactly this plate."); }
      catch { stage.note("Your browser won't let me. The address at the top is the link."); }
    }]
  ];

  try { field.bed.value = localStorage.getItem("bed") ?? ""; } catch { /* no memory, no problem */ }
  return {
    open(said) {                                       // without settings: the plate from last time
      if (said) plate = read(said);
      field.text.value = plate.text;
      strange = "";
      stage.files(buttons);
      show(true);
      stage.viewer?.start(true);
    }
  };
}
