/* The UReDI Scoring page's three tabs, UReDI Guide, UReDI Calculator and UReDI Graph (this project's addition to the
   colleague's page, like prefill.js; S1 of notes/uredi-scoring-tabs-plan.md, decisions T-1, T-3 and T-6; the Guide tab
   the user's, 2026-12-14, guide-tab.js).

   Both tabs are this one page, so switching keeps every answer on the form, saved or not (T-1). The shown tab is
   <html data-tab="calculator|graph|guide">; uredi-header.css hides the other tabs' parts (each marked data-panel). The
   address keeps it: ?tab=graph or ?tab=guide, nothing for the Calculator tab, the other parameters (dataset, the
   dashboard's q, open, ...) kept. A switch adds a history entry, so Back returns to the other tab, as between the R*
   pages' tabs (T-6). A #qb-<part> or #card<U|RD|I> address (View Scores' UReDI graph, open-at.js) opens the
   Calculator tab whatever tab= says, and tab= is dropped from the address.

   Loaded in the head, so <html data-tab> is set before the first paint; the links are wired once the page is in.
   Each tab keeps its own scroll position; a switch moves focus to the shown tab's heading. Other scripts can call
   window.UrediTabs.show("calculator" | "graph" | "guide", { hash, focus }) (hash: a part, "#qb-SAS", kept in the address;
   focus: false leaves the focus to the caller) and listen for the "uredi:tab" event (detail.tab). */
(function () {
  "use strict";

  const root = document.documentElement;
  const PART = /^#(qb-[A-Za-z]+|card(?:U|RD|I))$/;
  const TITLES = {
    calculator: "UReDI Calculator — UReDI Scoring",
    graph: "UReDI Graph — UReDI Scoring",
    guide: "UReDI Guide — UReDI Scoring",
  };
  const HEADINGS = { calculator: "urediCalcTitle", graph: "urediGraphTitle", guide: "urediGuideTitle" };
  const known = (name) => (name === "graph" || name === "guide" ? name : "calculator");

  function fromAddress() {
    if (PART.test(window.location.hash)) return "calculator";
    return known(new URLSearchParams(window.location.search).get("tab"));
  }

  // The address of a tab: this one's parameters, with tab=graph or tab=guide last for those tabs.
  function addressOf(name) {
    const params = new URLSearchParams(window.location.search);
    params.delete("tab");
    if (name !== "calculator") params.set("tab", name);
    return "?" + params;
  }

  let shown = fromAddress();
  root.setAttribute("data-tab", shown);
  document.title = TITLES[shown];

  // A part in the address wins over tab=: drop it so a reload or a copied link agrees.
  if (PART.test(window.location.hash) && new URLSearchParams(window.location.search).has("tab")) {
    history.replaceState(history.state, "", addressOf("calculator") + window.location.hash);
  }

  const scrolls = {};

  // The tab links, and the header's site name (a link to the Calculator tab, T-14): every a[data-tab] in the header.
  const LINKS = ".uredi-site-header a[data-tab]";

  function markLinks() {
    document.querySelectorAll(LINKS).forEach(function (a) {
      a.setAttribute("href", addressOf(a.getAttribute("data-tab")));
    });
    document.querySelectorAll("#urediTabs a[data-tab]").forEach(function (a) {
      if (a.getAttribute("data-tab") === shown) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function show(name, focus) {
    name = known(name);
    if (name !== shown) {
      scrolls[shown] = window.scrollY;
      shown = name;
      root.setAttribute("data-tab", name);
      document.title = TITLES[name];
      markLinks();
      window.scrollTo(0, scrolls[name] || 0);
      document.dispatchEvent(new CustomEvent("uredi:tab", { detail: { tab: name } }));
    }
    if (focus) {
      const heading = document.getElementById(HEADINGS[name]);
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function init() {
    markLinks();
    document.querySelectorAll(LINKS).forEach(function (a) {
      a.addEventListener("click", function (event) {
        // A new tab or window (Ctrl, Cmd, Shift or a middle click) is the browser's to open.
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const name = a.getAttribute("data-tab");
        if (name !== shown) history.pushState(null, "", addressOf(name));
        show(name, true);
      });
    });
    window.addEventListener("popstate", function () {
      show(fromAddress(), false);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.UrediTabs = {
    show: function (name, options) {
      const opts = options || {};
      const address = addressOf(name) + (opts.hash || "");
      if (name !== shown || opts.hash) history.pushState(null, "", address);
      show(name, opts.focus !== false);
    },
    current: function () {
      return shown;
    },
  };
})();
