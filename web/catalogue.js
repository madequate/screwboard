// catalogue.js : the list, the search and the stage (the 3D view with the details) of the catalogue page.
// The parts and all texts about them are in parts.json, the builds in scenes.json.
// A version with "system": "8" or "8.33" exists once for each kind of plate, and only the one for the visitor's plate is shown (system.js).

import { assemble, readModel } from "./mesh.js";
import { design, draw, places } from "./plate.js";
import { createViewer } from "./viewer.js";

const GITHUB = "https://github.com/madequate/screwboard";
const $ = id => document.getElementById(id);
const { system } = window;
const STAMP = new URL(import.meta.url).search;         // index.html gives it to every file, see there
const json = file => fetch(file + STAMP).then(answer => answer.json());
const make = (tag, values, ...inside) => {
  const element = Object.assign(document.createElement(tag), values);
  element.append(...inside);
  return element;
};
const dot = type => {
  const spot = make("i", { className: "dot" });
  spot.style.background = types[type].colour;
  return spot;
};

const [{ types, groups, parts }, scenes] = await Promise.all([json("web/parts.json"), json("web/scenes.json")]);

// A part, or one of its variants, with everything that is known about it
const every = part => (part.variants ?? [{}]).map(v => ({
  ...part, ...v, name: part.name, variant: v.name,
  facts: { ...v.facts, ...part.facts }, words: `${part.words ?? ""} ${v.words ?? ""} ${v.name ?? ""}`
}));
const versions = part => every(part).filter(v => !v.system || v.system === system.value);
const twice = part => every(part).some(v => v.system);           // one for each kind of plate
const photo = version => `docs/images/parts/${version.picture ?? version.id}.jpg`;

// ---------------------------------------------------------------- search

const split = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9+.]+/)
  .map(word => word.replace(/^\.+|\.+$/g, "")).filter(Boolean);

// One letter wrong, missing or too much, or two letters swapped
function nearly(a, b) {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const same = (x, y) => a.slice(i + x) === b.slice(i + y);
  return same(1, 1) || same(1, 0) || same(0, 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && same(2, 2));
}
// 4: the same word, 3: its start, 2: inside a word, 1: with a typing mistake, 0: not there
function fit(word, text) {
  if (text.includes(word)) return 4;
  if (/^\d/.test(word)) return text.some(t => t.startsWith(word) && !/[\d.]/.test(t[word.length])) ? 3 : 0;
  if (text.some(t => t.startsWith(word))) return 3;
  if (word.length < 4) return 0;
  if (text.some(t => t.includes(word))) return 2;
  if (text.some(t => t.length > 3 && nearly(word, t))) return 1;
  return word.endsWith("s") ? fit(word.slice(0, -1), text) : 0;
}
// Every word has to be somewhere. The name counts more than the search words, and those more than the text
function score(version, wanted) {
  const { name, words, line, text, facts } = version;
  const places = [`${line} ${text} ${Object.values(facts).join(" ")}`, words, name].map(split);
  const all = wanted.map(word => Math.max(...places.map((place, i) => fit(word, place) * (10 + i))));
  return all.includes(0) ? 0 : all.reduce((sum, s) => sum + s, 1);
}

// ---------------------------------------------------------------- the list

const cards = new Map(parts.map(part => {
  const picture = make("img", { src: photo(versions(part)[0]), alt: "", loading: "lazy", width: 600, height: 450 });
  const name = make("strong", {}, dot(part.type), part.name), mine = twice(part) || part.own;
  return [part.id, make("a", { className: mine ? "card mine" : "card", href: "#" + part.id }, picture, name, make("span", {}, part.line))];
}));
let group = null;                                      // null: all

function list() {
  const wanted = split($("search").value);
  const found = parts
    .filter(part => !group || group.types.includes(part.type))
    .map(part => [part, Math.max(...every(part).map(v => score(v, wanted)))])
    .filter(([, points]) => points > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([part]) => cards.get(part.id));
  $("list").replaceChildren(...found);
  $("list").classList.toggle("all", found.length === parts.length);
  $("count").textContent = found.length === parts.length ? `${parts.length} parts` : `${found.length} of ${parts.length} parts`;
  $("nothing").hidden = found.length > 0;
}

