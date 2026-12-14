/* The UReDI Graph tab: the UReDI graph of the form as it is now (S2 of notes/uredi-scoring-tabs-plan.md, decisions
   T-1 and T-7; this project's addition to the colleague's page, like prefill.js).

   The graph is View Scores' UReDI graph (../assets/uredi-graph.js, UREDI_GRAPH.render), drawn from a row built from
   the colleague's own buildAssessment(): each component's level as the row's parts, and the form's tier. Unsaved
   answers are in it (T-1). It is drawn each time the tab is shown (tabs.js's "uredi:tab" event, and on load with
   ?tab=graph once the pre-fill and the scorer's save are in: <html data-saved>), not on every change (T-7).

   It is laid out as graph.html (S2b, decision T-12; graph-tab.css): under the tab's h1 and dataset box, an intro
   paragraph, then a line saying how the form stands (dataset-box.js's window.UrediForm: changes not saved, the same as
   the last save, one opened by open-save.js or saved on this visit, or not saved yet; Save stays on the Calculator
   tab), then the Priority line, beside the tier box; the formula box and the Zoom buttons over the graph.

   A node links to its part on the Calculator tab (?dataset=<id>#qb-SAS, or #cardU, #cardRD, #cardI for U, RD*, RDc
   and I*, as View Scores' nodes; I_int is "Iint" on the page). A plain click stays on this page: tabs.js shows the
   Calculator tab with the part in the address, and open-at.js opens the part (window.UrediOpenAt). */
(function () {
  "use strict";

  const root = document.documentElement;
  const panel = document.getElementById("urediGraphPanel");
  const body = document.getElementById("urediGraph");
  if (!panel || !body || !window.UREDI_GRAPH) return;
  // The state line, put in the intro by UREDI_GRAPH.render (ctx.introExtra).
  const stateLine = document.createElement("p");
  stateLine.className = "uredi-graph-state";
  stateLine.id = "urediGraphState";

  // As view-scores-graph.js's UREDI_CARDS.
  const CARDS = { U: ["cardU", "Urgency of Loss"], "RD*": ["cardRD", "Recoverability Difficulty"],
    RDc: ["cardRD", "Recoverability Difficulty"], "I*": ["cardI", "Importance"] };
  const LEAD = "The graph shows the form on the UReDI Calculator tab as it is now";

  const shortName = (name) => {
    const i = name.indexOf(": ");
    return i < 0 ? name : name.slice(0, i);
  };

  function datasetName() {
    // The header's dataset box (../assets/dataset-chooser.js, filled in by dataset-box.js).
    const box = document.querySelector("#urediDatasetPicker .dsc");
    if (box && box.dataset.current) return box.querySelector(".dsc-name").textContent;
    const typed = document.getElementById("f_dsname");
    return typed ? typed.value.trim() : "";
  }

  function partHash(key) {
    return "#" + (CARDS[key] ? CARDS[key][0] : "qb-" + key.replace("I_int", "Iint"));
  }

  // The Calculator tab's address with the part: this page's parameters without tab=graph.
  function partAddress(key) {
    const params = new URLSearchParams(window.location.search);
    params.delete("tab");
    return "?" + params + partHash(key);
  }

  function stateText() {
    const form = window.UrediForm;
    if (form && form.isDirty()) return `${LEAD}. It has changes you haven't saved: Save is on the UReDI Calculator tab.`;
    if (form && form.isSaved()) return `${LEAD}, the same as your last save.`;
    return `${LEAD}. It isn't saved yet: Save is on the UReDI Calculator tab.`;
  }

  function draw() {
    /* global buildAssessment */
    const form = buildAssessment();
    const parts = {};
    Object.keys(form.components).forEach((key) => {
      parts[key] = form.components[key].score;
    });
    const full = datasetName();
    const name = shortName(full);
    stateLine.textContent = stateText();
    window.UREDI_GRAPH.render({
      row: { parts, priority_tier: form.results.priority_tier },
      name: name || "this form",
      main: body,
      show: { intro: true, zoom: true },
      // As graph.html's lede, for the UReDI form.
      lede:
        `A weighted network graph of ${full ? full + "'s" : "this form's"} UReDI scores. Priority sits in the ` +
        "middle, joined to U, RD* and I*; RD* is joined to Rs and RDc (with ETC, SC and PC), and I* to its ten " +
        "parts. The levels are the ones on the UReDI Calculator tab, saved or not. Hover over or focus a node for " +
        "its details, and select it to open its part on the UReDI Calculator tab.",
      introExtra: stateLine,
      levelLabel: "Level",
      nodeHref: partAddress,
      nodeOpens: (key, title) => `Opens the UReDI Calculator tab at ${CARDS[key] ? CARDS[key][1] : title}.`,
    });
  }

  function shown() {
    return root.getAttribute("data-tab") === "graph";
  }

  // Ready once open-save.js has said what it did (it runs after the pre-fill) and the Dataset list is filled.
  function ready() {
    return Boolean(root.dataset.saved) && Boolean(root.dataset.datasetBox);
  }

  let waiting = false;
  function drawWhenReady() {
    if (ready()) {
      draw();
      return;
    }
    if (waiting) return;
    waiting = true;
    const watch = new MutationObserver(() => {
      if (!ready()) return;
      watch.disconnect();
      waiting = false;
      if (shown()) draw();
    });
    watch.observe(root, { attributes: true, attributeFilter: ["data-saved", "data-dataset-box"] });
    // If the pre-fill or the save never says it has finished, draw the form as it is.
    setTimeout(() => {
      if (!waiting) return;
      watch.disconnect();
      waiting = false;
      if (shown()) draw();
    }, 3000);
  }

  document.addEventListener("uredi:tab", (event) => {
    if (event.detail.tab === "graph") drawWhenReady();
  });
  if (shown()) drawWhenReady();

  // A node: the Calculator tab at its part, on this page (a new tab or window is the browser's to open).
  body.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !body.contains(link)) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute("href") || "";
    const hash = href.slice(href.indexOf("#"));
    if (href.indexOf("#") < 0 || !window.UrediTabs) return;
    event.preventDefault();
    window.UrediTabs.show("calculator", { hash, focus: false });
    if (window.UrediOpenAt) window.UrediOpenAt(hash);
  });
})();
