/* The R* Guide (rstar-guide.html; the user, 2026-12-14). The page's text is in the HTML; this fills in the parts made
   from the framework, so they always match the forms:
   - the triage tiers and the evidence marks (app.js's own triageLegend() and evidenceLegend());
   - the four categories in the formula's order, each with its weight, definition and statements with their points
     (rstar-data.js, from the definition files and how_to_score_rstar.md);
   - the formula, written from the weights, and the "Try it" example: four raw totals in, R* and its tier out;
   - the chosen dataset's starting scores from the web research (the data-score of each subcategory's div).
   app.js calls window.RstarGuide.render(ctx) on every render (a new dataset, the page shown again), so each part is
   replaced, not added to. The example keeps its slider values across renders. */
(function () {
  "use strict";

  // An everyday precipitation example for each category: an illustration, not a claim about any one dataset.
  const EXAMPLES = {
    D: "A gauge dataset served only from one agency's servers, by a program whose budget was cut this year.",
    P: "A gridded analysis that only its lead scientist knows how to rebuild, with no written processing steps.",
    RRS: "An archive that keeps copies at two sites and checks them regularly: it scores well here, which lowers R*.",
    DIRS: "A merged satellite and gauge product that needs a satellite past its design life, or a station network losing its funding.",
  };

  // The example's starting raw totals, 0 to 100 (kept across renders).
  const demo = { D: 50, P: 50, RRS: 50, DIRS: 50 };

  const pct = (w) => Math.round(w * 100);
  const fixed = (w) => w.toFixed(2);
  const round1 = (n) => Math.round(n * 10) / 10;
  const show = (n) => (Number.isInteger(round1(n)) ? String(round1(n)) : round1(n).toFixed(1));

  function render(ctx) {
    const { el, categories } = ctx;
    fill("guideTiers", ctx.triageLegend());
    fill("guideMarks", ctx.evidenceLegend());
    fill("guideCategories", el("div", { class: "guide-cat-grid" }, categories.map((c) => categoryCard(ctx, c))));
    const formula = document.getElementById("guideFormula");
    if (formula) formula.textContent = formulaText(categories);
    fill("guideDemo", demoBox(ctx));
    fill("guideDataset", datasetPart(ctx));
    // The links that open a page on the chosen dataset, and the UReDI Guide on it.
    document.querySelectorAll("[data-guide-page]").forEach((a) => {
      a.setAttribute("href", ctx.withDataset(a.getAttribute("data-guide-page")));
    });
    document.querySelectorAll(".guide-uredi-link").forEach((a) => {
      a.setAttribute("href", `uredi/index.html?dataset=${encodeURIComponent(ctx.dataset.id)}&tab=guide`);
    });
  }

  function fill(id, node) {
    const box = document.getElementById(id);
    if (box) box.replaceChildren(node);
  }

  // "R* = 0.40·D + 0.30·P + 0.20·(100 − RRS) + 0.10·DIRS", from the weights.
  function formulaText(categories) {
    return (
      "R* = " +
      categories
        .map((c) => `${fixed(c.weight)}·${c.prefix === "RRS" ? "(100 − RRS)" : c.prefix}`)
        .join(" + ")
    );
  }

  function categoryCard(ctx, cat) {
    const { el } = ctx;
    const firstSentence = (cat.definition || "").split(/(?<=\.)\s/)[0];
    return el("article", { class: `guide-cat guide-cat-${cat.prefix.toLowerCase()}`, "aria-labelledby": `guide-cat-${cat.prefix}` }, [
      el("h3", { id: `guide-cat-${cat.prefix}` }, [
        el("span", { class: "guide-cat-prefix", text: cat.prefix }),
        " ",
        cat.title,
      ]),
      el("p", { class: "guide-cat-weight" }, [
        el("span", { class: "guide-weight", text: `${pct(cat.weight)}% of R*` }),
        cat.prefix === "RRS" ? el("span", { class: "guide-weight-note", text: "scored as 100 − RRS raw total" }) : null,
      ]),
      el("p", { class: "guide-cat-def", text: firstSentence }),
      el("p", { class: "guide-cat-example" }, [el("strong", { text: "For example: " }), EXAMPLES[cat.prefix] || ""]),
      el("table", { class: "guide-table guide-subs" }, [
        el("caption", { class: "sr-only", text: `${cat.title} statements and their points` }),
        el("thead", {}, el("tr", {}, [
          el("th", { scope: "col", text: "Statement" }),
          el("th", { scope: "col", class: "num", text: "Points" }),
        ])),
        el("tbody", {}, cat.subcategories.map((s) =>
          el("tr", {}, [
            el("td", {}, [el("a", { href: ctx.withDataset(`${cat.page}#${s.id}`), text: s.id }), ` ${s.title}`]),
            el("td", { class: "num", text: String(s.points) }),
          ])
        )),
        el("tfoot", {}, el("tr", {}, [
          el("th", { scope: "row", text: "All true" }),
          el("td", { class: "num", text: String(cat.subcategories.reduce((n, s) => n + (s.points || 0), 0)) }),
        ])),
      ]),
    ]);
  }

  // ------------------------------------------------------------------ Try it
  function demoBox(ctx) {
    const { el, categories } = ctx;
    const result = el("p", { class: "guide-demo-result", "aria-live": "polite" });
    const bar = el("div", { class: "guide-bar", "aria-hidden": "true" });
    const rows = categories.map((c) => {
      const id = `guide-demo-${c.prefix.toLowerCase()}`;
      const out = el("output", { class: "guide-demo-value", for: id });
      const adds = el("span", { class: "guide-demo-adds" });
      const input = el("input", {
        type: "range", id, min: "0", max: "100", step: "5", value: String(demo[c.prefix]),
        "aria-describedby": `${id}-adds`,
      });
      adds.id = `${id}-adds`;
      input.addEventListener("input", () => {
        demo[c.prefix] = Number(input.value);
        update();
      });
      return {
        cat: c, input, out, adds,
        row: el("div", { class: "guide-demo-row" }, [
          el("label", { for: id }, [
            el("span", { class: `guide-swatch guide-cat-${c.prefix.toLowerCase()}`, "aria-hidden": "true" }),
            `${c.title} (${c.prefix}) raw total`,
          ]),
          input,
          out,
          adds,
        ]),
      };
    });

    function update() {
      let rstar = 0;
      const parts = [];
      rows.forEach(({ cat, input, out, adds }) => {
        const raw = Number(input.value);
        const used = cat.prefix === "RRS" ? 100 - raw : raw;
        const add = cat.weight * used;
        rstar += add;
        parts.push({ cat, add });
        out.textContent = String(raw);
        adds.textContent =
          cat.prefix === "RRS"
            ? `adds ${fixed(cat.weight)} × (100 − ${raw}) = ${show(add)}`
            : `adds ${fixed(cat.weight)} × ${raw} = ${show(add)}`;
      });
      bar.replaceChildren(
        ...parts.map(({ cat, add }) =>
          el("span", { class: `guide-bar-part guide-cat-${cat.prefix.toLowerCase()}`, style: `width:${add}%` })
        )
      );
      const tier = ctx.tierFor(rstar);
      result.replaceChildren(
        el("span", { class: "guide-demo-rstar" }, ["R* = ", el("strong", { text: show(rstar) })]),
        " ",
        el("span", { class: `calc-tier-badge ${tier.cls}`, text: `${tier.icon} ${tier.label}` })
      );
    }
    update();

    return el("fieldset", { class: "guide-demo-box" }, [
      el("legend", { text: "Try it: change the category totals" }),
      el("p", {
        class: "guide-demo-intro",
        text: "Move a slider to see how much each category adds to R*. On a real form the totals come from the statements you score.",
      }),
      ...rows.map((r) => r.row),
      el("div", { class: "guide-bar-wrap" }, [bar, el("span", { class: "guide-bar-scale", "aria-hidden": "true", text: "0 — 100" })]),
      result,
    ]);
  }

  // ------------------------------------------------------- the chosen dataset
  // The research's starting score of each statement: its div's data-score ("35", "0" or "NA").
  function startingScore(ctx, cat, sub) {
    const html = ((ctx.dataset.categorizations || {})[cat.key] || {})[sub.id];
    if (!html) return null;
    const tpl = document.createElement("template");
    tpl.innerHTML = html; // our own generated HTML from rstar-pipeline/output/categories/, not user input
    const div = tpl.content.querySelector("[data-score]");
    return div ? div.getAttribute("data-score") : null;
  }

  function datasetPart(ctx) {
    const { el, dataset, categories } = ctx;
    const name = dataset.name || dataset.id;
    if (!dataset.categorizations) {
      return el("div", {}, [
        el("p", {}, [
          el("strong", { text: name }),
          dataset.research
            ? " has web research that isn't sorted into the statements yet, so there is no evidence to read here: every score is yours to set."
            : " has no web research yet, so there is no evidence to read: every score is yours to set.",
        ]),
        el("p", { text: "Choose another dataset with “Change dataset” at the top of the page to see one with evidence." }),
      ]);
    }
    let points = 0;
    let zero = 0;
    const na = [];
    categories.forEach((cat) =>
      cat.subcategories.forEach((sub) => {
        const s = startingScore(ctx, cat, sub);
        if (s === null || s === "NA") na.push({ cat, sub });
        else if (Number(s) > 0) points += 1;
        else zero += 1;
      })
    );
    const total = points + zero + na.length;
    return el("div", {}, [
      el("p", {}, [
        "For ",
        el("strong", { text: name }),
        `, the web research decided ${points + zero} of the ${total} statements: ${points} true (its points) `,
        `and ${zero} false (0). `,
        na.length
          ? `The other ${na.length} ${na.length === 1 ? "is" : "are"} NA and wait for you:`
          : "None is NA, so R* already has a value; check the scores against what you know.",
      ]),
      na.length
        ? el("ul", { class: "guide-na-list" }, categories
            .map((cat) => ({ cat, subs: na.filter((n) => n.cat === cat) }))
            .filter((g) => g.subs.length)
            .map((g) =>
              el("li", {}, [
                el("span", { class: "guide-na-cat", text: `${g.cat.title}: ` }),
                ...g.subs.flatMap((n, i) => [
                  i ? ", " : "",
                  el("a", { href: ctx.withDataset(`${g.cat.page}#${n.sub.id}`), title: n.sub.title, text: n.sub.id }),
                ]),
              ])
            ))
        : null,
      el("p", { class: "guide-dataset-actions" }, [
        el("a", { class: "btn guide-btn", href: ctx.withDataset("scores.html"), text: `Open ${name} in the R* Scoring App` }),
      ]),
      el("p", { class: "guide-small", text: "These are the research's starting scores. Scores you have already changed in this browser show on the R* Scoring App." }),
    ]);
  }

  window.RstarGuide = { render };
})();
