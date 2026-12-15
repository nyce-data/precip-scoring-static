/* The UReDI Calculator for keyboard and screen reader users (AX-M1 of notes/accessibility-plan.md). This is this
   project's addition beside the colleague's page, like prefill.js (decision AX-2): his markup and scoring code are not
   changed, so the GitHub Pages copy gets this on its next build. a11y.css holds the matching styles.

   - The six section headings become buttons (aria-expanded, aria-controls) inside their h2. The sections still start
     closed (AX-7). A click still goes to the page's own toggle() on the heading row, and the state follows the card's
     "closed" class, which open-at.js and the print view also change.
   - Every Part A and B field is tied to its label; the operator's name and email get autocomplete.
   - Each level group is a radiogroup named by its component's name and question. Each Reasoning box is named by its
     component. The component names are level 3 headings, and the results panels' titles level 2.
   - After a level is picked, a polite status says the level, then the Priority and tier (or how many are left).
   - A skip link to the shown tab's h1; the colleague's own footer is not a second contentinfo landmark.
   - The ▼ ▲ ★ ⬇ ⧉ ⎙ symbols are hidden from screen readers.
   <html data-a11y="ready"> says it has run (for the tests). */
(function () {
  "use strict";

  const root = document.documentElement;
  const HEADINGS = { calculator: "urediCalcTitle", graph: "urediGraphTitle", guide: "urediGuideTitle" };

  function hideSymbol(el, pattern) {
    // Move a leading symbol (and the spaces after it) of el's first text node into an aria-hidden span.
    const text = el && el.firstChild;
    if (!text || text.nodeType !== Node.TEXT_NODE) return;
    const m = pattern.exec(text.nodeValue);
    if (!m) return;
    const span = document.createElement("span");
    span.setAttribute("aria-hidden", "true");
    span.textContent = m[0];
    text.nodeValue = text.nodeValue.slice(m[0].length);
    el.insertBefore(span, text);
  }
  const LEAD_SYMBOL = /^\s*[▼▲⬇⧉⎙✓⚠][\s ]*/;

  // ------------------------------------------------------------- the six sections
  function sections() {
    document.querySelectorAll(".uredi-calc-panel .card").forEach(function (card) {
      const head = card.querySelector(":scope > .sec-head");
      const h2 = head && head.querySelector("h2");
      const body = card.querySelector(":scope > .sec-body");
      if (!h2 || !body || h2.querySelector("button")) return;
      if (!body.id) body.id = card.id + "-body";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "uredi-sec-toggle";
      button.setAttribute("aria-controls", body.id);
      while (h2.firstChild) button.appendChild(h2.firstChild);
      h2.appendChild(button);
      // The click bubbles to the heading row's own onclick, toggle(card id).
      const sync = function () {
        button.setAttribute("aria-expanded", card.classList.contains("closed") ? "false" : "true");
      };
      sync();
      new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ["class"] });
      head.querySelectorAll(".chev").forEach(function (c) { c.setAttribute("aria-hidden", "true"); });
      head.querySelectorAll(".tag.t-ex").forEach(function (t) { t.setAttribute("aria-hidden", "true"); });
    });
  }

  // ------------------------------------------------------------- Part A and B fields
  function fields() {
    document.querySelectorAll(".uredi-calc-panel .field").forEach(function (field) {
      const label = field.querySelector("label.flab");
      const input = field.querySelector("input, textarea, select");
      if (label && input && input.id && !label.htmlFor) label.htmlFor = input.id;
    });
    const auto = { f_opname: "name", f_opemail: "email" };
    Object.keys(auto).forEach(function (id) {
      const input = document.getElementById(id);
      if (input) input.setAttribute("autocomplete", auto[id]);
    });
    const slider = document.getElementById("expSlider");
    if (slider) {
      const say = function () { slider.setAttribute("aria-valuetext", slider.value + " out of 10"); };
      say();
      slider.addEventListener("input", say);
    }
    const ex = document.getElementById("exSelect");
    if (ex) ex.setAttribute("aria-label", "Worked example");
    const exPanel = document.getElementById("exPanel");
    if (exPanel) {
      new MutationObserver(function () {
        exPanel.querySelectorAll("table th:not([scope])").forEach(function (th) { th.setAttribute("scope", "col"); });
      }).observe(exPanel, { childList: true, subtree: true });
    }
  }

  // ------------------------------------------------------------- the 15 components
  function componentName(key) {
    const n = document.querySelector("#qb-" + key + " .q-name");
    return n ? n.textContent.trim() : key;
  }

  function components() {
    document.querySelectorAll(".qblock[id^='qb-']").forEach(function (block) {
      const key = block.id.slice(3);
      const name = block.querySelector(".q-name");
      const text = block.querySelector(".q-text");
      const opts = block.querySelector(".opts");
      if (name) {
        name.id = name.id || "qname-" + key;
        name.setAttribute("role", "heading");
        name.setAttribute("aria-level", "3");
      }
      if (text) text.id = text.id || "qtext-" + key;
      if (opts && name) {
        opts.setAttribute("role", "radiogroup");
        opts.setAttribute("aria-labelledby", name.id + (text ? " " + text.id : ""));
        opts.removeAttribute("aria-label");
      }
      const why = document.getElementById("why-" + key);
      const whyLabel = block.querySelector(".reason label");
      if (why && whyLabel && !whyLabel.htmlFor) {
        whyLabel.htmlFor = why.id;
        const extra = document.createElement("span");
        extra.className = "uredi-sr-only";
        extra.textContent = ", " + (name ? name.textContent.trim() : key);
        whyLabel.appendChild(extra);
      }
    });
    document.querySelectorAll(".uredi-calc-panel aside .rc-head, .uredi-calc-panel aside .bd-head, .uredi-calc-panel aside .et")
      .forEach(function (t) {
        t.setAttribute("role", "heading");
        t.setAttribute("aria-level", "2");
      });
  }

  // ------------------------------------------------------------- the Priority, announced
  function announcer() {
    const aside = document.querySelector(".uredi-calc-panel aside");
    if (!aside) return;
    const live = document.createElement("div");
    live.id = "urediA11yStatus";
    live.className = "uredi-sr-only";
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    aside.insertBefore(live, aside.firstChild);
    let timer = null;
    let last = null;
    function message() {
      if (!last) return "";
      const level = last.value;
      const lead = componentName(last.name.replace(/^r-/, "")) + ": level " + level + ".";
      const p = (document.getElementById("pNum") || {}).textContent || "";
      if (/^\d+$/.test(p.trim())) {
        const tier = ((document.getElementById("tierPill") || {}).textContent || "").trim();
        return lead + " Priority " + p.trim() + " of 100, " + tier + ".";
      }
      const done = ((document.getElementById("compText") || {}).textContent || "").match(/^(\d+)/);
      return lead + " " + (done ? done[1] : "0") + " of 15 components scored; the Priority shows when all 15 are.";
    }
    // Only a level the scorer picks: the pre-fill, an opened save and the resets set .checked, which fires no change.
    document.addEventListener("change", function (e) {
      const t = e.target;
      if (!t || t.type !== "radio" || !/^r-/.test(t.name || "") || !t.checked) return;
      last = t;
      clearTimeout(timer);
      timer = setTimeout(function () {
        live.textContent = "";
        setTimeout(function () { live.textContent = message(); }, 60); // so the same words are read again
      }, 350);
    });
    // The drag note's ▼, each time recompute() writes it.
    const drag = document.getElementById("dragNote");
    if (drag) {
      new MutationObserver(function () { hideSymbol(drag, LEAD_SYMBOL); }).observe(drag, { childList: true });
    }
  }

  // ------------------------------------------------------------- page structure
  function skipLink() {
    const link = document.createElement("a");
    link.className = "uredi-skip-link";
    link.href = "#urediCalcTitle";
    link.textContent = "Skip to main content";
    link.addEventListener("click", function (e) {
      const tab = root.getAttribute("data-tab") || "calculator";
      const target = document.getElementById(HEADINGS[tab] || HEADINGS.calculator);
      if (!target) return;
      e.preventDefault();
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
    });
    document.body.insertBefore(link, document.body.firstChild);
  }

  function structure() {
    // The colleague's footer sits in the Calculator panel; the site's footer is the page's one contentinfo.
    document.querySelectorAll(".uredi-calc-panel footer").forEach(function (f) { f.setAttribute("role", "none"); });
    hideSymbol(document.querySelector(".uredi-calc-panel .mock-note"), LEAD_SYMBOL);
    document.querySelectorAll(".uredi-calc-panel .export-card .btn").forEach(function (b) { hideSymbol(b, LEAD_SYMBOL); });
  }

  function run() {
    skipLink();
    sections();
    fields();
    components();
    announcer();
    structure();
    root.setAttribute("data-a11y", "ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
