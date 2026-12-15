/* UReDI Calculator: Save, "Download score" and "Download all my scores" (this project's addition to the colleague's
   page; milestone M15 in notes/backend-save-milestones.md, design in notes/scoring-record-plan.md).

   It loads ../assets/save-core.js (the scorer ID, the server calls and the messages the R* pages use) and adds a
   "Save your scores" card at the end of the scoring column, after Importance (not in the results column: that one
   is sticky, and a taller one would hide the colleague's "Export & Save" card until the end of the page). Save sends
     {source: "uredi_calculator", datasetId, scorerId, prefillVersion, assessment, supplement}
   where "assessment" is exactly what the colleague's "Download JSON" writes (the page's own buildAssessment()), and
   the supplement says, per component, the level the pre-fill selected (from ../data/uredi-prefill.json, as
   prefill.js reads it), where it came from, and whether the level now differs. prefillVersion is the first 12 hex
   digits of the pre-fill file's SHA-256. The dataset is ?dataset= from the dashboard card; without one the page can't
   save (it says why) but can still download.

   Since 2026-12-10 the card has the R* pages' "Dataset experience" box (save-core.js's experienceBox()) to the left of
   "Your scorer ID": one choice per dataset for the three forms, so a box ticked here is ticked on the R* pages too and
   the other way round, also in a page already open in another tab. Save score needs one ticked; the supplement carries
   them as scorer.experience (decisions 94 and 95 in notes/backend-save-milestones.md).

   The colleague's scoring code, buttons and export are not changed. The page keeps no scores in the browser, so the
   messages say to keep the page open (the R* pages' say the scores are kept). #urediSave gets data-ready="true" once
   the card is built. */
