/* The download-only copy's layer (tools/build_static.py puts it first in each page's <head>). The site's own scripts
   run unchanged; this file:

   - answers every api/… request at once, as a server with nothing in it would (404), so the pages never wait on the
     network. Two exceptions, for a form's "open my save" request (GET api/scorers/<id>/saves/<form>/<dataset>):
       · a score file the person just opened ("Open a score file") is answered as that save, once;
       · on the UReDI page, the answers this browser kept (below) are answered as the save.
     So the forms' own code puts the answers back: app.js openFromSave() on the R* Scoring Calculator and the R*
     Scoring App page (with ?from=save) and uredi/open-save.js on the UReDI page (on every visit);
   - keeps the UReDI form's answers in this browser (localStorage) as they change, as the R* forms already do;
   - adds "Open a score file" beside Download score, and on the landing page (#static-open-here). It reads a file from
     Download score and opens the right form and dataset with it. The browser takes on the file's scorer ID, so
     later downloads keep the same ID as the file (the user, 2026-12-14);
   - hides Save score, "Download all my scores" and the "Last saved on the server" line, makes Download score the
     main button, and says to email the file; rewords the few lines that speak of the server or a save;
   - asks for at least one Dataset experience box before Download score, as the site asks before Save score, since
     the file is the submission here;
   - hides links to pages that aren't in the copy (tabs and the top bar), and turns other such links into plain text;
   - adds a footer with the build date and the framework version, so a file sent in can be matched to its copy, and
     a link to "How this copy works" (start.html; the landing page until step 4 put the dashboard first).

   The pages draw their headers and save areas from script, and again when the dataset changes, so the changes are
   made again on every change to the page (a MutationObserver). Each change checks first, so it settles at once. */