for (const g of [null, ...groups]) {
  const button = make("button", { type: "button" }, ...(g?.types ?? []).map(dot), g?.name ?? "All");
  button.setAttribute("aria-pressed", g === null);
  button.onclick = () => {
    group = g;
    for (const b of $("groups").children) b.setAttribute("aria-pressed", b === button);
    list();
  };
  $("groups").append(button);
}
$("search").oninput = list;
$("find").onsubmit = event => {                        // the Enter key opens the first one
  event.preventDefault();
  $("search").blur();
  $("list").querySelector("a")?.click();
};
addEventListener("keydown", event => {
  if (event.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    event.preventDefault();
    $("search").focus();
  }
  if (event.key === "Escape" && document.body.classList.contains("open")) $("close").click();
});

// ---------------------------------------------------------------- the 3D view

let viewer = null;
try {
  viewer = createViewer($("model"));
} catch (error) {
  console.error(error);
}
$("stage").classList.toggle("flat", !viewer);          // without 3D there is still the picture

// Every printed part by the name of its STL file: where it is, its colour, and how to turn it from the way it prints to the way it is used.
// Plates have no file here, the page draws them itself: with a thread in every hole a file has up to 62 MB
const printed = {};
for (const { plate, print, stl, type, turn } of parts.flatMap(every)) {
  const colour = types[type].colour;
  if (plate) printed[print] = { file: print, plate, colour };
  else if (stl) printed[stl] = { file: `stl/${stl}.stl`, colour, turn };
}
const models = new Map();
function load({ file, plate }) {
  if (!models.has(file)) models.set(file, (plate ? drawn(plate) : fetched(file)).catch(error => { models.delete(file); throw error; }));
  return models.get(file);
}
async function fetched(file) {
  const answer = await fetch(file, { cache: "no-cache" });                      // no-cache: ask first whether it's still the same
  if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
  return readModel(await answer.arrayBuffer());
}
async function drawn(plate) {
  const plan = design(plate);
  return assemble(draw(plan, true), places(plan));
}

let latest = 0;
async function show3D(items) {                         // items: as in scenes.json
  const mine = ++latest;
  $("stage").classList.remove("ready");
  if (!viewer) return;
  const pieces = items.map(([name, ...moves]) => {
    const { file = `web/models/${name}.stl`, plate, colour, turn } = printed[name] ?? {};
    return { file, plate, colour, moves: turn ? [turn, ...moves] : moves };
  });
  const files = [...new Map(pieces.map(piece => [piece.file, piece])).values()];
  let done = 0;
  const tell = () => { if (mine === latest) $("wait").textContent = `Printing it on your screen${files.length > 1 ? `, ${done} of ${files.length}` : ""}`; };
  tell();
  try {
    await Promise.all(files.map(piece => load(piece).then(() => { done++; tell(); })));
    if (mine !== latest) return;
    viewer.show(await Promise.all(pieces.map(async piece => ({ ...piece, model: await load(piece) }))));
    if (mine !== latest) return;
    viewer.start(true);
    $("stage").classList.add("ready");
    $("wait").textContent = "";
  } catch (error) {
    console.error(error);
    if (mine === latest) $("wait").textContent = "The 3D model didn't load. Try again, or blame the Wi-Fi.";
  }
}

// ---------------------------------------------------------------- the stage

// The form for a plate of your own comes when somebody opens it: most people take plate S and are happy
let maker = null;
async function openMaker() {
  const mine = ++latest;
  $("stage").classList.remove("ready");
  $("files").replaceChildren();
  try {
    maker ??= (await import("./maker.js")).createMaker($("maker"), {
      viewer, numbers: text => { $("wait").textContent = text; }, note: text => { $("note").textContent = text; },
      files: list => $("files").replaceChildren(...list.map(([label, kind, act], i) => {
        const button = make("button", { type: "button", className: i ? "button" : "button main" }, label, make("small", {}, kind));
        button.onclick = () => act(button);
        return button;
      }))
    });
  } catch (error) {
    console.error(error);
    if (mine === latest) $("wait").textContent = "The form didn't load. Reload the page, or blame the Wi-Fi.";
    return;
  }
  if (mine !== latest) return;                         // meanwhile somebody opened another part
  maker.open(location.hash.split("?")[1] ?? "");
  $("stage").classList.toggle("ready", Boolean(viewer));
}

let now = null, choice = null;                         // the version on the stage, and what the visitor chose: true = "in use"