(function () {
  "use strict";

  const datasetId = new URLSearchParams(window.location.search).get("dataset") || null;
  const SOURCE = "uredi_calculator";
  const FORM_NAME = "uredi-calculator";
  const LAST_KEY = "uredi-last-server-save-v1"; // { "<dataset id>": { timestamp, filename, state, scorerId } }
  const PAGE_KEYS = ["U", "Rs", "ETC", "SC", "PC", "SAS", "PCS", "PRS", "TL", "TR", "SE", "SR", "Iint", "D", "Q"];
  const formKey = (k) => (k === "Iint" ? "I_int" : k); // the form writes I_int (buildAssessment())

  // This page keeps nothing in the browser, so these replace the R* pages' "your scores are kept" messages.
  const SEND_COPY = "If it keeps failing, use “Download score” and send the file to the workshop organizer.";
  const KEEP_OPEN = "Your scores are still on this page: don't close or reload this page.";
  const MESSAGES = {
    network:
      `Couldn't reach the server, so your scores weren't saved. ${KEEP_OPEN} Check your connection and press Save score ` +
      `again. ${SEND_COPY}`,
    unknown_dataset:
      "The server doesn't know this dataset, so your scores weren't saved. Use “Download score” and send the file to " +
      "the workshop organizer, then open the UReDI Calculator again from the dataset's card on the dashboard.",
    too_large:
      "This save is too large for the server (usually very long reasoning), so it wasn't saved. Shorten your " +
      "reasoning and press Save score again.",
    invalid_form: (detail) =>
      `The server didn't accept this form (${detail}), so your scores weren't saved. ${KEEP_OPEN} Use “Download ` +
      "score” and send the file to the workshop organizer.",
    server_error:
      `Something went wrong on the server, so your scores weren't saved. ${KEEP_OPEN} Try Save score again in a minute. ` +
      SEND_COPY,
  };

  function message(core, f) {
    const m = MESSAGES[f.code];
    if (m) return typeof m === "function" ? m(f.detail || "no details") : m;
    return core.saveMessage(f);
  }

  // ------------------------------------------------------------- storage
  function readLast() {
    try {
      const all = JSON.parse(localStorage.getItem(LAST_KEY));
      return all && typeof all === "object" ? all : {};
    } catch {
      return {};
    }
  }
  function writeLast(record) {
    try {
      const all = readLast();
      all[datasetId] = record;
      localStorage.setItem(LAST_KEY, JSON.stringify(all));
    } catch {
      /* the line just won't show after a reload */
    }
  }

  // The scoring record's dataset block (M16), from ../data/datasets.json: the same name, identifier (the DOI, else
  // the primary data endpoint's URL) and curator as the R* pages' rstar-data.js "meta" (build_data.py).
  let datasetInfo = null;
  async function loadDataset(core) {
    if (!datasetId) return;
    try {
      const res = await fetch("../data/datasets.json");
      if (!res.ok) return;
      const d = ((await res.json()).datasets || []).find((x) => x.id === datasetId);
      if (!d) return;
      const endpoints = (d.access_endpoints || []).slice().sort((a, b) => (a.role !== "primary") - (b.role !== "primary"));
      const url = (endpoints.find((e) => e.url) || {}).url;
      datasetInfo = core.datasetBlock(d.name, d.doi || url || "", d.curator);
    } catch {
      /* the record's dataset block stays null */
    }
  }

  // ---------------------------------------------------------- the pre-fill
  // What prefill.js selected: {form key: {score, source}}, and the file's version.
  let prefill = { components: {}, version: "" };

  async function sha256Prefix(text) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("").slice(0, 12);
    } catch {
      return ""; // crypto.subtle needs https or localhost
    }
  }

  async function loadPrefill() {
    if (!datasetId) return;
    try {
      const res = await fetch("../data/uredi-prefill.json");
      if (!res.ok) return;
      const text = await res.text();
      const entry = (JSON.parse(text).datasets || {})[datasetId];
      prefill.version = await sha256Prefix(text);
      const comps = {};
      Object.entries((entry && entry.components) || {}).forEach(([k, e]) => {
        if (e && Number.isInteger(e.score)) comps[formKey(k)] = { score: e.score, source: e.source || null };
      });
      prefill.components = comps;
    } catch {
      /* no pre-fill: every prefilled_score is null */
    }
  }

  // ------------------------------------------------------------ the save
  let experience = null; // the Dataset experience box (build())

  function supplement(form) {
    const components = {};
    PAGE_KEYS.map(formKey).forEach((key) => {
      const pre = prefill.components[key];
      const score = form.components[key] ? form.components[key].score : null;
      components[key] = {
        prefilled_score: pre ? pre.score : null,
        source: pre ? pre.source : null,
        changed: score !== (pre ? pre.score : null),
      };
    });
    return { scorer: { experience: experience ? experience.ticked() : [] }, components };
  }

  // The form without its time, to tell whether anything changed since the last save.
  function state() {
    const a = buildAssessment(); // the colleague's function (index.html)
    delete a.exported_at;
    return JSON.stringify(a);
  }

  function stamp(now) {
    return now.toISOString().replace(/\.\d+Z$/, "Z").replace(/[-:]/g, "");
  }

  function formatTime(iso) {
    return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  }

  // ------------------------------------------------------------- the card
  // The page's own card look (.card, .sec-head h2, .sec-intro), with its --primary edge as on the pre-fill notice.
  const CSS =
    "#urediSave{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--primary);" +
    "border-radius:8px;margin-bottom:22px;padding:18px 24px 20px;box-shadow:var(--shadow)}" +
    "#urediSave h2{font-family:'Spectral',serif;font-weight:600;font-size:1.25rem;letter-spacing:-.01em;" +
    "color:var(--ink);margin:0 0 6px}" +
    "#urediSave .save-intro{font-size:0.84375rem;color:var(--ink-soft);line-height:1.65;margin:0 0 14px}" +
    "#urediSave label{display:block;font-size:0.75rem;font-weight:600;color:var(--ink);margin-bottom:4px}" +
    "#urediSave .save-hint{font-size:0.78125rem;color:var(--ink-soft);line-height:1.5;margin:0 0 8px}" +
    "#urediSave .scorer-row{display:flex;gap:6px;margin-bottom:10px;max-width:380px}" +
    "#urediSave .save-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}" +
    "#urediSave .save-actions .btn{width:auto;margin:0;padding:9px 18px}" +
    "#urediSave .scorer-row input{flex:1;min-width:0;font-family:'IBM Plex Mono',monospace;letter-spacing:.04em}" +
    // Read only (decision 116): a grey fill so it doesn't look like a box to type in.
    "#urediSave .scorer-row input[readonly]{background:#EDF3F5;cursor:default}" +
    "#urediSave .scorer-row .btn{width:auto;margin:0;padding:6px 10px}" +
    "#urediSave .field-error{font-size:0.78125rem;color:#a3261b;margin:0 0 8px}" +
    "#urediSave .save-last,#urediSave .save-status{font-size:0.78125rem;color:var(--ink-soft);margin:6px 0 0;line-height:1.5}" +
    "#urediSave .save-status{color:var(--primary-dk)}" +
    "#urediSave .save-status:empty{position:absolute;width:1px;height:1px;margin:0;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    "#urediSave .save-error{font-size:0.78125rem;color:#a3261b;background:#fbeeec;border:1px solid #e9c3bd;" +
    "border-radius:5px;padding:7px 9px;margin:8px 0 0;line-height:1.5}" +
    // The Dataset experience box to the left of the scorer ID section; one column on a phone.
    "#urediSave .save-who{display:grid;grid-template-columns:max-content minmax(0,380px);gap:10px 24px;align-items:start;" +
    "margin-bottom:10px}" +
    "#urediSave .experience-box{margin:0;min-width:0;padding:6px 12px 10px;border:1px solid var(--line);border-radius:5px}" +
    "#urediSave .experience-box legend{padding:0 4px;font-size:0.8125rem;font-weight:600;color:var(--ink)}" +
    "#urediSave .experience-hint{font-weight:400;color:var(--ink-soft)}" +
    "#urediSave .experience-checks{display:grid;grid-template-columns:repeat(2,max-content);gap:8px 22px;margin-top:4px}" +
    "#urediSave .experience-checks label{display:inline-flex;align-items:center;gap:6px;margin:0;font-size:0.875rem;" +
    "font-weight:400;cursor:pointer}" +
    "#urediSave .experience-checks input{width:1.05rem;height:1.05rem;margin:0;accent-color:var(--primary)}" +
    "#urediSave .experience-box .field-error{margin:8px 0 0}" +
    "#urediSave .experience-box.has-error{border-color:#a3261b}" +
    "@media (max-width:760px){#urediSave .save-who{grid-template-columns:minmax(0,1fr)}" +
    "#urediSave .experience-checks{grid-template-columns:repeat(2,minmax(0,max-content));gap:8px 16px}}" +
    "#urediSave .btn:focus-visible,#urediSave input:focus-visible{outline:2px solid var(--primary);outline-offset:2px}" +
    "@media print{#urediSave{display:none}}";

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "text") node.textContent = v;
      else if (k === "hidden") node.hidden = !!v;
      else node.setAttribute(k, v);
    });
    (children || []).forEach((c) => node.append(c));
    return node;
  }

  function build(core) {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    // Read only, as on the R* pages (decision 116 in notes/backend-save-milestones.md): copied, never typed into.
    const input = el("input", {
      id: "uredi-scorer-id",
      type: "text",
      readonly: "",
      autocomplete: "off",
      spellcheck: "false",
      "aria-describedby": "uredi-scorer-id-hint",
    });
    input.value = core.scorerId();
    const copyId = el("button", { class: "btn", type: "button", text: "Copy", "aria-label": "Copy scorer ID" });
    copyId.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        copyId.textContent = "Copied";
      } catch {
        input.select();
        copyId.textContent = "Press Cmd+C or Ctrl+C";
      }
      setTimeout(() => (copyId.textContent = "Copy"), 2000);
    });
    // This browser's ID (save-core.js makes a new one if the stored one isn't valid).
    function checkId() {
      input.value = core.scorerId();
      return input.value;
    }

    // One choice per dataset for the three forms (save-core.js); another tab's change shows here at once.
    experience = core.experienceBox(datasetId);
    window.addEventListener("storage", (e) => {
      if (e.key === null || e.key === core.ASSESSOR_KEY) experience.refresh();
    });
    window.addEventListener("pageshow", (e) => e.persisted && experience.refresh());
    document.addEventListener("rstar-experience", () => experience.refresh()); // open-save.js filled it (decision 96)

    const saveBtn = el("button", { class: "btn primary", type: "button", text: "Save score" });
    const copyBtn = el("button", { class: "btn", type: "button", text: "Download score" });
    const mineBtn = el("button", { class: "btn", type: "button", text: "Download all my scores" });
    const lastLine = el("p", { class: "save-last" });
    const status = el("p", { class: "save-status", role: "status" });
    const error = el("p", { class: "save-error", role: "alert", hidden: true });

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
      const last = datasetId ? readLast()[datasetId] : null;
      lastLine.textContent = last
        ? `Last saved on the server ${formatTime(last.timestamp)}.` + (last.state !== state() ? " You have changes since then." : "")
        : "Not saved yet from this browser.";
    }
    function idOrStop() {
      const id = checkId();
      if (!id) {
        say("");
        input.focus();
      }
      return id;
    }

    saveBtn.addEventListener("click", async () => {
      const id = idOrStop();
      if (!id) return;
      if (!datasetId) {
        fail(
          "This page wasn't opened from a dataset, so it can't be saved to the server. Open the UReDI Calculator " +
            "from a dataset's card on the dashboard, or use “Download score” to keep this form."
        );
        return;
      }
      // At least one Dataset experience box (decision 94): the box shows its own error and takes focus.
      if (!experience.ready()) {
        say("");
        return;
      }
      saveBtn.disabled = true;
      saveBtn.textContent = "Saving…";
      say("");
      const form = buildAssessment();
      const result = await core.postEnvelope("../", {
        source: SOURCE,
        datasetId,
        scorerId: id,
        prefillVersion: prefill.version,
        assessment: form,
        supplement: supplement(form),
      });
      saveBtn.disabled = false;
      saveBtn.textContent = "Save score";
      if (!result.ok) {
        fail(message(core, result));
        return;
      }
      const d = result.data;
      writeLast({ timestamp: d.receivedAt, filename: d.fileName, state: state(), scorerId: id });
      showLast();
      const r = form.results;
      say(
        `Saved on the server at ${formatTime(d.receivedAt)}.` +
          (d.replaced ? " It replaces your earlier save for this dataset." : "") +
          (r.complete
            ? ""
            : ` ${r.components_scored.replace("/", " of ")} components are scored, so there is no priority score yet.`)
      );
    });

    copyBtn.addEventListener("click", () => {
      const now = new Date();
      const id = checkId();
      const form = buildAssessment();
      // One scoring record holding this form (M16).
      const file = core.scoringRecord({
        source: SOURCE,
        scorerId: id,
        datasetId,
        dataset: datasetInfo,
        scorer: { ...form.operator, experience: experience.ticked() },
        submission: { source: SOURCE, dataset_id: datasetId, scorer_id: id, prefill_version: prefill.version },
        form,
        supplement: supplement(form),
        now,
      });
      const filename = `${id}_${datasetId || "no-dataset"}_${FORM_NAME}_${stamp(now)}.json`;
      core.downloadJson(file, filename);
      say(`Saved ${filename} to your downloads.`);
    });

    mineBtn.addEventListener("click", async () => {
      const id = idOrStop();
      if (!id) return;
      mineBtn.disabled = true;
      say("");
      const result = await core.getMySaves("../", id);
      mineBtn.disabled = false;
      if (result.ok) {
        core.downloadBlob(result.blob, result.filename);
        say(`Downloaded your saves (${result.filename}).`);
      } else if (result.code === "no_saves") {
        fail(`There are no saves on the server for scorer ID ${id} yet. Press Save score first.`);
      } else {
        fail(core.DOWNLOAD_MESSAGES[result.code] || core.DOWNLOAD_MESSAGES.server_error);
      }
    });

    const card = el("section", { id: "urediSave", "aria-labelledby": "urediSaveTitle" }, [
      el("h2", { id: "urediSaveTitle", text: "Save your scores" }),
      el("p", {
        class: "save-intro",
        text:
          "Save score sends this form to the workshop's server; tick at least one Dataset experience box first. " +
          "Saving again replaces your earlier save for this dataset. " +
          "“Download score” keeps one on your computer too, and “Download all my scores” gets everything you saved, " +
          "from this page and the R* pages.",
      }),
      el("div", { class: "save-who" }, [
        experience.node,
        el("div", { class: "scorer-section" }, [
          el("label", { for: "uredi-scorer-id", text: "Your scorer ID" }),
          el("p", {
            class: "save-hint",
            id: "uredi-scorer-id-hint",
            text:
              "The same ID as on the R* pages, made by this browser to keep your saves together; it doesn't say who " +
                "you are. Copy it to see your scores on View Scores from another computer.",
          }),
          el("div", { class: "scorer-row" }, [input, copyId]),
        ]),
      ]),
      el("div", { class: "save-actions" }, [saveBtn, copyBtn, mineBtn]),
      lastLine,
      status,
      error,
    ]);
    (document.querySelector("main") || document.body).append(card);

    // "You have changes since then": the page has no change event of its own, so watch the form.
    ["input", "change", "click"].forEach((type) =>
      document.addEventListener(type, (e) => {
        if (!card.contains(e.target)) showLast();
      })
    );
    showLast();
    card.dataset.ready = "true";
  }

  function start() {
    const core = window.RSTAR_SAVE_CORE;
    Promise.all([loadPrefill(), loadDataset(core)]).then(() => build(core));
  }

  if (window.RSTAR_SAVE_CORE) start();
  else {
    const core = document.createElement("script");
    core.src = "../assets/save-core.js?v=070afc07a6";
    core.onload = start;
    core.onerror = () => console.warn("UReDI Save: ../assets/save-core.js did not load");
    document.head.appendChild(core);
  }
})();