(function () {
  "use strict";

  const BUILD = {"built": "2026-12-14", "commit": "cbf6f02", "framework": "79c35a55a8e2", "version": "8711112890", "pages": ["index.html", "metadata.html", "archive.html", "dataset.html", "overview.html", "calculator.html", "uredi/index.html", "rstar-guide.html", "scores.html", "data-risk.html", "people-risk.html", "repository-resilience.html", "dependent-infrastructure.html", "graph.html", "start.html"], "start": "start.html"} || { built: "", commit: "", framework: "", pages: [] };
  const ROOT = new URL("../", document.currentScript.src); // static/ is one folder below the site's top
  const PAGES = new Set(BUILD.pages);
  const DATASET = new URLSearchParams(location.search).get("dataset");

  // ------------------------------------------------------------------ storage
  const SCORER_KEY = "rstar-scorer-v1"; // assets/save-core.js: { id: "7F3K-92QX" }
  const KEEP_KEY = "static-uredi-answers-v1"; // localStorage: { "<dataset id>": { form, saved_at, scorer_id } }
  const PENDING_KEY = "static-open-file-v1"; // sessionStorage: { source, dataset, save }, until the form opens it
  const NEW_ID_KEY = "static-new-scorer-id-v1"; // sessionStorage: { id }, the file's ID taken on, until the note says so

  function read(store, key) {
    try {
      const v = JSON.parse(store.getItem(key));
      return v && typeof v === "object" ? v : null;
    } catch {
      return null;
    }
  }
  function write(store, key, value) {
    try {
      if (value === null) store.removeItem(key);
      else store.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  // This browser's scorer ID, made now if it has none, as save-core.js makes it (Crockford base 32). The UReDI page
  // looks for a save only when the browser has an ID, and a first visit may open a file before save.js has made one.
  const SCORER_RE = /^[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/;
  function scorerId() {
    const kept = (read(localStorage, SCORER_KEY) || {}).id;
    if (typeof kept === "string" && SCORER_RE.test(kept)) return kept;
    const abc = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    const code = Array.from(bytes, (b) => abc[b % 32]).join("");
    const id = code.slice(0, 4) + "-" + code.slice(4);
    write(localStorage, SCORER_KEY, { id });
    return id;
  }
  scorerId();

  // ------------------------------------------------------------------ the forms
  // A score file's form key (assets/save-core.js FORM_KEYS) → the page that opens it and the form's name in the
  // "open my save" request.
  const FORMS = {
    rstar_calculator: { source: "calculator", page: "calculator.html", fromSave: true, name: "R* Scoring Calculator" },
    rstar_scoring_page: { source: "app_score_page", page: "scores.html", fromSave: true, name: "R* Scoring App" },
    uredi_calculator: { source: "uredi_calculator", page: "uredi/index.html", fromSave: false, name: "UReDI Calculator" },
  };
  // The form a page's own Open a score file prefers, when a file holds more than one (body[data-page]).
  const PAGE_FORM = { calculator: "rstar_calculator", scores: "rstar_scoring_page" };
  const ON_UREDI = /\/uredi\/(index\.html)?$/.test(location.pathname);
  let served = null; // what answered this page's "open my save": "file" or "browser"

  // The save the form asks for, or null.
  function savedFor(source, dataset) {
    const pending = read(sessionStorage, PENDING_KEY);
    if (pending && pending.source === source && pending.dataset === dataset) {
      write(sessionStorage, PENDING_KEY, null);
      served = "file";
      if (source === "uredi_calculator") keep(dataset, pending.save.form, pending.save.received_at);
      return pending.save;
    }
    if (source === "uredi_calculator") {
      const kept = (read(localStorage, KEEP_KEY) || {})[dataset];
      if (kept && kept.form) {
        served = "browser";
        return { form: kept.form, supplement: {}, received_at: kept.saved_at, scorer_id: kept.scorer_id };
      }
    }
    return null;
  }

  const json = (status, body) =>
    Promise.resolve(new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } }));

  // ------------------------------------------------------------------ no server
  const SAVE_PATH = /^api\/scorers\/[^/]+\/saves\/([a-z_]+)\/([^/]+)$/;
  const realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url, location.href);
    if (url.origin === location.origin && url.pathname.startsWith(ROOT.pathname + "api/")) {
      const m = SAVE_PATH.exec(url.pathname.slice(ROOT.pathname.length));
      const save = m && savedFor(m[1], decodeURIComponent(m[2]));
      if (save) return json(200, save);
      return json(404, { error: { code: "no_api", message: "This copy of the site has no server." } });
    }
    return realFetch(input, init);
  };

  // ---------------------------------------------------- UReDI answers kept here
  // After the page has put back what it had (<html data-saved>), each change the person makes is kept, 0.4 s later,
  // and at once when the page is left. The Dataset experience box and the scorer ID have their own stores.
  function keep(dataset, form, when) {
    if (!dataset || !form) return;
    const all = read(localStorage, KEEP_KEY) || {};
    all[dataset] = { form, saved_at: when || new Date().toISOString(), scorer_id: scorerId() };
    write(localStorage, KEEP_KEY, all);
  }

  let keepTimer = null;
  function keepNow() {
    clearTimeout(keepTimer);
    keepTimer = null;
    if (typeof window.buildAssessment !== "function") return; // uredi/index.html's own
    const form = window.buildAssessment();
    delete form.exported_at;
    keep(DATASET, form);
  }

  if (ON_UREDI && DATASET) {
    const changed = (e) => {
      if (!e.isTrusted || !document.documentElement.dataset.saved) return;
      const t = e.target instanceof Element ? e.target : null;
      if (!t || !t.closest("main") || t.closest(".experience-box, .scorer-section, #urediGuidePanel")) return;
      clearTimeout(keepTimer);
      keepTimer = setTimeout(keepNow, 400);
    };
    ["input", "change", "click"].forEach((type) => document.addEventListener(type, changed, true));
    window.addEventListener("pagehide", () => keepTimer && keepNow());
    // The "Change dataset" list asks "Switch datasets? Your unsaved changes will be lost." Here they are kept.
    const realConfirm = window.confirm.bind(window);
    window.confirm = function (message) {
      if (typeof message === "string" && message.startsWith("Switch datasets?")) {
        if (keepTimer) keepNow();
        return true;
      }
      return realConfirm(message);
    };
  }

  // ------------------------------------------------------- Open a score file
  // A file from Download score: one scoring record (or a list of one). Returns { key, dataset, save } or throws an
  // Error whose message is shown to the person.
  function fromFile(text, prefer) {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("This file isn't a score file: open a .json file from Download score.");
    }
    if (Array.isArray(data)) {
      if (data.length !== 1)
        throw new Error(`This file holds ${data.length} scoring records. Open a file from Download score, which holds one.`);
      data = data[0];
    }
    if (!data || !data.record || data.record.format !== "precip-scoring-record" || !data.forms)
      throw new Error("This isn't a score file from Download score.");
    const keys = Object.keys(data.forms);
    const key = (prefer && keys.includes(prefer) && prefer) || Object.keys(FORMS).find((k) => keys.includes(k));
    if (!key) throw new Error("This score file has no form that this copy of the site can open.");
    const dataset = data.record.dataset_id;
    if (!dataset) throw new Error("This score file wasn't made for a dataset, so it can't be opened here.");
    const block = data.forms[key] || {};
    const save = {
      form: block.form || {},
      supplement: block.supplement || {},
      received_at: (block.submission || {}).received_at || data.record.exported_at || new Date().toISOString(),
      scorer_id: data.record.scorer_id || "",
    };
    return { key, dataset, save };
  }

  function openControl(prefer) {
    const box = document.createElement("span");
    box.className = "static-open";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = "Open a score file";
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.className = "static-off";
    input.tabIndex = -1;
    input.setAttribute("aria-hidden", "true");
    const error = document.createElement("p");
    error.className = "static-open-error";
    error.setAttribute("role", "alert");
    error.hidden = true;
    const fail = (text) => {
      error.textContent = text;
      error.hidden = !text;
    };
    button.addEventListener("click", () => {
      fail("");
      input.value = "";
      input.click();
    });
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      file.text().then(
        (text) => {
          let found;
          try {
            found = fromFile(text, prefer);
          } catch (err) {
            return fail(err.message);
          }
          const form = FORMS[found.key];
          if (ON_UREDI && keepTimer) keepNow(); // keep what was on this page first
          if (!write(sessionStorage, PENDING_KEY, { source: form.source, dataset: found.dataset, save: found.save }))
            return fail("This browser won't let the page hold the file while it opens the form.");
          // The file's scorer ID becomes this browser's, so the next download keeps it (the user, 2026-12-14).
          const theirs = found.save.scorer_id;
          if (typeof theirs === "string" && SCORER_RE.test(theirs) && theirs !== scorerId()) {
            write(localStorage, SCORER_KEY, { id: theirs });
            write(sessionStorage, NEW_ID_KEY, { id: theirs });
          }
          const url = new URL(form.page, ROOT);
          url.searchParams.set("dataset", found.dataset);
          if (form.fromSave) url.searchParams.set("from", "save");
          location.assign(url.href);
        },
        () => fail("The file couldn't be read. Try again, or choose another file.")
      );
    });
    box.append(button, input);
    return { box, error };
  }

  function addOpenControls() {
    const prefer = ON_UREDI ? "uredi_calculator" : (document.body && PAGE_FORM[document.body.dataset.page]) || null;
    document.querySelectorAll(".save-actions, #static-open-here").forEach((place) => {
      if (place.querySelector(".static-open")) return;
      const { box, error } = openControl(prefer);
      place.append(box);
      place.after(error);
    });
  }

  // ------------------------------------------------------------------ the text
  const INTRO =
    "This copy of the site can't save to the workshop's server. Press Download score to keep this form as a file on " +
    "your computer, then email the file to the workshop organizer. Tick at least one Dataset experience box first. " +
    "Open a score file opens a file you downloaded, to carry on with it.";
  // The R* Scoring App page's, which also asks for a name and email.
  const APP_INTRO = INTRO.replace(
    "Tick at least one Dataset experience box first.",
    "Your name and email are optional; tick at least one Dataset experience box first."
  );
  const ID_HINT =
    "Made by this browser, or taken from the last score file you opened, and written into every file you download, " +
    "so your files can be kept together. It doesn't say who you are.";
  const NEED_EXPERIENCE = "Check at least one Dataset experience box before downloading.";

  const off = (node) => node.classList.contains("static-off") || node.classList.add("static-off");

  function setText(node, text) {
    if (node.textContent !== text) node.textContent = text;
  }

  // Each [selector, [from, to], …]: the site's words about the server or a save, said for this copy.
  const REWORD = [
    // The R* Scoring Calculator's line after opening a file (app.js openFromSave()), and its dialog (askToOpen()).
    ["p#savedNotice.saved-notice", [
      ["Opened your save of ", "Opened your score file from "],
      [" Save replaces it.", ""],
      ["Your save of ", "Your score file from "],
    ]],
    ["#open-save-title", [["Open your save of ", "Open your score file from "]]],
    ["#open-save-desc", [["they differ from the save", "they differ from the file"]]],
    // The UReDI Graph tab's line (uredi/graph-tab.js stateText()).
    ["#urediGraphState", [
      ["It has changes you haven't saved: Save is on", "It has changes you haven't downloaded: Download score is on"],
      ["It isn't saved yet: Save is on", "It isn't downloaded yet: Download score is on"],
      ["the same as your last save", "the same as when you last opened or downloaded it"],
    ]],
  ];

  function reword() {
    REWORD.forEach(([selector, pairs]) => {
      document.querySelectorAll(selector).forEach((node) => {
        let text = node.textContent;
        pairs.forEach(([from, to]) => (text = text.split(from).join(to)));
        setText(node, text);
      });
    });
    document.querySelectorAll("dialog .dialog-actions button").forEach((b) => {
      if (b.textContent === "Open the save") b.textContent = "Open the file";
    });
    // After a file is opened: the note says when the browser took on the file's scorer ID.
    const changed = served === "file" && read(sessionStorage, NEW_ID_KEY);
    const any = document.querySelector("#savedNotice");
    if (changed && any && any.lastChild && any.lastChild.nodeType === Node.TEXT_NODE && !any.dataset.staticId) {
      any.dataset.staticId = changed.id;
      write(sessionStorage, NEW_ID_KEY, null);
      any.lastChild.nodeValue += ` Your scorer ID in this browser is now ${changed.id}, the file's, so your next ` +
        "downloads keep it.";
    }
    // The UReDI page's note after putting answers back (uredi/open-save.js): its first and last words, around the
    // dataset's name in <strong>.
    const notice = document.querySelector("#savedNotice:not(.saved-notice):not([data-static])");
    if (notice && served && notice.firstChild && notice.lastChild && notice.lastChild.nodeType === Node.TEXT_NODE) {
      notice.dataset.static = served;
      const first = notice.firstChild;
      const last = notice.lastChild;
      const ending = /^ \(scorer ID [^)]*\): its levels, Reasoning and details\. Save replaces it\./;
      if (served === "browser") {
        first.nodeValue = first.nodeValue.replace("Opened your save of ", "Put back your answers from ");
        last.nodeValue = last.nodeValue.replace(
          ending,
          ", kept in this browser: its levels, Reasoning and details. Download score when you're done."
        );
      } else {
        first.nodeValue = first.nodeValue.replace("Opened your save of ", "Opened your score file from ");
        last.nodeValue = last.nodeValue.replace(" Save replaces it.", "");
      }
    }
  }

  // The path of a link inside the copy ("uredi/index.html"), or null for one outside it.
  function sitePath(a) {
    let url;
    try {
      url = new URL(a.getAttribute("href"), location.href);
    } catch {
      return null;
    }
    if (url.origin !== location.origin || !url.pathname.startsWith(ROOT.pathname)) return null;
    const rel = url.pathname.slice(ROOT.pathname.length);
    return rel === "" || rel.endsWith("/") ? rel + "index.html" : rel;
  }

  function fixLinks() {
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (a.dataset.staticHref === href) return; // checked already (the top bar changes its links' href)
      a.dataset.staticHref = href;
      const rel = sitePath(a);
      if (!rel || !rel.endsWith(".html") || PAGES.has(rel)) {
        const li = a.closest(".top-nav li");
        (li || a).classList.remove("static-off");
        a.classList.remove("static-off");
        return;
      }
      if (a.closest(".top-nav")) off(a.closest("li") || a);
      else if (a.closest("#page-nav")) off(a);
      else {
        // A link in the text or a heading: keep its words, drop the link.
        const span = document.createElement("span");
        span.className = (a.className ? a.className + " " : "") + "static-unlinked";
        span.append(...a.childNodes);
        a.replaceWith(span);
      }
    });
  }

  function fixSaveAreas() {
    document.querySelectorAll(".save-actions button").forEach((b) => {
      const t = b.textContent.trim();
      if (t === "Save score" || t === "Saving…" || t === "Download all my scores") off(b);
      else if (t === "Download score" && !b.classList.contains("primary")) b.classList.add("primary");
    });
    document.querySelectorAll(".save-last").forEach(off);
    document.querySelectorAll(".calc-save .score-intro, .save-section .score-intro, #urediSave .save-intro").forEach((p) => {
      setText(p, p.closest(".save-section") ? APP_INTRO : INTRO);
      if (!p.classList.contains("static-note")) p.classList.add("static-note");
    });
    document.querySelectorAll("#scorer-id-hint, #uredi-scorer-id-hint").forEach((p) => setText(p, ID_HINT));
  }

  function addFooter() {
    if (!document.body || document.getElementById("static-footer")) return;
    const parts = ["Download-only copy of the workshop's scoring site"];
    if (BUILD.built) parts.push("built " + BUILD.built + (BUILD.commit ? " from " + BUILD.commit : ""));
    if (BUILD.framework) parts.push("R* framework " + BUILD.framework);
    const footer = document.createElement("footer");
    footer.id = "static-footer";
    footer.className = "static-footer";
    footer.textContent = parts.join(" · ");
    if (BUILD.start && !location.pathname.endsWith("/" + BUILD.start)) {
      const a = document.createElement("a");
      a.href = new URL(BUILD.start, ROOT).href;
      a.textContent = "How this copy works";
      footer.append(" · ", a);
    }
    document.body.append(footer);
  }

  function fixAll() {
    fixLinks();
    fixSaveAreas();
    addOpenControls();
    reword();
    addFooter();
  }

  // ------------------------------------------------- Dataset experience first
  // Runs before the button's own handler (capture, on the document), and stops it when no box is ticked. The box's
  // own change handler hides the message again once one is ticked (assets/save-core.js experienceBox()).
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest && e.target.closest(".save-actions button");
      if (!btn || btn.textContent.trim() !== "Download score") return;
      const boxes = document.querySelectorAll('input[id^="assessor-experience-"]');
      if (!boxes.length || [...boxes].some((b) => b.checked)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const error = document.getElementById("experience-error");
      if (error) {
        error.hidden = false;
        error.textContent = NEED_EXPERIENCE;
        const box = error.closest(".experience-box");
        if (box) box.classList.add("has-error");
      }
      boxes[0].focus();
    },
    true
  );

  new MutationObserver(fixAll).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", fixAll);
  window.RSTAR_STATIC = BUILD;
})();