function show(version, lone = false) {                 // lone: don't show it in use
  now = version;
  const { name, type, text, facts, print, stl, scad, scene, guide, id, plate, more, build = types[type].build } = version;
  const alone = plate ? print : stl, own = Boolean(version.own);        // own: the visitors make it themselves
  const inUse = Boolean(scene && (!alone || (!lone && (choice ?? build))));      // build: a holder says more with its board or motor
  $("type").replaceChildren(dot(type), types[type].name);
  $("name").textContent = name;
  $("text").textContent = text;
  $("photo").src = photo(version);
  $("facts").replaceChildren(...Object.entries(facts).map(([label, value]) => make("div", {}, make("dt", {}, label), make("dd", {}, value))));
  $("note").textContent = "";
  $("maker").hidden = $("settings").hidden = !own;
  $("stage").classList.toggle("own", own);
  $("yours").hidden = own || !version.system;
  $("any").hidden = own || Boolean(version.system);

  const all = versions(parts.find(part => part.id === id));
  $("variants").replaceChildren(...(all.length > 1 ? all : []).map(v => {
    const button = make("button", { type: "button", onclick: () => show(v, v.scene === scene) }, v.variant);      // in the same build you wouldn't see any difference
    button.setAttribute("aria-pressed", v.variant === version.variant);
    return button;
  }), ...(more ? [make("a", { href: more + (system.value === "8" ? "" : "&spacing=8.33") }, "Your own size")] : []));

  const file = (href, label, kind, main) => {
    const link = make("a", { href, className: main ? "button main" : "button" }, label, make("small", {}, kind));
    if (!href.startsWith("http")) link.download = "";
    return link;
  };
  $("files").replaceChildren(
    ...(print ? [file(`3mf/${print}.3mf`, "Print file", "3MF", true)] : []),
    ...(stl ? [file(`stl/${stl}.stl`, "Single part", "STL", !print)] : []),
    ...(scad ? [file(`${GITHUB}/blob/main/scad/${scad}`, "Source", "OpenSCAD")] : []));
  $("guide").href = `${GITHUB}/blob/main/docs/${guide?.includes(".md") ? guide : "using-it.md" + (guide ? "#" + guide : "")}`;

  $("both").hidden = !(alone && scene);
  if (own) return openMaker();
  $("alone").setAttribute("aria-pressed", !inUse);
  $("build").setAttribute("aria-pressed", inUse);
  show3D(inUse ? scenes[scene] : [[alone]]);
}
$("alone").onclick = () => { choice = false; show(now); };
$("build").onclick = () => { choice = true; show(now); };
$("reset").onclick = () => viewer?.start();

// ---------------------------------------------------------------- #name in the address opens a part. On a small screen the stage lies over the list

const wide = matchMedia("(min-width: 1000px)");
let here = null, came = false;                         // came: the part was opened from the list, so "back" closes it

function route() {
  const part = parts.find(p => "#" + p.id === location.hash.split("?")[0]), cover = Boolean(part) && !wide.matches;
  const was = here;
  here = part ?? null;
  document.body.classList.toggle("open", cover);
  document.querySelector("main").inert = cover;
  const target = part ?? (wide.matches ? parts[0] : null);
  for (const [id, card] of cards) card.toggleAttribute("aria-current", id === target?.id);
  if (target && (target.id !== now?.id || target.own)) {
    const wanted = split($("search").value), all = versions(target);
    show(all.reduce((best, v) => score(v, wanted) > score(best, wanted) ? v : best, all.find(v => v.first) ?? all[0]));
  }
  if (cover) $("close").focus({ preventScroll: true });
  else if (was && !wide.matches) cards.get(was.id).focus({ preventScroll: true });
}
addEventListener("hashchange", () => { came = !here; route(); });
wide.addEventListener("change", route);
$("close").onclick = () => {
  if (came) return history.back();
  history.replaceState(null, "", location.pathname + location.search);
  route();
};

// The other kind of plate: the same size of the same part
system.onChange(() => {
  for (const part of parts.filter(twice)) cards.get(part.id).querySelector("img").src = photo(versions(part)[0]);
  list();
  const all = now && versions(parts.find(part => part.id === now.id));
  if (now?.system) show(all.find(v => v.variant === now.variant) ?? all[0]);
  else if (now?.more) show(now);
});

list();
route();
if (here && wide.matches) cards.get(here.id).scrollIntoView({ block: "center" });
