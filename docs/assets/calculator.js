/* R* Calculator (calculator.html): a quick R* form, adapted from the R* Vulnerability Scoring Calculator v2.0
   (/Users/claude/SIDE_WORK/NYCE_project/rstar-calculator/index.html). app.js calls
   window.RSTAR_CALCULATOR.render(ctx) and passes its helpers in ctx.

   It is always for the header's dataset (the one picked on the dashboard): a quick way to fill in all 19 scores on one
   page instead of going from category tab to category tab, for people who know the dataset well. Each box shows that
   dataset's chosen score from the R* score page, and checking or unchecking a box sets that score there too (full
   points or 0). An NA score shows unchecked and counts as 0 here (user's choices, 2026-11-28). There is no blank form
   for other datasets: people use the colleague's stand-alone form for those.
   The calculator's own fields (curator, the formal RCS score, justifications, last save) are kept in localStorage
   under ctx.CALC_KEY. The saved JSON is the calculator's export format, the colleague's R* form (no name or email, so a
   form can stay anonymous), with a supplement beside it: the web evidence score per subcategory and the NA scores set
   to 0 (decision 44 in notes/backend-save-milestones.md), and since 2026-12-10 the Dataset experience box's values
   (decisions 94 and 95: experience only, so the form stays anonymous; the box is shared with the other two forms).
   Save sends both to the backend with source "calculator" (one entry per scorer ID and dataset, beside the R* Score
   page's); the buttons and messages are app.js's saveControls(). */
