// system.js : which plate the visitor has, one with a hole every 8 mm or every 8.33 mm. The browser remembers it.
// This file is loaded in the head, before anything is drawn, so nothing flickers.
//   system.value             "8" or "8.33". As long as nobody has chosen it's 8
//   system.set("8.33")       what every <button data-plate="8.33"> does
//   system.suggest("8.33")   somebody opened a link to such a plate: show it, but don't remember it
//   system.onChange(f)       calls f after every change, also when it happens in another tab

{
  const KEY = "system", ALL = ["8", "8.33"], listeners = new Set();
  const read = () => {
    try { return ALL.find(v => v === localStorage.getItem(KEY)) ?? null; } catch { return null; }
  };
  let chosen = read(), usual = "8";
  const value = () => chosen ?? usual;

  function show() {                                    // style.css and the buttons look at this
    document.documentElement.dataset.system = value();
    for (const button of document.querySelectorAll("[data-plate]")) button.setAttribute("aria-pressed", button.dataset.plate === value());
  }
  function change(act) {
    const before = value();
    act();
    show();
    if (value() !== before) for (const tell of listeners) tell(value());
  }
  window.system = {
    get value() { return value(); },
    set(next) {
      change(() => { chosen = next; });
      try { localStorage.setItem(KEY, next); } catch { /* a private window: then it lasts until the page is closed */ }
    },
    suggest(next) { change(() => { usual = next; }); },
    onChange: tell => listeners.add(tell)
  };

  show();
  addEventListener("DOMContentLoaded", show);
  addEventListener("click", event => {
    const button = event.target.closest?.("[data-plate]");
    if (button) window.system.set(button.dataset.plate);
  });
  addEventListener("storage", event => { if (event.key === KEY && read()) change(() => { chosen = read(); }); });
}
