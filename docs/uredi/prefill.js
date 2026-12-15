/* UReDI Calculator pre-fill (this project's addition to the colleague's page; notes/uredi-prefill-plan.md).

   index.html?dataset=<id> fills Part A and every component that has a level in ../data/uredi-prefill.json (written by
   rstar-pipeline/processing/scripts/uredi/build_uredi_prefill.py). A level is selected through the page's own
   selectOpt(), so the score panel updates as if it had been clicked. A note ("Level N pre-filled." or "Not pre-filled.") just above the
   component's Reasoning box gives the level, its evidence (the facts, no reasoning), for a close call a "To weigh:"
   line (the neighbouring level and why; the scorer decides) and "Source: web research"; the
   Reasoning box itself is left empty, for the scorer's own notes (the user, 2026-12-09). Without a dataset, or for one the file
   doesn't have, the page stays as it came. The colleague's scoring code and export are not changed.

   Part A's dataset name comes from the dataset's metadata and can't be edited (the user, 2026-12-10; decision 97 in
   notes/backend-save-milestones.md): the same name as the R* forms' Dataset box, read from ../data/datasets.json as
   save.js does. Its label says "from metadata". The PID and the curator's name start as the R* Scoring Calculator's
   "Identifier" and "Primary data curator": what this browser typed there (rstar-calculator-v1 →
   datasets[id].info.identifier and .curator), else the metadata's (for the PID the DOI, else the primary data
   endpoint's URL; build_data.py gives the R* pages the same). Both stay editable (the PID since 2026-12-15, decision
   150). A dataset on the dashboard but not in uredi-prefill.json gets these three too.

   <html data-prefill="..."> says what happened: "done", "none" (no entry or no ?dataset=) or "failed".
   window.UREDI_PREFILLED holds the levels it selected ({component key: level}), for reset-scores.js's "Reset dataset score". */