(function () {
  "use strict";

  const ORDER = ["D", "P", "RRS", "DIRS"];
  const round1 = (x) => Math.round(x * 10) / 10;
  const round2 = (x) => Math.round(x * 100) / 100;

  function render(ctx) {
    const { DATA, dataset, el, isNA, main } = ctx;
    // The triage tiers and the Dataset box live in app.js since 2026-12-10, shared with the R* Vulnerability Scoring
    // page (the user's layout; decision 90 in notes/backend-save-milestones.md for the curator fields).
    const { tierFor, infoValues } = ctx;
    const cats = ORDER.map((p) => DATA.categories.find((c) => c.prefix === p));
    const isRRS = (cat) => cat.prefix === "RRS";

    // --------------------------------------------------------- storage
    function readCalc() {
      const s = ctx.readKey(ctx.CALC_KEY);
      // serverSaves: the last save on the server per dataset. ("saves" recorded downloads before 2026-11-29; unused.)
      return { datasets: s.datasets || {}, serverSaves: s.serverSaves || {} };
    }
    function form() {
      return readCalc().datasets[dataset.id] || {};
    }
    function updateForm(fn) {
      const s = readCalc();
      fn((s.datasets[dataset.id] = s.datasets[dataset.id] || {}));
      ctx.writeKey(ctx.CALC_KEY, s);
    }

    // ------------------------------------------------------- the scores
    // The points a subcategory adds here: its chosen score on the R* score page, with NA counted as 0.
    function subValue(sub) {
      const v = ctx.chosenScore(sub);
      return isNA(v) ? 0 : v;
    }
    const subIsNA = (sub) => isNA(ctx.chosenScore(sub));
    const setSub = (sub, checked) => ctx.setChoice(sub, checked ? sub.points : 0);

    const formalRCS = () => form().tier === "tier1";
    const rcsScore = () => (Number.isInteger(form().rcsScore) ? form().rcsScore : null);

    function compute() {
      const comps = {};
      let sum = 0;
      for (const cat of cats) {
        const checklist = cat.subcategories.reduce((a, s) => a + subValue(s), 0);
        const formal = isRRS(cat) && formalRCS() && rcsScore() !== null;
        const raw = formal ? rcsScore() : checklist;
        const contrib = cat.weight * (isRRS(cat) ? 100 - raw : raw);
        comps[cat.prefix] = { raw, checklist, formal, contrib };
        sum += contrib;
      }
      const rstar = round1(sum);
      const na = cats.flatMap((c) => c.subcategories).filter(subIsNA);
      return { rstar, tier: tierFor(rstar), comps, na };
    }

    // ------------------------------------------------------ justification
    // The page's justification for a category, then the notes from its category page.
    function categoryNotes(cat) {
      const notes = ctx.datasetNotes();
      return cat.subcategories.filter((s) => notes[s.id] && notes[s.id].trim()).map((s) => `${s.id}: ${notes[s.id].trim()}`);
    }
    function justificationText(cat) {
      const box = ((form().justification || {})[cat.prefix] || "").trim();
      return [box, ...categoryNotes(cat)].filter(Boolean).join("\n");
    }

    // ------------------------------------------------------------ export
    function buildJSON(now) {
      const r = compute();
      const info = infoValues();
      const components = {};
      for (const cat of cats) {
        const c = r.comps[cat.prefix];
        const comp = {
          label: cat.title,
          definition: cat.definition,
          rawScore: c.raw,
          weight: cat.weight,
          weightedContribution: round2(c.contrib),
          scoringMethod: c.formal ? "RCS_formal" : "rapid_assessment",
          justification: justificationText(cat),
        };
        if (c.formal) comp.rcsScore = rcsScore();
        else {
          comp.factors = {};
          for (const sub of cat.subcategories) {
            const v = subValue(sub);
            comp.factors[ctx.factorKey(sub.title)] = { condition: sub.title, present: v > 0, points: v, maxPoints: sub.points };
          }
        }
        components[cat.prefix] = comp;
      }
      return {
        assessmentTimestamp: now.toISOString(),
        dataset: { name: info.name.trim(), identifier: info.identifier.trim() },
        primaryDataCurator: { name: info.curator.trim(), email: info.curatorEmail.trim() },
        rStarCompositeScore: r.rstar,
        triageTier: r.tier.json,
        formula: DATA.form ? DATA.form.formula : "",
        components,
        framework: DATA.form ? DATA.form.framework : {},
      };
    }

    function buildText(now) {
      const r = compute();
      const info = infoValues();
      const rule = (ch) => ch.repeat(60) + "\n";
      let t = "R* VULNERABILITY ASSESSMENT\n" + rule("=");
      t += `Dataset: ${info.name.trim() || "(unnamed dataset)"}\n`;
      t += `Identifier: ${info.identifier.trim() || "(no identifier)"}\n`;
      t += `Primary data curator: ${info.curator.trim() || "(not specified)"}\n`;
      t += `Curator email: ${info.curatorEmail.trim() || "(not specified)"}\n`;
      t += `Assessment timestamp: ${now.toISOString().replace("T", " ").replace(/\.\d+Z$/, " UTC")}\n`;
      t += `R* composite score: ${r.rstar}  [${r.tier.json.toUpperCase()}]\n`;
      t += `Formula: ${DATA.form ? DATA.form.formula : ""}\n`;
      if (r.na.length) t += `NA on the R* Scoring App page, counted as 0: ${r.na.map((s) => s.id).join(", ")}\n`;
      t += "\n";
      for (const cat of cats) {
        const c = r.comps[cat.prefix];
        t += `${cat.prefix} — ${cat.title.toUpperCase()}\n` + rule("-");
        t += `  Raw score: ${c.raw}/100 (weight: ${cat.weight}, contributes: ${round1(c.contrib)})\n`;
        t += `  Scoring method: ${c.formal ? "Formal RCS" : "Rapid assessment"}\n`;
        if (c.formal) t += `  RCS score: ${c.raw}\n`;
        else
          for (const sub of cat.subcategories) {
            const v = subValue(sub);
            t += `  ${v > 0 ? "✓" : "✗"} [${v}/${sub.points}] ${sub.id} ${sub.title}${subIsNA(sub) ? " (NA)" : ""}\n`;
          }
        const j = justificationText(cat);
        if (j) t += `  JUSTIFICATION: ${j.replace(/\n/g, "\n    ")}\n`;
        t += "\n";
      }
      t += rule("=");
      t += "Framework: R* Composite Priority Index v2.0 (Diggs, Karl, Keeling)\n";
      t += "RCS reference: doi.org/10.5281/zenodo.15208172\n";
      t += "Triage thresholds: >=70 Mirror Now | 40-69 Stabilize & Mirror | <40 Monitor\n";
      return t;
    }

    // A save's contents without its time, to tell whether anything changed since.
    const saveState = () => {
      const j = buildJSON(new Date(0));
      delete j.assessmentTimestamp;
      return JSON.stringify(j);
    };

    // The supplement: each subcategory's place in the form and its web evidence score (web_evidence_prefill:
    // decisions 119 and 120, M33), and the NA scores this form counts as 0 (on Save, the ones Save set to 0; on a
    // download, the ones still NA). In the R* data's order.
    let naSetBySave = null;
    let experience = null; // the Dataset experience box (saveSection())

    function buildSupplement() {
      const all = DATA.categories.flatMap((c) => c.subcategories);
      const na = naSetBySave || all.filter(subIsNA).map((s) => s.id);
      naSetBySave = null;
      const prefill = {};
      for (const sub of all) prefill[sub.id] = { ...ctx.formPlace(sub), prefilled_score: ctx.evidenceScore(sub.id) };
      return {
        scorer: { experience: experience ? experience.ticked() : [] },
        na_set_to_zero: all.map((s) => s.id).filter((id) => na.includes(id)),
        web_evidence_prefill: prefill,
      };
    }

    // ------------------------------------------------------------ the page
    const live = {}; // elements update() refreshes

    // Only for a dataset with no scores yet (the page's how-to paragraph was removed, user's choice 2026-11-28).
    function introNote() {
      // categorizations, not scores: since 2026-12-11 every dataset has scores (all NA before categorizing).
      if (dataset.categorizations) return [];
      const why = dataset.research
        ? `${dataset.name} is not categorized yet`
        : `No web research has been run for ${dataset.name} yet`;
      return [el("p", { class: "lede", text: `${why}, so every box starts unchecked.` })];
    }

    const infoSection = () => ctx.infoSection();

    function scoreSection() {
      live.rstar = el("span");
      live.tierBadge = el("span", { class: "calc-tier-badge" });
      live.naNote = el("p", { class: "na-note" });
      const tiles = [
        el("div", { class: "score-tile total" }, [
          el("span", { class: "score-label", text: "R* composite" }),
          live.rstar,
          el("span", { class: "score-note" }, live.tierBadge),
        ]),
        // The R* Scoring App page's boxes (the user, 2026-12-11): "40% of R*" under the title, "Max 100" under the raw
        // score, then the "adds" line. No "N of N subcategories scored" line: here every subcategory counts (NA as 0).
        ...cats.map((cat) => {
          live[`raw-${cat.prefix}`] = el("span");
          live[`adds-${cat.prefix}`] = el("span", { class: "score-adds" });
          const max = cat.subcategories.reduce((a, s) => a + (s.points || 0), 0);
          return el("div", { class: "score-tile" }, [
            el("span", { class: "score-head" }, [
              el("span", { class: "score-label", text: `${cat.prefix} raw` }),
              cat.weight != null ? el("span", { class: "score-weight", text: `${Math.round(cat.weight * 100)}% of R*` }) : null,
            ]),
            el("span", { class: "score-box" }, [live[`raw-${cat.prefix}`], el("span", { class: "score-max", text: `Max ${max}` })]),
            // As on the R* Scoring App page (the user, 2026-12-11).
            cat.prefix === "RRS" ? el("span", { class: "score-scored-as", text: "scored (100 − RRS raw)" }) : null,
            el("span", { class: "score-note" }, live[`adds-${cat.prefix}`]),
          ]);
        }),
      ];
      return el("section", { class: "score-panel", "aria-labelledby": "calc-score-title" }, [
        el("h2", { id: "calc-score-title", text: "R* score" }),
        el("p", { class: "calc-formula" }, [
          "R* = 0.40·D + 0.30·P + 0.20·(100 − RRS) + 0.10·DIRS",
        ]),
        el("div", { class: "score-row" }, tiles),
        live.naNote,
        ctx.triageLegend(),
      ]);
    }

    // Whether the box was pre-filled, in the UReDI Calculator's wording (the user, 2026-12-11): the web evidence score
    // is where every box starts. Only the lead, no evidence text: the factor has its evidence panel.
    function prefillNote(sub) {
      const pre = ctx.researchScore(sub.id);
      const blank = isNA(pre);
      const text = blank
        ? "Not pre-filled."
        : `${pre > 0 ? "Checked" : "Unchecked"} (${pre} points) pre-filled. Change it if you judge otherwise.`;
      return el("p", { class: `calc-prefill${blank ? " blank" : ""}`, id: `prefill-${sub.id}`, text });
    }

    function factorRow(cat, sub) {
      const id = `cb-${sub.id}`;
      const box = el("input", { type: "checkbox", id, "aria-describedby": `${id}-detail prefill-${sub.id}` });
      box.addEventListener("change", () => {
        setSub(sub, box.checked);
        update(true);
      });
      live[`cb-${sub.id}`] = box;
      live[`pts-${sub.id}`] = el("span", { class: "calc-points", "aria-hidden": "true" });
      return el("li", { class: "calc-factor" }, [
        box,
        el("div", { class: "calc-factor-text" }, [
          el("label", { for: id }, [
            el("span", { class: "sub-id", text: sub.id }),
            " ",
            el("span", { class: "calc-cond", text: sub.title }),
            el("span", { class: "sr-only", text: `, ${sub.points} points` }),
          ]),
          el("p", { class: "calc-detail", id: `${id}-detail`, text: sub.description || "" }),
          prefillNote(sub), // above the evidence links (the user, 2026-12-11)
          // "Evidence for D-1" and, to its right, the category cards' "ⓘ What counts as evidence" (the user,
          // 2026-12-11): app.js's panel, the same text as on the category page.
          el("div", { class: "calc-ev-links" }, [evidenceButton(cat, sub), ctx.moreButton(sub)]),
        ]),
        live[`pts-${sub.id}`],
      ]);
    }

    // ----------------------------------------------------- evidence panel
    // "Evidence for P-1" opens the factor's evidence (the part of its card that drops down on the category page) in a
    // panel floating over this page, so the reader keeps their place here (the user, 2026-12-09; it was a link to the
    // category page). One panel for the page; long evidence scrolls inside it. It closes with its × button, Escape, a
    // click outside it or the same button, and focus goes back to the button. Its link opens the full card in a new tab.
    const pop = { panel: null, opener: null };
    document.getElementById("ev-pop")?.remove(); // from an earlier render (pageshow, storage)

    function evidenceButton(cat, sub) {
      const btn = el("button", {
        class: "calc-evidence",
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": "false",
        "aria-controls": "ev-pop",
      }, [
        "Evidence for ",
        sub.id,
        el("span", { class: "calc-evidence-caret", "aria-hidden": "true", text: " ▾" }),
      ]);
      btn.addEventListener("click", () => (pop.opener === btn ? closeEvidence() : openEvidence(cat, sub, btn)));
      return btn;
    }

    function evidenceBody(cat, sub) {
      const html = ctx.subHtml(cat.key, sub.id);
      const cov = ctx.coverage(html);
      const body = el("div", { class: "sub-panel ev-pop-body", tabindex: "0", role: "region", "aria-label": `Evidence for ${sub.id}` });
      if (cov.status === "none") {
        body.append(el("p", { class: "panel-empty", text: `${dataset.name} has not been categorized yet.` }));
      } else if (cov.status === "empty" && cov.gaps === 0) {
        body.append(el("p", { class: "panel-empty", text: "The research had nothing relevant to this subcategory." }));
      } else {
        body.innerHTML = html; // our own generated HTML from rstar-pipeline/output/categories/; not user input
        ctx.decoratePanel(body);
      }
      return body;
    }

    function openEvidence(cat, sub, btn) {
      closeEvidence(false);
      const close = el("button", { class: "ev-pop-close", type: "button", "aria-label": "Close the evidence panel", text: "×" });
      close.addEventListener("click", () => closeEvidence());
      const panel = el("div", {
        id: "ev-pop",
        class: "ev-pop",
        role: "dialog",
        "aria-modal": "false",
        "aria-labelledby": "ev-pop-title",
        tabindex: "-1",
      }, [
        el("div", { class: "ev-pop-head" }, [
          el("div", {}, [
            el("h2", { id: "ev-pop-title" }, [
              el("span", { class: "sub-id", text: sub.id }),
              " ",
              el("span", { text: sub.title }),
            ]),
          ]),
          close,
        ]),
        evidenceBody(cat, sub),
      ]);
      panel.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          ev.stopPropagation();
          closeEvidence();
        }
      });
      document.body.append(panel);
      pop.panel = panel;
      pop.opener = btn;
      btn.setAttribute("aria-expanded", "true");
      placeEvidence();
      panel.focus({ preventScroll: true });
    }

    // Below the button when there is room in the window, else above it; the body scrolls when the evidence is long.
    function placeEvidence() {
      const { panel, opener } = pop;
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
      panel.classList.toggle("is-above", !goBelow);
    }

    function closeEvidence(refocus = true) {
      const { panel, opener } = pop;
      if (!panel) return;
      panel.remove();
      opener.setAttribute("aria-expanded", "false");
      pop.panel = pop.opener = null;
      if (refocus && opener.isConnected) opener.focus();
    }

    // A click or focus outside the panel and its button closes it, leaving focus where the reader put it.
    const outside = (ev) => {
      if (!pop.panel || pop.panel.contains(ev.target) || pop.opener.contains(ev.target)) return;
      // Safari doesn't focus a clicked button: it focuses the nearest focusable ancestor (#main) instead, so a click
      // on the button again would close the panel here and its click reopen it.
      if (ev.type === "focusin" && ev.target.contains(pop.opener)) return;
      closeEvidence(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", placeEvidence);

    function rcsChoice(cat) {
      const radio = (value, label) => {
        const input = el("input", { type: "radio", name: "rcs-tier", value, checked: (value === "tier1") === formalRCS() });
        input.addEventListener("change", () => {
          if (!input.checked) return;
          updateForm((f) => (f.tier = value));
          update(true);
        });
        return el("label", { class: "calc-radio" }, [input, el("span", { text: label })]);
      };
      const scoreIn = el("input", { id: "rcs-score", type: "number", min: "0", max: "100", step: "1", inputmode: "numeric", "aria-describedby": "rcs-score-hint" });
      live.rcsInput = scoreIn; // update() fills it with the checklist score until one is entered
      if (rcsScore() !== null) scoreIn.value = String(rcsScore());
      // Left empty, the box goes back to showing the checklist score that is then used.
      scoreIn.addEventListener("blur", () => {
        if (rcsScore() === null && !scoreIn.value.trim()) update();
      });
      scoreIn.addEventListener("input", () => {
        const n = Number(scoreIn.value);
        const ok = scoreIn.value.trim() !== "" && Number.isInteger(n) && n >= 0 && n <= 100;
        updateForm((f) => (f.rcsScore = ok ? n : null));
        if (ok || !scoreIn.value) scoreIn.removeAttribute("aria-invalid");
        else scoreIn.setAttribute("aria-invalid", "true");
        update(true);
      });
      live.rcsField = el("div", { class: "field calc-rcs" }, [
        el("label", { for: "rcs-score", text: "Formal RCS score (0–100)" }),
        el("p", {
          class: "notes-hint",
          id: "rcs-score-hint",
          text:
            "A whole number. It starts at the Tier 2 checklist score; enter the formal RCS score to use it for R* " +
            "instead. The checklist scores stay as they are.",
        }),
        scoreIn,
      ]);
      return el("div", { class: "calc-rcs-box" }, [
        el("fieldset", { class: "calc-tier" }, [
          el("legend", { text: `How ${cat.title.toLowerCase()} is scored` }),
          radio("tier1", "Tier 1: a formal RCS Repository Resilience Scorecard has been completed"),
          radio("tier2", "Tier 2: use the rapid assessment checklist (no formal RCS available)"),
        ]),
        live.rcsField,
        el("p", { class: "notes-hint", text: "A formal RCS score is used on this page only; the R* Scoring App page keeps the checklist scores." }),
      ]);
    }

    function justificationBox(cat) {
      const id = `just-${cat.prefix}`;
      const area = el("textarea", { id, class: "notes-input", rows: "3", maxlength: "5000", "aria-describedby": `${id}-hint` });
      area.value = (form().justification || {})[cat.prefix] || "";
      area.addEventListener("input", () =>
        updateForm((f) => (f.justification = { ...(f.justification || {}), [cat.prefix]: area.value }))
      );
      const notes = categoryNotes(cat);
      return el("div", { class: "notes calc-just" }, [
        el("label", { for: id, text: `Assessor justification for ${cat.prefix}: ${cat.title}` }),
        el("p", {
          class: "notes-hint",
          id: `${id}-hint`,
          text:
            "Reasoning, context and gut-check notes: circumstances, institutional context or situational factors that " +
            "influenced your scoring but aren’t captured by the checklist.",
        }),
        area,
        notes.length
          ? el("div", { class: "calc-page-notes" }, [
              el("p", { class: "notes-hint", text: `Your notes from the ${cat.title} page (saved in the file after the justification):` }),
              el("ul", {}, notes.map((n) => el("li", { text: n }))),
            ])
          : null,
      ]);
    }

    function variableCard(cat) {
      const bodyId = `calc-body-${cat.prefix}`;
      const titleId = `calc-title-${cat.prefix}`;
      const btn = el("button", { class: "calc-var-toggle", type: "button", "aria-expanded": "false", "aria-controls": bodyId, id: titleId });
      live[`vscore-${cat.prefix}`] = el("span", { class: "calc-var-score" });
      btn.append(
        el("span", { class: "sub-id", text: cat.prefix }),
        el("span", { class: "calc-var-title", text: cat.title }),
        // "× 0.20 (inverted)" on RRS until 2026-12-08; its number is now 100 − the raw score instead (update()).
        el("span", { class: "calc-var-weight", text: `× ${cat.weight.toFixed(2)}` }),
        live[`vscore-${cat.prefix}`]
      );
      btn.insertAdjacentHTML("beforeend", ctx.CHEVRON);
      live[`total-${cat.prefix}`] = el("p", { class: "calc-total" });
      live[`factors-${cat.prefix}`] = el("ul", { class: "calc-factors", "aria-label": `${cat.title} factors` },
        cat.subcategories.map((s) => factorRow(cat, s)));
      const panel = el("div", { class: "calc-var-body", id: bodyId, role: "region", "aria-labelledby": titleId, hidden: true }, [
        el("p", { class: "calc-def", text: cat.definition }),
        // In place of the "NA on the R* Vulnerability Scoring page, counted as 0" tag on each NA factor (the user,
        // 2026-12-08).
        el("p", { class: "calc-def-na", text: "An unchecked value = 0 for the calculator (there is no NA option)" }),
        isRRS(cat) ? rcsChoice(cat) : null,
        live[`factors-${cat.prefix}`],
        live[`total-${cat.prefix}`],
        justificationBox(cat),
      ]);
      btn.addEventListener("click", () => setOpen(btn, panel, btn.getAttribute("aria-expanded") !== "true"));
      return el("li", { class: "calc-var", id: `calc-${cat.prefix}` }, [el("h2", { class: "calc-var-head" }, btn), panel]);
    }

    function setOpen(btn, panel, open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      btn.closest(".calc-var").classList.toggle("is-open", open);
    }

    function saveSection() {
      const exported = (now) => (live.timestamp.textContent = `Assessment exported: ${ctx.formatTime(now.toISOString())}`);
      // The Dataset experience box to the left of the scorer ID, as on the R* Vulnerability Scoring page (the user,
      // 2026-12-10; decision 94). Required before Save score; one choice per dataset for the three forms.
      experience = ctx.experienceBox(dataset.id);
      const scorer = ctx.scorerField({ hintBelow: true });
      // A save just opened from View Scores (app.js openFromSave(), M21): the "Last saved" line is that save.
      const opened = ctx.takeOpenedSave && ctx.takeOpenedSave();
      if (opened) {
        const s = readCalc();
        s.serverSaves[dataset.id] = { timestamp: opened.received_at, filename: "", state: saveState(), scorerId: opened.scorer_id };
        ctx.writeKey(ctx.CALC_KEY, s);
      }
      const controls = ctx.saveControls({
        source: "calculator",
        scorer,
        build: buildJSON,
        supplement: buildSupplement,
        ready: experience.ready,
        confirm: () => Promise.resolve(true), // no NA dialog here: the calculator counts NA as 0
        // Save sets every NA subcategory to a chosen 0, on the R* pages too, so the score graph shows this form's
        // scores (the user, 2026-12-08; decision 42 in notes/backend-save-milestones.md). "Reset" sets them back.
        beforeSave: () => {
          const na = cats.flatMap((c) => c.subcategories).filter(subIsNA);
          naSetBySave = na.map((s) => s.id);
          if (!na.length) return "";
          na.forEach((sub) => ctx.setChoice(sub, 0));
          update();
          return na.length === 1
            ? " The 1 NA score was set to 0."
            : ` The ${na.length} NA scores were set to 0.`;
        },
        state: saveState,
        readLast: () => readCalc().serverSaves[dataset.id],
        writeLast: (record) => {
          const s = readCalc();
          s.serverSaves[dataset.id] = record;
          ctx.writeKey(ctx.CALC_KEY, s);
        },
        onExport: exported,
      });
      live.showLast = controls.showLast;

      live.actionStatus = el("p", { class: "save-status", role: "status" });
      const copy = (label, make, done) => {
        const b = el("button", { class: "btn", type: "button", text: label });
        b.addEventListener("click", async () => {
          const now = new Date();
          exported(now);
          try {
            await navigator.clipboard.writeText(make(now));
            live.actionStatus.textContent = done;
          } catch {
            live.actionStatus.textContent = "This browser didn’t allow copying. Use “Download score” instead.";
          }
        });
        return b;
      };
      const print = el("button", { class: "btn", type: "button", text: "Print" });
      print.addEventListener("click", () => {
        exported(new Date());
        window.print();
      });
      // "Reset dataset score" and "Clear dataset score" beside it (the user, 2026-12-11; "Reset" until that day, then
      // "Reset scores" and "Clear scores"), on their own row under the Copy results row (the user, later that day; at
      // the end of that row before).
      const reset = el("button", { class: "btn calc-reset", type: "button", text: "Reset dataset score" });
      reset.addEventListener("click", resetScores);
      const clear = el("button", { class: "btn calc-clear", type: "button", text: "Clear dataset score" });
      clear.addEventListener("click", clearScores);

      return el("section", { class: "calc-box calc-save", "aria-labelledby": "calc-save-title" }, [
        el("h2", { id: "calc-save-title", text: "Save your scores" }),
        el("p", {
          class: "score-intro",
          text:
            "Save score sends this form to the workshop's server, with the date and time. The form has no name or email, " +
            "so it stays anonymous; tick at least one Dataset experience box. Your scorer ID keeps your saves together, " +
            "and saving again replaces your earlier save for this dataset. “Download score” keeps one on your computer too.",
        }),
        el("div", { class: "save-who save-who-calc" }, [experience.node, scorer.node]),
        ...controls.nodes,
        el("div", { class: "calc-actions" }, [
          copy("Copy results", buildText, "Results copied to the clipboard."),
          copy("Copy JSON", (now) => JSON.stringify(buildJSON(now), null, 2), "JSON copied to the clipboard."),
          print,
        ]),
        el("div", { class: "calc-score-actions" }, [reset, clear]),
        el("p", {
          class: "calc-reset-note",
          text:
            "Reset dataset score puts every score back to its pre-filled value (the web evidence score; NA where it " +
            "wasn’t pre-filled, counted as 0 here) and turns off the formal RCS score. Clear dataset score unchecks " +
            "every box, the pre-filled ones too. Both change the scores on the R* Scoring App page too; your justifications " +
            "and the Dataset box are kept.",
        }),
        live.actionStatus,
      ]);
    }

    // Scores only (2026-12-11; "Reset" cleared the page's fields and justifications too): the checkboxes and the
    // formal RCS score. The Dataset box and the justifications stay.
    function scoresOnly() {
      updateForm((f) => {
        delete f.tier;
        delete f.rcsScore;
      });
    }
    function afterScores(message, button) {
      render(ctx);
      const st = document.querySelector(".calc-reset-note + .save-status");
      if (st) st.textContent = message;
      document.querySelector(`.calc-score-actions .${button}`).focus();
    }

    function resetScores() {
      const ask =
        `Reset the scores on the R* Scoring Calculator for ${dataset.name}? Every score goes back to its pre-filled ` +
          "value, the web evidence score (on the R* Scoring App page too), and the formal RCS score is turned " +
          "off. Your justifications and notes are kept.";
      if (!window.confirm(ask)) return;
      ctx.clearChoices(cats.flatMap((c) => c.subcategories.map((sub) => sub.id)));
      scoresOnly();
      afterScores("Scores reset to the pre-filled values.", "calc-reset");
    }

    function clearScores() {
      const ask =
        `Clear the scores on the R* Scoring Calculator for ${dataset.name}? Every box is unchecked (0 points), the ` +
          "pre-filled ones too (on the R* Scoring App page too), and the formal RCS score is turned off. " +
          "Your justifications and notes are kept. Reset dataset score brings the pre-filled values back.";
      if (!window.confirm(ask)) return;
      cats.forEach((c) => c.subcategories.forEach((sub) => ctx.setChoice(sub, 0)));
      scoresOnly();
      afterScores("Every score cleared.", "calc-clear");
    }

    function aboutSection() {
      const link = (href, text) => el("a", { href, text });
      return el("section", { class: "calc-box calc-about", "aria-labelledby": "calc-about-title" }, [
        el("h2", { id: "calc-about-title", text: "About this tool" }),
        el("p", {
          text:
            "This calculator implements the R* Composite Priority Index, a rapid assessment methodology for operational " +
            "triage in climate data preservation. R* is designed for crisis conditions — it assumes institutional " +
            "instability rather than steady-state operations, and explicitly accounts for the human expertise dimension " +
            "of data risk. It is not a substitute for strategic value assessment (see Karl utility scoring); it provides " +
            "the urgency signal that tells you where to look first.",
        }),
        el("ul", {}, [
          el("li", {}, [
            el("strong", { text: "R* framework:" }),
            " S.C. Diggs, T.R. Karl, R. Keeling — Ensemble Approach to Data Risk Assessment (v2.0). Developed through 70+ " +
              "structured expert interviews and validated through application to NOAA, IRI, and NODD dataset inventories.",
          ]),
          el("li", {}, [
            el("strong", { text: "RRS formal instrument:" }),
            " Repository Crisis Scorecards project — ",
            link("https://doi.org/10.5281/zenodo.15208172", "doi.org/10.5281/zenodo.15208172"),
            " — based on Schuster, Mayernik, Mullendore & Marquis (2023), ",
            el("em", { text: "Bull. Amer. Meteor. Soc." }),
            ", 104, E2053–E2064. Contact: ",
            link("mailto:rcs@esipfed.org", "rcs@esipfed.org"),
          ]),
          el("li", {}, [el("strong", { text: "Associated with:" }), " CO-DAN (Climate/Ocean Data Action Network) and ESIP"]),
        ]),
        el("p", { class: "calc-version", text: "Knowledge Graph Template v5.0 (2026-04-03) · Calculator v2.0" }),
      ]);
    }

    // Bring every number, box and line in line with the stored scores.
    function update(announce) {
      const r = compute();
      if (announce) live.announce.textContent = `R* ${r.rstar}: ${r.tier.label}.`;
      live.rstar.replaceChildren(ctx.scoreValue(r.rstar, "big"));
      live.tierBadge.className = `calc-tier-badge ${r.tier.cls}`;
      live.tierBadge.textContent = `${r.tier.icon} ${r.tier.label}`;
      live.naNote.hidden = r.na.length === 0;
      live.naNote.textContent =
        `${r.na.length} of ${cats.flatMap((c) => c.subcategories).length} subcategories are NA on the R* Scoring App page (${r.na.map((s) => s.id).join(", ")}). ` +
        "They count as 0 here. The R* Scoring App page shows R* as NA until each has a score.";
      for (const cat of cats) {
        const c = r.comps[cat.prefix];
        live[`raw-${cat.prefix}`].replaceChildren(ctx.scoreValue(c.raw));
        // "adds 0.3 × 35 = 10.5", the amount in bold (app.js's addsParts(), shared with the R* Scoring App page;
        // the user, 2026-12-11).
        live[`adds-${cat.prefix}`].replaceChildren(...ctx.addsParts(cat, c.raw, round1(c.contrib)));
        // Beside the weight, what the weight multiplies: the raw score, or for RRS 100 − its raw score (the user,
        // 2026-12-08), so a resilient repository lowers R*. RRS shows the subtraction, "100 − 25 = 75" (the user,
        // 2026-12-11, option 1 of three; the number alone before), in two parts that stack at phone width (styles.css).
        if (isRRS(cat)) {
          live[`vscore-${cat.prefix}`].replaceChildren(
            el("span", { text: `100 − ${c.raw}` }), " ", el("span", { text: `= ${100 - c.raw}` }));
        } else {
          live[`vscore-${cat.prefix}`].textContent = String(c.raw);
        }
        live[`vscore-${cat.prefix}`].title = isRRS(cat) ? `100 − raw score ${c.raw}` : "";
        // "Raw score: N" ("Raw score: N / 100" until 2026-12-08, the user).
        live[`total-${cat.prefix}`].replaceChildren("Raw score: ", el("strong", { text: String(c.checklist) }));
        for (const sub of cat.subcategories) {
          const v = subValue(sub);
          live[`cb-${sub.id}`].checked = v > 0;
          live[`pts-${sub.id}`].textContent = `+${sub.points}${v > 0 ? " ✓" : ""}`;
          live[`pts-${sub.id}`].classList.toggle("earned", v > 0);
        }
        if (isRRS(cat)) {
          // Tier 1 hides the Tier 2 checklist, whether or not a formal score has been entered (user, 2026-11-28).
          const formal = formalRCS();
          live.rcsField.hidden = !formal;
          live[`factors-${cat.prefix}`].hidden = formal;
          live[`total-${cat.prefix}`].hidden = formal;
          // Until a formal score is entered, the box shows the checklist score, which is what R* uses. Not while
          // someone is typing in it (an emptied box refills when it loses focus).
          const box = live.rcsInput;
          if (rcsScore() === null && document.activeElement !== box && !box.hasAttribute("aria-invalid"))
            box.value = String(c.checklist);
        }
      }
      live.result.className = `calc-result ${r.tier.cls}`;
      live.result.replaceChildren(
        el("p", { class: "calc-result-score", text: `R* = ${r.rstar}` }),
        el("p", { class: "calc-result-tier" }, [el("span", { class: "calc-result-icon", "aria-hidden": "true", text: `${r.tier.icon} ` }), r.tier.label]),
        el("p", { class: "calc-result-action", text: r.tier.action })
      );
      if (live.showLast) live.showLast();
    }

    // ------------------------------------------------------------- draw
    const list = el("ol", { class: "calc-vars" }, cats.map(variableCard));
    const setAll = (open) =>
      list.querySelectorAll(".calc-var").forEach((card) =>
        setOpen(card.querySelector(".calc-var-toggle"), card.querySelector(".calc-var-body"), open)
      );
    live.result = el("div", { class: "calc-result" });
    live.timestamp = el("p", { class: "calc-timestamp" });
    live.announce = el("p", { class: "sr-only", "aria-live": "polite" });

    main.replaceChildren(
      // The heading was "R* Calculator", then "R* vulnerability scoring calculator" (the user, 2026-12-08); its tab, breadcrumb and title say "R* Scoring Calculator".
      el("h1", { text: "R* Vulnerability Scoring Calculator" }),
      el("p", {
        class: "lede",
        text:
          "Rapid assessment tool for evaluating climate data vulnerability using the R* Composite Priority Index — a " +
          "framework for operational triage in climate data preservation.",
      }),
      ctx.datasetStrip(), // the dataset box at the top of every R* page (the user, 2026-12-08)
      ...introNote(),
      infoSection(),
      scoreSection(),
      el("div", { class: "toolbar" }, [
        el("button", { class: "btn", type: "button", onclick: () => setAll(true), text: "Expand all" }),
        el("button", { class: "btn", type: "button", onclick: () => setAll(false), text: "Collapse all" }),
      ]),
      list,
      el("section", { class: "calc-result-wrap", "aria-label": "Triage result" }, live.result),
      live.timestamp,
      saveSection(),
      aboutSection(),
      live.announce
    );
    update();
    document.title = "R* Scoring Calculator · R* Vulnerability Scoring";
    openFromHash();
  }

  // "#calc-D" in the address (the links on View Scores' graph, G-13 of notes/view-scores-graphs-plan.md): open that
  // category's card, move to it and focus its button.
  function openFromHash() {
    const m = /^#calc-([A-Z]+)$/.exec(location.hash);
    if (!m) return;
    const btn = document.getElementById(`calc-title-${m[1]}`);
    if (!btn || btn.getAttribute("aria-expanded") === "true") return;
    btn.click();
    // After the page has loaded: the browser's own move to #calc-D (the card's <li>, which can't take focus) comes
    // after this script and would leave focus on the page.
    const move = () => {
      btn.closest(".calc-var").scrollIntoView({ block: "start" });
      btn.focus({ preventScroll: true });
    };
    if (document.readyState === "complete") move();
    else window.addEventListener("load", () => setTimeout(move, 0), { once: true });
  }

  window.RSTAR_CALCULATOR = { render };
})();
