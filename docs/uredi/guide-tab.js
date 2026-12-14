/* The UReDI Guide tab (uredi/index.html?tab=guide; the user, 2026-12-14). The tab's text is in the page; this fills in
   the parts made from the colleague's own definitions in the page's script, so they always match the form:
   - the three parts' cards, each component's question and five levels (COMPONENTS, RUBRIC);
   - the "Try it" example: U, RD* and I* in, the Priority and its tier out (the page's tierFor());
   - the worked examples' table (EXAMPLES);
   - the chosen dataset's pre-filled levels (prefill.js's window.UREDI_PREFILLED, once <html data-prefill> is set).
   It also points the R* Guide links at this dataset and opens the Calculator tab from the guide's last line.
   COMPONENTS, RUBRIC, EXAMPLES and tierFor are the page script's top-level names (a classic script, so visible here). */
(function () {
  "use strict";

  const root = document.documentElement;
  // The page script's definitions, or null if it no longer has them.
  const page = () =>
    typeof COMPONENTS !== "undefined" && typeof RUBRIC !== "undefined" && typeof EXAMPLES !== "undefined" &&
    typeof tierFor === "function"
      ? { components: COMPONENTS, rubric: RUBRIC, examples: EXAMPLES, tierFor }
      : null;

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of [].concat(children || [])) {
      if (c === null || c === undefined) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }

  function fill(id, node) {
    const box = document.getElementById(id);
    if (box) box.replaceChildren(node);
  }

  const code = (k) => (k === "Iint" ? "I_int" : k);

  // The three parts, in the form's order. The formulas are the page's (its RD and I cards, recompute()).
  const DIMS = [
    {
      dim: "u", code: "U", name: "Urgency of Loss",
      question: "How likely is near-term loss?",
      formula: "U = your level, 1 to 5",
      example: "A product whose program has just been cut sits near 5; one with stable, long-term support and copies at several archives sits near 1.",
    },
    {
      dim: "rd", code: "RD", name: "Recoverability Difficulty",
      question: "If the dataset were lost, how hard would it be to recreate?",
      formula: "RDc = (ETC + SC + PC) / 3\nRD  = ⅔·Rs + ⅓·RDc\nRD* = round(RD)",
      example: "Structural uniqueness (Rs) carries two-thirds of RD. Rain-gauge records from stations that have since closed can't be measured again (Rs 5); an index computed from preserved inputs can be rerun (Rs 1 or 2).",
    },
    {
      dim: "imp", code: "I", name: "Importance",
      question: "How much do science, government and industry rely on the dataset?",
      formula: "I  = SAS + PCS + PRS + TL + TR + SE + SR + I_int + D + Q   (10 to 50)\nI* = round(I / 10)",
      example: "Four are facts from the documentation: the record's length (TL), its time step (TR), its coverage (SE) and its grid spacing or station density (SR). The rest judge how widely and deeply it is used, and its quality control (Q).",
    },
  ];

  function dimsPart() {
    const { components, rubric } = page();
    return el("div", { class: "guide-dims-grid" }, DIMS.map((d) => {
      const list = components.filter((c) => c.dim === d.dim);
      return el("article", { class: `guide-dim guide-dim-${d.dim}`, "aria-labelledby": `guide-dim-${d.dim}` }, [
        el("h3", { id: `guide-dim-${d.dim}` }, [el("span", { class: "guide-dim-code", text: d.code }), " ", d.name]),
        el("p", { text: d.question }),
        el("p", { class: "guide-dim-formula", text: d.formula }),
        el("p", { class: "guide-cat-example" }, [el("strong", { text: "For example: " }), d.example]),
        el("p", { class: "guide-small", text: `${list.length} component${list.length === 1 ? "" : "s"}:` }),
        el("ul", { class: "guide-comp-list" }, list.map((c) =>
          el("li", {}, [
            el("span", { class: "guide-comp-code", text: code(c.k) }),
            el("span", { class: "guide-comp-name", text: c.name }),
            el("span", { class: "guide-comp-q", text: c.q }),
            el("details", { class: "guide-levels" }, [
              el("summary", { text: "See the five levels" }),
              el("ol", { class: "guide-steps" }, (rubric[c.k] || []).map((t) => el("li", { text: t }))),
            ]),
          ])
        )),
      ]);
    }));
  }

  // ------------------------------------------------------------------ Try it
  const demo = { U: 3, RD: 4, I: 5 }; // GHCN's worked example (3, 4, 5)
  const TIER_CLASS = {
    "Critical Priority": "guide-tier-critical",
    "High Priority": "guide-tier-high",
    "Moderate Priority": "guide-tier-moderate",
    "Low Priority": "guide-tier-low",
  };

  function demoPart() {
    const { tierFor } = page();
    const result = el("p", { class: "guide-demo-result", "aria-live": "polite" });
    const drag = el("p", { class: "guide-drag" });
    const rows = [
      ["U", "Urgency (U)", "u"],
      ["RD", "Recoverability difficulty (RD*)", "rd"],
      ["I", "Importance (I*)", "imp"],
    ].map(([key, label, dim]) => {
      const id = `guide-uredi-${key.toLowerCase()}`;
      const input = el("input", { type: "range", id, min: "1", max: "5", step: "1", value: String(demo[key]) });
      const out = el("output", { class: "guide-demo-value", for: id });
      input.addEventListener("input", () => {
        demo[key] = Number(input.value);
        update();
      });
      return {
        key, label, input, out,
        row: el("div", { class: "guide-demo-row" }, [
          el("label", { for: id }, [el("span", { class: `guide-swatch guide-dim-${dim}`, style: "background: var(--g-dim)", "aria-hidden": "true" }), label]),
          input,
          out,
          el("span", { class: "guide-demo-adds", text: "1 to 5" }),
        ]),
      };
    });

    function update() {
      rows.forEach((r) => (r.out.textContent = String(demo[r.key])));
      const product = demo.U * demo.RD * demo.I;
      const priority = (product / 125) * 100;
      const tier = tierFor(priority);
      result.replaceChildren(
        el("span", { class: "guide-demo-rstar" }, [
          `${demo.U} × ${demo.RD} × ${demo.I} = ${product} of 125, so Priority = `,
          el("strong", { text: priority.toFixed(0) }),
        ]),
        " ",
        el("span", { class: `guide-tier-tag ${TIER_CLASS[tier.n] || ""}`, text: tier.n })
      );
      const sorted = rows.map((r) => ({ label: r.label, v: demo[r.key] })).sort((a, b) => a.v - b.v);
      drag.textContent =
        sorted[0].v < sorted[2].v
          ? `${sorted[0].label}, at ${sorted[0].v}, pulls the Priority down most.`
          : "All three are equal, so none pulls the Priority down more than another.";
    }
    update();

    return el("fieldset", { class: "guide-demo-box" }, [
      el("legend", { text: "Try it: change U, RD* and I*" }),
      el("p", {
        class: "guide-demo-intro",
        text: "It starts at GHCN's worked example (3, 4, 5). Move a slider to see the Priority change. On the form these three come from the components you score.",
      }),
      ...rows.map((r) => r.row),
      result,
      drag,
    ]);
  }

  // ------------------------------------------------------ the worked examples
  function examplesPart() {
    const { examples, tierFor } = page();
    return el("table", { class: "guide-table guide-examples" }, [
      el("caption", { text: "UReDI v3's worked examples (Appendix B)" }),
      el("thead", {}, el("tr", {}, [
        el("th", { scope: "col", text: "Dataset" }),
        el("th", { scope: "col", text: "U, RD*, I*" }),
        el("th", { scope: "col", class: "num", text: "Priority" }),
        el("th", { scope: "col", text: "Tier" }),
      ])),
      el("tbody", {}, Object.keys(examples).map((k) => {
        const x = examples[k];
        const tier = tierFor(x.pr).n;
        return el("tr", {}, [
          el("th", { scope: "row", text: x.name }),
          el("td", { class: "num", text: x.trip }),
          el("td", { class: "num", text: String(x.pr) }),
          el("td", {}, el("span", { class: `guide-tier-tag ${TIER_CLASS[tier] || ""}`, text: tier })),
        ]);
      })),
    ]);
  }

  // ------------------------------------------------------- the chosen dataset
  function datasetName() {
    const box = document.querySelector(".uredi-site-header .dsc-name");
    const field = document.getElementById("f_dsname");
    return (box && box.textContent.trim()) || (field && field.value.trim()) || "";
  }

  function datasetPart() {
    const state = root.getAttribute("data-prefill");
    const id = new URLSearchParams(window.location.search).get("dataset");
    if (!state) return el("p", { class: "guide-needs-js", text: "Loading the dataset's pre-filled levels…" });
    const name = datasetName() || id || "This dataset";
    if (state === "failed") {
      return el("p", { text: `The pre-filled levels for ${name} couldn't be loaded. Reload the page to try again.` });
    }
    const { components } = page();
    const filled = window.UREDI_PREFILLED || {};
    const done = components.filter((c) => filled[c.k] !== undefined);
    const open = components.filter((c) => filled[c.k] === undefined);
    if (!id) {
      return el("p", { text: "No dataset is chosen, so nothing is pre-filled. Choose one with “Change dataset” at the top of the page." });
    }
    if (state === "none" || !done.length) {
      return el("p", {}, [
        el("strong", { text: name }),
        " has no pre-filled UReDI levels yet, so all 15 components are yours to score.",
      ]);
    }
    const names = (list) =>
      el("ul", { class: "guide-na-list" }, list.map((c) =>
        el("li", {}, [el("span", { class: "guide-comp-code", text: code(c.k) }), c.name, filled[c.k] !== undefined ? ` (level ${filled[c.k]})` : ""])
      ));
    return el("div", {}, [
      el("p", {}, [
        "For ",
        el("strong", { text: name }),
        `, the metadata and web research pre-filled ${done.length} of the ${components.length} components:`,
      ]),
      names(done),
      open.length
        ? el("p", { text: `The other ${open.length} ${open.length === 1 ? "is" : "are"} yours to score:` })
        : el("p", { text: "Every component has a level; check each against what you know." }),
      open.length ? names(open) : null,
      el("p", { class: "guide-small", text: "These are the pre-filled levels. Levels you have changed on the Calculator tab show there." }),
    ]);
  }

  // ------------------------------------------------------------------- wiring
  function links() {
    const id = new URLSearchParams(window.location.search).get("dataset");
    document.querySelectorAll("#urediGuidePanel .guide-rstar-link").forEach((a) => {
      a.setAttribute("href", "../rstar-guide.html" + (id ? `?dataset=${encodeURIComponent(id)}` : ""));
    });
    document.querySelectorAll("#urediGuidePanel [data-guide-tab]").forEach((a) => {
      const params = new URLSearchParams(window.location.search);
      params.delete("tab");
      a.setAttribute("href", "?" + params);
      a.addEventListener("click", (event) => {
        if (!window.UrediTabs || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.UrediTabs.show(a.getAttribute("data-guide-tab"));
      });
    });
  }

  function init() {
    if (!page()) return; // the page script no longer has the definitions
    fill("guideUrediDims", dimsPart());
    fill("guideUrediDemo", demoPart());
    fill("guideUrediExamples", examplesPart());
    fill("guideUrediDataset", datasetPart());
    links();
    // prefill.js sets <html data-prefill> when it has finished; dataset-box.js fills the header's name.
    new MutationObserver(() => fill("guideUrediDataset", datasetPart())).observe(root, {
      attributes: true,
      attributeFilter: ["data-prefill", "data-dataset-box"],
    });
    root.setAttribute("data-guide", "ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
