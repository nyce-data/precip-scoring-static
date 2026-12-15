/* R* categorization viewer: renders the landing page and the category pages
   from window.RSTAR_DATA (built by rstar-pipeline/processing/scripts/site-data/build_data.py). */
(function () {
  "use strict";

  const DATA = window.RSTAR_DATA;
  // The categories in the R* formula's order, D, P, RRS, DIRS (the user, 2026-12-08), for the header's page tabs and
  // the R* Vulnerability Scoring page's score boxes, score details and category cards. DATA.categories keeps the
  // build's order (the saved forms and frameworkVersion use it).
  const FORMULA_ORDER = ["D", "P", "RRS", "DIRS"];
  const formulaCategories = () => FORMULA_ORDER.map((p) => DATA.categories.find((c) => c.prefix === p)).filter(Boolean);
  const body = document.body;
  const main = document.getElementById("main");
  const header = document.getElementById("site-header");

  if (!DATA) {
    main.innerHTML =
      '<p class="notice">No data found. Run <code>python3 rstar-pipeline/processing/scripts/site-data/build_data.py</code> ' +
      "from the project folder, then reload this page.</p>";
    return;
  }

  // ------------------------------------------------------------ helpers
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of [].concat(children || [])) {
      if (c === null || c === undefined) continue;
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return node;
  }

  // First letter of each word capitalized, for the header tabs and page headings (user's choice, 2026-11-28).
  const titleCase = (text) => text.replace(/(^|[\s(\/-])(\p{Ll})/gu, (m, before, ch) => before + ch.toUpperCase());

  const params = new URLSearchParams(location.search);
  const categorized = DATA.datasets.filter((d) => d.categorizations);
  let dataset =
    DATA.datasets.find((d) => d.id === params.get("dataset")) || categorized[0] || DATA.datasets[0];

  // The dashboard's (index.html) search, filters and open cards. They ride along on every R* link, so the top
  // bar's "Dashboard" (assets/topnav.js) returns to it as it was. Same names as DASHBOARD_PARAMS in assets/dashboard/shared.js.
  const DASHBOARD_PARAMS = ["q", "category", "coverage", "sort", "open"];

  function dashboardParams() {
    const kept = new URLSearchParams();
    for (const k of DASHBOARD_PARAMS) if (params.get(k)) kept.set(k, params.get(k));
    return kept;
  }

  function withDataset(href) {
    const [path, hash] = href.split("#");
    const p = dashboardParams();
    p.set("dataset", dataset.id);
    return `${path}?${p}${hash ? "#" + hash : ""}`;
  }

  function weightLabel(cat) {
    if (cat.weight == null) return "";
    const pct = Math.round(cat.weight * 100) + "% of R*";
    return cat.key === "repo_resilience" ? pct + " (scored as 100 − total)" : pct;
  }

  // The category's share of R* as a small grey badge; for RRS the badge is only "20% of R*", with "scored as 100 −
  // RRS raw score" beside it in plain text (the user, 2026-12-08; "20% of R* (scored as 100 − total)" in the badge
  // before). The score graph keeps weightLabel().
  function weightBadge(cat) {
    if (cat.weight == null) return null;
    const pct = Math.round(cat.weight * 100) + "% of R*";
    return el("p", { class: "weight-line" }, [
      el("span", { class: "weight", text: pct }),
      cat.key === "repo_resilience" ? el("span", { class: "weight-note", text: "scored as 100 − RRS raw score" }) : null,
    ]);
  }

  function subHtml(catKey, subId) {
    const c = dataset.categorizations;
    if (!c || !c[catKey]) return null;
    return c[catKey][subId] ?? null;
  }

  // Count evidence items and gaps in a subcategory's HTML.
  function coverage(html) {
    if (html === null) return { status: "none", evidence: 0, gaps: 0 };
    const tpl = document.createElement("template");
    tpl.innerHTML = html;
    const evidence = tpl.content.querySelectorAll("ul.evidence > li").length;
    const gaps = tpl.content.querySelectorAll("ul.gaps > li").length;
    const status = evidence === 0 ? "empty" : evidence <= 3 ? "thin" : "filled";
    return { status, evidence, gaps };
  }

  // Each card's evidence counted with the score graph's key (the user's option A, 2026-12-09): high- or
  // moderate-confidence "for" (green circle) and "against" (red diamond) items, which set the score
  // (how_to_score_rstar.md); then, after a divider, low-confidence "for" and "against" (outlines) and context (small
  // grey ring), which don't. In place of "N evidence items · N gaps · Status" (the gaps and status are in the dropdown).
  function evidenceCounts(html) {
    const c = { forSets: 0, againstSets: 0, forLow: 0, againstLow: 0, context: 0, total: 0 };
    if (!html) return c;
    const tpl = document.createElement("template");
    tpl.innerHTML = html; // our own generated HTML from rstar-pipeline/output/categories/, not user input
    tpl.content.querySelectorAll("ul.evidence > li").forEach((li) => {
      c.total += 1;
      const sets = li.dataset.confidence === "high" || li.dataset.confidence === "moderate";
      if (li.dataset.stance === "for") c[sets ? "forSets" : "forLow"] += 1;
      else if (li.dataset.stance === "against") c[sets ? "againstSets" : "againstLow"] += 1;
      else c.context += 1;
    });
    return c;
  }

  // The marks, drawn as on the graph's key (assets/graph.js).
  const MARKS = {
    forSets: '<circle cx="7" cy="7" r="5" class="k-ev for"/>',
    againstSets: '<polygon points="7,1 13,7 7,13 1,7" class="k-ev against"/>',
    forLow: '<circle cx="7" cy="7" r="4.25" class="k-ev hollow for"/>',
    againstLow: '<polygon points="7,1.5 12.5,7 7,12.5 1.5,7" class="k-ev hollow against"/>',
    context: '<circle cx="7" cy="7" r="3.5" class="k-ev context"/>',
  };

  function evidenceCount(kind, n, label) {
    const mark = el("span", { class: "g-key-mark", "aria-hidden": "true" });
    mark.innerHTML = `<svg viewBox="0 0 14 14" width="14" height="14">${MARKS[kind]}</svg>`;
    return el("span", { class: "ev-count", title: label }, [mark, el("span", { text: String(n) })]);
  }

  // What the marks on the cards mean, as on the score graph's key (the user, 2026-12-09).
  function evidenceLegend() {
    const item = (marks, words) => {
      const mark = el("span", { class: "g-key-mark", "aria-hidden": "true" });
      mark.innerHTML = `<svg viewBox="0 0 ${14 * marks.length + 4 * (marks.length - 1)} 14" width="${14 * marks.length + 4 * (marks.length - 1)}" height="14">` +
        marks.map((m, i) => `<g transform="translate(${i * 18} 0)">${MARKS[m]}</g>`).join("") + "</svg>";
      return el("li", {}, [mark, words]);
    };
    return el("ul", { class: "graph-legend ev-legend", "aria-label": "Evidence key: the numbers on each card count each kind" }, [
      item(["forSets"], "Green circle: evidence “for” that sets the score"),
      item(["againstSets"], "Red diamond: evidence “against” that sets the score"),
      item(["forLow", "againstLow"], "Outline only: low confidence, doesn't set the score"),
      item(["context"], "Small grey ring: context, doesn't set the score"),
    ]);
  }

  // "● 3 ◆ 1 | ○ 1 ◇ 0 ∘ 2", each count's words as its tooltip and the whole line's for screen readers.
  function evidenceKey(html) {
    const c = evidenceCounts(html);
    if (!c.total) return el("p", { class: "coverage" }, [el("span", { class: "dot empty", "aria-hidden": "true" }), "No evidence found"]);
    const words =
      `Evidence that sets the score: ${c.forSets} for, ${c.againstSets} against. ` +
      `Doesn't set it: ${c.forLow} for and ${c.againstLow} against at low confidence, ${c.context} context.`;
    return el("p", { class: "ev-counts" }, [
      evidenceCount("forSets", c.forSets, "“For”, sets the score"),
      evidenceCount("againstSets", c.againstSets, "“Against”, sets the score"),
      el("span", { class: "ev-divider", "aria-hidden": "true" }),
      evidenceCount("forLow", c.forLow, "“For”, low confidence: doesn't set the score"),
      evidenceCount("againstLow", c.againstLow, "“Against”, low confidence: doesn't set the score"),
      evidenceCount("context", c.context, "Context: doesn't set the score"),
      el("span", { class: "sr-only", text: words }),
    ]);
  }

  function coverageText(cov) {
    if (cov.status === "none")
      return dataset.research ? "Not categorized yet for this dataset" : "No web research yet for this dataset";
    if (cov.status === "empty")
      return cov.gaps ? `No evidence found · ${cov.gaps} gap${cov.gaps === 1 ? "" : "s"}` : "No evidence found";
    const e = `${cov.evidence} evidence item${cov.evidence === 1 ? "" : "s"}`;
    return cov.gaps ? `${e} · ${cov.gaps} gap${cov.gaps === 1 ? "" : "s"}` : e;
  }

  // ------------------------------------------------------------- scores
  // Scores come from data-score on each subcategory's div (rstar-pipeline/input/framework/how_to_score_rstar.md);
  // build_data.py adds the group totals and R*. "NA" means a person has to decide.
  const STATUS_LABELS = {
    found: "Found",
    "searched-none-found": "Searched, none found",
    "not-public": "Not public",
    "not-searched": "Not searched",
  };
  // The score the web evidence implies, and why, for subcategory `id` (the user's wording, 2026-12-09).
  // "set to 35" uses the subcategory's full points.
  const BASIS_TEXT = {
    "for-only": (id, pts) =>
      `From the web research: High or moderate evidence for ${id} and no high or moderate evidence against it: ` +
      `initial score set to ${pts ?? "full points"}`,
    "against-only": (id) =>
      `From the web research: High or moderate evidence against ${id} and no high or moderate evidence for it: ` +
      "initial score set to 0",
    both: (id) => `From the web research: High or moderate evidence both for and against ${id}: initial score set to NA`,
    none: (id) => `From the web research: No high or moderate evidence for or against ${id}: initial score set to NA`,
  };

  function basisText(basis, id, points) {
    return BASIS_TEXT[basis] ? BASIS_TEXT[basis](id, points) : "";
  }

  function isNA(v) {
    return v === "NA" || v === null || v === undefined;
  }

  function scoreValue(v, extraClass) {
    return el("span", { class: `score-value ${isNA(v) ? "na" : "num"} ${extraClass || ""}`.trim(), text: isNA(v) ? "NA" : String(v) });
  }

  function subScore(subId) {
    return dataset.scores ? dataset.scores.subcategories[subId] : null;
  }

  function datasetInfo() {
    return (dataset.categorizations && dataset.categorizations.dataset) || null;
  }

  // ------------------------------------------------------ chosen scores
  // After reading the evidence, a person picks each subcategory's score: full points, 0 or NA.
  // Choices live in this browser's localStorage until they are saved to a file, in the shape
  // { "<dataset id>": { "P-1": 35, "P-2": 0, "P-3": "NA", ... } }. A subcategory with no choice
  // uses its research score.
  const STORE_KEY = "rstar-chosen-scores-v1";
  // Notes per subcategory: { "<dataset id>": { "P-1": "text", ... } }.
  const NOTES_KEY = "rstar-notes-v1";
  // Who is scoring: { name, email, role }. Remembered so a scorer types it once.
  const ASSESSOR_KEY = "rstar-assessor-v1";
  // The last save on the server per dataset: { "<dataset id>": { timestamp, filename, state, scorerId } }.
  // (Was "rstar-last-save-v1", which recorded downloads; a new key so old download records aren't shown as saves.)
  const SAVES_KEY = "rstar-last-server-save-v1";
  // This browser's scorer ID: { id: "7F3K-92QX" }. Sent with every save from both pages, so a new save replaces the
  // scorer's earlier one for that dataset and page. Says nothing about who the person is.
  const SCORER_KEY = "rstar-scorer-v1";
  // The R* Calculator's own fields (calculator.html, assets/calculator.js): which form, curator, RCS, justifications.
  const CALC_KEY = "rstar-calculator-v1";
  const STORAGE_KEYS = [STORE_KEY, NOTES_KEY, ASSESSOR_KEY, SAVES_KEY, SCORER_KEY, CALC_KEY];
  const memory = {}; // used when localStorage is unavailable (for example, some private windows)

  function readKey(key) {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return memory[key] || {};
    }
  }

  function writeKey(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* keep the in-memory copy */
    }
  }

  const readStore = () => readKey(STORE_KEY);
  const writeStore = (all) => writeKey(STORE_KEY, all);

  function datasetNotes() {
    return readKey(NOTES_KEY)[dataset.id] || {};
  }

  function setNote(subId, text) {
    const all = readKey(NOTES_KEY);
    const mine = { ...(all[dataset.id] || {}) };
    if (text.trim()) mine[subId] = text;
    else delete mine[subId];
    all[dataset.id] = mine;
    writeKey(NOTES_KEY, all);
  }

  function researchScore(subId) {
    const e = subScore(subId);
    return e ? e.score : "NA";
  }

  function scoreOptions(sub) {
    return [sub.points, 0, "NA"].filter((v, i, a) => v !== null && v !== undefined && a.indexOf(v) === i);
  }

  // Whether the person picked this subcategory's score (a stored choice that still fits), rather than leaving it at
  // the web evidence score. Saved as the supplement's "score_from" for each subcategory.
  function hasChoice(sub) {
    const choice = (readStore()[dataset.id] || {})[sub.id];
    return choice !== undefined && scoreOptions(sub).includes(choice);
  }

  function chosenScore(sub) {
    return hasChoice(sub) ? readStore()[dataset.id][sub.id] : researchScore(sub.id);
  }

  function setChoice(sub, value) {
    const all = readStore();
    all[dataset.id] = { ...(all[dataset.id] || {}), [sub.id]: value };
    writeStore(all);
  }

  // Clear the choices for these subcategories (one category, or all of them) so they use the web evidence scores.
  function clearChoices(subIds) {
    const all = readStore();
    const mine = { ...(all[dataset.id] || {}) };
    subIds.forEach((id) => delete mine[id]);
    if (Object.keys(mine).length) all[dataset.id] = mine;
    else delete all[dataset.id];
    writeStore(all);
  }

  function changedCount() {
    return DATA.categories
      .flatMap((c) => c.subcategories)
      .filter((s) => chosenScore(s) !== researchScore(s.id)).length;
  }

  // Group totals and R* from the chosen scores, the same way build_data.py works them out from the
  // research scores: a total is NA if any of its subcategories is NA, and R* is NA if any total is.
  function currentScores() {
    if (!dataset.scores) return null;
    const subs = {};
    const groups = {};
    for (const cat of DATA.categories) {
      const values = cat.subcategories.map((s) => (subs[s.id] = chosenScore(s)));
      const known = values.filter((v) => !isNA(v));
      groups[cat.key] = {
        total: known.length === values.length ? known.reduce((a, b) => a + b, 0) : "NA",
        scored: known.length,
        of: values.length,
        max_points: cat.subcategories.reduce((a, s) => a + (s.points || 0), 0),
      };
    }
    let rstar = "NA";
    if (DATA.categories.every((c) => !isNA(groups[c.key].total))) {
      const sum = DATA.categories.reduce((acc, c) => {
        const t = groups[c.key].total;
        return acc + c.weight * (c.key === "repo_resilience" ? 100 - t : t);
      }, 0);
      rstar = Math.round(sum * 10) / 10;
    }
    return { rstar, groups, subcategories: subs };
  }

  // What a category adds to R*: weight × raw total, or for repository resilience weight × (100 − raw total).
  // Rounded to one decimal, like R*. NA when the raw total is NA.
  function categoryContribution(cat, total) {
    if (isNA(total)) return "NA";
    return Math.round(cat.weight * (cat.key === "repo_resilience" ? 100 - total : total) * 10) / 10;
  }

  // A score box's "adds" line, on the R* Scoring App page and the R* Scoring Calculator: the weight times the raw score,
  // then the amount added in bold, "adds 0.4 × 30 = <strong>12</strong> to R*", and for RRS "adds 0.2 × (100 − 0) =
  // <strong>20</strong> to R*" (the user, 2026-12-11; "adds 12 to R*" before). "adds NA to R*" while the raw score is NA.
  // No " to R*" at the end since later that day, to make room (the user, 2026-12-11): "adds 0.4 × 30 = 12", "adds NA".
  function addsParts(cat, raw, contrib) {
    if (isNA(raw) || isNA(contrib)) return ["adds ", el("strong", { text: "NA" })];
    const times = cat.key === "repo_resilience" ? `(100 − ${raw})` : String(raw);
    return [`adds ${cat.weight} × ${times} = `, el("strong", { text: String(contrib) })];
  }

  function contributionRule(cat) {
    const w = cat.weight.toFixed(2);
    return cat.key === "repo_resilience" ? `${w} × (100 − raw total)` : `${w} × raw total`;
  }

  // ------------------------------------------------------- saved files
  // The form is exactly the colleague's R* form (rstar-pipeline/input/framework/assessment-form/example_rstar_json.json);
  // NA is saved as null. What the site adds (who scored, where each score came from, the web evidence scores) goes in
  // a supplement beside it (decisions 44 and 45 in notes/backend-save-milestones.md; notes/scoring-record-plan.md).
  const COMPONENT_ORDER = ["D", "P", "RRS", "DIRS"];
  // "Dataset experience" (in place of the Role list since 2026-12-10: decision 91, M24 in
  // notes/backend-save-milestones.md): its values, box and store are save-core.js's, shared by the three forms
  // (decision 94).
  const EXPERIENCE = window.RSTAR_SAVE_CORE.EXPERIENCE;

  function factorKey(title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  // Where a subcategory is in the form, as each supplement entry names it (decision 119, M33 in
  // notes/backend-save-milestones.md): {form_key: "no_documented_succession_plan",
  // form_path: "components.P.factors.no_documented_succession_plan"}.
  function formPlace(sub) {
    const cat = DATA.categories.find((c) => c.subcategories.some((s) => s.id === sub.id));
    const key = factorKey(sub.title);
    return { form_key: key, form_path: `components.${cat.prefix}.factors.${key}` };
  }

  function triageTier(rstar) {
    if (isNA(rstar)) return null;
    if (rstar >= 70) return "Mirror now";
    if (rstar >= 40) return "Stabilize and mirror";
    return "Monitor";
  }

  // The R* Scoring Calculator's triage tiers, shown on it and on the R* Vulnerability Scoring page (the user's layout,
  // 2026-12-10). "json" is the calculator's saved name; this page saves triageTier() above, as before.
  const TIERS = [
    {
      min: 70, cls: "tier-red", icon: "🚨", label: "Mirror now", json: "Mirror Now", range: "R* ≥ 70",
      short: "Immediate multi-replica preservation; daily sync; 3+ geographic replicas",
      action: "Immediate multi-replica preservation. Daily sync. 3+ geographic replicas. Do not wait for committee consensus.",
    },
    {
      min: 40, cls: "tier-amber", icon: "⚠️", label: "Stabilize & mirror", json: "Stabilize & Mirror", range: "R* 40–69",
      short: "Harden repository governance; weekly sync; engage backup curatorial partners",
      action: "Harden repository governance. Weekly sync. Engage backup curatorial partners. Document succession plan.",
    },
    {
      min: -Infinity, cls: "tier-green", icon: "🕊️", label: "Monitor", json: "Monitor", range: "R* < 40",
      short: "Metadata harvesting; monthly synchronization checks",
      action: "Metadata harvesting. Monthly synchronization checks. Reassess annually or upon significant changes.",
    },
  ];
  const tierFor = (r) => TIERS.find((t) => r >= t.min);

  function triageLegend() {
    return el("ul", { class: "triage-legend", "aria-label": "Triage tiers" },
      TIERS.map((t) =>
        el("li", { class: t.cls }, [
          el("span", { class: "triage-icon", "aria-hidden": "true", text: t.icon }),
          el("span", { class: "triage-label", text: t.label }),
          el("span", { class: "triage-range", text: t.range }),
          el("span", { class: "triage-action", text: t.short }),
        ])
      )
    );
  }

  // ------------------------------------------------------- the Dataset box
  // The calculator's "Dataset" box, on it and on the R* Vulnerability Scoring page (decision 90 in
  // notes/backend-save-milestones.md). The name is always the header's dataset (read only); the identifier and the
  // curator start from its metadata and can be edited (the identifier since 2026-12-15, decision 150), with the email,
  // which the metadata doesn't have. What is typed is kept per dataset in the calculator's store
  // (CALC_KEY → datasets[id].info), so both pages show and save the same.
  const INFO_FIELDS = [
    ["name", "Dataset name", "text", true],
    ["identifier", "Identifier", "text", false],
    ["curator", "Primary data curator", "text", false],
    ["curatorEmail", "Curator email", "email", false],
  ];

  function infoEdits() {
    return (((readKey(CALC_KEY).datasets || {})[dataset.id] || {}).info) || {};
  }

  // The metadata's identifier, else its DOI: what the box shows until something is typed in it.
  function metaIdentifier() {
    const m = dataset.meta || {};
    return m.identifier || m.doi || "";
  }

  function infoValues() {
    const m = dataset.meta || {};
    const edits = infoEdits();
    return {
      name: dataset.name,
      identifier: edits.identifier ?? metaIdentifier(),
      curator: edits.curator ?? (m.curator || ""),
      curatorEmail: edits.curatorEmail ?? "",
    };
  }

  function setInfo(key, value) {
    const s = readKey(CALC_KEY);
    s.datasets = s.datasets || {};
    const f = (s.datasets[dataset.id] = s.datasets[dataset.id] || {});
    f.info = { ...(f.info || {}), [key]: value };
    writeKey(CALC_KEY, s);
  }

  // onChange runs after each edit (the R* Vulnerability Scoring page updates its "Last saved" line).
  function infoSection(onChange) {
    const v = infoValues();
    const fields = INFO_FIELDS.map(([key, label, type, readOnly]) => {
      const id = `calc-${key}`;
      const input = el("input", { id, type, autocomplete: "off", readonly: readOnly });
      input.value = v[key];
      if (!readOnly)
        input.addEventListener("input", () => {
          setInfo(key, input.value);
          if (onChange) onChange();
        });
      return el("div", { class: "field" }, [el("label", { for: id, text: label }), input]);
    });
    return el("section", { class: "calc-box", "aria-labelledby": "calc-info-title" }, [
      el("h2", { id: "calc-info-title", text: "Dataset" }),
      el("p", {
        class: "score-intro",
        text: "The dataset picked on the dashboard. To score another one, choose it with “Dataset” at the top of the page.",
      }),
      el("div", { class: "save-fields" }, fields),
    ]);
  }

  // The curator and email as a saved form has them, and as this page compares them with a save.
  function curatorOf(calcForm) {
    const info = (calcForm || {}).info || {};
    return {
      curator: String(info.curator ?? ((dataset.meta || {}).curator || "")).trim(),
      email: String(info.curatorEmail ?? "").trim(),
    };
  }

  // The identifier the same way (decision 150).
  function identifierOf(calcForm) {
    const info = (calcForm || {}).info || {};
    return String(info.identifier ?? metaIdentifier()).trim();
  }

  const round2 = (x) => Math.round(x * 100) / 100;

  // The chosen scores and notes, to tell whether anything changed since the last save.
  // The curator and email count only once they differ from an untouched box (decision 90), so a browser that never
  // typed in them keeps the same state as before 2026-12-10 and its "Last saved" line is unchanged.
  function saveState() {
    const s = currentScores();
    const state = { scores: s ? s.subcategories : null, notes: datasetNotes() };
    const who = curatorOf({ info: infoEdits() });
    if (who.curator !== ((dataset.meta || {}).curator || "").trim() || who.email) state.curator = who;
    // The identifier likewise, once it differs from the metadata's (decision 150).
    const identifier = identifierOf({ info: infoEdits() });
    if (identifier !== metaIdentifier().trim()) state.identifier = identifier;
    return JSON.stringify(state);
  }

  function buildAssessment(now) {
    const s = currentScores();
    const notes = datasetNotes();
    const components = {};
    for (const prefix of COMPONENT_ORDER) {
      const cat = DATA.categories.find((c) => c.prefix === prefix);
      const total = s.groups[cat.key].total;
      const raw = isNA(total) ? null : total;
      const factors = {};
      for (const sub of cat.subcategories) {
        const v = s.subcategories[sub.id];
        factors[factorKey(sub.title)] = {
          condition: sub.title,
          present: isNA(v) ? null : v > 0,
          points: isNA(v) ? null : v,
          maxPoints: sub.points,
        };
      }
      components[prefix] = {
        label: cat.title,
        definition: cat.definition,
        rawScore: raw,
        weight: cat.weight,
        weightedContribution:
          raw === null ? null : round2(cat.weight * (cat.key === "repo_resilience" ? 100 - raw : raw)),
        scoringMethod: "",
        justification: cat.subcategories
          .filter((sub) => notes[sub.id] && notes[sub.id].trim())
          .map((sub) => `${sub.id}: ${notes[sub.id].trim()}`)
          .join("\n"),
        factors,
      };
    }
    // The Dataset box's identifier and curator (decisions 90 and 150; the metadata's identifier and curator, empty email,
    // before).
    const info = infoValues();
    return {
      assessmentTimestamp: now.toISOString(),
      dataset: { name: dataset.name, identifier: info.identifier.trim() },
      primaryDataCurator: { name: info.curator.trim(), email: info.curatorEmail.trim() },
      rStarCompositeScore: isNA(s.rstar) ? null : s.rstar,
      triageTier: triageTier(s.rstar),
      formula: DATA.form ? DATA.form.formula : "",
      components,
      framework: DATA.form ? DATA.form.framework : {},
    };
  }

  // The web evidence score of a subcategory, null for NA (the supplements' "prefilled_score").
  function evidenceScore(subId) {
    const v = researchScore(subId);
    return isNA(v) ? null : v;
  }

  // The R* Vulnerability Scoring page's supplement: who scored, and per subcategory its place in the form, where its
  // score came from and the web evidence score pre-filled (web_evidence_prefill: decisions 119 and 120, M33).
  function buildSupplement(assessor) {
    const prefill = {};
    for (const sub of DATA.categories.flatMap((c) => c.subcategories)) {
      prefill[sub.id] = {
        ...formPlace(sub),
        score_from: hasChoice(sub) ? "scorer" : "web_evidence",
        prefilled_score: evidenceScore(sub.id),
      };
    }
    return {
      scorer: {
        name: (assessor.name || "").trim(),
        email: (assessor.email || "").trim(),
        experience: EXPERIENCE.map(([v]) => v).filter((v) => (assessor.experience || []).includes(v)),
      },
      web_evidence_prefill: prefill,
    };
  }

  // Each form's name in file names (backend/rstar_api/storage.py FORM_NAMES).
  const FORM_NAMES = { app_score_page: "rstar-scoring-page", calculator: "rstar-calculator" };

  // 7F3K-92QX_ghcn-daily_rstar-scoring-page_20261215T100000Z.json (decisions 52 and 108: by person, dataset, form and
  // time; UTC, no colons, so the names work on Windows too).
  function downloadName(id, source, now) {
    const stamp = now.toISOString().replace(/\.\d+Z$/, "Z").replace(/[-:]/g, "");
    return `${id}_${dataset.id}_${FORM_NAMES[source]}_${stamp}.json`;
  }

  // The save logic both R* pages and the UReDI Calculator share (scorer ID, messages, the server calls, downloads) is
  // in assets/save-core.js, loaded before this file.
  const CORE = window.RSTAR_SAVE_CORE;
  const { downloadJson, downloadBlob, saveMessage, DOWNLOAD_MESSAGES } = CORE;
  const scorerId = CORE.scorerId;

  // "Your scorer ID": shown on both R* pages, read only (decision 116 in notes/backend-save-milestones.md): it can be
  // copied, to paste on View Scores elsewhere, but not typed into, so nobody saves under another person's ID by
  // mistake. check() returns this browser's ID (save-core.js makes one if the stored one isn't valid).
  // hintBelow puts the hint under the box (the R* Vulnerability Scoring page's narrow column, 2026-12-10).
  function scorerField({ hintBelow = false } = {}) {
    const input = el("input", {
      id: "scorer-id",
      type: "text",
      readonly: "",
      autocomplete: "off",
      spellcheck: "false",
      "aria-describedby": "scorer-id-hint",
    });
    input.value = scorerId();
    const copy = el("button", { class: "btn", type: "button", text: "Copy", "aria-label": "Copy scorer ID" });
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        copy.textContent = "Copied";
      } catch {
        input.select();
        copy.textContent = "Press Cmd+C or Ctrl+C";
      }
      setTimeout(() => (copy.textContent = "Copy"), 2000);
    });
    function check() {
      input.value = scorerId();
      return input.value;
    }
    const hint = el("p", {
      class: "field-hint",
      id: "scorer-id-hint",
      text:
        "Made by this browser to keep your saves together; it doesn't say who you are. Copy it to see your scores " +
        "on View Scores from another computer.",
    });
    const row = el("div", { class: "scorer-row" }, [input, copy]);
    const label = el("label", { for: "scorer-id", text: "Your scorer ID" });
    const node = el("div", { class: "field scorer-field" + (hintBelow ? " hint-below" : "") },
      hintBelow ? [label, row, hint] : [label, hint, row]);
    return { node, input, check };
  }

  // POST the form and its supplement to the backend (relative URL, so the site also works under a path such as /rstar/).
  function postSave(source, assessment, supplement, id) {
    return CORE.postEnvelope("", {
      source,
      datasetId: dataset.id,
      scorerId: id,
      frameworkVersion: DATA.frameworkVersion || "",
      assessment,
      supplement,
    });
  }

  const getMySaves = (id) => CORE.getMySaves("", id);

  // The Save, "Download score" and "Download all my scores" buttons and their messages, for the R* Score page and the
  // R* Calculator. opts: source; scorer (scorerField()); build(now) → the form; supplement(now) → what the site adds
  // beside it; confirm(action) →
  // Promise<boolean>, given the button pressed (the NA dialog, on the R* Score page); state() → this form without its time; readLast();
  // writeLast(record); note() → text added to the success message; onExport(now).
  function saveControls(opts) {
    const status = el("p", { class: "save-status", role: "status" });
    const error = el("p", { class: "save-error", role: "alert", hidden: true });
    const lastLine = el("p", { class: "save-last" });
    const saveBtn = el("button", { class: "btn primary", type: "button", text: "Save score" });
    const copyBtn = el("button", { class: "btn", type: "button", text: "Download score" });
    const mineBtn = el("button", { class: "btn", type: "button", text: "Download all my scores" });
    const note = () => (opts.note ? opts.note() : "");

    function say(text) {
      error.hidden = true;
      error.textContent = "";
      status.textContent = text;
    }
    function fail(text) {
      status.textContent = "";
      error.textContent = text;
      error.hidden = false;
    }
    function showLast() {
      const last = opts.readLast();
      lastLine.textContent = last
        ? `Last saved on the server ${formatTime(last.timestamp)}.` +
          (last.state !== opts.state() ? " You have changes since then." : "")
        : "Not saved yet from this browser.";
    }
    function idOrStop() {
      const id = opts.scorer.check();
      if (!id) {
        say("");
        opts.scorer.input.focus();
      }
      return id;
    }

    saveBtn.addEventListener("click", async () => {
      const id = idOrStop();
      if (!id) return;
      // Anything else the page needs before a save (the Dataset experience box, decision 93): ready() shows its own
      // error and moves focus there when it isn't.
      if (opts.ready && !opts.ready()) {
        say("");
        return;
      }
      if (!(await opts.confirm("save", saveBtn))) return;
      // The calculator sets its NA scores to 0 here (decision 42 in notes/backend-save-milestones.md); the text it
      // returns goes in the status line.
      const before = opts.beforeSave ? opts.beforeSave() : "";
      saveBtn.disabled = true;
      saveBtn.textContent = "Saving…";
      say("");
      const now = new Date();
      if (opts.onExport) opts.onExport(now);
      const result = await postSave(opts.source, opts.build(now), opts.supplement(now), id);
      saveBtn.disabled = false;
      saveBtn.textContent = "Save score";
      if (!result.ok) {
        fail(saveMessage(result) + before);
        return;
      }
      const d = result.data;
      opts.writeLast({ timestamp: d.receivedAt, filename: d.fileName, state: opts.state(), scorerId: id });
      showLast();
      say(
        `Saved on the server at ${formatTime(d.receivedAt)}.` +
          (d.replaced ? " It replaces your earlier save for this dataset." : "") +
          before +
          note()
      );
    });

    copyBtn.addEventListener("click", async () => {
      if (!(await opts.confirm("download", copyBtn))) return;
      const now = new Date();
      if (opts.onExport) opts.onExport(now);
      const id = opts.scorer.check();
      // One scoring record holding this form and its supplement (M16), so the supplement is never lost; the split
      // command gives the colleague's form back.
      const m = dataset.meta || {};
      const supplement = opts.supplement(now);
      const file = CORE.scoringRecord({
        source: opts.source,
        scorerId: id,
        datasetId: dataset.id,
        dataset: CORE.datasetBlock(dataset.name, m.identifier, m.curator),
        scorer: supplement.scorer, // the calculator's: experience only (decision 95)
        submission: { source: opts.source, dataset_id: dataset.id, scorer_id: id, framework_version: DATA.frameworkVersion || "" },
        form: opts.build(now),
        supplement,
        now,
      });
      const filename = downloadName(id, opts.source, now);
      downloadJson(file, filename);
      say(`Saved ${filename} to your downloads.` + note());
    });

    mineBtn.addEventListener("click", async () => {
      const id = idOrStop();
      if (!id) return;
      mineBtn.disabled = true;
      say("");
      const result = await getMySaves(id);
      mineBtn.disabled = false;
      if (result.ok) {
        downloadBlob(result.blob, result.filename);
        say(`Downloaded your saves (${result.filename}).`);
      } else if (result.code === "no_saves") {
        fail(`There are no saves on the server for scorer ID ${id} yet. Press Save score first.`);
      } else {
        fail(DOWNLOAD_MESSAGES[result.code] || DOWNLOAD_MESSAGES.server_error);
      }
    });

    showLast();
    return {
      nodes: [el("div", { class: "save-actions" }, [saveBtn, copyBtn, mineBtn]), lastLine, status, error],
      showLast,
    };
  }

  // Before saving or downloading with NA scores left (R* Score page only): which ones, and a choice to go back.
  // Resolves true to go ahead. Focus goes back to the button that opened it (Safari doesn't focus a clicked button).
  function naDialog(action, opener) {
    const all = DATA.categories.flatMap((c) => c.subcategories);
    const na = all.filter((sub) => isNA(chosenScore(sub)));
    if (!na.length) return Promise.resolve(true);
    return new Promise((resolve) => {
      const lists = DATA.categories.flatMap((cat) => {
        const subs = cat.subcategories.filter((sub) => na.includes(sub));
        if (!subs.length) return [];
        return [
          el("h3", { text: cat.title }),
          el(
            "ul",
            {},
            subs.map((sub) =>
              el("li", {}, [
                el("a", { href: withDataset(`${cat.page}#${sub.id}`), text: `${sub.id} ${sub.title}` }),
                ` — ${hasChoice(sub) ? "you chose NA" : "web evidence score, not changed"}`,
              ])
            )
          ),
        ];
      });
      const goOn = el("button", { class: "btn primary", type: "button", text: "Continue scoring" });
      const go = el("button", {
        class: "btn",
        type: "button",
        text: action === "save" ? "Save anyway" : "Download anyway",
      });
      const dialog = el("dialog", { class: "na-dialog", "aria-labelledby": "na-dialog-title", "aria-describedby": "na-dialog-desc" }, [
        el("h2", { id: "na-dialog-title", text: `${na.length} of ${all.length} subcategories are NA` }),
        el("p", {
          id: "na-dialog-desc",
          text:
            "NA scores are saved as null, and so is each category total with an NA, and R*. You can go back and " +
            `choose their scores, or ${action === "save" ? "save" : "download"} what you have: what you filled in ` +
            "is still useful for the group discussion.",
        }),
        el("details", { class: "na-list" }, [el("summary", { text: "Show which ones" }), ...lists]),
        el("div", { class: "dialog-actions" }, [goOn, go]),
      ]);
      goOn.addEventListener("click", () => dialog.close("continue"));
      go.addEventListener("click", () => dialog.close("go"));
      dialog.addEventListener(
        "close",
        () => {
          const ahead = dialog.returnValue === "go";
          dialog.remove();
          if (opener && opener.focus) opener.focus();
          resolve(ahead);
        },
        { once: true }
      );
      document.body.append(dialog);
      dialog.showModal();
      goOn.focus();
    });
  }

  function naCount() {
    const s = currentScores();
    return s ? Object.values(s.subcategories).filter(isNA).length : 0;
  }

  // ------------------------------------------------------------- header
  function renderHeader() {
    const current = body.dataset.category;
    // The R* Guide first (the user, 2026-12-14: a place for new users to start), then the calculator and the graph,
    // then the R* Vulnerability Scoring page and the categories in the formula's order (the user, 2026-12-11; the
    // graph and the calculator last before).
    const nav = el("nav", { class: "cat-nav menu-nav", id: "page-nav", "aria-label": "Pages" }, [
      el("a", {
        href: withDataset("rstar-guide.html"),
        "aria-current": body.dataset.page === "guide" ? "page" : null,
        text: "R* Guide",
      }),
      el("a", {
        href: withDataset("calculator.html"),
        "aria-current": body.dataset.page === "calculator" ? "page" : null,
        text: "R* Scoring Calculator", // "R* Calculator", then "R* Score Calculator" until 2026-12-08 (the user)
      }),
      el("a", {
        href: withDataset("graph.html"),
        "aria-current": body.dataset.page === "graph" ? "page" : null,
        text: "R* Score Graph",
      }),
      el("a", {
        href: withDataset("scores.html"),
        "aria-current": body.dataset.page === "scores" ? "page" : null,
        // "R* Scoring" until 2026-12-08, then "R* Vulnerability Scoring" until 2026-12-11 (the user); the top bar's
        // section link keeps "R* Vulnerability Scoring".
        text: "R* Scoring App",
      }),
      ...formulaCategories().map((c) =>
        el("a", { href: withDataset(c.page), "aria-current": c.key === current ? "page" : null, text: titleCase(c.title) })
      ),
    ]);
    // The dataset box and its "Change dataset" panel (assets/dataset-chooser.js; the user, 2026-12-11: a list of 35
    // datasets had grown hard to use). The panel reads datasets.json for each dataset's data source and coverage,
    // and lists only the datasets in the R* data.
    const chooser = window.DatasetChooser
      ? window.DatasetChooser.create({
          current: { id: dataset.id, name: dataset.name },
          load: () => loadDatasetCards().then((cards) => cards.filter((c) => DATA.datasets.some((d) => d.id === c.id))),
          statusOf: (id) => {
            const d = DATA.datasets.find((x) => x.id === id);
            return !d || d.categorizations ? "" : d.research ? "Not categorized yet" : "No web research yet";
          },
          onPick: (id) => {
            dataset = DATA.datasets.find((d) => d.id === id);
            const url = new URL(location.href);
            url.searchParams.set("dataset", dataset.id);
            history.replaceState(null, "", url);
            if (window.TopNav) window.TopNav.update();
            render(); // the panel then puts focus on the new header's "Change dataset" button
          },
        })
      : null;
    // Laid out like the dashboard's header band (assets/dashboard/dashboard.css): a label row, the site name, a
    // rule, then the page links. The top bar (assets/topnav.js) above it leads to the dashboard and the dataset's
    // Metadata page; it replaced this header's "Back to dashboard" and "Metadata →" links (the user, 2026-12-09).
    header.replaceChildren(
      el("div", { class: "header-top" }, [
        el("span", { class: "header-label", text: "Precipitation workshop / R* Vulnerability Scoring" }),
      ]),
      el("div", { class: "rstar-bar" }, [
        el("a", { class: "brand", href: withDataset("scores.html") }, [el("span", { text: "R*" }), " Vulnerability Scoring"]),
        el("div", { class: "rstar-bar-end" }, [
          chooser,
        ]),
      ]),
      el("div", { class: "header-divider" }),
      menuButton(nav),
      nav
    );
  }

  // datasets.json, once per page load, for the "Change dataset" panel (fetched when the panel first opens).
  let datasetCards = null;
  function loadDatasetCards() {
    if (!datasetCards)
      datasetCards = fetch("data/datasets.json")
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((j) => j.datasets || [])
        .catch((err) => {
          datasetCards = null; // try again on the next open
          throw err;
        });
    return datasetCards;
  }

  // On a phone the page tabs fold into a "Menu" button (the user, 2026-12-08; dashboard.css, "Phone menu"). The
  // button names the current page; it opens and closes the tab list, and Escape closes it.
  const MENU_ICON =
    '<svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function menuButton(nav) {
    const current = nav.querySelector('[aria-current="page"]');
    const button = el("button", { class: "menu-toggle", type: "button", "aria-expanded": "false", "aria-controls": nav.id }, [
      el("span", { class: "menu-label", text: "Menu" }),
      current ? el("span", { class: "menu-current", text: current.textContent }) : null,
    ]);
    button.insertAdjacentHTML("afterbegin", MENU_ICON);
    const setMenu = (open) => {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        button.focus();
      }
    });
    return button;
  }

  // ------------------------------------------------------------ landing
  // opts.graph: the R* Score Graph's strip, without the "No web research" or "no categorization file yet" notice (the
  // user, 2026-12-11: the graph only shows results, and no score can be set there).
  function datasetStrip(opts = {}) {
    const m = dataset.meta || {};
    const fields = [
      ["Archive", m.data_archive],
      ["Curator", m.curator],
      ["DOI", m.doi],
      ["Period", m.period_of_record],
      ["Updates", m.update_status],
    ]
      // A metadata key with no value is null and shows as NA; a missing or empty one is left out.
      .map(([k, v]) => [k, v === null ? "NA" : v])
      .filter(([, v]) => v);
    const info = datasetInfo();
    return el("section", { class: "dataset-strip", "aria-label": "Dataset details" }, [
      el("h2", { text: dataset.name }),
      // The graph leaves out both notices (the user, 2026-12-11): it only shows results.
      dataset.categorizations || opts.graph
        ? null
        : el("p", {
            class: "notice",
            // Why there is no evidence (the user, 2026-12-11: a page with no content says why). The no-research
            // wording shortened the same day (the user; "..., so there is no evidence and no score is pre-filled.").
            text: dataset.research
              ? "This dataset has no categorization file yet: its web research isn't sorted into the R* categories, so no score is pre-filled."
              : "No web research has been run for this dataset yet, so no score is pre-filled.",
          }),
      fields.length
        ? el("dl", {}, fields.map(([k, v]) => el("div", {}, [el("dt", { text: k }), el("dd", { text: v })])))
        : null,
      info && info.producer_is_repository
        ? el("p", { class: "same-org" }, [
            el("strong", { text: "The producer and repository are the same organization" }),
            `: ${info.producer}. Its funding and staff facts appear in several subcategories.`,
          ])
        : null,
    ]);
  }

  // The key: what the tags mean and how scores are set.
  function keySection() {
    // A closed dropdown, "more" / "less" on the right of the heading, closed on every visit (the user, 2026-12-10). It
    // also holds the three bits of explanation the user's layout left off the page: the score panel's intro, the line
    // that stood above the category cards and the chips' dot key.
    const body = el("div", { class: "key-body", id: "key-body", hidden: true }, [
      el("p", {
        class: "key-intro",
        text:
          "Web research on each dataset, sorted into the R* subcategories. Pick a category to read " +
          "the evidence behind each subcategory, or click a subcategory chip to jump straight to it.",
      }),
      el("p", {
        class: "key-intro",
        text:
          "Each subcategory starts with the score worked out from the web research evidence. After reading it on " +
          "the category page, you can set it to full points, 0 or NA; your choices are saved in this browser. NA " +
          "marks a score that still needs a decision.",
      }),
      ...keyTables(),
    ]);
    const toggle = disclosure(body, "more", "less", " about how to read the tags and scores", "key-toggle");
    return el("section", { class: "key", "aria-labelledby": "key-title" }, [
      el("div", { class: "key-head" }, [el("h2", { id: "key-title", text: "How to read the tags and scores" }), toggle]),
      body,
    ]);
  }

  // A button that shows and hides `panel` (closed at first): its visible word is `closed` or `open`, with `more` read
  // after it by screen readers only, so the name still holds the visible word (WCAG 2.5.3).
  function disclosure(panel, closed, open, more, cls) {
    const word = el("span", { class: "disclosure-word", text: closed });
    const btn = el("button", {
      class: `disclosure ${cls}`,
      type: "button",
      "aria-expanded": "false",
      "aria-controls": panel.id,
    }, [word, el("span", { class: "sr-only", text: more })]);
    btn.insertAdjacentHTML("beforeend", CHEVRON);
    btn.addEventListener("click", () => {
      const show = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(show));
      word.textContent = show ? open : closed;
      panel.hidden = !show;
    });
    return btn;
  }

  // The key's tables, note and the chips' dot key, inside the dropdown above.
  function keyTables() {
    const table = (caption, head, rows) =>
      el("table", { class: "key-table" }, [
        el("caption", { text: caption }),
        el("thead", {}, el("tr", {}, head.map((h) => el("th", { scope: "col", text: h })))),
        el("tbody", {}, rows.map((r) => el("tr", {}, r.map((c, i) => el(i === 0 ? "th" : "td", i === 0 ? { scope: "row", text: c } : { text: c }))))),
      ]);
    return [
      el("div", { class: "key-grid" }, [
        table("Tags on each evidence item", ["Tag", "Values", "Meaning"], [
          ["Stance", "For, Against, Context", "How the item bears on the subcategory description. Context is background that is not directly tied to the dataset, or doesn't show the description true or false."],
          ["Confidence", "High, moderate, low", "How well the source supports the item. Inferences are always low."],
          ["Status", "Found; searched, none found; not public; not searched", "Every evidence item is found. Each gap gets one of the other three."],
          ["Repository", "Repository name", "Repository resilience items only: which repository the item is about."],
        ]),
        table("How a subcategory is scored", ["High or moderate evidence", "Score"], [
          ["“For” items and no “against” items", "Full points"],
          ["“Against” items and no “for” items", "0"],
          ["Both “for” and “against” items", "NA"],
          ["None: only context, only low confidence, or no evidence", "NA"],
        ]),
      ]),
      el("p", {
        class: "key-note",
        text:
          "Low-confidence and context items stay in the evidence but don't set a score. NA means there isn't enough " +
          "information and a person has to decide. A category total is NA if any of its subcategories is NA, and R* is " +
          "NA if any category total is NA. For repository resilience, “for” means resilient, so a higher score lowers R*.",
      }),
      // The chips' dot key (under the category cards until 2026-12-10).
      el("p", { class: "legend", "aria-label": "Subcategory chips" }, [
        el("span", {}, [el("span", { class: "dot filled" }), "4+ evidence items"]),
        el("span", {}, [el("span", { class: "dot thin" }), "1–3 items"]),
        el("span", {}, [el("span", { class: "dot empty" }), "no evidence"]),
        el("span", {}, [el("span", { class: "dot none" }), "not categorized"]),
      ]),
    ];
  }

  // R* and the four category totals, with a panel listing every subcategory score.
  function scoreSection() {
    const s = currentScores();
    if (!s) return null;
    // The R* Scoring Calculator's boxes and tier badge (the user's layout, 2026-12-10), but NA stays NA here (the
    // user, same day): a category with an NA subcategory "adds NA to R*", and R* NA has no tier yet.
    const tier = isNA(s.rstar) ? null : tierFor(s.rstar);
    const tiles = [
      el("div", { class: "score-tile total" }, [
        el("span", { class: "score-label", text: "R* composite" }),
        scoreValue(s.rstar, "big"),
        // No "0.40 D + 0.30 P + …" under the badge since 2026-12-11 (the user): the formula is above the boxes.
        el("span", { class: "score-note" }, [
          el("span", {
            class: `calc-tier-badge ${tier ? tier.cls : "tier-none"}`,
            text: tier ? `${tier.icon} ${tier.label}` : "No tier yet",
          }),
        ]),
      ]),
      ...formulaCategories().map((cat) => {
        const g = s.groups[cat.key];
        // The user's layout (2026-12-11, placement only): "20% of R*" under the box's title and "Max 100" under the
        // raw score, so the note no longer ends "· out of 100 points".
        return el("div", { class: "score-tile" }, [
          el("span", { class: "score-head" }, [
            el("span", { class: "score-label", text: `${cat.prefix} raw` }),
            cat.weight != null ? el("span", { class: "score-weight", text: `${Math.round(cat.weight * 100)}% of R*` }) : null,
          ]),
          el("span", { class: "score-box" }, [
            scoreValue(g.total),
            el("span", { class: "score-max", text: `Max ${g.max_points}` }),
          ]),
          // RRS's box says how it counts (the user, 2026-12-11): its own row across the box, so it stays on one line.
          cat.prefix === "RRS" ? el("span", { class: "score-scored-as", text: "scored (100 − RRS raw)" }) : null,
          el("span", { class: "score-note" }, [
            el("span", { class: "score-adds" }, addsParts(cat, g.total, categoryContribution(cat, g.total))),
            el("span", { text: `${g.scored} of ${g.of} subcategories scored` }),
          ]),
        ]);
      }),
    ];

    const tables = formulaCategories().map((cat) =>
      el("table", { class: "score-table" }, [
        el("caption", {}, [cat.title, " · total ", scoreValue(s.groups[cat.key].total, "small")]),
        el("thead", {}, el("tr", {}, ["Subcategory", "Statement", "Points", "Score"].map((h) => el("th", { scope: "col", text: h })))),
        el(
          "tbody",
          {},
          cat.subcategories.map((sub) => {
            return el("tr", {}, [
              el("th", { scope: "row" }, el("a", { href: withDataset(`${cat.page}#${sub.id}`), text: sub.id })),
              el("td", { text: sub.title }),
              el("td", { text: sub.points != null ? String(sub.points) : "—" }),
              el("td", {}, scoreValue(s.subcategories[sub.id], "small")),
            ]);
          })
        ),
      ])
    );

    const details = el("div", { class: "score-details", id: "score-details", role: "region", "aria-labelledby": "score-details-btn", hidden: true }, tables);
    const btn = el("button", {
      class: "details-toggle",
      id: "score-details-btn",
      type: "button",
      "aria-expanded": "false",
      "aria-controls": "score-details",
    });
    btn.innerHTML = CHEVRON;
    btn.append(el("span", { text: "Score details" }));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      details.hidden = !open;
    });

    return el("section", { class: "score-panel", "aria-labelledby": "score-title" }, [
      // "R* score", as on the calculator (the user's layout, 2026-12-10; "R* score for <dataset>" before: the dataset's
      // name is in the boxes above). The intro that stood here is in "How to read the tags and scores".
      el("h2", { id: "score-title", text: "R* score" }),
      // The R* formula above the score boxes (the user, 2026-12-08), in place of "You changed N of 19 subcategory
      // scores from the web evidence scores." ("Reset dataset score", under the Save row, still shows whether any
      // were changed). The R* Scoring Calculator's block since 2026-12-11 (the user): the same text and .calc-formula
      // (monospace, centred, "·" signs); "0.40×D" in .score-formula before. The graph's formula box keeps that.
      el("p", { class: "calc-formula", text: "R* = 0.40·D + 0.30·P + 0.20·(100 − RRS) + 0.10·DIRS" }),
      el("div", { class: "score-row" }, tiles),
      triageLegend(), // the calculator's triage rows, under the boxes (the user's layout, 2026-12-10)
      el("div", { class: "score-actions" }, [
        btn,
        // "Reset scores" stood here until 2026-12-11, when it moved under the Save row (scoreResetRow()).
        // A link styled as a button (the user, 2026-12-08: was the text link "See the score graph →"), in teal so it
        // differs from the blue buttons.
        el("a", { class: "btn graph-btn", href: withDataset("graph.html"), text: "View score graph" }),
      ]),
      details,
    ]);
  }

  // "Reset dataset score" and "Clear dataset score" under the Save row, with a note and a status line (the user,
  // 2026-12-11; "Reset scores" beside "Score details" before, and no Clear), as on the R* Scoring Calculator. Reset
  // puts every category's scores for this dataset back to the web evidence scores; Clear sets every score to 0, as the
  // calculator's Clear does (the two pages share the chosen scores). Notes are kept by both.
  function scoreResetRow() {
    const allIds = () => DATA.categories.flatMap((c) => c.subcategories.map((s) => s.id));
    const status = el("p", { class: "score-reset-status", role: "status" });
    // The page is drawn again after either, so the message and focus go to the new row. After a reset nothing differs
    // from the web evidence scores, so Reset is disabled: focus goes to Clear beside it.
    const after = (message, id) => {
      render();
      const st = document.querySelector(".score-reset-status");
      if (st) st.textContent = message;
      const b = document.getElementById(id);
      if (b && !b.disabled) b.focus();
      else document.getElementById("score-clear-btn")?.focus();
    };

    const reset = el("button", {
      class: "btn",
      id: "score-reset-btn",
      type: "button",
      text: "Reset dataset score",
      disabled: changedCount() === 0,
    });
    reset.addEventListener("click", () => {
      const n = changedCount();
      const ask =
        `Reset ${n} changed score${n === 1 ? "" : "s"} in all categories for ${dataset.name} ` +
        "to the web evidence scores? Your notes are kept.";
      if (!window.confirm(ask)) return;
      clearChoices(allIds());
      after("Scores reset to the web evidence scores.", "score-reset-btn");
    });

    const clear = el("button", { class: "btn", id: "score-clear-btn", type: "button", text: "Clear dataset score" });
    clear.addEventListener("click", () => {
      const ask =
        `Set every score for ${dataset.name} to 0? The pre-filled scores are cleared too (on the R* Scoring ` +
        "Calculator too). Your notes are kept. Reset dataset score brings the web evidence scores back.";
      if (!window.confirm(ask)) return;
      DATA.categories.forEach((c) => c.subcategories.forEach((s) => setChoice(s, 0)));
      after("Every score set to 0.", "score-clear-btn");
    });

    return [
      el("div", { class: "score-reset-actions" }, [reset, clear]),
      el("p", {
        class: "score-reset-note",
        text:
          "Reset dataset score puts every score back to its web evidence score (NA where the evidence set none). " +
          "Clear dataset score sets every score to 0, the pre-filled ones too. Both change the scores on the R* " +
          "Scoring Calculator too; your notes and the Dataset box are kept.",
      }),
      status,
    ];
  }

  function formatTime(iso) {
    return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  }

  let refreshSaveLine = null; // the save panel's showLast(), for the Dataset box's edits

  // Name and email (optional), Dataset experience (at least one box before Save score, decision 93), the scorer ID,
  // then Save (to the server), "Download score" and
  // "Download all my scores". Name over email, the experience checkboxes, then the scorer ID on the right: the user's
  // Option B (2026-12-10, decision 91; a Role list before). Plan: notes/backend-save-plan.md.
  function savePanel() {
    const who = readKey(ASSESSOR_KEY);
    const field = (id, label, input) => el("div", { class: "field" }, [el("label", { for: id, text: label }), input]);

    const nameIn = el("input", { id: "assessor-name", type: "text", autocomplete: "name", maxlength: "200" });
    const emailIn = el("input", { id: "assessor-email", type: "email", autocomplete: "email", maxlength: "320" });
    nameIn.value = who.name || "";
    emailIn.value = who.email || "";
    // Experience is about this dataset, so it is kept per dataset, and shared with the two calculators (save-core.js,
    // decision 94); name and email are one for all datasets. At least one box before Save score (decision 93).
    const exp = CORE.experienceBox(dataset.id);
    const experience = exp.node;

    const remember = () => writeKey(ASSESSOR_KEY, { ...readKey(ASSESSOR_KEY), name: nameIn.value, email: emailIn.value });
    [nameIn, emailIn].forEach((i) => i.addEventListener("input", remember));

    const assessor = () => ({ name: nameIn.value, email: emailIn.value, experience: exp.ticked() });
    const scorer = scorerField({ hintBelow: true });
    const controls = saveControls({
      source: "app_score_page",
      scorer,
      build: buildAssessment,
      supplement: () => buildSupplement(assessor()),
      ready: exp.ready,
      confirm: naDialog,
      state: saveState,
      readLast: () => readKey(SAVES_KEY)[dataset.id],
      writeLast: (record) => {
        const saves = readKey(SAVES_KEY);
        saves[dataset.id] = record;
        writeKey(SAVES_KEY, saves);
      },
      note: () => {
        const na = naCount();
        return na ? ` ${na} of ${Object.keys(currentScores().subcategories).length} subcategories are NA (saved as null).` : "";
      },
    });

    refreshSaveLine = controls.showLast;
    // Its own section at the bottom of the page since 2026-12-10 (the user's layout; inside the score panel, under an
    // h3, before), so an h2 now.
    return el("section", { class: "save-panel save-section", "aria-labelledby": "save-title" }, [
      el("h2", { id: "save-title", text: "Save your scores" }),
      el("p", {
        class: "score-intro",
        text:
          "Save score sends this dataset's scores and your notes to the workshop's server. Your name and email are " +
          "optional, so you can stay anonymous; tick at least one Dataset experience box. Saving again replaces your earlier save for this dataset. " +
          "“Download score” keeps one on your computer too, and “Download all my scores” gets everything you saved, " +
          "from this page and the R* Scoring Calculator.",
      }),
      el("div", { class: "save-who" }, [
        el("div", { class: "save-who-stack" }, [
          field("assessor-name", "Your name (optional)", nameIn),
          field("assessor-email", "Email (optional)", emailIn),
        ]),
        experience,
        scorer.node,
      ]),
      ...controls.nodes,
      ...scoreResetRow(), // under the Save score row (the user, 2026-12-11)
    ]);
  }

  function renderLanding() {
    const cards = formulaCategories().map((cat) => {
      const chips = cat.subcategories.map((s) => {
        const cov = coverage(subHtml(cat.key, s.id));
        return el("li", {}, [
          el(
            "a",
            {
              class: "chip",
              href: withDataset(`${cat.page}#${s.id}`),
              title: `${s.id}: ${s.title} — ${coverageText(cov)}`,
            },
            [
              el("span", { class: `dot ${cov.status}`, "aria-hidden": "true" }),
              s.id,
              el("span", { class: "sr-only", text: `(${coverageText(cov)})` }),
            ]
          ),
        ]);
      });
      // The description is a closed dropdown, its "description" button on the right of the weight badge; each card's
      // opens on its own (the user, 2026-12-10).
      const description = el("p", { class: "cat-description", id: `cat-description-${cat.prefix}`, hidden: true, text: cat.definition });
      const toggle = disclosure(description, "description", "description", ` of ${cat.title}`, "cat-description-toggle");
      const line = weightBadge(cat) || el("p", { class: "weight-line" });
      line.append(toggle);
      return el("article", { class: "cat-card" }, [
        el("h2", {}, el("a", { href: withDataset(cat.page), text: cat.heading })),
        line,
        description,
        el("ul", { class: "chips", "aria-label": `${cat.title} subcategories` }, chips),
        el("a", { class: "cat-link", href: withDataset(cat.page) }, `Open ${cat.title}`), // a button, no arrow (2026-12-08)
      ]);
    });

    // The user's layout (2026-12-10): the dataset strip, the calculator's Dataset box, the R* score panel, the key
    // (a closed dropdown), the category cards, then Save. The line that stood above the cards and the chips' dot key
    // are inside the key now.
    refreshSaveLine = null;
    const scores = scoreSection();
    main.replaceChildren(
      ...[
        // "R* Vulnerability Scoring App" since 2026-12-11 (the user; its tab reads "R* Scoring App").
        el("h1", { text: "R* Vulnerability Scoring App" }),
        datasetStrip(),
        infoSection(() => refreshSaveLine && refreshSaveLine()),
        scores,
        keySection(),
        el("div", { class: "cat-grid" }, cards),
        scores ? savePanel() : null,
      ].filter(Boolean)
    );
    document.title = "R* Vulnerability Scoring App";
  }

  // ----------------------------------------------------------- category
  const CHEVRON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  // Each evidence item may carry data-stance: how it bears on the subcategory's description.
  const STANCES = {
    for: { label: "For", title: "Supports the subcategory description" },
    against: { label: "Against", title: "Contradicts the subcategory description" },
    context: { label: "Context", title: "Background: not directly tied to the dataset, or doesn't show the description true or false" },
  };
  const STANCE_ORDER = ["for", "against", "context"];

  // Sort items for, against, context (keeping their order within a group) and say so above the list.
  function sortAndSummarizeByStance(ul) {
    const items = [...ul.children];
    if (!items.some((li) => STANCES[li.dataset.stance])) return;
    const rank = (li) => {
      const i = STANCE_ORDER.indexOf(li.dataset.stance);
      return i === -1 ? STANCE_ORDER.length : i;
    };
    items
      .map((li, i) => ({ li, i }))
      .sort((a, b) => rank(a.li) - rank(b.li) || a.i - b.i)
      .forEach(({ li }) => ul.append(li));
    // The counts as the items' own tags, each with its number, set apart from the sentence (the user, 2026-12-09).
    const counts = STANCE_ORDER.map((s) =>
      el("span", { class: "stance-count" }, [
        el("span", { class: `stance ${s}`, title: STANCES[s].title, text: STANCES[s].label }),
        " ",
        el("strong", { text: String(items.filter((li) => li.dataset.stance === s).length) }),
        el("span", { class: "sr-only", text: s === "context" ? "." : "," }),
      ])
    );
    ul.before(
      el("p", { class: "stance-summary" }, [
        "Each item is tagged For, Against or Context toward the description above, and sorted in that order",
        el("span", { class: "sr-only", text: ": " }),
        el("span", { class: "stance-counts" }, counts),
      ])
    );
  }

  function decoratePanel(panel) {
    // The JSON uses h4 for Evidence and Gaps; on this page they sit under an h2 card title.
    panel.querySelectorAll("h4").forEach((h) => {
      const h3 = el("h3", { text: h.textContent });
      h.replaceWith(h3);
    });
    panel.querySelectorAll("a[href]").forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
    panel.querySelectorAll("ul.evidence").forEach(sortAndSummarizeByStance);
    panel.querySelectorAll("ul.evidence > li").forEach((li) => {
      const conf = li.dataset.confidence;
      const stance = li.dataset.stance;
      const old = li.querySelector(":scope > span.confidence");
      if (old) old.remove();
      const meta = el("span", { class: "item-meta" });
      if (STANCES[stance])
        meta.append(el("span", { class: `stance ${stance}`, title: STANCES[stance].title, text: STANCES[stance].label }));
      if (conf) meta.append(el("span", { class: `badge ${conf}`, text: `${conf} confidence` }));
      if (li.dataset.repository)
        meta.append(el("span", { class: "repo-tag", text: `Repository: ${li.dataset.repository}` }));
      li.append(meta);
    });
    panel.querySelectorAll("ul.gaps > li").forEach((li) => {
      const label = STATUS_LABELS[li.dataset.status];
      if (label) li.append(" ", el("span", { class: `gap-status ${li.dataset.status}`, text: label }));
    });
  }

  function setOpen(card, open) {
    const btn = card.querySelector(".toggle");
    const panel = card.querySelector(".sub-panel");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", `${open ? "Hide" : "Show"} categorization for ${card.id}`);
    panel.hidden = !open;
    card.classList.toggle("is-open", open);
  }

  // The score the web evidence implies and why, as a note under "Your score" (the user's note A, 2026-12-09); the
  // radios start on that score.
  function scoreWhy(s) {
    const e = subScore(s.id);
    const text = e ? basisText(e.basis, s.id, s.points) : "";
    if (!text) return null;
    const lead = "From the web research:";
    const rest = text.startsWith(lead) ? text.slice(lead.length) : ` ${text}`;
    return el("p", { class: "score-why", id: `score-why-${s.id}` }, [el("strong", { text: lead }), rest]);
  }

  // "Your score": radio buttons for full points, 0 and NA. Starts on the web evidence score.
  function scoreChoice(sub) {
    if (!dataset.scores) return null;
    const current = chosenScore(sub);
    const options = scoreOptions(sub).map((v) => {
      const input = el("input", {
        type: "radio",
        name: `score-${sub.id}`,
        value: String(v),
        checked: v === current,
      });
      input.addEventListener("change", () => {
        if (!input.checked) return;
        setChoice(sub, v);
        refreshCategoryPanel();
      });
      // Clicking the radio that is already selected (the web evidence score) fires no "change", but it is still the
      // person's choice: keep it, so the saved supplement says "score_from": "scorer" for it.
      input.addEventListener("click", () => {
        if (input.checked && !hasChoice(sub)) {
          setChoice(sub, v);
          refreshCategoryPanel();
        }
      });
      return el("label", { class: "choice" }, [input, el("span", { text: isNA(v) ? "NA" : String(v) })]);
    });
    const why = subScore(sub.id) && BASIS_TEXT[subScore(sub.id).basis] ? `score-why-${sub.id}` : null;
    return el("fieldset", { class: "score-choice no-toggle", "aria-describedby": why }, [
      el("legend", {}, ["Your score", el("span", { class: "sr-only", text: ` for ${sub.id}` })]),
      el("div", { class: "choices" }, options),
    ]);
  }

  // "Your notes": inside knowledge or reasons for the score. Saved into the category's "justification".
  function notesBox(sub) {
    if (!dataset.scores) return null;
    const id = `notes-${sub.id}`;
    const area = el("textarea", { id, class: "notes-input", rows: "2", maxlength: "5000", "aria-describedby": `${id}-hint` });
    area.value = datasetNotes()[sub.id] || "";
    area.addEventListener("input", () => setNote(sub.id, area.value));
    return el("div", { class: "notes no-toggle" }, [
      el("label", { for: id }, ["Your notes", el("span", { class: "sr-only", text: ` for ${sub.id}` })]),
      el("p", {
        class: "notes-hint",
        id: `${id}-hint`,
        text: "Optional. Inside knowledge or reasons for your score. Saved with your scores.",
      }),
      area,
    ]);
  }

  // Bring the radios and notes in line with what is stored (after a reset, or a change in another tab).
  function syncChoices() {
    const cat = DATA.categories.find((c) => c.key === body.dataset.category);
    if (!cat) return;
    const notes = datasetNotes();
    for (const sub of cat.subcategories) {
      const current = String(chosenScore(sub));
      document.querySelectorAll(`input[name="score-${sub.id}"]`).forEach((input) => {
        input.checked = input.value === current;
      });
      const area = document.getElementById(`notes-${sub.id}`);
      if (area && area !== document.activeElement) area.value = notes[sub.id] || "";
    }
    refreshCategoryPanel();
  }

  // The category's scores beside its description: every subcategory and the total, kept up to date.
  let refreshCategoryPanel = () => {};

  function categoryScorePanel(cat) {
    if (!dataset.scores) return null;
    const tbody = el("tbody");
    const totalCell = el("td");
    const contribCell = el("td");
    const live = el("p", { class: "sr-only", "aria-live": "polite" });
    const resetBtn = el("button", { class: "btn small", type: "button", text: "Reset scores" });

    function update(announce) {
      const s = currentScores();
      const g = s.groups[cat.key];
      tbody.replaceChildren(
        ...cat.subcategories.map((sub) =>
          el("tr", {}, [
            el("th", { scope: "row" }, el("a", { href: `#${sub.id}`, text: sub.id })),
            el("td", { text: sub.points != null ? String(sub.points) : "—" }),
            el("td", {}, scoreValue(s.subcategories[sub.id], "small")),
          ])
        )
      );
      totalCell.replaceChildren(scoreValue(g.total, "small"));
      const contrib = categoryContribution(cat, g.total);
      contribCell.replaceChildren(scoreValue(contrib, "small"));
      // The "N changed from the web evidence scores." line under the panel was removed (the user, 2026-12-11);
      // Reset scores is still enabled only when a score was changed.
      const changed = cat.subcategories.filter((sub) => chosenScore(sub) !== researchScore(sub.id)).length;
      resetBtn.disabled = changed === 0;
      if (announce)
        live.textContent =
          `${cat.title} raw total: ${isNA(g.total) ? "NA" : g.total} of ${g.max_points}. ` +
          `${cat.title} contribution to R*: ${contrib}.`;
    }

    resetBtn.addEventListener("click", () => {
      // Only this category: the other categories keep their choices.
      clearChoices(cat.subcategories.map((sub) => sub.id));
      syncChoices();
      live.textContent = `Reset to the web evidence scores. ${live.textContent}`;
    });

    refreshCategoryPanel = () => update(true);
    update(false);

    return el("aside", { class: "cat-scores", "aria-labelledby": "cat-scores-title" }, [
      el("h2", { id: "cat-scores-title", text: `${cat.title} scores` }),
      el("table", { class: "score-table compact" }, [
        el("caption", { class: "sr-only", text: `${cat.title} subcategory scores for ${dataset.name}` }),
        el("thead", {}, el("tr", {}, ["Subcategory", "Points", "Score"].map((h) => el("th", { scope: "col", text: h })))),
        tbody,
        el("tfoot", {}, [
          // The category's score before its weight is applied.
          el("tr", {}, [
            el("th", { scope: "row", text: "Raw total" }),
            el("td", { text: String(cat.subcategories.reduce((a, s) => a + (s.points || 0), 0)) }),
            totalCell,
          ]),
          // What it adds to R*; the points column holds the most it can add.
          el("tr", { class: "contribution" }, [
            el("th", { scope: "row", text: `${cat.title} contribution` }),
            el("td", { text: String(Math.round(cat.weight * 100)) }),
            contribCell,
          ]),
        ]),
      ]),
      el("p", {
        class: "cat-scores-note",
        text:
          `The raw total is NA if any subcategory is NA. The contribution is ${contributionRule(cat)}: ` +
          `the part of R* that comes from ${cat.title.toLowerCase()}.`,
      }),
      resetBtn,
      live,
    ]);
  }

  function repositoryLine() {
    const info = datasetInfo();
    if (!info || !info.repositories || !info.repositories.length) return null;
    const n = info.repositories.length;
    return el("p", { class: "repo-line" }, [
      el("strong", { text: n === 1 ? "One repository" : `${n} repositories` }),
      `: ${info.repositories.map((r) => `${r.name} (${r.role})`).join("; ")}.`,
      n > 1 ? " The score is pooled across them." : "",
    ]);
  }

  // ------------------------------------------------- "Click for more detail"
  // Each card's "What counts as evidence" has a button that opens a longer explanation (the definitions files' "More
  // about the evidence", built into what_counts_more as paragraphs and lists) in a panel floating over the page (the
  // user, 2026-12-10). Opened by a click, as the calculator's evidence panel is (a hover panel can't be scrolled or
  // reached by keyboard). One panel for the page; it closes with its × button, Escape, a click or focus outside it or
  // the same button, and focus goes back to the button when the reader closes it. The R* Scoring Calculator has the
  // same button under each factor, reading "What counts as evidence" (the user, 2026-12-11; ctx.moreButton below).
  const morePop = { panel: null, opener: null };

  function moreButton(s, { text = "Click for more detail", srText = ` on what counts as evidence for ${s.id}` } = {}) {
    if (!s.what_counts_more || !s.what_counts_more.length) return null;
    const btn = el("button", {
      class: "counts-more no-toggle",
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": "false",
      "aria-controls": "counts-pop",
    }, [
      el("span", { class: "counts-more-icon", "aria-hidden": "true", text: "ⓘ" }),
      text,
      el("span", { class: "sr-only", text: srText }),
    ]);
    btn.addEventListener("click", () => (morePop.opener === btn ? closeMore() : openMore(s, btn)));
    return btn;
  }

  function openMore(s, btn) {
    closeMore(false);
    const close = el("button", { class: "ev-pop-close", type: "button", "aria-label": "Close the detail panel", text: "×" });
    close.addEventListener("click", () => closeMore());
    const text = el("div", { class: "counts-pop-body", tabindex: "0" },
      s.what_counts_more.map((b) => (b.list ? el("ul", {}, b.list.map((t) => el("li", { text: t }))) : el("p", { text: b.p }))));
    const panel = el("div", {
      id: "counts-pop",
      class: "ev-pop counts-pop",
      role: "dialog",
      "aria-modal": "false",
      "aria-labelledby": "counts-pop-title",
      tabindex: "-1",
    }, [
      el("div", { class: "ev-pop-head" }, [
        el("h2", { id: "counts-pop-title" }, [
          el("span", { class: "sub-id", text: s.id }),
          " ",
          el("span", { text: "What counts as evidence" }),
        ]),
        close,
      ]),
      text,
    ]);
    panel.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        closeMore();
      }
    });
    document.body.append(panel);
    morePop.panel = panel;
    morePop.opener = btn;
    btn.setAttribute("aria-expanded", "true");
    placeMore();
    panel.focus({ preventScroll: true });
  }

  // Below the button when it fits in the window, else above it; the text scrolls inside the panel when it is long.
  function placeMore() {
    const { panel, opener } = morePop;
    if (!panel) return;
    const r = opener.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const gap = 6;
    const margin = 12;
    const below = vh - r.bottom - gap - margin;
    const above = r.top - gap - margin;
    const width = Math.min(panel.offsetWidth, vw - 2 * margin);
    const left = Math.max(margin, Math.min(r.left, vw - width - margin));
    const head = panel.querySelector(".ev-pop-head").offsetHeight;
    const room = Math.max(below, above) - head;
    panel.style.setProperty("--ev-pop-max", `${Math.round(Math.max(160, Math.min(room, 0.7 * vh)))}px`);
    const h = panel.offsetHeight;
    const goBelow = h <= below || below >= above;
    const top = goBelow ? r.bottom + gap : r.top - gap - h;
    panel.style.left = `${Math.round(left + window.scrollX)}px`;
    panel.style.top = `${Math.round(top + window.scrollY)}px`;
  }

  function closeMore(refocus = true) {
    const { panel, opener } = morePop;
    if (!panel) return;
    panel.remove();
    opener.setAttribute("aria-expanded", "false");
    morePop.panel = morePop.opener = null;
    if (refocus && opener.isConnected) opener.focus();
  }

  // A click or focus outside the panel and its button closes it, leaving focus where the reader put it.
  const outsideMore = (ev) => {
    if (!morePop.panel || morePop.panel.contains(ev.target) || morePop.opener.contains(ev.target)) return;
    // Safari doesn't focus a clicked button: it focuses the nearest focusable ancestor (#main) instead, so a click on
    // the button again would close the panel here and its click reopen it.
    if (ev.type === "focusin" && ev.target.contains(morePop.opener)) return;
    closeMore(false);
  };
  document.addEventListener("pointerdown", outsideMore);
  document.addEventListener("focusin", outsideMore);
  window.addEventListener("resize", placeMore);

  function subCard(cat, s) {
    const html = subHtml(cat.key, s.id);
    const cov = coverage(html);
    const panelId = `panel-${s.id}`;
    const titleId = `title-${s.id}`;

    const toggle = el("button", {
      class: "toggle",
      type: "button",
      "aria-expanded": "false",
      "aria-controls": panelId,
      "aria-label": `Show categorization for ${s.id}`,
    });
    toggle.innerHTML = CHEVRON;

    const head = el("div", { class: "sub-head" }, [
      el("div", {}, [
        el("h2", { class: "sub-titleline", id: titleId }, [
          // The spaces keep the accessible name readable ("P-1 No documented ..."); flex ignores them.
          el("span", { class: "sub-id", text: s.id }),
          " ",
          el("span", { class: "sub-title", text: s.title }),
          s.points != null ? " " : null,
          s.points != null ? el("span", { class: "points", text: `${s.points} points` }) : null,
        ]),
        el("div", { class: "sub-text" }, [
          el("div", {}, [el("h3", { text: "Description" }), el("p", { text: s.description || "—" })]),
          // The heading with its "Click for more detail" button on the right, and no short text under it, so the
          // card is shorter (the user, 2026-12-10); the short text shows only when there is no longer one.
          el("div", {}, [
            el("div", { class: "counts-head" }, [el("h3", { text: "What counts as evidence" }), moreButton(s)]),
            s.what_counts_more && s.what_counts_more.length ? null : el("p", { text: s.what_counts || "—" }),
          ]),
        ]),
        // "Your score" on the left and the web research's note on the right, under the two columns above (the
        // user, 2026-12-09).
        el("div", { class: "score-choice-row" }, [scoreChoice(s), scoreWhy(s)]),
        notesBox(s),
        cov.status === "none"
          ? el("p", { class: "coverage" }, [el("span", { class: "dot none", "aria-hidden": "true" }), coverageText(cov)])
          : evidenceKey(html),
        cat.key === "repo_resilience" ? repositoryLine() : null,
      ]),
      toggle,
    ]);

    const panel = el("div", { class: "sub-panel", id: panelId, role: "region", "aria-labelledby": titleId, hidden: true });
    if (cov.status === "none") {
      panel.append(
        el("p", {
          class: "panel-empty",
          text: dataset.research
            ? `${dataset.name} has not been categorized yet.`
            : `No web research has been run for ${dataset.name} yet, so there is no evidence to show.`,
        })
      );
    } else if (cov.status === "empty" && cov.gaps === 0) {
      panel.append(el("p", { class: "panel-empty", text: "The research had nothing relevant to this subcategory." }));
    } else {
      // Our own generated HTML from rstar-pipeline/output/categories/; not user input.
      panel.innerHTML = html;
      decoratePanel(panel);
    }

    const card = el("li", { class: "sub-card", id: s.id }, [head, panel]);

    // The button is the accessible control; clicking anywhere on the header also toggles,
    // except on a link, the score choices or notes, or when selecting text.
    head.addEventListener("click", (e) => {
      if (e.target.closest("a, .no-toggle")) return;
      if (e.target !== toggle && !toggle.contains(e.target) && String(window.getSelection())) return;
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(card, open);
      if (open) history.replaceState(null, "", `#${s.id}`);
    });
    return card;
  }

  function renderCategory() {
    const cat = DATA.categories.find((c) => c.key === body.dataset.category);
    if (!cat) {
      main.replaceChildren(el("p", { class: "notice", text: "Unknown category." }));
      return;
    }
    closeMore(false);
    const list = el("ol", { class: "sub-list" }, cat.subcategories.map((s) => subCard(cat, s)));
    const setAll = (open) => list.querySelectorAll(".sub-card").forEach((c) => setOpen(c, open));
    refreshCategoryPanel = () => {};
    const scores = categoryScorePanel(cat);
    // The menu at the bottom: its last-page summary follows the scores as the panel does.
    const pager = categoryPager(cat);
    const refreshPanel = refreshCategoryPanel;
    refreshCategoryPanel = () => {
      refreshPanel();
      pager.refresh();
    };

    main.replaceChildren(
      // No "All categories /" breadcrumb since 2026-12-08 (the user): the header's tabs lead back.
      el("h1", { text: titleCase(cat.heading) }),
      datasetStrip(), // the dataset box at the top of every R* page (the user, 2026-12-08)
      el("div", { class: scores ? "cat-intro" : "cat-intro no-scores" }, [
        el("div", {}, [
          weightBadge(cat),
          el("p", { class: "lede", text: cat.definition }),
          ...(cat.definition_more || []).map((t) => el("p", { class: "lede", text: t })),
          // The dataset's name is in the box above, and people know to pick a score (the user, 2026-12-09).
          el("p", { class: "lede", text: "Click a card to see the evidence sorted into it." }),
          evidenceLegend(),
        ]),
        scores,
      ]),
      el("div", { class: "toolbar" }, [
        el("button", { class: "btn", type: "button", onclick: () => setAll(true), text: "Expand all" }),
        el("button", { class: "btn", type: "button", onclick: () => setAll(false), text: "Collapse all" }),
      ]),
      list,
      pager.node
    );
    document.title = `${cat.title} · R* Vulnerability Scoring`;
    openFromHash();
  }

  // The Previous / Next menu at the bottom of each category page (notes/category-pager-plan.md; the user, 2026-12-15:
  // option C of three mockups without its D · P · RRS · DIRS strip). "Category N of 4", then Previous on the left, the
  // R* Scoring App in the middle and Next on the right, in the formula's order as the header's tabs; Data Risk has no
  // Previous. The last page has a summary and "Finish scoring" in place of the app and Next links: it opens the R*
  // Scoring App page's "Save your scores" section, since scores chosen here are saved only by Save score there.
  // Each link's name says what it does ("Previous category: D: Data Risk"); the arrows are hidden from screen readers.
  function categoryPager(cat) {
    const cats = formulaCategories();
    const i = cats.findIndex((c) => c.key === cat.key);
    const prev = cats[i - 1];
    const next = cats[i + 1];
    const last = !next;
    const arrow = (ch) => el("span", { class: "cat-pager-arrow", "aria-hidden": "true", text: ch });
    const srOnly = (text) => el("span", { class: "sr-only", text });
    const item = (kind, link) => el("li", { class: `cat-pager-item cat-pager-item-${kind}` }, link);
    const pageLink = (c, kind) =>
      item(
        kind,
        el("a", { class: `cat-pager-link cat-pager-${kind}`, href: withDataset(c.page), rel: kind }, [
          el("span", { class: "cat-pager-dir" }, [kind === "prev" ? "Previous" : "Next", srOnly(" category: ")]),
          el(
            "span",
            { class: "cat-pager-name" },
            kind === "prev" ? [arrow("←"), " ", titleCase(c.heading)] : [titleCase(c.heading), " ", arrow("→")]
          ),
        ])
      );

    const summary = last ? el("p", { class: "cat-pager-summary" }) : null;
    function refresh() {
      if (!summary) return;
      const s = currentScores();
      const parts = ["That's all four categories. "];
      if (s && isNA(s.rstar)) {
        const subs = Object.values(s.subcategories);
        parts.push(`R* is NA until every subcategory has a score: ${subs.filter(isNA).length} of ${subs.length} are NA. `);
      } else if (s) {
        // The R* Scoring App page's tier names ("Stabilize & mirror"), since "Finish scoring" leads there.
        parts.push("R* is now ", el("strong", { text: String(s.rstar) }), ` (${tierFor(s.rstar).label}). `);
      }
      parts.push("To send your scores, press Download score on the R* Scoring App page, then email the file to the workshop organizer.");
      summary.replaceChildren(...parts);
    }
    refresh();

    const links = [];
    if (prev) links.push(pageLink(prev, "prev"));
    if (last) {
      links.push(
        item(
          "finish",
          // aria-label, not hidden spans (a hidden span read as "Finish scoring : Go…"); it starts with the words
          // shown, so speech users can say them (WCAG 2.5.3).
          el(
            "a",
            {
              class: "cat-pager-link cat-pager-finish",
              href: withDataset("scores.html#save-title"),
              "aria-label": "Finish scoring: Go to Download score on the R* Scoring App page",
            },
            [
              el("span", { class: "cat-pager-dir", text: "Finish scoring" }),
              el("span", { class: "cat-pager-name" }, ["Go to Download score ", arrow("→")]),
            ]
          )
        )
      );
    } else {
      // The text in one span: as flex items, "R", its superscript star and the rest would be read "R * Scoring App".
      links.push(
        item(
          "app",
          el("a", { class: "cat-pager-link cat-pager-app", href: withDataset("scores.html") }, [
            el("span", { class: "cat-pager-name", text: "R* Scoring App" }),
          ])
        )
      );
      links.push(pageLink(next, "next"));
    }

    const node = el("nav", { class: last ? "cat-pager is-last" : "cat-pager", "aria-label": "Category pages" }, [
      el("p", { class: "cat-pager-step", text: `Category ${i + 1} of ${cats.length}` }),
      summary,
      el("ul", { class: "cat-pager-links" }, links),
    ]);
    return { node, refresh };
  }

  // "Finish scoring" on the last category page opens scores.html#save-title: the "Save your scores" heading takes
  // focus, so keyboard and screen reader users start there too (notes/category-pager-plan.md, CP-5).
  function focusSaveFromHash() {
    if (location.hash !== "#save-title") return;
    const heading = document.getElementById("save-title");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
  }

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const card = document.getElementById(id);
    if (card && card.classList.contains("sub-card")) {
      setOpen(card, true);
      card.scrollIntoView({ block: "start" });
      card.querySelector(".toggle").focus({ preventScroll: true });
    }
  }

  // The score graph page (assets/graph.js) gets the helpers it needs from here.
  function renderGraph() {
    if (!window.RSTAR_GRAPH) {
      main.replaceChildren(el("p", { class: "notice", text: "The graph script (assets/graph.js) did not load." }));
      return;
    }
    window.RSTAR_GRAPH.render({
      DATA,
      dataset,
      main,
      el,
      isNA,
      withDataset,
      // The R* Scoring App page's scores, NA kept (the user, later on 2026-12-11; the calculator's, NA counted as 0,
      // that morning).
      currentScores,
      subScore,
      basisText,
      coverage,
      coverageText,
      subHtml,
      weightLabel,
      triageTier,
      datasetStrip: () => datasetStrip({ graph: true }),
      scoreValue,
      CHEVRON,
    });
  }

  // The R* Calculator page (assets/calculator.js) reads and writes the same chosen scores and notes as the R* pages.
  function renderCalculator() {
    if (!window.RSTAR_CALCULATOR) {
      main.replaceChildren(el("p", { class: "notice", text: "The calculator script (assets/calculator.js) did not load." }));
      return;
    }
    closeMore(false); // from an earlier render (pageshow, storage)
    window.RSTAR_CALCULATOR.render({
      DATA,
      dataset,
      main,
      el,
      isNA,
      withDataset,
      chosenScore,
      researchScore,
      setChoice,
      clearChoices,
      datasetNotes,
      readKey,
      writeKey,
      downloadJson,
      formatTime,
      factorKey,
      formPlace,
      evidenceScore,
      scoreValue,
      addsParts, // each score box's "adds 0.4 × 30 = 12 to R*" (the user, 2026-12-11)
      scorerField,
      saveControls,
      experienceBox: CORE.experienceBox, // the Dataset experience box, one choice per dataset (decision 94)
      datasetStrip,
      subHtml, // with coverage and decoratePanel: each factor's evidence panel (the user, 2026-12-09)
      coverage,
      decoratePanel,
      // The category cards' "Click for more detail" panel, its button reading "ⓘ What counts as evidence" here (the
      // user, 2026-12-11).
      moreButton: (s) => moreButton(s, { text: "What counts as evidence", srText: ` for ${s.id}` }),
      CHEVRON,
      CALC_KEY,
      // Shared with the R* Vulnerability Scoring page since 2026-12-10 (the user's layout): the triage tiers and
      // rows, and the Dataset box with its stored curator and email (decision 90).
      TIERS,
      tierFor,
      triageLegend,
      infoValues,
      infoSection,
      takeOpenedSave: () => {
        const o = openedSave;
        openedSave = null;
        return o;
      },
    });
  }

  // ------------------------------------------------------ opening a save
  // A View Scores link adds from=save to the address (milestone M21 in notes/backend-save-milestones.md, decisions 86
  // and 87): the page asks the server for this browser's scorer ID's save of its form (the R* Scoring Calculator's on
  // calculator.html, else the R* Vulnerability Scoring page's) and puts the save's scores, notes and, on the
  // calculator, its own fields into this browser's choices for the dataset. If this browser already has different
  // choices for it, a dialog asks first. The dashboard's links have no from=save, so they show this browser's choices
  // as before. <html data-saved> says what happened: "opened", "kept", "none" or "failed".
  const FROM_SAVE = params.get("from") === "save";
  let openedSave = null; // {received_at, scorer_id}, for the calculator's "Last saved" line; taken once

  const saveSource = () => (body.dataset.page === "calculator" ? "calculator" : "app_score_page");
  const allSubs = () => DATA.categories.flatMap((c) => c.subcategories);

  // A saved justification: the calculator's own box first, then the notes as "D-1: text", one per subcategory, a
  // note running over as many lines as it has (buildAssessment() above; calculator.js justificationText()).
  function splitJustification(text, cat) {
    const ids = new Set(cat.subcategories.map((s) => s.id));
    const box = [];
    const notes = {};
    let current = null;
    for (const line of String(text || "").split("\n")) {
      const m = /^([A-Z]+-\d+): ?(.*)$/.exec(line);
      if (m && ids.has(m[1])) notes[(current = m[1])] = m[2];
      else if (current) notes[current] += "\n" + line;
      else box.push(line);
    }
    return { box: box.join("\n").trim(), notes };
  }

  // What the save puts into this browser: {choices, notes, calc}. A subcategory the save scored like the web evidence
  // needs no choice, unless the scorer picked it; a formal RCS score keeps no checklist, so RRS's choices stay.
  function planFromSave(save) {
    const form = save.form || {};
    const scoreFrom = (save.supplement || {}).web_evidence_prefill || {};
    const mine = readStore()[dataset.id] || {};
    const plan = { choices: {}, notes: {}, calc: null };
    const calcForm = { tier: "tier2", rcsScore: null, justification: {} };
    for (const cat of DATA.categories) {
      const comp = (form.components || {})[cat.prefix] || {};
      const split = splitJustification(comp.justification, cat);
      Object.assign(plan.notes, split.notes);
      if (split.box) calcForm.justification[cat.prefix] = split.box;
      if (comp.scoringMethod === "RCS_formal" && Number.isInteger(comp.rcsScore)) {
        calcForm.tier = "tier1";
        calcForm.rcsScore = comp.rcsScore;
      }
      for (const sub of cat.subcategories) {
        const f = (comp.factors || {})[factorKey(sub.title)];
        if (!f) {
          if (mine[sub.id] !== undefined) plan.choices[sub.id] = mine[sub.id];
          continue;
        }
        const v = f.points === null || f.points === undefined ? "NA" : f.points;
        const picked = (scoreFrom[sub.id] || {}).score_from === "scorer";
        if (picked || v !== researchScore(sub.id)) plan.choices[sub.id] = v;
      }
    }
    // Both forms carry the Dataset box's identifier, curator and email, which the two pages share (decisions 90 and
    // 150); only the calculator's save has the calculator's own fields.
    const who = form.primaryDataCurator || {};
    const info = { curator: who.name || "", curatorEmail: who.email || "" };
    const ident = (form.dataset || {}).identifier;
    if (typeof ident === "string") info.identifier = ident;
    plan.calc = saveSource() === "calculator" ? { ...calcForm, info } : { info };
    return plan;
  }

  // The scores, notes and calculator fields a page would show, to tell whether the save differs from this browser's.
  function effectiveState(choices, notes, calcForm) {
    const scores = {};
    for (const sub of allSubs()) {
      const c = choices[sub.id];
      scores[sub.id] = c !== undefined && scoreOptions(sub).includes(c) ? c : researchScore(sub.id);
    }
    const trimmed = (obj) =>
      Object.fromEntries(Object.keys(obj || {}).sort().map((k) => [k, String(obj[k] || "").trim()]).filter((e) => e[1]));
    let calc = null;
    if (saveSource() === "calculator") {
      const f = calcForm || {};
      const formal = f.tier === "tier1";
      calc = {
        formal,
        rcs: formal && Number.isInteger(f.rcsScore) ? f.rcsScore : null,
        justification: trimmed(f.justification),
      };
    }
    const curator = curatorOf(calcForm);
    return JSON.stringify({ scores, notes: trimmed(notes), calc, curator, identifier: identifierOf(calcForm) });
  }

  function browserState() {
    const calcForm = (readKey(CALC_KEY).datasets || {})[dataset.id];
    // The R* Vulnerability Scoring page shares only the calculator's curator and email (decision 90).
    const mineToo = saveSource() === "calculator" ? calcForm : calcForm && calcForm.info;
    return {
      has: [readStore()[dataset.id], datasetNotes(), mineToo].some((o) => o && Object.keys(o).length),
      state: effectiveState(readStore()[dataset.id] || {}, datasetNotes(), calcForm),
    };
  }

  function applyPlan(plan) {
    const put = (key, value) => {
      const all = readKey(key);
      if (Object.keys(value).length) all[dataset.id] = value;
      else delete all[dataset.id];
      writeKey(key, all);
    };
    put(STORE_KEY, plan.choices);
    put(NOTES_KEY, plan.notes);
    if (plan.calc) {
      const s = readKey(CALC_KEY);
      s.datasets = s.datasets || {};
      s.datasets[dataset.id] = { ...(s.datasets[dataset.id] || {}), ...plan.calc };
      writeKey(CALC_KEY, s);
    }
  }

  // Decision 87: ask before the save replaces different scores in this browser. Keeping them is the safe answer, so
  // it has the focus, and Escape keeps them too.
  function askToOpen(when) {
    const before = document.activeElement;
    return new Promise((resolve) => {
      const keep = el("button", { class: "btn primary", type: "button", text: "Keep this browser's scores" });
      const open = el("button", { class: "btn", type: "button", text: "Open the save" });
      const dialog = el("dialog", { class: "na-dialog", "aria-labelledby": "open-save-title", "aria-describedby": "open-save-desc" }, [
        el("h2", { id: "open-save-title", text: `Open your save of ${when}?` }),
        el("p", {
          id: "open-save-desc",
          text:
            `It replaces this browser's scores for ${dataset.name}: they differ from the save. Keep them to carry ` +
            "on from where you were in this browser.",
        }),
        el("div", { class: "dialog-actions" }, [keep, open]),
      ]);
      keep.addEventListener("click", () => dialog.close("keep"));
      open.addEventListener("click", () => dialog.close("open"));
      dialog.addEventListener(
        "close",
        () => {
          const yes = dialog.returnValue === "open";
          dialog.remove();
          if (before && before !== document.body && before.isConnected && before.focus) before.focus();
          resolve(yes);
        },
        { once: true }
      );
      document.body.append(dialog);
      dialog.showModal();
      keep.focus();
    });
  }

  function savedNotice(text) {
    const old = document.getElementById("savedNotice");
    if (old) old.remove();
    main.prepend(el("p", { id: "savedNotice", class: "notice saved-notice", role: "status", text }));
  }

  // Drop from=save from the address, so a reload or the back button shows this browser's choices without asking again.
  function dropFromSave() {
    const url = new URL(location.href);
    url.searchParams.delete("from");
    history.replaceState(history.state, "", url);
  }

  async function openFromSave() {
    const root = document.documentElement;
    const sid = readKey(SCORER_KEY).id;
    const finish = (state, text) => {
      if (text) savedNotice(text);
      root.dataset.saved = state;
    };
    if (typeof sid !== "string" || !CORE.SCORER_ID_RE.test(sid)) {
      dropFromSave();
      return finish("none", `This browser has no scorer ID yet, so there is no save to open for ${dataset.name}.`);
    }
    let save;
    try {
      const res = await fetch(
        `api/scorers/${encodeURIComponent(sid)}/saves/${saveSource()}/${encodeURIComponent(dataset.id)}`,
        { cache: "no-store" }
      );
      if (res.status === 404) save = null;
      else if (!res.ok) throw new Error(`HTTP ${res.status}`);
      else save = await res.json();
    } catch (err) {
      console.warn("R*: your save could not be opened:", err);
      return finish("failed", "Your save couldn't be opened, so the page shows this browser's scores. Reload the page to try again.");
    }
    dropFromSave();
    if (!save) {
      return finish(
        "none",
        `There is no save of this form for ${dataset.name} under scorer ID ${sid}, so the page shows this browser's scores.`
      );
    }
    const when = formatTime(save.received_at);
    const plan = planFromSave(save);
    const now = browserState();
    if (now.has && now.state !== effectiveState(plan.choices, plan.notes, plan.calc) && !(await askToOpen(when))) {
      return finish("kept", `Kept this browser's scores for ${dataset.name}. Your save of ${when} was not opened.`);
    }
    applyPlan(plan);
    // The save's Dataset experience comes back too, in place of this browser's ticks for the dataset, shared by the
    // three forms (decision 96). A save with none (from before the box was required) leaves them.
    const experience = ((save.supplement || {}).scorer || {}).experience;
    if (Array.isArray(experience) && experience.length) CORE.writeExperience(dataset.id, experience);
    const record = { timestamp: save.received_at, filename: "", scorerId: save.scorer_id };
    if (saveSource() === "app_score_page") {
      const saves = readKey(SAVES_KEY);
      saves[dataset.id] = { ...record, state: saveState() };
      writeKey(SAVES_KEY, saves);
    } else openedSave = save;
    if (body.dataset.page === "category") syncChoices();
    else render();
    finish("opened", `Opened your save of ${when} for ${dataset.name} (scorer ID ${save.scorer_id}). Save replaces it.`);
  }

  // The R* Guide (rstar-guide.html; assets/rstar-guide.js): its text is in the page, and rstar-guide.js fills in the
  // parts made from the framework (the categories, weights, points and tiers) and the chosen dataset's scores.
  function renderGuide() {
    if (!window.RstarGuide) return;
    window.RstarGuide.render({
      el,
      data: DATA,
      dataset,
      categories: formulaCategories(),
      tierFor,
      triageLegend,
      evidenceLegend,
      withDataset,
    });
  }

  function render() {
    renderHeader();
    if (body.dataset.page === "category") renderCategory();
    else if (body.dataset.page === "guide") renderGuide();
    else if (body.dataset.page === "graph") renderGraph();
    else if (body.dataset.page === "calculator") renderCalculator();
    else renderLanding();
  }

  window.addEventListener("hashchange", openFromHash);
  // Show the latest choices when the page comes back from the browser's back/forward cache
  // or another tab changes them.
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    if (body.dataset.page === "category") syncChoices();
    else render();
  });
  window.addEventListener("storage", (e) => {
    if (e.key !== null && !STORAGE_KEYS.includes(e.key)) return;
    if (body.dataset.page === "category") syncChoices();
    else render();
  });
  render();
  if (body.dataset.page === "scores") focusSaveFromHash();
  if (FROM_SAVE) openFromSave();
})();
