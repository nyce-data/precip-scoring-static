/* The top bar's links (the user, 2026-12-09; topnav.css; "View Scores" added the same day, notes/view-scores-plan.md).
   Each page has the bar in its HTML:

     <nav class="top-nav" id="topNav" aria-label="Site sections" data-dataset-param="dataset" data-base="">
       <ul><li><a data-to="dashboard" ...>Datasets</a></li> ... </ul>
     </nav>

   with aria-current="page" on its own section's link. This script points every link at the dataset the page
   shows, read from the page's address (data-dataset-param: "dataset" on the R*, UReDI and View Scores pages, "id"
   on the Metadata page; none on the dashboard and archive pages, whose links open the first dataset). The dashboard's
   search, filters, sort and open cards ride along, as on the pages' other links, and "Datasets" ("Dashboard" until 2026-12-10, the user) opens that
   dataset's card. data-base is the path back to app/ ("../" on uredi/index.html).

   The R* and Metadata pages change the dataset in place (history.replaceState), so the links are worked out again
   whenever the pointer or keyboard reaches the bar.

   The organizers only: the script asks GET api/me and, when it says reader (the droplet's rstar-scores and
   rstar-admin logins), adds "Download Scores" after "View Scores" (backend decision 145, M38); when it says admin
   (rstar-admin), "Manage Scores" after that (decision 139, M37). Each is the current page on its own page. The bar's
   data-reader and data-admin are "yes" or "no" once it knows ("no" too for a site with no server). */
(function () {
  "use strict";

  // The first card in data/datasets.json; a test checks it still is.
  const DEFAULT_DATASET = "asos";
  // Same names as DASHBOARD_PARAMS in assets/dashboard/shared.js and assets/app.js.
  const DASHBOARD_PARAMS = ["q", "category", "coverage", "sort", "open"];

  const nav = document.getElementById("topNav");
  if (!nav) return;
  const base = nav.dataset.base || "";

  function hrefs() {
    const here = new URLSearchParams(location.search);
    const param = nav.dataset.datasetParam;
    const id = (param && here.get(param)) || DEFAULT_DATASET;
    const kept = new URLSearchParams();
    DASHBOARD_PARAMS.forEach((k) => {
      if (here.get(k)) kept.set(k, here.get(k));
    });
    const tail = kept.toString() ? "&" + kept : "";
    const enc = encodeURIComponent(id);

    // The dashboard with this dataset's card open (added to any already open) and scrolled to, as "Back to
    // dashboard" did. On the dashboard itself, the dashboard as it is.
    let dashboard = base + "index.html" + (kept.toString() ? "?" + kept : "");
    if (param && here.get(param)) {
      const p = new URLSearchParams(kept);
      const open = new Set((p.get("open") || "").split(",").filter(Boolean));
      open.add(id);
      p.set("open", [...open].sort().join(","));
      dashboard = `${base}index.html?${p}#dataset-${enc}`;
    }
    return {
      dashboard,
      // The Dataset graph tab, as the card's "Metadata" button opens (the user, 2026-12-08).
      metadata: `${base}metadata.html?id=${enc}&tab=dataset-graph${tail}`,
      rstar: `${base}calculator.html?dataset=${enc}${tail}`,
      // "UReDI Scoring" ("UReDI Calculator" until 2026-12-10, decision T-2 of notes/uredi-scoring-tabs-plan.md):
      // the UReDI page on its Calculator tab (no tab=).
      uredi: `${base}uredi/index.html?dataset=${enc}${tail}`,
      // View Scores shows no one dataset; it passes on the one being looked at, if any, for its own bar's links
      // (notes/view-scores-plan.md, V3).
      scores: `${base}view-scores.html` + (() => {
        const p = new URLSearchParams();
        if (param && here.get(param)) p.set("dataset", here.get(param));
        kept.forEach((v, k) => p.set(k, v));
        return p.toString() ? "?" + p : "";
      })(),
    };
  }

  function update() {
    const to = hrefs();
    nav.querySelectorAll("a[data-to]").forEach((a) => {
      const href = to[a.dataset.to];
      if (href && a.getAttribute("href") !== href) a.setAttribute("href", href);
    });
  }

  update();
  ["pointerover", "pointerdown", "focusin"].forEach((type) => nav.addEventListener(type, update));

  function addLink(to, file, text) {
    if (nav.querySelector(`a[data-to="${to}"]`)) return;
    const a = document.createElement("a");
    a.dataset.to = to;
    a.href = base + file;
    a.textContent = text;
    if (location.pathname.endsWith("/" + file)) a.setAttribute("aria-current", "page");
    const li = document.createElement("li");
    li.append(a);
    nav.querySelector("ul").append(li);
  }

  // The organizers' links: Download Scores (decision 145) and the admin's Manage Scores (decision 139). api/me always
  // answers 200 on the server.
  async function addOrganizerLinks() {
    let me = {};
    try {
      const res = await fetch(base + "api/me", { cache: "no-store" });
      const json = (res.headers.get("content-type") || "").includes("application/json");
      if (res.ok && json) me = (await res.json()) || {};
    } catch {
      me = {};
    }
    const admin = me.admin === true;
    const reader = admin || me.reader === true;
    if (reader) addLink("download", "download-scores.html", "Download Scores");
    if (admin) addLink("manage", "manage-scores.html", "Manage Scores");
    nav.dataset.reader = reader ? "yes" : "no";
    nav.dataset.admin = admin ? "yes" : "no";
  }
  addOrganizerLinks();
  window.addEventListener("popstate", update);
  window.TopNav = { update };
})();
