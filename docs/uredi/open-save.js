/* Open the scorer's save on the UReDI Calculator (this project's addition to the colleague's page, like prefill.js;
   milestone M21 in notes/backend-save-milestones.md, decisions 80, 83 and 85).

   After the pre-fill, index.html?dataset=<id> asks the server for this browser's scorer ID's save of this form for
   the dataset (GET ../api/scorers/<id>/saves/uredi_calculator/<dataset>). When there is one, its levels (through the
   page's own selectOpt(), so the score panel updates as if clicked; a part the save left unscored is cleared), its
   Reasoning boxes, Part A (but the name and PID, which come from the metadata, decision 97) and the operator's
   fields are put back, and a note above the form says so. The research
   notes above each Reasoning box stay, saying what the research suggested. With no scorer ID, no save or no server,
   the page keeps the pre-fill (a failed request is noted). Save (save.js) is unchanged: its supplement still compares
   with the pre-fill (decision 83). The assessment date stays today's, as the page sets it.

   The save's Dataset experience (its supplement's scorer.experience) fills the box only when this browser has none
   ticked for the dataset (decision 96): the page opens the save on every visit, so a tick made since on another form
   is kept. It goes in the three forms' shared store (save-core.js); save.js's box follows on "rstar-experience".

   <html data-saved="..."> says what happened: "opened", "none" or "failed". open-at.js waits for it. */
