/* The download-only copy's layer (tools/build_static.py puts it first in each page's <head>). The site's own scripts
   run unchanged; this file:

   - answers every api/… request at once with 404 "no server", so the pages never wait on the network: the top
     bar's organizer check and the UReDI page's "open my save" both treat that as "nothing there";
   - hides Save score, "Download all my scores" and the "Last saved on the server" line, makes Download score the
     main button, and says to email the file;
   - asks for at least one Dataset experience box before Download score, as the site asks before Save score, since
     the file is the submission here;
   - hides links to pages that aren't in the copy (tabs and the top bar), and turns other such links into plain text;
   - adds a footer with the build date and the framework version, so a file sent in can be matched to its copy.

   The pages draw their headers and save areas from script, and again when the dataset changes, so the changes are
   made again on every change to the page (a MutationObserver). Each change checks first, so it settles at once. */
(function () {
  "use strict";

  const BUILD = {"built": "2026-12-14", "commit": "6d7e38a", "framework": "79c35a55a8e2", "pages": ["calculator.html", "uredi/index.html", "index.html"]} || { built: "", commit: "", framework: "", pages: [] };
  const ROOT = new URL("../", document.currentScript.src); // static/ is one folder below the site's top
  const PAGES = new Set(BUILD.pages);

  // ------------------------------------------------------------------ no server
  const realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = new URL(typeof input === "string" || input instanceof URL ? input : input.url, location.href);
    if (url.origin === location.origin && url.pathname.startsWith(ROOT.pathname + "api/")) {
      const body = { error: { code: "no_api", message: "This copy of the site has no server." } };
      return Promise.resolve(
        new Response(JSON.stringify(body), { status: 404, headers: { "Content-Type": "application/json" } })
      );
    }
    return realFetch(input, init);
  };

  // ------------------------------------------------------------------ the text
  const INTRO =
    "This copy of the site can't save to the workshop's server. Press Download score to keep this form as a file on " +
    "your computer, then email the file to the workshop organizer. Tick at least one Dataset experience box first.";
  const ID_HINT =
    "Made by this browser and written into every file you download, so your files can be kept together. It doesn't " +
    "say who you are.";
  const NEED_EXPERIENCE = "Check at least one Dataset experience box before downloading.";

  const off = (node) => node.classList.contains("static-off") || node.classList.add("static-off");

  function setText(node, text) {
    if (node.textContent !== text) node.textContent = text;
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
    document.querySelectorAll(".calc-save .score-intro, #urediSave .save-intro").forEach((p) => {
      setText(p, INTRO);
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
    document.body.append(footer);
  }

  function fixAll() {
    fixLinks();
    fixSaveAreas();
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
