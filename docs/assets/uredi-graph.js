/* UReDI graph: one dataset's saved UReDI form as a tree (G4 of notes/view-scores-graphs-plan.md, decisions G-4,
   G-17 and G-18; drawn in graph.js's way, SVG by hand, and with graph.css's node and line classes).

   Priority sits in the centre in its tier's colour (View Scores' tier tags), joined to U, RD* and I* (the UReDI
   page's colours for its three dimensions, in the formula's order: U top left, RD* top right, I* below). RD* has
   two branches, Rs (two-thirds of RD) and RDc (one-third), and RDc has ETC, SC and PC; I*'s ten parts fan out below
   it, SAS nearly level with it on the left to Q on the right (the user, 2026-12-10). U is scored directly.
   Line widths: a part's line is its level × 1.4 (5 → 7 px); Rs's and RDc's what each adds to RD × 2; U's, RD*'s and
   I*'s their level × 2 (5 → 10 px). A part not scored yet, and an RD* or I* that can't be worked out, is a black node
   on a dashed line, as NA on the R* graph. U, RD* and I* show their name (the star a superscript, as on the UReDI
   Calculator) and level, with "contributes to raw score" beside them; Priority shows its score, with the raw score
   (U × RD* × I*) worked out and the Priority formula beside it. Above the graph: "Priority = 48 (High)" on its
   tier's colour; in the panel's top right, the Priority formula in an outlined box (as the R* graph's); under the
   graph, the formulas with this form's values put in, the key, and "The graph as a table" (G-21, G-22).

   view-scores-graph.js calls window.UREDI_GRAPH.render({ row, name, main, nodeHref(key), nodeOpens(key) }) with a
   row of GET /api/scorers/{id}/scores (its parts and RDc, backend M20). The UReDI page's Graph tab (uredi/graph-tab.js)
   calls it with a row built from the form as it is now, and levelLabel "Level" for the tooltips. key: a part ("U", "Rs", ..., "I_int", "Q"),
   "RDc", "RD*" or "I*". Every number is worked out from the parts with the UReDI page's formulas (computeMetrics()
   in app/uredi/index.html); the tier is the one the form saved. */