(function () {
  "use strict";

  const root = document.documentElement;
  const id = new URLSearchParams(window.location.search).get("dataset");
  window.UREDI_PREFILLED = {}; // the levels selected below (reset-scores.js)
  if (!id) {
    root.dataset.prefill = "none";
    return;
  }

  // From the research pre-fill. Name, PID and curator's name come from the metadata (metadataFields() below).
  const PART_A = [
    ["f_curemail", "curator_email"],
    ["f_curorcid", "curator_orcid"],
  ];
  const CALC_KEY = "rstar-calculator-v1"; // app.js: { datasets: { "<id>": { info: {...} } } }

  // A note's colours: the page's own --primary-dk text on a light tint of --primary (10.6:1).
  const style = document.createElement("style");
  style.textContent =
    ".prefill-note{font-size:0.78125rem;color:var(--primary-dk);background:rgba(13,92,99,.07);" +
    "border-left:3px solid var(--primary);border-radius:4px;padding:5px 10px;margin:4px 0 8px;line-height:1.5}" +
    ".prefill-note span{display:block}.prefill-note .prefill-evidence{margin-top:3px;color:var(--ink)}" +
    ".prefill-note .prefill-weigh{margin-top:3px;font-style:italic}" +
    ".prefill-note.blank{border-left-color:var(--ink-soft);color:var(--ink-soft)}" +
    "#f_dsname[readonly]{background:var(--paper);cursor:default}" +
    "#prefillNotice{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--primary);" +
    "border-radius:6px;padding:11px 15px;margin-top:26px;font-size:0.84375rem;color:var(--ink);line-height:1.6}";
  document.head.appendChild(style);

  function setField(fieldId, value) {
    const el = document.getElementById(fieldId);
    if (!el || !value) return;
    el.value = value;
    // The page's own listeners (the PID type hint) run as if it had been typed.
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // The R* Scoring Calculator's curator or identifier for the dataset: as typed in this browser, else the metadata's
  // (app.js's infoValues(), where an edit to an empty box counts too).
  function rstarField(key, metaValue) {
    try {
      const info = ((((JSON.parse(localStorage.getItem(CALC_KEY)) || {}).datasets || {})[id] || {}).info) || {};
      if (typeof info[key] === "string") return info[key];
    } catch {
      /* the metadata's */
    }
    return metaValue || "";
  }

  // The name read only, with "from metadata" in its label as the page marks its "auto" fields.
  function lockField(fieldId, value) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.value = value;
    input.readOnly = true;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const label = input.closest(".field") && input.closest(".field").querySelector("label.flab");
    if (label && !label.querySelector(".opt")) {
      const tag = document.createElement("span");
      tag.className = "opt";
      tag.textContent = "from metadata";
      label.append(" ", tag);
    }
  }

  function metadataFields(d) {
    if (!d) return;
    const endpoints = (d.access_endpoints || []).slice().sort((a, b) => (a.role !== "primary") - (b.role !== "primary"));
    const url = (endpoints.find((e) => e.url) || {}).url;
    lockField("f_dsname", d.name || "");
    // The PID and curator start as the R* Scoring Calculator's, and stay editable (decisions 97 and 150).
    [["f_pid", "identifier", d.doi || url], ["f_curname", "curator", d.curator]].forEach(function (f) {
      const input = document.getElementById(f[0]);
      if (!input) return;
      input.value = rstarField(f[1], f[2]);
      input.dispatchEvent(new Event("input", { bubbles: true })); // the PID type hint
    });
  }

  function addNote(key, lead, evidence, blank, weigh) {
    const block = document.getElementById("qb-" + key);
    if (!block) return null;
    const note = document.createElement("p");
    note.className = "prefill-note" + (blank ? " blank" : "");
    note.id = "prefill-note-" + key;
    const parts = [[lead, "prefill-lead"]];
    if (evidence) parts.push([evidence, "prefill-evidence"]);
    // A close call from the review (the user, 2026-12-09): what the scorer may weigh against the level.
    if (evidence && weigh) parts.push(["To weigh: " + weigh, "prefill-weigh"]);
    if (evidence) parts.push(["Source: web research", "prefill-source"]);
    parts.forEach(function (part) {
      const span = document.createElement("span");
      span.className = part[1];
      span.textContent = part[0];
      note.appendChild(span);
    });
    // Just above the row holding the Reasoning box (which stays the scorer's own) and the references.
    const foot = block.querySelector(".q-foot");
    if (foot) block.insertBefore(note, foot);
    else block.appendChild(note);
    const opts = block.querySelector(".opts");
    if (opts) {
      opts.setAttribute("role", "radiogroup");
      opts.setAttribute("aria-label", "Rubric level");
      opts.setAttribute("aria-describedby", note.id);
    }
    const why = document.getElementById("why-" + key);
    if (why) why.setAttribute("aria-describedby", note.id);
    return note;
  }

  function fillComponent(key, entry) {
    if (!entry) return false;
    const evidence = (entry.evidence || "").trim();
    const weigh = (entry.to_weigh || "").trim();
    const level = entry.score;
    const rows = document.querySelectorAll("#qb-" + key + " .opt-row");
    if (Number.isInteger(level) && level >= 1 && level <= rows.length && typeof selectOpt === "function") {
      selectOpt(rows[level - 1], key, level);
      window.UREDI_PREFILLED[key] = level;
      // The notes have no "From the research:" lead: each ends "Source: web research" (the user, 2026-12-09).
      addNote(key, "Level " + level + " pre-filled. Change it if you judge otherwise.",
        evidence, false, weigh);
      return true;
    }
    if (evidence) {
      addNote(key, "Not pre-filled.", evidence.replace(/^Not pre-filled\.\s*/, ""), true, weigh);
    }
    return false;
  }

  function showNotice(entry, count) {
    const notice = document.createElement("p");
    notice.id = "prefillNotice";
    const name = document.createElement("strong");
    name.textContent = entry.part_a.name || id;
    notice.append(
      "Pre-filled for ",
      name,
      " from this project's dataset metadata and web research: Part A (Dataset & Curator) and " + count +
        " of 15 components. A note above each Reasoning box gives what the research found; change anything you " +
        "judge otherwise. Part B (Operator) is yours to fill in."
    );
    const grid = document.querySelector(".wrap > .grid");
    if (grid) grid.parentNode.insertBefore(notice, grid);
  }

  // The dashboard's datasets: a failure here leaves Part A's name, PID and curator to the research pre-fill.
  const datasets = fetch("../data/datasets.json")
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (data) {
      return ((data && data.datasets) || []).find(function (d) {
        return d.id === id;
      }) || null;
    })
    .catch(function () {
      return null;
    });

  Promise.all([
    fetch("../data/uredi-prefill.json").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }),
    datasets,
  ])
    .then(function (both) {
      const data = both[0];
      const dataset = both[1];
      const entry = data && data.datasets && data.datasets[id];
      if (dataset) metadataFields(dataset);
      else if (entry) {
        // No dashboard entry to read: the pre-fill's own, still editable.
        setField("f_dsname", (entry.part_a || {}).name);
        setField("f_pid", (entry.part_a || {}).pid);
        setField("f_curname", (entry.part_a || {}).curator_name);
      }
      if (!entry) {
        root.dataset.prefill = "none";
        return;
      }
      PART_A.forEach(function (pair) {
        setField(pair[0], (entry.part_a || {})[pair[1]]);
      });
      let count = 0;
      Object.keys(entry.components || {}).forEach(function (key) {
        if (fillComponent(key, entry.components[key])) count += 1;
      });
      showNotice(entry, count);
      root.dataset.prefill = "done";
    })
    .catch(function (err) {
      console.warn("UReDI pre-fill not loaded:", err);
      // Name, PID and curator still come from the metadata.
      datasets.then(metadataFields).finally(function () {
        root.dataset.prefill = "failed";
      });
    });
})();
