/* "Reset dataset score" and "Clear dataset score" on the UReDI Calculator (the user, 2026-12-11; this project's addition to the
   colleague's page, like prefill.js), as on the R* Scoring Calculator: a row under the Save card's Save score /
   Download row, with a note saying what each does.

   Reset dataset score puts every component back to the level prefill.js selected (window.UREDI_PREFILLED), and takes the
   level off a component it didn't fill; Clear dataset score takes every level off, the pre-filled ones too. Levels only: Part
   A, Part B and the Reasoning boxes stay. A level is set through the page's own selectOpt(), and taken off as
   open-save.js does, so the score panel updates. The pre-fill notes keep saying what was pre-filled. */
(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent =
    "#urediSave .uredi-reset-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:12px;" +
    "border-top:1px solid var(--line)}" +
    "#urediSave .uredi-reset-actions .btn{width:auto;margin:0;padding:9px 18px}" +
    "#urediSave .uredi-reset-note{font-size:0.78125rem;color:var(--ink-soft);line-height:1.5;margin:8px 0 0}" +
    "#urediSave .uredi-reset-status{font-size:0.78125rem;color:var(--primary-dk);margin:6px 0 0}" +
    "#urediSave .uredi-reset-status:empty{position:absolute;width:1px;height:1px;margin:0;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";
  document.head.appendChild(style);

  // The page's component keys, from its question blocks (qb-U, qb-Rs, ...).
  function componentKeys() {
    return Array.from(document.querySelectorAll(".qblock[id^='qb-']")).map(function (b) {
      return b.id.slice(3);
    });
  }

  function setLevel(key, level) {
    const rows = document.querySelectorAll("#qb-" + key + " .opt-row");
    if (Number.isInteger(level) && level >= 1 && level <= rows.length && typeof selectOpt === "function") {
      selectOpt(rows[level - 1], key, level);
      return;
    }
    delete scores[key]; // the page's own scores (index.html)
    rows.forEach(function (row) {
      row.classList.remove("sel");
      const input = row.querySelector("input");
      if (input) input.checked = false;
    });
  }

  function apply(levelFor) {
    componentKeys().forEach(function (key) {
      setLevel(key, levelFor(key));
    });
    if (typeof recompute === "function") recompute();
    // save.js's "You have changes since then" listens for changes outside its card.
    const form = document.getElementById("qU");
    if (form) form.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function button(text, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn";
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  function build(card) {
    if (card.querySelector(".uredi-reset-actions")) return;
    const status = document.createElement("p");
    status.className = "uredi-reset-status";
    status.setAttribute("role", "status");

    const reset = button("Reset dataset score", function () {
      const ask =
        "Reset the scores on the UReDI Calculator? Every level goes back to its pre-filled one, and components that " +
        "weren't pre-filled have no level. Part A, Part B and your reasoning are kept.";
      if (!window.confirm(ask)) return;
      const pre = window.UREDI_PREFILLED || {};
      apply(function (key) {
        return pre[key];
      });
      status.textContent = "Levels reset to the pre-filled ones.";
    });
    const clear = button("Clear dataset score", function () {
      const ask =
        "Clear the scores on the UReDI Calculator? Every level is taken off, the pre-filled ones too. Part A, Part B " +
        "and your reasoning are kept. Reset dataset score brings the pre-filled levels back.";
      if (!window.confirm(ask)) return;
      apply(function () {
        return null;
      });
      status.textContent = "Every level cleared.";
    });

    const row = document.createElement("div");
    row.className = "uredi-reset-actions";
    row.append(reset, clear);
    const note = document.createElement("p");
    note.className = "uredi-reset-note";
    note.textContent =
      "Reset dataset score puts every level back to its pre-filled one (no level where none was pre-filled). Clear dataset score " +
      "removes every level, the pre-filled ones too. Part A, Part B and your reasoning are kept.";
    card.append(row, note, status);
  }

  // save.js builds its card once the pre-fill and the dataset have loaded, and marks it data-ready.
  function whenReady() {
    const card = document.querySelector("#urediSave[data-ready='true']");
    if (card) {
      build(card);
      return true;
    }
    return false;
  }
  if (whenReady()) return;
  const watch = new MutationObserver(function () {
    if (whenReady()) watch.disconnect();
  });
  watch.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-ready"] });
})();