(function () {
  "use strict";

  const SVGNS = "http://www.w3.org/2000/svg";

  // Names as the UReDI page gives them.
  const NAMES = {
    U: "Urgency of Loss", Rs: "Structural Uniqueness", ETC: "Expertise Cost", SC: "Storage Cost", PC: "Processing Cost",
    SAS: "Scientific & Academic Usage", PCS: "Public Sector Usage", PRS: "Private Sector Usage",
    TL: "Temporal Length", TR: "Temporal Resolution", SE: "Spatial Extent", SR: "Spatial Resolution",
    I_int: "Integration into Systems", D: "Downstream Dependencies", Q: "Data Quality",
    RDc: "Reconstruction cost", "RD*": "Recoverability Difficulty", "I*": "Importance",
  };
  const RDC_PARTS = ["ETC", "SC", "PC"];
  const I_PARTS = ["SAS", "PCS", "PRS", "TL", "TR", "SE", "SR", "I_int", "D", "Q"];
  const ALL = ["U", "Rs", ...RDC_PARTS, ...I_PARTS];
  // View Scores' tiers (view-scores-table.js): the saved name, and the bands for a form saved without one.
  const TIERS = [
    { min: 65, name: "Critical", saved: "Critical Priority", cls: "ug-tier-crit", range: "65–100" },
    { min: 40, name: "High", saved: "High Priority", cls: "ug-tier-high", range: "40–64" },
    { min: 20, name: "Moderate", saved: "Moderate Priority", cls: "ug-tier-mod", range: "20–39" },
    { min: 0, name: "Low", saved: "Low Priority", cls: "ug-tier-low", range: "0–19" },
  ];

  // Where things sit (degrees, 0 = right, clockwise).
  const CENTER = { x: 0, y: 0, r: 60 };
  const DIM_DIST = 190;
  const DIM_R = 46;
  const PART_R = 27;
  const DIMS = {
    U: { angle: -150, color: "--uredi-u", title: "Urgency" },
    "RD*": { angle: -30, color: "--uredi-rd", title: "Recoverability Difficulty" },
    "I*": { angle: 90, color: "--uredi-i", title: "Importance" },
  };
  const RD_BRANCH = { dist: 150, turn: 32 }; // Rs 32° before RD*'s direction, RDc 32° after
  const RDC_FAN = { dist: 125, spread: 34 };
  // I*'s ten parts: SAS and Q 83° either side of straight down, nearly level with I*, the rest evenly between
  // (the user, 2026-12-10: ±76° at 205 in the sketch first).
  const I_FAN = { dist: 225, spread: 18.5 };
  const PAD = 14;

  const partWidth = (v) => (v == null ? 1.5 : v * 1.4);
  const dimWidth = (v) => (v == null ? 1.5 : v * 2);
  const addsWidth = (v) => (v == null ? 1.5 : v * 2);

  let tableOpen = false; // kept when the graph is drawn again
  // The graph's width in px after "Zoom in" or "Zoom out", or null to fit the panel, as graph.js's (kept when the
  // graph is drawn again).
  const ZOOM_STEP = 1.25;
  const ZOOM_MIN = 300;
  const ZOOM_MAX = 1900;
  let zoomWidth = null;

  const f2 = (v) => String(Math.round(v * 100) / 100);
  const polar = (p, dist, deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: p.x + dist * Math.cos(a), y: p.y + dist * Math.sin(a) };
  };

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

  // Text with "RD*" and "I*" written as the UReDI Calculator writes them, the star a superscript.
  function starred(text) {
    return text.split(/(\*)/).filter((x) => x !== "").map((x) => (x === "*" ? el("sup", { text: "*" }) : x));
  }

  // The UReDI page's formulas, from the parts (null where a part isn't scored).
  function metrics(parts) {
    const p = (k) => (parts[k] === undefined ? null : parts[k]);
    const has = (keys) => keys.every((k) => p(k) != null);
    const RDc = has(RDC_PARTS) ? (p("ETC") + p("SC") + p("PC")) / 3 : null;
    const RD = p("Rs") != null && RDc != null ? (2 / 3) * p("Rs") + (1 / 3) * RDc : null;
    const RDs = RD == null ? null : Math.round(RD);
    const I = has(I_PARTS) ? I_PARTS.reduce((a, k) => a + p(k), 0) : null;
    const Is = I == null ? null : Math.round(I / 10);
    const U = p("U");
    const product = U != null && RDs != null && Is != null ? U * RDs * Is : null;
    const priority = product == null ? null : Math.round((product / 125) * 100);
    const missing = ALL.filter((k) => p(k) == null);
    return { p, RDc, RD, RDs, I, Is, U, product, priority, missing, scored: ALL.length - missing.length };
  }

  function render(ctx) {
    const { row, name, main } = ctx;
    const m = metrics(row.parts || {});
    const p = m.p;
    const hrefFor = ctx.nodeHref || (() => null);
    const opensFor = ctx.nodeOpens || (() => "");
    // The tooltips' "Saved level: 3 of 5" (View Scores); the UReDI Graph tab, drawing the form as it is now, passes
    // "Level" (S2 of notes/uredi-scoring-tabs-plan.md).
    const levelLabel = ctx.levelLabel || "Saved level";
    // ctx.show.intro: the R* graph page's intro (ctx.lede, then ctx.introExtra, a node, above the Priority line) beside
    // a tier box; ctx.show.zoom: its Zoom in / Zoom out / Fit. The UReDI Graph tab passes both (decision T-12 of
    // notes/uredi-scoring-tabs-plan.md); View Scores neither.
    const show = Object.assign({ intro: false, zoom: false }, ctx.show);
    const tier = m.priority == null ? null
      : TIERS.find((t) => t.saved === row.priority_tier || t.name === row.priority_tier) || TIERS.find((t) => m.priority >= t.min);

    const edges = s("g", { class: "g-edges", "aria-hidden": "true" });
    const nodes = s("g", { class: "g-nodes" });
    const labels = s("g", { "aria-hidden": "true" });
    const bounds = { minX: -CENTER.r, maxX: CENTER.r, minY: -CENTER.r, maxY: CENTER.r };
    const grow = (q, r) => {
      bounds.minX = Math.min(bounds.minX, q.x - r);
      bounds.maxX = Math.max(bounds.maxX, q.x + r);
      bounds.minY = Math.min(bounds.minY, q.y - r);
      bounds.maxY = Math.max(bounds.maxY, q.y + r);
    };
    const tip = el("div", { class: "g-tip", "aria-hidden": "true", hidden: true });
    const tableRows = [];

    function showTip(a, lines) {
      tip.replaceChildren(...lines.filter(Boolean).map(([t, cls]) => el(cls === "strong" ? "strong" : "span", { text: t })));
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
    const hideTip = () => (tip.hidden = true);

    // A name ending in "*" (RD*, I*) gets the star as a superscript, as the UReDI Calculator writes it (the user,
    // 2026-12-10): a smaller "*" raised with dy (Firefox ignores baseline-shift).
    function circleText(q, lines, na, gap) {
      lines = lines.filter(([t]) => t !== "");
      const top = q.y - ((lines.length - 1) * gap) / 2;
      return lines.map(([t, cls], i) => {
        const star = t.length > 1 && t.endsWith("*");
        const text = s("text", { x: q.x, y: top + i * gap, class: `${cls}${na ? " on-na" : ""}`, "text-anchor": "middle", "dominant-baseline": "central", text: star ? t.slice(0, -1) : t });
        if (star) text.append(s("tspan", { class: "ug-star", dy: "-0.4em", text: "*" }));
        return text;
      });
    }

    // A node: a link to the UReDI Scoring page's Calculator tab at its part (G-18; ctx.nodeHref), with its details in a
    // tooltip on hover or focus.
    function nodeLink(key, label, tipLines, children) {
      const href = hrefFor(key);
      const opens = opensFor(key, NAMES[key]);
      const a = href
        ? s("a", { href, class: "g-node", "aria-label": `${label}${opens ? " " + opens : ""}` }, children)
        : s("g", { class: "g-node", tabindex: "0", role: "img", "aria-label": label }, children);
      a.addEventListener("mouseenter", () => showTip(a, tipLines));
      a.addEventListener("focus", () => showTip(a, tipLines));
      a.addEventListener("mouseleave", hideTip);
      a.addEventListener("blur", hideTip);
      return a;
    }

    const line = (group, from, to, key, w, na) =>
      group.append(s("line", { x1: from.x, y1: from.y, x2: to.x, y2: to.y, class: `g-edge${na ? " na" : ""}`, "stroke-width": f2(w), "data-edge": key }));

    // A scored part: its level; not scored: a black node with "—".
    function partNode(key, at, parent, eg, ng, joins, tipExtra) {
      const v = p(key);
      const na = v == null;
      grow(at, PART_R + 3);
      line(eg, at, parent, key, partWidth(v), na);
      ng.append(nodeLink(
        key,
        `${key} ${NAMES[key]}: ${na ? "not scored." : `level ${v} of 5.`}`,
        [[`${key} ${NAMES[key]}`, "strong"], [na ? "Not scored yet" : `${levelLabel}: ${v} of 5`], tipExtra ? [tipExtra] : null],
        [
          s("circle", { cx: at.x, cy: at.y, r: PART_R, class: `g-circle sub${na ? " na" : ""}` }),
          ...circleText(at, [[key, "g-id"], [na ? "—" : String(v), "g-val"]], na, 16),
        ]
      ));
      tableRows.push([key, NAMES[key], joins, na ? "Not scored" : String(v)]);
    }

    function dimGroups(key) {
      const style = `--c: var(${DIMS[key].color})`;
      const eg = s("g", { style });
      const ng = s("g", { style });
      edges.append(eg);
      nodes.append(ng);
      return [eg, ng];
    }

    // A note beside a node, outside it (the user, 2026-12-10): lines of 12px text, anchored at (x, y) for the first
    // line. The drawing grows to hold it (its width guessed from the letters: about 6.6px each).
    function note(x, y, lines, anchor) {
      lines.forEach((t, i) => {
        labels.append(s("text", { x, y: y + i * 16, class: "ug-note", "text-anchor": anchor, "dominant-baseline": "central", text: t }));
        const w = t.length * 6.6;
        const left = anchor === "end" ? x - w : x;
        grow({ x: left + w / 2, y: y + i * 16 }, 0);
        bounds.minX = Math.min(bounds.minX, left);
        bounds.maxX = Math.max(bounds.maxX, left + w);
        bounds.minY = Math.min(bounds.minY, y + i * 16 - 9);
        bounds.maxY = Math.max(bounds.maxY, y + i * 16 + 9);
      });
    }

    // U, RD* and I*: the name and level inside (the user, 2026-12-10: no long name such as "Urgency"), and outside it
    // "contributes to raw score", since the Priority multiplies the three (raw score = U × RD* × I*) and none of them
    // adds a fixed amount as an R* category does. note: where that note goes, { x, y, anchor }.
    function dimNode(key, at, value, label, tipLines, na, where) {
      grow(at, DIM_R + 3);
      note(where.x, where.y, ["contributes to", "raw score"], where.anchor);
      return nodeLink(key, label, tipLines, [
        s("circle", { cx: at.x, cy: at.y, r: DIM_R, class: `g-circle cat${na ? " na" : ""}` }),
        ...circleText(at, [[key, "g-id big"], [na ? "—" : String(value), "g-val big"]], na, 22),
      ]);
    }

    // ---------- U: scored directly
    {
      const at = polar(CENTER, DIM_DIST, DIMS.U.angle);
      const [eg, ng] = dimGroups("U");
      const na = m.U == null;
      line(eg, at, CENTER, "U", dimWidth(m.U), na);
      // Its note on its right, between it and RD*'s, above the line to Priority.
      ng.append(dimNode("U", at, m.U,
        `U ${NAMES.U}: ${na ? "not scored." : `level ${m.U} of 5, contributes to the raw score.`}`,
        [[`U ${NAMES.U}`, "strong"], [na ? "Not scored yet" : `${levelLabel}: ${m.U} of 5`], ["Scored directly; contributes to the raw score (U × RD* × I*)"]],
        na, { x: at.x + DIM_R + 8, y: at.y - 8, anchor: "start" }));
      tableRows.push(["U", NAMES.U, "Priority", na ? "Not scored" : String(m.U)]);
    }

    // ---------- RD*: Rs (2/3) and RDc (1/3), with ETC, SC and PC under RDc
    {
      const d = DIMS["RD*"];
      const at = polar(CENTER, DIM_DIST, d.angle);
      const [eg, ng] = dimGroups("RD*");
      const na = m.RDs == null;
      line(eg, at, CENTER, "RD*", dimWidth(m.RDs), na);

      const rsAt = polar(at, RD_BRANCH.dist, d.angle - RD_BRANCH.turn);
      const rdcAt = polar(at, RD_BRANCH.dist, d.angle + RD_BRANCH.turn);
      const rs = p("Rs");
      const rsAdds = rs == null ? null : (2 / 3) * rs;
      grow(rsAt, PART_R + 3);
      line(eg, rsAt, at, "Rs", addsWidth(rsAdds), rs == null);
      ng.append(nodeLink(
        "Rs",
        `Rs ${NAMES.Rs}: ${rs == null ? "not scored." : `level ${rs} of 5, two-thirds of RD, adds ${f2(rsAdds)}.`}`,
        [[`Rs ${NAMES.Rs}`, "strong"], [rs == null ? "Not scored yet" : `${levelLabel}: ${rs} of 5`],
          [rs == null ? "Weighs two-thirds of RD" : `Weighs two-thirds of RD: adds ${f2(rsAdds)}`]],
        [
          s("circle", { cx: rsAt.x, cy: rsAt.y, r: PART_R, class: `g-circle sub${rs == null ? " na" : ""}` }),
          ...circleText(rsAt, [["Rs", "g-id"], [rs == null ? "—" : String(rs), "g-val"]], rs == null, 16),
        ]
      ));
      tableRows.push(["Rs", NAMES.Rs, "RD* (× 2/3)", rs == null ? "Not scored" : String(rs)]);

      const rdcAdds = m.RDc == null ? null : m.RDc / 3;
      const rdcNA = m.RDc == null;
      line(eg, rdcAt, at, "RDc", addsWidth(rdcAdds), rdcNA);
      RDC_PARTS.forEach((k, i) =>
        partNode(k, polar(rdcAt, RDC_FAN.dist, d.angle + RD_BRANCH.turn + (i - 1) * RDC_FAN.spread), rdcAt, eg, ng, "RDc",
          "One of RDc's three parts (RDc is their average)"));
      grow(rdcAt, PART_R + 6);
      ng.append(nodeLink(
        "RDc",
        `RDc ${NAMES.RDc}: ${rdcNA ? "not worked out yet." : `${f2(m.RDc)}, the average of ETC, SC and PC; one-third of RD, adds ${f2(rdcAdds)}.`}`,
        [[`RDc ${NAMES.RDc}`, "strong"],
          [rdcNA ? "Needs ETC, SC and PC" : `${f2(m.RDc)}: the average of ETC ${p("ETC")}, SC ${p("SC")} and PC ${p("PC")}`],
          [rdcNA ? "Weighs one-third of RD" : `Weighs one-third of RD: adds ${f2(rdcAdds)}`]],
        [
          s("circle", { cx: rdcAt.x, cy: rdcAt.y, r: PART_R + 3, class: `g-circle sub${rdcNA ? " na" : ""}` }),
          ...circleText(rdcAt, [["RDc", "g-id"], [rdcNA ? "—" : f2(m.RDc), "g-val"]], rdcNA, 16),
        ]
      ));
      tableRows.push(["RDc", `${NAMES.RDc}, the average of ETC, SC and PC`, "RD* (× 1/3)", rdcNA ? "Not worked out" : f2(m.RDc)]);

      // The weights beside the two branches.
      const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const m1 = mid(rsAt, at);
      const m2 = mid(rdcAt, at);
      labels.append(
        s("text", { x: m1.x - 14, y: m1.y - 4, class: "ug-weight", "text-anchor": "end", text: "× 2/3" }),
        s("text", { x: m2.x + 2, y: m2.y + 16, class: "ug-weight", "text-anchor": "start", text: "× 1/3" })
      );

      // Its note on its left, between it and U's.
      ng.append(dimNode("RD*", at, m.RDs,
        `RD* ${NAMES["RD*"]}: ${na ? "not worked out yet." : `${m.RDs} (RD ${f2(m.RD)}), contributes to the raw score.`}`,
        [[`RD* ${NAMES["RD*"]}`, "strong"],
          [na ? `Needs ${["Rs", ...RDC_PARTS].filter((k) => p(k) == null).join(", ")}` : `RD = ${f2(m.RD)}, rounded to ${m.RDs}`],
          ["RD = (2/3) × Rs + (1/3) × RDc; contributes to the raw score"]],
        na, { x: at.x - DIM_R - 8, y: at.y - 8, anchor: "end" }));
      tableRows.push(["RD*", `${NAMES["RD*"]}, RD rounded`, "Priority", na ? "Not worked out" : `${m.RDs} (RD ${f2(m.RD)})`]);
    }

    // ---------- I*: the ten parts, fanned below
    {
      const d = DIMS["I*"];
      const at = polar(CENTER, DIM_DIST, d.angle);
      const [eg, ng] = dimGroups("I*");
      const na = m.Is == null;
      line(eg, at, CENTER, "I*", dimWidth(m.Is), na);
      // Left to right: from 173° (SAS) round the bottom to 7° (Q).
      I_PARTS.forEach((k, i) =>
        partNode(k, polar(at, I_FAN.dist, d.angle - (i - (I_PARTS.length - 1) / 2) * I_FAN.spread), at, eg, ng, "I*",
          "One of I*'s ten parts (I is their sum, of 50)"));
      const done = I_PARTS.filter((k) => p(k) != null).length;
      // Its note above it on the right, beside the line up to Priority.
      ng.append(dimNode("I*", at, m.Is,
        `I* ${NAMES["I*"]}: ${na ? `not worked out yet, ${done} of 10 parts scored.` : `${m.Is} (I ${m.I} of 50), contributes to the raw score.`}`,
        [[`I* ${NAMES["I*"]}`, "strong"],
          [na ? `${done} of 10 parts scored; I* needs all ten` : `I = ${m.I} of 50, ÷ 10 rounded to ${m.Is}`],
          ["Contributes to the raw score (U × RD* × I*)"]],
        na, { x: at.x + 10, y: at.y - DIM_R - 34, anchor: "start" }));
      tableRows.push(["I*", `${NAMES["I*"]}, I ÷ 10 rounded`, "Priority", na ? `Not scored (${done} of 10 parts)` : `${m.Is} (I ${m.I} of 50)`]);
    }

    // ---------- Priority in the centre, its score inside (not a link: the line above the graph says the same), and
    // on its right, below the line to RD*, the raw score worked out and the Priority formula (the user, 2026-12-10).
    const incomplete = m.priority == null;
    const q = (v) => (v == null ? "?" : String(v));
    nodes.append(s("g", { class: `ug-priority ${incomplete ? "incomplete" : tier.cls}`, "aria-hidden": "true" }, [
      s("circle", { cx: CENTER.x, cy: CENTER.y, r: CENTER.r, class: "g-circle center" }),
      ...circleText(CENTER, incomplete
        ? [["Priority", "g-id"], ["Incomplete", "g-small"], [`${m.scored}/15`, "g-val"]]
        : [["Priority", "g-id"], [String(m.priority), "g-val bigger"]], false, 22),
    ]));
    note(CENTER.x + CENTER.r + 10, CENTER.y + 6, [
      m.product == null ? `Raw score = ${q(m.U)} × ${q(m.RDs)} × ${q(m.Is)} (incomplete)` : `Raw score = ${m.U} × ${m.RDs} × ${m.Is} = ${m.product}`,
      "Priority = round(((Raw score) / 125) × 100)",
    ], "start");

    const vb = [bounds.minX - PAD, bounds.minY - PAD, bounds.maxX - bounds.minX + 2 * PAD, bounds.maxY - bounds.minY + 2 * PAD]
      .map((x) => Math.round(x)).join(" ");
    const svg = s("svg", {
      viewBox: vb,
      class: "g-svg ug-svg",
      role: "group",
      "aria-labelledby": "ug-caption",
      "aria-describedby": "ug-summary ug-summary-note",
    }, [edges, labels, nodes]);

    // ---------- around it
    // Priority above the graph, on its tier's colour (navy while incomplete), as the R* graph's "R* = 83.5" line.
    const summary = el("p", { class: `graph-summary ug-summary${incomplete ? "" : " " + tier.cls}`, id: "ug-summary" },
      incomplete
        ? [el("strong", { text: "Priority: incomplete" })]
        : [el("strong", { text: `Priority = ${m.priority}` }), ` (${tier.name})`]);
    const summaryNote = el("p", { class: "graph-summary-note", id: "ug-summary-note", text: incomplete
      ? `${m.scored} of 15 parts scored; still to score: ${m.missing.join(", ")}.`
      : "All 15 parts scored." });
    // The formula alone in an outlined box at the panel's top right, as on the R* graph (the user, 2026-12-10), with
    // the UReDI Calculator's own brackets: m.priority = Math.round((m.rawProduct / 125) * 100).
    const formula = el("div", { class: "graph-controls ug-controls" }, [
      el("p", { class: "graph-formula ug-formula" }, starred("Priority = round(((U × RD* × I*) / 125) × 100)")),
    ]);
    // Under the graph, the formulas of the table's blue box with this form's values put in, one per line, in three
    // groups (RD, I, the Priority; the user, 2026-12-10). A part not scored yet is "?".
    const missingI = I_PARTS.filter((k) => p(k) == null);
    const rdcText = m.RDc == null ? "?" : f2(m.RDc);
    const rdText = m.RD == null ? "?" : f2(m.RD);
    const workLines = [
      [`RDc = (${RDC_PARTS.map((k) => q(p(k))).join(" + ")}) / 3${m.RDc == null ? "" : ` = ${rdcText}`}`, false],
      [`RD = (2/3) × ${q(p("Rs"))} + (1/3) × ${rdcText}${m.RD == null ? "" : ` = ${rdText}`}`, false],
      [`RD* = round(${rdText})${m.RDs == null ? "" : ` = ${m.RDs}`}`, false],
      [`I = ${I_PARTS.map((k) => q(p(k))).join(" + ")}${m.I == null ? ` (${missingI.join(", ")} not scored yet)` : ` = ${m.I}`}`, true],
      [`I* = round(${q(m.I)} / 10)${m.Is == null ? "" : ` = ${m.Is}`}`, false],
      [`Raw score = ${q(m.U)} × ${q(m.RDs)} × ${q(m.Is)}${m.product == null ? "" : ` = ${m.product}`}`, true],
      [`Priority = round(((${q(m.product)}) / 125) × 100)${m.priority == null ? ": incomplete" : ` = ${m.priority}`}`, false],
    ];
    const workings = el("div", { class: "ug-workings" }, workLines.map(([text, group]) =>
      el("p", { class: `ug-workings-line${group ? " ug-group" : ""}` }, starred(text))));

    const keyLine = (w, dashed) => {
      const mark = el("span", { class: "g-key-mark", "aria-hidden": "true" });
      const k = s("svg", { viewBox: "0 0 36 14", width: "36", height: "14" });
      k.innerHTML = `<line x1="2" y1="7" x2="34" y2="7" class="k-line${dashed ? " na" : ""}" stroke-width="${w}"/>`;
      mark.append(k);
      return mark;
    };
    const legend = el("ul", { class: "graph-legend", "aria-label": "Graph key" }, [
      ...Object.entries(DIMS).map(([k, d]) =>
        el("li", { style: `--c: var(${d.color})` }, [el("span", { class: "g-key-dot", "aria-hidden": "true" }), el("span", {}, starred(`${k}: ${d.title}`))])),
      el("li", {}, [keyLine(7), "Part line: level × 1.4, so 5 is 7 px"]),
      el("li", {}, ["Rs and RDc lines: what each adds to RD × 2 (Rs weighs 2/3, RDc 1/3)"]),
      // One span per item: the key's items are flex rows with a gap, which would part "RD" from its "*".
      el("li", {}, el("span", {}, starred("U, RD* and I* lines: level × 2, so 5 is 10 px"))),
      el("li", {}, [keyLine(1.5, true), "Dashed line and black node: not scored yet"]),
      el("li", {}, ["Priority tiers (provisional): Critical 65–100, High 40–64, Moderate 20–39, Low 0–19"]),
    ]);

    // "Score" and "Max Points", as the R* graph's table (the user, 2026-12-10): every node's most is 5, the top
    // level (RDc, RD* and I* are averages or roundings of 1-5 levels).
    const MAX_LEVEL = 5;
    const table = el("table", { class: "score-table graph-table" }, [
      el("caption", { class: "sr-only", text: `UReDI graph for ${name} as a table` }),
      el("thead", {}, el("tr", {}, ["Node", "Name", "Joins", "Score", "Max Points"].map((t) => el("th", { scope: "col", text: t })))),
      el("tbody", {}, tableRows.map(([id, nm, joins, level]) =>
        el("tr", { class: ["U", "RD*", "I*"].includes(id) ? "is-cat" : null }, [
          el("th", { scope: "row" }, starred(id)),
          el("td", { text: nm }),
          el("td", { text: joins }),
          el("td", { text: level }),
          el("td", { text: String(MAX_LEVEL) }),
        ]))),
    ]);
    const tableBox = el("div", { class: "graph-table-box", id: "ug-table", role: "region", "aria-labelledby": "ug-table-btn", hidden: !tableOpen }, [
      el("p", { class: "score-intro", text: incomplete
        ? "Priority = round(((U × RD* × I*) / 125) × 100): incomplete until all 15 parts are scored."
        : `Priority = round(((U × RD* × I*) / 125) × 100) = ${m.priority}.` }),
      table,
    ]);
    const tableBtn = el("button", { class: "details-toggle", id: "ug-table-btn", type: "button", "aria-expanded": String(tableOpen), "aria-controls": "ug-table" });
    tableBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    tableBtn.append(el("span", { text: "The graph as a table" }));
    tableBtn.addEventListener("click", () => {
      tableOpen = tableBtn.getAttribute("aria-expanded") !== "true";
      tableBtn.setAttribute("aria-expanded", String(tableOpen));
      tableBox.hidden = !tableOpen;
    });

    // "Zoom in", "Zoom out" and "Fit", as graph.js's: zooming sets the drawing's width, and the frame scrolls when
    // it is wider than the panel; "Fit" goes back to the panel's width.
    const scrollHint = el("p", { class: "graph-scroll-hint", text: "Scroll sideways to see the whole graph.", hidden: true });
    const wrap = el("div", { class: "graph-wrap" }, [svg, tip]);
    const applyZoom = () => {
      svg.style.width = zoomWidth == null ? "" : `${zoomWidth}px`;
      svg.style.minWidth = zoomWidth == null ? "" : "0";
      svg.style.maxWidth = zoomWidth == null ? "" : "none";
      scrollHint.hidden = !(wrap.scrollWidth > wrap.clientWidth + 1);
    };
    let zoomGroup = null;
    if (show.zoom) {
      zoomGroup = el("div", { class: "rg-controls graph-zoom" }, [
        el("div", { class: "rg-zoom", role: "group", "aria-label": "Zoom" }, [
          el("button", { type: "button", "data-zoom": "in", text: "Zoom in" }),
          el("button", { type: "button", "data-zoom": "out", text: "Zoom out" }),
          el("button", { type: "button", "data-zoom": "fit", text: "Fit" }),
        ]),
      ]);
      zoomGroup.addEventListener("click", (event) => {
        const b = event.target.closest("button[data-zoom]");
        if (!b) return;
        hideTip();
        const now = svg.getBoundingClientRect().width;
        if (b.dataset.zoom === "in") zoomWidth = Math.min(ZOOM_MAX, Math.round(now * ZOOM_STEP));
        else if (b.dataset.zoom === "out") zoomWidth = Math.max(ZOOM_MIN, Math.round(now / ZOOM_STEP));
        else zoomWidth = null;
        applyZoom();
      });
      formula.append(el("div", { class: "graph-ev-control" }, [zoomGroup]));
    } else {
      zoomWidth = null;
    }

    // With the intro: the R* graph page's lede, the caller's line and the Priority line beside the tier box (the
    // colleague's tier bands, each on its tier's colour, T-15).
    const introBlock = show.intro
      ? el("div", { class: "graph-intro" }, [
          el("div", { class: "graph-intro-text" }, [
            ctx.lede ? el("p", { class: "lede", text: ctx.lede }) : null,
            ctx.introExtra || null,
            summary,
            summaryNote,
          ]),
          el("ul", { class: "graph-tiers ug-tiers", "aria-label": "UReDI tiers" }, TIERS.map((t) =>
            el("li", { class: t.cls }, [
              el("span", { class: "graph-tier-range", text: t.range }),
              el("span", { class: "graph-tier-label", text: t.name }),
            ]))),
        ])
      : el("div", { class: "graph-intro-text" }, [summary, summaryNote]);

    main.replaceChildren(
      introBlock,
      el("figure", { class: "graph-panel ug-panel" }, [
        el("figcaption", { id: "ug-caption", class: "sr-only", text: `UReDI graph for ${name}` }),
        formula,
        scrollHint,
        wrap,
        workings,
        legend,
      ]),
      el("div", { class: "score-actions" }, [tableBtn]),
      tableBox
    );
    applyZoom();
  }

  window.UREDI_GRAPH = { render, metrics };
})();
