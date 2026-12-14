/* R* score graph: a weighted network graph of one dataset's R* scores.
   A central R* node joins the four category nodes, and each category node joins its subcategory nodes.
   Line width carries the score; an NA score is a black node with a dashed line.
   app.js calls window.RSTAR_GRAPH.render(ctx) on graph.html and passes its helpers in ctx, with the R* Scoring App
   page's scores, chosen there and on the category pages (ctx.currentScores(), NA kept; the user, later on 2026-12-11:
   that morning the calculator's, NA counted as 0).
   Another page can draw a saved form's scores instead (G2 of notes/view-scores-graphs-plan.md): it passes
   ctx.scores (RSTAR_GRAPH.scoresFromSaved(DATA, row) turns a row of GET /api/scorers/{id}/scores into them) and
   ctx.show = { intro, evidence, zoom, links }, each false to leave out the page heading, lede and tier box; the
   evidence switch and nodes; the Zoom buttons; and the links to the category pages. Helpers it doesn't pass
   (el, isNA, triageTier, ...) get the defaults below, so such a page needs only DATA, dataset ({ name }), main
   (the element to fill) and scores. */
(function () {
  "use strict";

  const SVGNS = "http://www.w3.org/2000/svg";

  // Where each category sits around R* (degrees, 0 = right, clockwise) and its colour token in styles.css.
  // In the formula's order, D, P, RRS, DIRS, read left to right and top to bottom (the user, 2026-12-08: D top left,
  // P top right, RRS bottom left, DIRS bottom right; P top left and D top right before). People risk (blue) and
  // repository resilience (violet) stay opposite each other: those two are the only pair of the four colours that
  // is hard to tell apart side by side.
  const LAYOUT = {
    data_risk: { angle: -135, color: "--cat-d" },
    people_risk: { angle: -45, color: "--cat-p" },
    repo_resilience: { angle: 135, color: "--cat-rrs" },
    dep_infra_resilience: { angle: 45, color: "--cat-dirs" },
  };
  // The categories in the formula's order, for the legend and the table (the user, 2026-12-08).
  const FORMULA_ORDER = ["D", "P", "RRS", "DIRS"];
  // The triage tiers, in the box beside the intro (the user's wording, 2026-12-08; the calculator has the same).
  const TIERS = [
    { cls: "tier-high", range: "R* ≥ 70", icon: "🚨", label: "Mirror now",
      action: "Immediate multi-replica preservation; daily sync; 3+ geographic replicas" },
    { cls: "tier-mid", range: "R* 40–69", icon: "⚠️", label: "Stabilize & mirror",
      action: "Harden repository governance; weekly sync; engage backup curatorial partners" },
    { cls: "tier-low", range: "R* < 40", icon: "🕊️", label: "Monitor",
      action: "Metadata harvesting; monthly synchronization checks" },
  ];
  const inFormulaOrder = (cats) => FORMULA_ORDER.map((p) => cats.find((c) => c.prefix === p)).filter(Boolean);
  const CENTER = { x: 0, y: 0, r: 58 };
  const CAT_DIST = 190; // R* to a category node
  const CAT_R = 48;
  const SUB_DIST = 168; // category node to a subcategory node
  const SUB_R = 31;
  const SPREAD = 30; // degrees between neighbouring subcategory nodes
  const PAD = 14;

  // Line widths. A subcategory line is its score ÷ 5 (35 → 7 px, from the user's notes). A category line
  // is its weighted share of R* ÷ 4 (the user's choice, 2026-11-24): the most each can add is D 40 → 10 px,
  // P 30 → 7.5 px, RRS 20 → 5 px, DIRS 10 → 2.5 px. RRS's share is 0.20 × (100 − total). A 0 is a 1 px
  // line; NA is dashed.
  const SUB_STEP = 5;
  const CAT_STEP = 4;

  // Repository resilience subcategory lines are drawn with the risk each adds (points − score), so a resilient
  // repository is a thin line, matching how RRS enters R* as 100 − total. The RRS line to R* is its share of R*.
  // (The "Its score" choice was removed, user's choice 2026-11-28.)
  let tableOpen = false; // kept when the page re-renders
  // The graph's width in px after "Zoom in" or "Zoom out", or null to fit the panel (CSS: 551-750px). Kept when
  // the page re-renders, as on the Dataset graph tab (the user, 2026-12-08).
  let zoomWidth = null;
  // The graph page's own widest size (graph.css, body[data-page="graph"] .g-svg): zoomed past it, the graph needs the
  // room the evidence key has on its right.
  const ZOOM_KEY_ROOM = 675;
  const ZOOM_STEP = 1.25;
  const ZOOM_MIN = 300;
  const ZOOM_MAX = 1900;

  // Evidence nodes: one small node per evidence item, in a fan on the outer side of its subcategory node
  // (plan: notes/score-graph-evidence-nodes-plan.md). Off by default; "?evidence=on" in the URL turns it on.
  let showEvidence = new URLSearchParams(location.search).get("evidence") === "on";
  const EV_RINGS = [48, 61, 74, 87, 100]; // distance of each ring of dots from the subcategory node's centre
  const EV_GAP = 13; // space between neighbouring dots along a ring
  const EV_HALF_ARC = 40; // each ring covers ±40° around the direction away from the category node
  const EV_R = 5.5;
  const STANCE_ORDER = ["for", "against", "context"];

  // The evidence items in a subcategory's HTML, sorted for, against, context as on the cards.
  function evidenceItems(html) {
    if (!html) return [];
    const tpl = document.createElement("template");
    tpl.innerHTML = html; // our own generated HTML from rstar-pipeline/output/categories/, not user input
    const items = [...tpl.content.querySelectorAll("ul.evidence > li")].map((li, i) => {
      const stance = STANCE_ORDER.includes(li.dataset.stance) ? li.dataset.stance : "context";
      const confidence = li.dataset.confidence || "low";
      const copy = li.cloneNode(true);
      copy.querySelectorAll("span.confidence").forEach((x) => x.remove());
      return {
        i,
        stance,
        confidence,
        repository: li.dataset.repository || "",
        text: copy.textContent.replace(/\s+/g, " ").trim(),
        // Only high- and moderate-confidence "for" and "against" items set a score (how_to_score_rstar.md).
        sets: stance !== "context" && (confidence === "high" || confidence === "moderate"),
      };
    });
    return items.sort((a, b) => STANCE_ORDER.indexOf(a.stance) - STANCE_ORDER.indexOf(b.stance) || a.i - b.i);
  }

  function countEvidence(items) {
    const c = { n: items.length, for: 0, against: 0, context: 0, sets: 0 };
    items.forEach((e) => {
      c[e.stance] += 1;
      if (e.sets) c.sets += 1;
    });
    return c;
  }

  // "13: 2 for, 4 against, 7 context; 6 set the score"
  function evidenceWords(c) {
    if (!c.n) return "No evidence";
    return `${c.n}: ${c.for} for, ${c.against} against, ${c.context} context; ${c.sets} set${c.sets === 1 ? "s" : ""} the score`;
  }

  // Dot positions: fill the inner ring first; each ring's dots are centred on the outward direction.
  function fanPositions(center, outward, count) {
    const out = [];
    let left = count;
    for (const r of EV_RINGS) {
      if (left <= 0) break;
      const step = (EV_GAP / r) * (180 / Math.PI); // degrees between dots on this ring
      const fits = Math.floor((2 * EV_HALF_ARC) / step) + 1;
      const k = Math.min(fits, left);
      for (let j = 0; j < k; j++) out.push(polar(center.x, center.y, r, outward + (j - (k - 1) / 2) * step));
      left -= k;
    }
    return out;
  }

  function s(tag, attrs, children) {
    const node = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "text") node.textContent = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of [].concat(children || [])) if (c) node.append(c);
    return node;
  }

  const polar = (cx, cy, dist, deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + dist * Math.cos(a), y: cy + dist * Math.sin(a) };
  };

  const fmt = (v) => (typeof v === "number" ? String(Math.round(v * 10) / 10) : v);

  // ------------------------------------------------------------ defaults for a page without app.js
  const defaultIsNA = (v) => v === "NA" || v === null || v === undefined;

  function defaultEl(tag, attrs, children) {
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

  function withDefaults(ctx) {
    const el = ctx.el || defaultEl;
    const isNA = ctx.isNA || defaultIsNA;
    return Object.assign(
      {
        el,
        isNA,
        withDataset: (href) => href,
        subScore: () => null,
        basisText: () => "",
        subHtml: () => "",
        coverage: () => null,
        coverageText: () => "",
        datasetStrip: () => null,
        // As app.js's weightLabel(), triageTier() and scoreValue().
        weightLabel: (cat) => {
          if (cat.weight == null) return "";
          const pct = Math.round(cat.weight * 100) + "% of R*";
          return cat.key === "repo_resilience" ? pct + " (scored as 100 − total)" : pct;
        },
        triageTier: (r) => (isNA(r) ? null : r >= 70 ? "Mirror now" : r >= 40 ? "Stabilize and mirror" : "Monitor"),
        scoreValue: (v, extra) =>
          el("span", { class: `score-value ${isNA(v) ? "na" : "num"} ${extra || ""}`.trim(), text: isNA(v) ? "NA" : String(v) }),
        CHEVRON:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
          'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
      },
      ctx
    );
  }

  // A row of GET /api/scorers/{id}/scores (backend M20) as the scores render() draws: { rstar, groups:
  // { <category key>: { total, scored, of, max_points, rcs } }, subcategories: { <id>: points } }, "NA" for null.
  // A formal RCS score for RRS (rcs_formal) keeps no checklist, so its subcategories are NA and its total is the RCS
  // score (open question 1 of the plan decides how they are drawn).
  function scoresFromSaved(DATA, row) {
    const v = (x) => (x === null || x === undefined ? "NA" : x);
    const subcategories = {};
    const groups = {};
    for (const cat of DATA.categories) {
      const saved = (row.categories || {})[cat.prefix] || {};
      const byId = {};
      (saved.subcategories || []).forEach((sub) => (byId[sub.subcategory_id] = sub));
      const values = cat.subcategories.map((sub) => (subcategories[sub.id] = v(byId[sub.id] ? byId[sub.id].points : null)));
      groups[cat.key] = {
        total: v(saved.raw),
        scored: values.filter((x) => x !== "NA").length,
        of: values.length,
        max_points: cat.subcategories.reduce((a, sub) => a + (sub.points || 0), 0),
        rcs: Boolean(saved.rcs_formal),
      };
    }
    return { rstar: v(row.rstar), groups, subcategories };
  }

  function render(ctx, opts) {
    ctx = withDefaults(ctx);
    const { DATA, dataset, el, isNA, main } = ctx;
    // Given scores (a saved form's) or the ones chosen on the category pages.
    const saved = ctx.scores !== undefined;
    const show = Object.assign({ intro: true, evidence: true, zoom: true, links: true }, ctx.show);
    const evidenceOn = show.evidence && showEvidence;
    // Where a node links and what the link says it opens: a category page (at the subcategory's card) unless the
    // page passes ctx.nodeHref(cat, sub) and ctx.nodeOpens(cat, sub) (sub undefined for a category node).
    const hrefFor = (cat, sub) =>
      ctx.nodeHref ? ctx.nodeHref(cat, sub) : ctx.withDataset(sub ? `${cat.page}#${sub.id}` : cat.page);
    const opensFor = (cat, sub) =>
      ctx.nodeOpens ? ctx.nodeOpens(cat, sub) : sub ? `Opens its card on the ${cat.title} page.` : `Opens the ${cat.title} page.`;

    const intro = show.intro
      ? [
          el("h1", { text: "R* Score Graph" }),
          ctx.datasetStrip(), // the dataset box at the top of every R* page (the user, 2026-12-08)
        ]
      : [];

    const scores = saved ? ctx.scores : ctx.currentScores();
    if (!scores) {
      main.replaceChildren(
        ...intro,
        el("p", { class: "notice", text: `${dataset.name} has no categorization file yet, so it has no scores to graph.` })
      );
      if (show.intro) document.title = "R* Score Graph · R* Vulnerability Scoring";
      return;
    }

    const isRisk = (cat) => cat.key === "repo_resilience";
    // The value a line is drawn with: the score, or for RRS, the risk (max − score).
    const lineValue = (cat, value, max) => (isNA(value) ? "NA" : isRisk(cat) ? max - value : value);
    const width = (v, step) => (isNA(v) || v === 0 ? 1 : v / step);

    function contribution(cat, total) {
      if (isNA(total)) return "NA";
      return Math.round(cat.weight * (cat.key === "repo_resilience" ? 100 - total : total) * 10) / 10;
    }

    // ------------------------------------------------------------ the graph
    const edges = s("g", { class: "g-edges", "aria-hidden": "true" });
    // Evidence lines and dots sit between the score lines and the nodes. Screen readers skip them: the same
    // items are on the category pages, and the table gives the counts.
    const evidence = s("g", { class: "g-evidence", "aria-hidden": "true" });
    const nodes = s("g", { class: "g-nodes" });
    const evTotals = { n: 0, sets: 0 };
    const bounds = { minX: -CENTER.r, maxX: CENTER.r, minY: -CENTER.r, maxY: CENTER.r };
    const grow = (p, r) => {
      bounds.minX = Math.min(bounds.minX, p.x - r);
      bounds.maxX = Math.max(bounds.maxX, p.x + r);
      bounds.minY = Math.min(bounds.minY, p.y - r);
      bounds.maxY = Math.max(bounds.maxY, p.y + r);
    };

    const tip = el("div", { class: "g-tip", "aria-hidden": "true", hidden: true });

    // While a subcategory node is hovered or focused, its evidence nodes stay bright and the rest dim.
    function highlight(subId) {
      if (!evidenceOn) return;
      evidence.classList.toggle("has-active", Boolean(subId));
      evidence.querySelectorAll(".g-ev-group").forEach((g) => g.classList.toggle("is-active", g.dataset.sub === subId));
    }

    // A node: a link to its page, or with show.links false a focusable node that only shows its tooltip.
    // opens: what following the link does, said after the label.
    function nodeLink(href, label, tipLines, children, subId, opens) {
      const a = show.links
        ? s("a", { href, class: "g-node", "aria-label": `${label} ${opens}` }, children)
        : s("g", { class: "g-node", tabindex: "0", role: "img", "aria-label": label }, children);
      const onShow = () => {
        showTip(a, tipLines);
        if (subId) highlight(subId);
      };
      const onHide = () => {
        hideTip();
        if (subId) highlight(null);
      };
      a.addEventListener("mouseenter", onShow);
      a.addEventListener("focus", onShow);
      a.addEventListener("mouseleave", onHide);
      a.addEventListener("blur", onHide);
      return a;
    }

    const STANCE_WORDS = { for: "For", against: "Against", context: "Context" };

    // One evidence node: a green circle (for), a red diamond (against) or a small grey ring (context). Filled
    // when it sets the score; outline only when it doesn't (low confidence).
    function evidenceDot(p, e, sub, href) {
      const cls = `g-ev ${e.stance}${e.sets || e.stance === "context" ? "" : " hollow"}`;
      const d = EV_R + 1;
      const mark =
        e.stance === "against"
          ? s("polygon", { points: `${p.x},${p.y - d} ${p.x + d},${p.y} ${p.x},${p.y + d} ${p.x - d},${p.y}`, class: cls })
          : s("circle", { cx: p.x, cy: p.y, r: e.stance === "context" ? EV_R - 1.5 : EV_R, class: cls });
      const dot = s("g", { class: "g-ev-dot", "data-testid": "evidence-node", "data-sub": sub.id }, [
        s("circle", { cx: p.x, cy: p.y, r: EV_GAP / 2, class: "g-ev-hit" }),
        mark,
      ]);
      const short = e.text.length > 200 ? `${e.text.slice(0, 200).trimEnd()}…` : e.text;
      const lines = [
        [`${sub.id} evidence`, "strong"],
        [`${STANCE_WORDS[e.stance]} · ${e.confidence} confidence · ${e.sets ? "sets the score" : "doesn't set the score"}`],
        e.repository ? [`Repository: ${e.repository}`] : null,
        [short],
      ];
      dot.addEventListener("mouseenter", () => showTip(dot, lines));
      dot.addEventListener("mouseleave", hideTip);
      dot.addEventListener("click", () => {
        location.href = href;
      });
      return dot;
    }

    function circleText(p, lines, na, gap) {
      // lines: [[text, class], ...] stacked around the node centre, gap px apart (more room between them since
      // 2026-12-08, the user; 15 before).
      const top = p.y - ((lines.length - 1) * gap) / 2;
      return lines.map(([t, cls], i) =>
        s("text", { x: p.x, y: top + i * gap, class: `${cls}${na ? " on-na" : ""}`, "text-anchor": "middle", "dominant-baseline": "central", text: t })
      );
    }

    const tableRows = [];

    for (const cat of inFormulaOrder(DATA.categories)) {
      const lay = LAYOUT[cat.key] || { angle: 0, color: "--muted" };
      const g = scores.groups[cat.key];
      const cp = polar(CENTER.x, CENTER.y, CAT_DIST, lay.angle);
      const catEdges = s("g", { style: `--c: var(${lay.color})` });
      const catEvidence = s("g", { style: `--c: var(${lay.color})` });
      const catNodes = s("g", { style: `--c: var(${lay.color})` });
      const catCounts = { n: 0, for: 0, against: 0, context: 0, sets: 0 };
      edges.append(catEdges);
      evidence.append(catEvidence);
      nodes.append(catNodes);

      // Category → R*
      const catLine = contribution(cat, g.total); // its weighted share of R*
      catEdges.append(
        s("line", {
          x1: cp.x, y1: cp.y, x2: CENTER.x, y2: CENTER.y,
          class: `g-edge${isNA(catLine) ? " na" : ""}`,
          "stroke-width": width(catLine, CAT_STEP),
          "data-node": cat.prefix,
        })
      );

      // Subcategories fan out from the category, away from R*.
      const n = cat.subcategories.length;
      cat.subcategories.forEach((sub, i) => {
        const angle = lay.angle + (i - (n - 1) / 2) * SPREAD;
        const p = polar(cp.x, cp.y, SUB_DIST, angle);
        grow(p, SUB_R + 3);
        const v = scores.subcategories[sub.id];
        const lv = lineValue(cat, v, sub.points);
        // A formal RCS score for the category (a saved form, or the calculator's form): no checklist score here, drawn grey and marked
        // "formal RCS score", not as NA (G-12 of notes/view-scores-graphs-plan.md).
        const rcs = Boolean(g.rcs);
        const na = isNA(v) && !rcs;
        catEdges.append(
          s("line", { x1: p.x, y1: p.y, x2: cp.x, y2: cp.y, class: `g-edge${na ? " na" : ""}${rcs ? " rcs" : ""}`, "stroke-width": rcs ? 1.5 : width(lv, SUB_STEP), "data-node": sub.id })
        );
        const research = ctx.subScore(sub.id);
        const why = research ? ctx.basisText(research.basis, sub.id, sub.points) : "";
        const html = ctx.subHtml(cat.key, sub.id);
        const cov = ctx.coverage(html);
        const scoreWords = rcs ? "no score, RRS has a formal RCS score" : `score ${fmt(v)} of ${sub.points}`;
        const href = hrefFor(cat, sub);
        const items = evidenceItems(html);
        const counts = countEvidence(items);
        Object.keys(catCounts).forEach((k) => (catCounts[k] += counts[k]));
        evTotals.n += counts.n;
        evTotals.sets += counts.sets;

        // The drawing always makes room for the evidence dots, shown or not, so turning them on or off
        // doesn't move or resize the graph.
        const fan = items.length ? fanPositions(p, angle, items.length) : [];
        if (show.evidence) fan.forEach((q) => grow(q, EV_R + 2));
        if (evidenceOn && items.length) {
          const group = s("g", { class: "g-ev-group", "data-sub": sub.id });
          const lines = s("g", { class: "g-ev-lines" });
          const dots = s("g");
          fan.forEach((q, j) => {
            lines.append(s("line", { x1: q.x, y1: q.y, x2: p.x, y2: p.y, class: "g-ev-line" }));
            dots.append(evidenceDot(q, items[j], sub, href));
          });
          group.append(lines, dots);
          catEvidence.append(group);
        }

        const covText = counts.n ? "" : ctx.coverageText(cov);
        catNodes.append(
          nodeLink(
            href,
            `${sub.id} ${sub.title}: ${scoreWords}.`,
            [
              [`${sub.id} ${sub.title}`, "strong"],
              rcs
                ? ["Formal RCS score: RRS was scored as a whole, so there is no score here"]
                : [`${saved ? "Saved score" : "Your score"}: ${fmt(v)} of ${sub.points}`],
              isRisk(cat) && !na ? [`Risk drawn: ${fmt(lv)} (${sub.points} − ${fmt(v)})`] : null,
              why ? [`Web evidence: ${why}`] : null,
              counts.n ? [`Evidence items: ${evidenceWords(counts)}`] : covText ? [covText] : null,
            ],
            [
              s("circle", { cx: p.x, cy: p.y, r: SUB_R, class: `g-circle sub${na ? " na" : ""}${rcs ? " rcs" : ""}` }),
              ...(rcs
                ? circleText(p, [[sub.id, "g-id"], ["formal", "g-rcs-note"], ["RCS score", "g-rcs-note"]], false, 12)
                : circleText(p, [[sub.id, "g-id"], [fmt(v), "g-val"]], na, 17)),
            ],
            sub.id,
            opensFor(cat, sub)
          )
        );
        tableRows.push([sub.id, sub.title, cat.title, rcs ? "RCS" : fmt(v), String(sub.points), false, evidenceWords(counts)]);
      });

      // The category node, drawn after its subcategory lines so they end at its edge.
      grow(cp, CAT_R + 3);
      const na = isNA(g.total);
      const third = `adds ${fmt(catLine)}`;
      catNodes.append(
        nodeLink(
          hrefFor(cat),
          `${cat.title}: total ${fmt(g.total)} of ${g.max_points}, ${g.rcs ? "a formal RCS score" : `${g.scored} of ${g.of} subcategories scored`}, adds ${fmt(contribution(cat, g.total))} to R*.`,
          [
            [cat.title, "strong"],
            [`Total: ${fmt(g.total)} of ${g.max_points} · ${g.rcs ? "a formal RCS score" : `${g.scored} of ${g.of} subcategories scored`}`],
            [`${ctx.weightLabel(cat)} · adds ${fmt(contribution(cat, g.total))} to R*`],
            na ? ["The total is NA because a subcategory is NA."] : null,
          ],
          [
            s("circle", { cx: cp.x, cy: cp.y, r: CAT_R, class: `g-circle cat${na ? " na" : ""}` }),
            ...circleText(cp, [[cat.prefix, "g-id big"], [fmt(g.total), "g-val big"], [third, "g-small"]], na, 21),
          ],
          undefined,
          opensFor(cat)
        )
      );
      tableRows.push([cat.prefix, cat.title, "R*", fmt(g.total), String(g.max_points), true, evidenceWords(catCounts)]);
    }

    // R* in the middle (not a link: the summary above the graph says the same).
    const rNA = isNA(scores.rstar);
    // Black when R* is NA; once every subcategory has a score, red for R* ≥ 70, yellow for 40–69 and green below 40,
    // the triage tiers (the user, 2026-12-08; always red before).
    const rTier = rNA ? "" : scores.rstar >= 70 ? " tier-high" : scores.rstar >= 40 ? " tier-mid" : " tier-low";
    nodes.append(
      s("g", { class: `g-center${rNA ? "" : " scored"}${rTier}`, "aria-hidden": "true" }, [
        s("circle", { cx: CENTER.x, cy: CENTER.y, r: CENTER.r, class: `g-circle center${rNA ? " na" : ""}` }),
        ...circleText(CENTER, [["R*", "g-id bigger"], [fmt(scores.rstar), "g-val bigger"]], rNA, 26),
      ])
    );

    const vb = [bounds.minX - PAD, bounds.minY - PAD, bounds.maxX - bounds.minX + 2 * PAD, bounds.maxY - bounds.minY + 2 * PAD]
      .map((x) => Math.round(x))
      .join(" ");
    const graph = s(
      "svg",
      {
        viewBox: vb,
        class: "g-svg",
        role: "group",
        "aria-labelledby": "graph-caption",
        "aria-describedby": "graph-summary graph-summary-note",
      },
      [edges, evidence, nodes]
    );

    function showTip(a, lines) {
      tip.replaceChildren(
        ...lines.filter(Boolean).map(([t, cls]) => el(cls === "strong" ? "strong" : "span", { text: t }))
      );
      tip.hidden = false;
      const wrap = tip.parentElement.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      const tw = tip.offsetWidth;
      let left = r.left - wrap.left + r.width / 2 - tw / 2;
      left = Math.max(4, Math.min(left, wrap.width - tw - 4));
      let top = r.bottom - wrap.top + 6;
      if (top + tip.offsetHeight > wrap.height) top = r.top - wrap.top - tip.offsetHeight - 6;
      tip.style.left = `${left}px`;
      tip.style.top = `${Math.max(0, top)}px`;
    }
    function hideTip() {
      tip.hidden = true;
    }

    // ------------------------------------------------------------ around it
    // A formal RCS score's subcategories have no score but don't make anything NA.
    const counted = DATA.categories.filter((c) => !(scores.groups[c.key] || {}).rcs).flatMap((c) => c.subcategories);
    const anyRcs = DATA.categories.some((c) => (scores.groups[c.key] || {}).rcs);
    const naSubs = counted.filter((sub) => isNA(scores.subcategories[sub.id])).length;
    const allSubs = counted.length;
    const tier = ctx.triageTier(scores.rstar);
    const one = naSubs === 1;
    // R* in a box on the R* node's colour (navy while NA), and what it means as plain text under it (the user,
    // 2026-12-08: one coloured sentence before).
    // "R* = 59.5" in bold (the user, 2026-12-08: "R* is 59.5", the number alone bold, before).
    const summary = el("p", { class: `graph-summary${rTier}`, id: "graph-summary" }, [
      el("strong", { text: `R* = ${fmt(scores.rstar)}` }),
      !rNA && tier ? ` (triage: ${tier})` : "",
    ]);
    const summaryNote = el("p", {
      class: "graph-summary-note",
      id: "graph-summary-note",
      text: rNA
        ? `${naSubs} of ${allSubs} subcategories ${one ? "is" : "are"} NA, so ${one ? "its category" : "their categories"} ` +
          "and R* are NA too." + (saved ? "" : " Choose scores on the category pages to fill in the graph.")
        : counted.length < Object.keys(scores.subcategories).length
          ? "Every subcategory has a score, and RRS a formal RCS score."
          : "Every subcategory has a score.",
    });

    const modeField = el("p", { class: "graph-options" }, [
      el("span", { class: "graph-options-label", text: "Repository resilience subcategory lines show" }),
      el("span", { class: "graph-options-value", text: "The risk it adds (points − score)" }),
    ]);
    // The R* formula in a box on the right of the same row (the user, 2026-12-08), with the R* Vulnerability
    // Scoring page's smaller "×" signs (.formula-times).
    const formulaBox = el("p", { class: "graph-formula score-formula" }, (() => {
      const times = () => el("span", { class: "formula-times", text: "×" });
      return ["R* = 0.40", times(), "D + 0.30", times(), "P + 0.20", times(), "(100 − RRS) + 0.10", times(), "DIRS"];
    })());

    // "Zoom in", "Zoom out" and "Fit", as on the Metadata page's Dataset graph tab (the user, 2026-12-08). Zooming
    // sets the drawing's width; the frame scrolls when it is wider than the panel. "Fit" goes back to the panel's
    // width.
    // On a phone the graph fits the screen at first and after "Fit" (the user, 2026-12-08; .g-svg in styles.css);
    // the "Scroll sideways" hint shows only while a zoom makes it wider than its frame.
    const scrollHint = el("p", { class: "graph-scroll-hint", text: "Scroll sideways to see the whole graph.", hidden: true });
    const wrap = el("div", { class: "graph-wrap" }, [graph, tip]);
    const isZoomedPast = () => zoomWidth != null && zoomWidth > ZOOM_KEY_ROOM;
    const applyZoom = () => {
      graph.style.width = zoomWidth == null ? "" : `${zoomWidth}px`;
      graph.style.minWidth = zoomWidth == null ? "" : "0";
      graph.style.maxWidth = zoomWidth == null ? "" : "none";
      // Zoomed wider than the graph's own size, it would run under the evidence key: the key goes above it (graph.css).
      if (wrap.parentElement) wrap.parentElement.classList.toggle("is-zoomed", isZoomedPast());
      scrollHint.hidden = !(wrap.scrollWidth > wrap.clientWidth + 1);
    };
    const zoomGroup = el("div", { class: "rg-controls graph-zoom" }, [
      el("div", { class: "rg-zoom", role: "group", "aria-label": "Zoom" }, [
        el("button", { type: "button", "data-zoom": "in", text: "Zoom in" }),
        el("button", { type: "button", "data-zoom": "out", text: "Zoom out" }),
        el("button", { type: "button", "data-zoom": "fit", text: "Fit" }),
      ]),
    ]);
    zoomGroup.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-zoom]");
      if (!b) return;
      hideTip();
      const now = graph.getBoundingClientRect().width;
      if (b.dataset.zoom === "in") zoomWidth = Math.min(ZOOM_MAX, Math.round(now * ZOOM_STEP));
      else if (b.dataset.zoom === "out") zoomWidth = Math.max(ZOOM_MIN, Math.round(now / ZOOM_STEP));
      else zoomWidth = null;
      applyZoom();
    });
    applyZoom();

    // "Show evidence nodes": a switch (announced as on or off). Turning it on or off redraws the graph.
    // The message is the same whether the switch is on or off; while off, graph.css keeps its room (data-reserve,
    // hidden) so the graph doesn't move down when it is turned on (the user, 2026-12-11).
    const evText = `Showing ${evTotals.n} evidence item${evTotals.n === 1 ? "" : "s"}; ${evTotals.sets} set${evTotals.sets === 1 ? "s" : ""} a score.`;
    const evStatus = el("p", { class: "graph-ev-status", role: "status", "data-reserve": evText });
    const evMessage = evidenceOn ? evText : "";
    const evSwitch = el("button", { type: "button", role: "switch", id: "evidence-switch", class: "switch", "aria-checked": String(showEvidence) }, [
      el("span", { class: "switch-track", "aria-hidden": "true" }, el("span", { class: "switch-thumb" })),
      el("span", { text: "Show evidence nodes" }),
    ]);
    evSwitch.addEventListener("click", () => {
      showEvidence = !showEvidence;
      const url = new URL(location.href);
      if (showEvidence) url.searchParams.set("evidence", "on");
      else url.searchParams.delete("evidence");
      history.replaceState(null, "", url);
      render(ctx, { announce: true });
      const again = document.getElementById("evidence-switch");
      if (again) again.focus();
    });

    const swatch = (cls) =>
      el("span", { class: "g-key-mark", "aria-hidden": "true" }, [
        (() => {
          const k = s("svg", { viewBox: "0 0 36 14", width: "36", height: "14" });
          k.innerHTML = cls;
          return k;
        })(),
      ]);
    const legend = el("ul", { class: "graph-legend", "aria-label": "Graph key" }, [
      ...inFormulaOrder(DATA.categories).map((cat) =>
        el("li", { style: `--c: var(${(LAYOUT[cat.key] || {}).color || "--muted"})` }, [
          el("span", { class: "g-key-dot", "aria-hidden": "true" }),
          `${cat.prefix}: ${cat.title}`,
        ])
      ),
      el("li", {}, [swatch('<line x1="2" y1="7" x2="34" y2="7" class="k-line" stroke-width="7"/>'), "Thicker line: higher score. Subcategory line: score ÷ 5, so 35 is 7 px. Category line: what it adds to R* ÷ 4, so D's most, 40, is 10 px"]),
      el("li", {}, [swatch('<line x1="2" y1="7" x2="34" y2="7" class="k-line" stroke-width="1"/>'), "Thin line: score 0"]),
      el("li", {}, [swatch('<line x1="2" y1="7" x2="34" y2="7" class="k-line na" stroke-width="1.5"/>'), "Dashed line and black node: NA, a score still to decide"]),
      anyRcs
        ? el("li", {}, [swatch('<line x1="2" y1="7" x2="34" y2="7" class="k-line rcs" stroke-width="1.5"/>'), "Grey line and node: no checklist score, because the category was given a formal RCS score"])
        : null,
      el("li", {}, [el("span", { class: "g-key-dot rstar tier-high", "aria-hidden": "true" }), "Red R*: 70 or more"]),
      el("li", {}, [el("span", { class: "g-key-dot rstar tier-mid", "aria-hidden": "true" }), "Yellow R*: 40 to 69"]),
      el("li", {}, [el("span", { class: "g-key-dot rstar tier-low", "aria-hidden": "true" }), "Green R*: under 40 (R* has a colour once every subcategory has a score)"]),
    ]);

    // Each item's words in one span: rstar-sup.js makes the star in "R*" a <sup>, and as a loose flex item in the
    // row it took the row's gap on each side ("R * :"; the user, 2026-12-11).
    legend.querySelectorAll(":scope > li").forEach((li) => {
      [...li.childNodes].filter((n) => n.nodeType === 3).forEach((n) => n.replaceWith(el("span", { text: n.textContent })));
    });

    // The evidence nodes' key, in the graph's upper right in a narrow box, one item a line and left aligned (the user's
    // images, 2026-12-11; it ran on along the bottom key before). Each mark is as wide as it is.
    const evMark = (inner, w) => {
      const k = s("svg", { viewBox: `0 0 ${w} 14`, width: String(w), height: "14" });
      k.innerHTML = inner;
      return el("span", { class: "g-key-mark", "aria-hidden": "true" }, [k]);
    };
    // Built whenever the page has the evidence switch, and only hidden while it is off, so where it sits above the
    // graph (narrow screens, zoomed in) the graph keeps its place when it is switched (graph.css).
    const evKey = show.evidence
      ? el("ul", { class: `graph-ev-key${evidenceOn ? "" : " is-off"}`, "aria-label": "Evidence key" }, [
          el("li", {}, [evMark('<circle cx="7" cy="7" r="5" class="k-ev for"/>', 14), "Green circle: evidence “for” that sets the score"]),
          el("li", {}, [evMark('<polygon points="7,1 13,7 7,13 1,7" class="k-ev against"/>', 14), "Red diamond: evidence “against” that sets the score"]),
          el("li", {}, [evMark('<circle cx="6" cy="7" r="4.25" class="k-ev hollow for"/><polygon points="21,1.5 26.5,7 21,12.5 15.5,7" class="k-ev hollow against"/>', 28), "Outline only: low confidence, doesn't set the score"]),
          el("li", {}, [evMark('<circle cx="7" cy="7" r="3.5" class="k-ev context"/>', 14), "Small grey ring: context, doesn't set the score"]),
        ])
      : null;
    // The graph and its evidence key, in the room on the graph's right (graph.css: above the graph on a narrow
    // screen or zoomed in).
    // The key first: out of its corner (narrow screens, zoomed in) it sits above the graph.
    const stage = el("div", { class: `graph-stage${isZoomedPast() ? " is-zoomed" : ""}` }, [evKey, wrap]);

    const tableId = "graph-table";
    const table = el("table", { class: "score-table graph-table" }, [
      el("caption", { class: "sr-only", text: `R* score graph for ${dataset.name} as a table` }),
      el("thead", {}, el("tr", {}, ["Node", "Name", "Joins", "Score", "Max Points", show.evidence ? "Evidence" : null].filter(Boolean).map((h) => el("th", { scope: "col", text: h })))),
      el(
        "tbody",
        {},
        tableRows.map(([id, name, joins, score, pts, isCat, ev]) =>
          el("tr", { class: isCat ? "is-cat" : null }, [
            el("th", { scope: "row", text: id }),
            el("td", { text: name }),
            el("td", { text: joins }),
            el("td", {}, score === "RCS" ? "Formal RCS score" : ctx.scoreValue(score === "NA" ? "NA" : Number(score), "small")),
            el("td", { text: pts }),
            show.evidence ? el("td", { text: ev }) : null,
          ])
        )
      ),
    ]);
    const tableBox = el("div", { class: "graph-table-box", id: tableId, role: "region", "aria-labelledby": "graph-table-btn", hidden: !tableOpen }, [
      el("p", { class: "score-intro", text: `R* = ${fmt(scores.rstar)} (0.40 D + 0.30 P + 0.20 (100 − RRS) + 0.10 DIRS).` }),
      table,
    ]);
    const tableBtn = el("button", { class: "details-toggle", id: "graph-table-btn", type: "button", "aria-expanded": String(tableOpen), "aria-controls": tableId });
    tableBtn.innerHTML = ctx.CHEVRON;
    tableBtn.append(el("span", { text: "The graph as a table" }));
    tableBtn.addEventListener("click", () => {
      tableOpen = tableBtn.getAttribute("aria-expanded") !== "true";
      tableBtn.setAttribute("aria-expanded", String(tableOpen));
      tableBox.hidden = !tableOpen;
    });

    // Without the intro (a saved form's graph on another page): the summary alone, no lede or tier box.
    const introBlock = show.intro
      ? el("div", { class: "graph-intro" }, [
          // The intro text with the R* summary right under it, beside the triage box (the user, 2026-12-08: the
          // summary sat below the whole row, after the taller triage box).
          el("div", { class: "graph-intro-text" }, [el("p", {
            class: "lede",
            text:
              `A weighted network graph of ${dataset.name}'s R* scores. R* sits in the middle, joined to its four ` +
              "categories, and each category is joined to its subcategories. The scores are the ones on the R* " +
              "Scoring App page and its category pages (they start as the web evidence scores). Hover over or focus " +
              "a node for its details, and select it to open its page.",
          }), summary, summaryNote]),
          // The triage tiers in a box on the right (the user, 2026-12-08), in the R* node's colours.
          el("ul", { class: "graph-tiers", "aria-label": "Triage tiers" }, TIERS.map((t) =>
            el("li", { class: t.cls }, [
              el("span", { class: "graph-tier-range", text: t.range }),
              el("span", { class: "graph-tier-label" }, [el("span", { "aria-hidden": "true", text: `${t.icon} ` }), t.label]),
              el("span", { class: "graph-tier-action", text: t.action }),
            ])
          )),
        ])
      : el("div", { class: "graph-intro-text" }, [summary, summaryNote]);
    const evControls = [show.evidence ? evSwitch : null, show.evidence ? evStatus : null, show.zoom ? zoomGroup : null].filter(Boolean);

    main.replaceChildren(
      ...intro,
      introBlock,
      el("figure", { class: "graph-panel" }, [
        el("figcaption", { id: "graph-caption", class: "sr-only", text: `R* score graph for ${dataset.name}` }),
        el("div", { class: "graph-controls" }, [
          modeField,
          formulaBox,
          evControls.length ? el("div", { class: "graph-ev-control" }, evControls) : null,
        ]),
        scrollHint,
        stage,
        legend,
        evidenceOn
          ? el("p", {
              class: "graph-note",
              text:
                "Evidence nodes show the web research sorted into each subcategory. Your chosen score can differ " +
                "from what the evidence implies; select a node to read the evidence on its card.",
            })
          : null,
      ]),
      el("div", { class: "score-actions" }, [tableBtn]),
      tableBox
    );
    if (show.intro) document.title = "R* Score Graph · R* Vulnerability Scoring";
    // A status message is read out when its text changes after it is on the page, so set it a frame later
    // when the switch was just used; otherwise show it without announcing it again.
    if (opts && opts.announce) requestAnimationFrame(() => (evStatus.textContent = evMessage));
    else evStatus.textContent = evMessage;
  }

  window.RSTAR_GRAPH = { render, scoresFromSaved };
})();
