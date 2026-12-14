/* The save logic the R* pages (assets/app.js) and the UReDI Calculator (uredi/save.js) share: this browser's scorer ID,
   the server calls (Save, "Download all my scores"), every error's message, and the download helpers. Nothing here
   reads the R* data, so the UReDI page can load it. The pages build their own buttons and forms.
   Plan: notes/backend-save-plan.md; the UReDI Save: notes/scoring-record-plan.md (milestone M15). */
(function () {
  "use strict";

  // This browser's scorer ID: { id: "7F3K-92QX" }, one for all three forms. Says nothing about who the person is.
  const SCORER_KEY = "rstar-scorer-v1";
  let memory = {}; // used when localStorage is unavailable (for example, some private windows)

  function readScorer() {
    try {
      const saved = JSON.parse(localStorage.getItem(SCORER_KEY));
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return memory;
    }
  }

  function keepScorerId(id) {
    memory = { id };
    try {
      localStorage.setItem(SCORER_KEY, JSON.stringify(memory));
    } catch {
      /* keep the in-memory copy */
    }
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.hidden = true;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.hidden = true;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ------------------------------------------------------- the scorer ID
  // Crockford base 32 (no I, L, O or U), as the backend checks it (backend/rstar_api/validate.py).
  const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const SCORER_ID_RE = /^[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/;

  function newScorerId() {
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    const code = Array.from(bytes, (b) => CROCKFORD[b % 32]).join("");
    return `${code.slice(0, 4)}-${code.slice(4)}`;
  }

  // This browser's scorer ID, made on the first visit.
  function scorerId() {
    const stored = readScorer().id;
    if (typeof stored === "string" && SCORER_ID_RE.test(stored)) return stored;
    const id = newScorerId();
    keepScorerId(id);
    return id;
  }

  // Tidy a typed ID: capitals, the dash put back, and the letters people mix up read as Crockford does (I, L → 1; O → 0).
  function tidyScorerId(text) {
    const t = text.toUpperCase().replace(/[\s-]+/g, "").replace(/[IL]/g, "1").replace(/O/g, "0");
    return t.length === 8 ? `${t.slice(0, 4)}-${t.slice(4)}` : text.trim().toUpperCase();
  }

  // ------------------------------------------------------ the server
  // Every way a save can fail, with what the scorer can do about it (tests: app/e2e/test_save_errors.py).
  const SEND_COPY = "If it keeps failing, use “Download score” and send the file to the workshop organizer.";
  const SAVE_MESSAGES = {
    network:
      "Couldn't reach the server, so your scores weren't saved. They're still in this browser. Check your " +
      `connection and press Save score again. ${SEND_COPY}`,
    out_of_date:
      "This page is out of date: the site was updated after you opened it, so your scores weren't saved. Reload the " +
      "page (Cmd+Shift+R on a Mac, Ctrl+Shift+R on Windows) and press Save score again. Your scores and notes are kept.",
    unknown_dataset:
      "The server doesn't know this dataset, so your scores weren't saved. Reload the page and press Save score again; " +
      `your scores and notes are kept. ${SEND_COPY}`,
    invalid_scorer_id:
      "Your scorer ID isn't valid, so your scores weren't saved. Reload the page (it makes a new ID when the one kept " +
      `in this browser isn't valid) and press Save score again. ${SEND_COPY}`,
    too_large:
      "This save is too large for the server (usually very long notes), so it wasn't saved. Shorten your notes and " +
      "press Save score again.",
    invalid_form: (detail) =>
      `The server didn't accept this form (${detail}), so your scores weren't saved. Reload the page and press Save score ` +
      "again; your scores and notes are kept. If it still fails, use “Download score” and send the file to the " +
      "workshop organizer.",
    no_api:
      "This copy of the site has no server to save to (it may be running on a plain file server), so your scores " +
      "weren't saved. Use “Download score” and send the file to the workshop organizer.",
    server_error:
      "Something went wrong on the server, so your scores weren't saved. They're still in this browser. Try Save score " +
      `again in a minute. ${SEND_COPY}`,
  };
  const DOWNLOAD_MESSAGES = {
    network: "Couldn't reach the server, so your saves weren't downloaded. Check your connection and try again.",
    no_api: "This copy of the site has no server, so there are no saves to download. Use “Download score” instead.",
    server_error: "Something went wrong on the server, so your saves weren't downloaded. Try again in a minute.",
  };

  async function readJson(res) {
    if (!(res.headers.get("content-type") || "").includes("application/json")) return null;
    try {
      return await res.json();
    } catch {
      return null;
    }
  }

  // What went wrong, from the server's answer: { code, detail }.
  function failure(res, body) {
    const err = body && body.error;
    if (res.status === 409) return { code: "out_of_date" };
    if (res.status === 413) return { code: "too_large" };
    if (err && err.code in SAVE_MESSAGES) return { code: err.code, detail: err.message };
    if (err && err.code === "no_saves") return { code: "no_saves" };
    if ([404, 405, 501].includes(res.status)) return { code: "no_api" };
    if ((res.status === 400 || res.status === 422) && err) return { code: "invalid_form", detail: err.message };
    return { code: "server_error" };
  }

  function saveMessage(f) {
    const m = SAVE_MESSAGES[f.code] || SAVE_MESSAGES.server_error;
    return typeof m === "function" ? m(f.detail || "no details") : m;
  }

  // POST a save. base is the path from the page to the site's top ("" for the R* pages, "../" for uredi/), so the
  // relative URL also works when the site is served under a path such as /rstar/. Every save carries this computer's
  // offset from UTC in minutes (-480 in California in winter), so the server keeps one save per form, dataset and
  // local day (decision 106 in notes/backend-save-milestones.md).
  async function postEnvelope(base, envelope) {
    let res;
    try {
      res = await fetch(`${base}api/submissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...envelope, utcOffsetMinutes: -new Date().getTimezoneOffset() }),
      });
    } catch {
      return { ok: false, code: "network" };
    }
    const body = await readJson(res);
    if (res.status === 201 && body && body.fileName) return { ok: true, data: body };
    return { ok: false, ...failure(res, body) };
  }

  // This scorer's own saves from the server, as a zip.
  async function getMySaves(base, id) {
    let res;
    try {
      res = await fetch(`${base}api/scorers/${encodeURIComponent(id)}/export.zip`, { cache: "no-store" });
    } catch {
      return { ok: false, code: "network" };
    }
    if (res.ok && (res.headers.get("content-type") || "").includes("application/zip")) {
      const match = /filename="([^"]+)"/.exec(res.headers.get("content-disposition") || "");
      return { ok: true, blob: await res.blob(), filename: match ? match[1] : `${id}_scores.zip` };
    }
    return { ok: false, ...failure(res, await readJson(res)) };
  }

  // ------------------------------------------------------ scoring records
  // "Download score" gives one scoring record holding the page's form (milestone M16; the format is in
  // notes/scoring-record-plan.md and backend/rstar_api/records.py, which assembles the same records for the zips).
  const FORM_KEYS = {
    app_score_page: "rstar_scoring_page", // the forms' folder names (decision 108)
    calculator: "rstar_calculator",
    uredi_calculator: "uredi_calculator",
  };
  // The score files' format version: the record's format_version and each saved file's file_version, the same as
  // FORMAT_VERSION in backend/rstar_api/storage.py (decisions 124 and 125, M34). 3.0 since 2026-12-12 (M33, M34).
  const FORMAT_VERSION = "3.0";
  // Each saved file's schema in app/schema/: saved-rstar-scoring-page.schema.json, … (decision 124).
  const schemaName = (source) => `saved-${FORM_KEYS[source].replace(/_/g, "-")}.schema.json`;

  // DOI, URL or null, as records.py's identifier_type() reads them.
  function identifierType(identifier) {
    const v = (identifier || "").trim().toLowerCase();
    if (/^(https?:\/\/)?(dx\.)?doi\.org\//.test(v) || v.startsWith("doi:") || /^10\.\d{4,}\/\S+/.test(v)) return "DOI";
    if (/^https?:\/\//.test(v)) return "URL";
    return null;
  }

  // The record's dataset block from the site's metadata: name, identifier (the DOI, else a data endpoint URL) and
  // curator, as in rstar-data.js's "meta" (build_data.py) and the server's records.
  function datasetBlock(name, identifier, curator) {
    return { name: name || "", identifier: identifier || "", identifier_type: identifierType(identifier), curator: curator || "" };
  }

  // opts: source, scorerId, datasetId, dataset (datasetBlock() or null), scorer ({name, email, experience} or the UReDI
  // operator's {name, email, orcid, experience_self_rating}), submission (the block, without id and received_at),
  // form, supplement, now.
  function scoringRecord(opts) {
    // As backend/rstar_api/records.py EMPTY_SCORER: role from saves before 2026-12-10, experience since (decision 91).
    const scorer = { name: "", email: "", orcid: "", role: "", experience: [], experience_self_rating: null };
    Object.entries(opts.scorer || {}).forEach(([k, v]) => {
      if (k in scorer && v !== "" && v !== null && v !== undefined && !(Array.isArray(v) && !v.length)) scorer[k] = v;
    });
    return {
      record: {
        format: "precip-scoring-record",
        format_version: FORMAT_VERSION,
        scorer_id: opts.scorerId,
        dataset_id: opts.datasetId,
        dataset: opts.dataset,
        scorer,
        exported_at: opts.now.toISOString(),
      },
      forms: {
        [FORM_KEYS[opts.source]]: {
          // The block names its schema and version first, as a saved file's does (decision 124, M34).
          submission: { schema: schemaName(opts.source), file_version: FORMAT_VERSION, ...opts.submission },
          form: opts.form,
          supplement: opts.supplement,
        },
      },
    };
  }

  // ------------------------------------------------- Dataset experience
  // The "Dataset experience" box (decisions 91–95 in notes/backend-save-milestones.md): on the R* Vulnerability
  // Scoring page since 2026-12-10, and on the R* Scoring Calculator and the UReDI Calculator since later that day.
  // One choice per dataset for the three forms: they all keep it in this browser's rstar-assessor-v1 →
  // experience[<dataset id>] (where the R* page also keeps the scorer's name and email), so a box ticked on one form is
  // ticked on the others for that dataset (decision 94). Any combination may be ticked (open question 18).
  const ASSESSOR_KEY = "rstar-assessor-v1";
  // Saved in this order. "Have used dataset" (have_used) was taken off on 2026-12-10 (decision 92); the server still
  // accepts it, so a save made before then loads, but it is left out of the next save.
  const EXPERIENCE = [
    ["expert", "Expert"],
    ["never_used", "Never used"], // "Never used dataset" until 2026-12-10 (the user)
    ["light_user", "Light user"],
    ["heavy_user", "Heavy user"],
  ];
  // Shown in two rows, Expert and Heavy user, then Never used and Light user (the user, 2026-12-10).
  const EXPERIENCE_SHOWN = ["expert", "heavy_user", "never_used", "light_user"];
  let assessorMemory = {};

  function readAssessor() {
    try {
      const saved = JSON.parse(localStorage.getItem(ASSESSOR_KEY));
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return assessorMemory;
    }
  }

  // This dataset's ticked values, in EXPERIENCE's order (nothing that isn't a box now).
  function readExperience(datasetId) {
    const kept = (readAssessor().experience || {})[datasetId];
    return EXPERIENCE.map(([v]) => v).filter((v) => Array.isArray(kept) && kept.includes(v));
  }

  function writeExperience(datasetId, values) {
    const kept = readAssessor();
    assessorMemory = { ...kept, experience: { ...(kept.experience || {}), [datasetId]: values } };
    try {
      localStorage.setItem(ASSESSOR_KEY, JSON.stringify(assessorMemory));
    } catch {
      /* keep the in-memory copy */
    }
  }

  function make(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "text") node.textContent = v;
      else if (k === "hidden") node.hidden = !!v;
      else node.setAttribute(k, v);
    });
    (children || []).forEach((c) => node.append(c));
    return node;
  }

  // The box for one dataset (datasetId null: a page opened without one, which keeps nothing). Returns
  // { node, ticked() → the values in order, ready() → true, or shows the error, focuses Expert and returns false,
  //   refresh() → ticks the boxes again from the store (another tab changed it) }.
  // Each page has one box, so the ids are the same on the three forms (the e2e tests use them).
  function experienceBox(datasetId) {
    const boxes = EXPERIENCE_SHOWN.map((value) => make("input", { type: "checkbox", id: `assessor-experience-${value}`, value }));
    const label = (value) => EXPERIENCE.find(([v]) => v === value)[1];
    const ticked = () => EXPERIENCE.map(([v]) => v).filter((v) => boxes.some((b) => b.value === v && b.checked));
    const refresh = () => {
      const mine = datasetId ? readExperience(datasetId) : [];
      boxes.forEach((b) => (b.checked = mine.includes(b.value)));
    };
    refresh();

    // At least one box before Save score sends anything (decisions 93 and 94); the downloads don't ask.
    const error = make("p", { class: "field-error", id: "experience-error", role: "alert", hidden: true });
    const node = make("fieldset", { class: "experience-box", "aria-describedby": "experience-error" }, [
      make("legend", {}, ["Dataset experience ", make("span", { class: "experience-hint", text: "(required, check all that apply)" })]),
      make("div", { class: "experience-checks" }, boxes.map((input) => make("label", { for: input.id }, [input, label(input.value)]))),
      error,
    ]);
    const showError = (on) => {
      error.hidden = !on;
      error.textContent = on ? "Check at least one Dataset experience box before saving." : "";
      node.classList.toggle("has-error", on);
    };
    boxes.forEach((b) =>
      b.addEventListener("change", () => {
        if (datasetId) writeExperience(datasetId, ticked());
        if (ticked().length) showError(false);
      })
    );
    const ready = () => {
      if (ticked().length) return true;
      showError(true);
      boxes[0].focus();
      return false;
    };
    return { node, ticked, ready, refresh };
  }

  window.RSTAR_SAVE_CORE = {
    ASSESSOR_KEY,
    EXPERIENCE,
    EXPERIENCE_SHOWN,
    readExperience,
    writeExperience,
    experienceBox,
    SCORER_KEY,
    SCORER_ID_RE,
    scorerId,
    keepScorerId,
    tidyScorerId,
    SAVE_MESSAGES,
    DOWNLOAD_MESSAGES,
    saveMessage,
    postEnvelope,
    getMySaves,
    downloadJson,
    downloadBlob,
    identifierType,
    datasetBlock,
    scoringRecord,
  };
})();