(function () {
  "use strict";

  const root = document.documentElement;
  const id = new URLSearchParams(window.location.search).get("dataset");
  const SCORER_KEY = "rstar-scorer-v1"; // save-core.js
  const LAST_KEY = "uredi-last-server-save-v1"; // save.js: { "<dataset id>": { timestamp, filename, state, scorerId } }
  const ASSESSOR_KEY = "rstar-assessor-v1"; // save-core.js: { name, email, experience: { "<dataset id>": [...] } }
  const BOXES = ["expert", "never_used", "light_user", "heavy_user"]; // save-core.js EXPERIENCE, the boxes shown now

  // Decision 96: the save's ticks, when this browser has none for the dataset.
  function fillExperience(save) {
    const theirs = ((save.supplement || {}).scorer || {}).experience;
    if (!Array.isArray(theirs) || !theirs.some((v) => BOXES.includes(v))) return;
    try {
      const all = JSON.parse(localStorage.getItem(ASSESSOR_KEY)) || {};
      const mine = (all.experience || {})[id];
      if (Array.isArray(mine) && mine.some((v) => BOXES.includes(v))) return;
      all.experience = Object.assign({}, all.experience, { [id]: theirs.filter((v) => BOXES.includes(v)) });
      localStorage.setItem(ASSESSOR_KEY, JSON.stringify(all));
      document.dispatchEvent(new Event("rstar-experience"));
    } catch {
      /* the box stays as it was */
    }
  }

  function scorerId() {
    try {
      const saved = JSON.parse(localStorage.getItem(SCORER_KEY));
      const sid = saved && saved.id;
      return typeof sid === "string" && /^[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(sid) ? sid : null;
    } catch {
      return null;
    }
  }

  function finish(state) {
    root.dataset.saved = state;
  }

  // The note's look: the pre-fill notice's (#prefillNotice, the page's own colours; --ink on --card is 15:1).
  const style = document.createElement("style");
  style.textContent =
    "#savedNotice{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--primary);" +
    "border-radius:6px;padding:11px 15px;margin-top:26px;font-size:0.84375rem;color:var(--ink);line-height:1.6}" +
    "#savedNotice.failed{border-left-color:#a3261b}";
  document.head.appendChild(style);

  function showNotice(parts, failed) {
    const notice = document.createElement("p");
    notice.id = "savedNotice";
    notice.setAttribute("role", "status");
    if (failed) notice.className = "failed";
    notice.append.apply(notice, parts);
    const pre = document.getElementById("prefillNotice");
    const grid = document.querySelector(".wrap > .grid");
    if (pre) {
      pre.parentNode.insertBefore(notice, pre);
      if (!failed) pre.hidden = true;
    } else if (grid) grid.parentNode.insertBefore(notice, grid);
  }

  function setField(fieldId, value) {
    const el = document.getElementById(fieldId);
    if (!el || value === undefined || value === null) return;
    el.value = String(value);
    el.dispatchEvent(new Event("input", { bubbles: true })); // the page's own listeners (PID hint, slider label)
  }

  // The page's keys: "Iint" for the form's "I_int".
  const pageKey = (key) => (key === "I_int" ? "Iint" : key);

  function setLevel(key, level) {
    const rows = document.querySelectorAll("#qb-" + key + " .opt-row");
    if (Number.isInteger(level) && level >= 1 && level <= rows.length) {
      selectOpt(rows[level - 1], key, level);
      return;
    }
    delete scores[key]; // the page's own scores (index.html)
    rows.forEach(function (row) {
      row.classList.remove("sel");
      const input = row.querySelector("input");
      if (input) input.checked = false;
    });
  }

  // The research notes stay, but the level shown is the save's, so they no longer say "pre-filled".
  function retitleResearchNotes() {
    document.querySelectorAll(".prefill-note .prefill-lead").forEach(function (lead) {
      const m = /^Level (\d) pre-filled\./.exec(lead.textContent);
      if (m) lead.textContent = "The research suggested level " + m[1] + ".";
      else if (/^Not pre-filled\./.test(lead.textContent)) lead.textContent = "The research suggested no level.";
    });
  }

  function apply(save) {
    const form = save.form || {};
    const ds = form.dataset || {};
    // The name and PID are the metadata's when prefill.js locked them (decision 97); the curator is the scorer's.
    if (!document.getElementById("f_dsname").readOnly) setField("f_dsname", ds.name);
    if (!document.getElementById("f_pid").readOnly) setField("f_pid", ds.pid);
    setField("f_curname", ds.curator_name);
    setField("f_curemail", ds.curator_email);
    setField("f_curorcid", ds.curator_orcid);
    const op = form.operator || {};
    setField("f_opname", op.name);
    setField("f_opemail", op.email);
    setField("f_oporcid", op.orcid);
    setField("f_opnotes", op.notes);
    if (Number.isInteger(op.experience_self_rating)) setField("expSlider", op.experience_self_rating);
    const comps = form.components || {};
    Object.keys(comps).forEach(function (key) {
      const c = comps[key] || {};
      setLevel(pageKey(key), c.score);
      setField("why-" + pageKey(key), c.reasoning || "");
    });
    recompute(); // the page's own (index.html), after any level was cleared
    retitleResearchNotes();
    fillExperience(save);

    // save.js's "Last saved on the server …" line: this is that save, with no changes yet.
    try {
      const a = buildAssessment();
      delete a.exported_at;
      const all = JSON.parse(localStorage.getItem(LAST_KEY)) || {};
      all[id] = { timestamp: save.received_at, filename: "", state: JSON.stringify(a), scorerId: save.scorer_id };
      localStorage.setItem(LAST_KEY, JSON.stringify(all));
      document.dispatchEvent(new Event("change")); // save.js redraws the line on a change
    } catch {
      /* the line keeps what it had */
    }

    const when = new Date(save.received_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    const name = document.createElement("strong");
    name.textContent = ds.name || id;
    showNotice([
      "Opened your save of " + when + " for ",
      name,
      " (scorer ID " + save.scorer_id + "): its levels, Reasoning and details. Save replaces it. The note above " +
        "each Reasoning box still gives what the research found.",
    ]);
  }

  function open() {
    const sid = scorerId();
    if (!sid) return finish("none");
    fetch("../api/scorers/" + encodeURIComponent(sid) + "/saves/uredi_calculator/" + encodeURIComponent(id),
      { cache: "no-store" })
      .then(function (r) {
        if (r.status === 404) return null;
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (save) {
        if (!save) return finish("none");
        apply(save);
        finish("opened");
      })
      .catch(function (err) {
        console.warn("UReDI: your save could not be opened:", err);
        showNotice(["Your save couldn't be opened, so the page shows the research pre-fill. Reload the page to " +
          "try again."], true);
        finish("failed");
      });
  }

  if (!id) return finish("none");
  if (root.dataset.prefill) return open();
  const watch = new MutationObserver(function () {
    if (!root.dataset.prefill) return;
    watch.disconnect();
    open();
  });
  watch.observe(root, { attributes: true, attributeFilter: ["data-prefill"] });
})();
