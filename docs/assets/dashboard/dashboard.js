/* Precipitation workshop dataset dashboard.
 *
 * Loads the dataset JSON, builds one card per dataset, and wires up search,
 * filters and the expandable detail panels. The current search, filters
 * and open cards are kept in the URL query string, so a reload (or coming
 * back from a future dataset page) shows the dashboard as it was.
 */

// DATA_PATH, escapeHtml and the archive helpers are in
// shared.js, which index.html loads first.

// Website for each archive name (from data/archive_links.json), e.g.
// { "NOAA NCEI": "https://www.ncei.noaa.gov/" }. A blank or missing
// address shows as a "#" placeholder link.
let archiveLinks = {};

// Field names in datasets.json, in one place so a renamed field is a
// one-line change. Each dataset also has an "access_endpoints" list of
// { name, url, role } objects (role: primary, alternative or mirror).
const COL = {
  name: "name",
  archive: "data_archive",
  basis: "precipitation_basis",
  period: "period_of_record",
  cdr: "formal_cdr",
  update: "update_status",
  coverage: "spatial_coverage",
  resolution: "resolution",
  frequency: "temporal_frequency",
  curator: "curator",
  doi: "doi",
  notes: "notes",
};

// Fields shown in the metadata grid of the detail panel, in order.
// The data archive(s) have their own table below the grid.
const METADATA_FIELDS = [
  ["Period of record", COL.period],
  ["Spatial coverage", COL.coverage],
  ["Resolution", COL.resolution],
  ["Temporal frequency", COL.frequency],
  ["Formal CDR status", COL.cdr],
  ["Curator", COL.curator],
  ["DOI", COL.doi],
];

// One metadata value as HTML: archive names may link to archive pages,
// a DOI becomes a doi.org link.
function metadataValueHtml(col, value) {
  const e = escapeHtml;
  if (!value) return "NA";
  if (col === COL.doi) {
    const url = /^https?:\/\//.test(value) ? value : `https://doi.org/${value}`;
    return `<a href="${e(url)}">${e(value)}</a>`;
  }
  return e(value);
}

// A card's notes: a blank line starts a new paragraph, a line break a new line, and a DOI
// (10.xxxx/...) becomes a doi.org link opened in a new tab, like the access endpoint links.
const DOI_IN_TEXT = /\b10\.\d{4,9}\/[^\s()<>"]*[^\s()<>".,;:]/g;

function linkDois(line) {
  const e = escapeHtml;
  let html = "", last = 0;
  for (const m of line.matchAll(DOI_IN_TEXT)) {
    html += e(line.slice(last, m.index))
      + `<a href="https://doi.org/${e(m[0])}" target="_blank" rel="noopener noreferrer">${e(m[0])}`
      + `<span class="visually-hidden"> (opens in a new tab)</span></a>`;
    last = m.index + m[0].length;
  }
  return html + e(line.slice(last));
}

function notesHtml(text) {
  const paragraphs = (text || "").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const body = paragraphs.length
    ? paragraphs.map(p => `<p class="details-description">${p.split("\n").map(linkDois).join("<br>")}</p>`).join("")
    : '<p class="details-description">NA</p>';
  return `<div class="details-notes">${body}</div>`;
}

/* ---------- Derived categories ----------
 * The data has no category field, so the data-source type and coverage
 * are worked out from the text. The first matching rule wins.
 */

const CATEGORIES = [
  { id: "merged", label: "Merged / blended",
    test: r => /\b(blend|merged)/i.test(r[COL.basis]) },
  { id: "reanalysis", label: "Reanalysis",
    test: r => /reanalysis/i.test(r[COL.basis] + " " + r[COL.cdr]) },
  { id: "satellite", label: "Satellite",
    test: r => /satellite|microwave|\bIR\b/i.test(r[COL.basis]) },
  { id: "gauge", label: "Gauge-based",
    test: () => true },
];

const COVERAGES = [
  { id: "conus", label: "CONUS",
    test: t => /united states|\bCONUS\b/i.test(t) },
  { id: "north-america", label: "North America",
    test: t => /north america|canada/i.test(t) },
  { id: "africa", label: "Africa",
    test: t => /\bafrica\b/i.test(t) },
  { id: "global-land", label: "Global land",
    test: t => /^(global )?land\b/i.test(t) && !/ocean/i.test(t) },
  { id: "quasi-global", label: "Quasi-global",
    test: t => /quasi|near-global|\d+°S\s*[-–]\s*\d+°N/i.test(t) && !/90°S/.test(t) },
  { id: "sites", label: "Sites",
    test: t => /^sites\b/i.test(t) },
  { id: "global", label: "Global",
    test: () => true },
];

function categoryOf(row) {
  return CATEGORIES.find(c => c.test(row));
}

// "Sites" (2026-12-11) is checked first: separate sites, not a continuous area (GPM GV, the GV Pacific Island
// series), whose coverage text starts "Sites" and may name the United States or Canada among its sites. It is listed
// next to last, before Global, like build_datasets.py's coverage().
function coverageOf(row) {
  const text = row[COL.coverage];
  const sites = COVERAGES.find(c => c.id === "sites");
  return sites.test(text) ? sites : COVERAGES.find(c => c.test(text));
}

function isFormalCDR(row) {
  return /^yes/i.test((row[COL.cdr] || "").trim());
}

// Short "start–end" label for the period-of-record tag, e.g. "1979–present".
// Start is the first year mentioned (the main record is listed first);
// the full text is in the detail panel.
// Years from 1600 (GHCNm's record starts in 1697; from 1800 before 2026-12-11).
function shortPeriod(text) {
  text = text || "";
  const years = (text.match(/\b(1[6-9]\d\d|20\d\d)\b/g) || []).map(Number);
  if (years.length === 0) return text;
  const start = years[0];
  const ongoing = /present|onward|ongoing|most recent/i.test(text);
  const end = ongoing ? "present" : Math.max(...years);
  return start === end ? String(start) : `${start}–${end}`;
}

// The first year in the period of record (the start of the main record), or null.
function startYear(text) {
  const m = (text || "").match(/\b(1[6-9]\d\d|20\d\d)\b/);
  return m ? Number(m[1]) : null;
}

/* ---------- Sorting (the "Sort by" list above the cards, 2026-12-08) ----------
 * "Data source" is the order datasets.json comes in (build_datasets.py: data source, then coverage, then name, by
 * their labels), so it is the default. "Coverage" goes from the smallest area to the largest, in the coverage
 * filter's order, then by name. "Start year" puts the oldest record first, then by name. The card numbers
 * ("Dataset 001") stay with their dataset.
 */

const byName = (a, b) => a.row[COL.name].localeCompare(b.row[COL.name], "en", { sensitivity: "base", numeric: true });

const SORTS = [
  { id: "source", label: "Data source", compare: (a, b) => a.number - b.number },
  { id: "coverage", label: "Coverage",
    compare: (a, b) => COVERAGES.indexOf(a.coverage) - COVERAGES.indexOf(b.coverage) || byName(a, b) },
  { id: "name", label: "Name", compare: byName },
  { id: "start", label: "Start year",
    compare: (a, b) => (a.start ?? Infinity) - (b.start ?? Infinity) || byName(a, b) },
];
const DEFAULT_SORT = SORTS[0].id;

/* ---------- Rendering ---------- */

const pad3 = n => String(n).padStart(3, "0");

// Link text for an endpoint: the address without "https://" or a trailing "/".
const displayUrl = url => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// The "Data archive(s)" section: a table with one row per archive name,
// linked to the archive's website (from archive_links.json; "#" until the
// address is filled in). The archives' own pages are in the Metadata
// page's Archive research tab (2026-12-06), so the table no longer links them.
function archivesTableHtml(text) {
  const e = escapeHtml;
  const names = splitArchiveNames(text);
  const rows = names.length === 0
    ? `
      <tr><td>NA</td></tr>`
    : names.map(name => `
      <tr>
        <td><a href="${e(archiveLinks[name] || "#")}">${e(name)}</a></td>
      </tr>`).join("");
  return `
          <div class="section-divider"></div>

          <h4 class="details-heading caps">Data archive(s)</h4>
          <table class="endpoints-table archives-table">
            <thead>
              <tr><th scope="col">Archive</th></tr>
            </thead>
            <tbody>${rows}
            </tbody>
          </table>`;
}

// Link to one of a dataset's pages on this site (metadata.html,
// scores.html). It gets the search and filters, with only this card as
// the open card, so its "Back to dashboard" returns here; other addresses
// are used as they are.
function aboutHref(url, datasetId) {
  if (!/^[\w-]+(\/[\w-]+)?\.html\?/.test(url)) return url;
  const p = new URLSearchParams(dashboardQuery(location.search));
  p.set("open", datasetId);
  return `${url}&${p}`;
}

// The buttons on the right of a card's header: side by side on the title's line on wider screens (the user,
// 2026-12-11), one above the other at phone width (one above the other everywhere from 2026-12-07; side by
// side text links "Metadata →" and "R* score →" before): "Metadata" (the dataset's Metadata page, opening on its
// Overview tab since 2026-12-11, the user; the Dataset graph tab from 2026-12-08, the Overview before) and "R*
// Vulnerability Scoring" ("R* scoring" until 2026-12-08). A dataset in the R* data (data/rstar-data.js, built by
// rstar-pipeline/processing/scripts/site-data/build_data.py; same dataset ids as datasets.json) links to its R*
// Scoring Calculator (the user, 2026-12-11; its R* Vulnerability Scoring page before); one not categorized yet says
// so under the button. A dataset that isn't in the R* data
// at all shows "R* Vulnerability Scoring: NA", not a button. They are links drawn as buttons, since each opens a page, and
// carry the dashboard state. The block sits above the title button's click area (see .card-rstar in
// dashboard.css), so clicking one follows it instead of opening the card.
function cardLinksHtml(datasetId) {
  const e = escapeHtml;
  const link = (url, text, kind) => `<a class="dataset-about-link card-button card-button-${kind}" data-about="${e(url)}" data-dataset="${e(datasetId)}"
           href="${e(aboutHref(url, datasetId))}">${text}</a>`;
  const metadata = `
        <div class="card-link-block">
          ${link(`metadata.html?id=${encodeURIComponent(datasetId)}`, "Metadata", "metadata")}
        </div>`;
  const entry = ((window.RSTAR_DATA || {}).datasets || []).find(d => d.id === datasetId);
  const rstar = entry ? `
        <div class="card-link-block">
          ${link(`calculator.html?dataset=${encodeURIComponent(datasetId)}`, "R* Vulnerability Scoring", "rstar")}
          ${entry.categorizations ? "" : `<p class="card-rstar-note">${entry.research ? "Not categorized yet" : "No web research yet"}</p>`}
        </div>` : `
        <div class="card-link-block">
          <p class="card-rstar-na">R* Vulnerability Scoring: NA</p>
          <p class="card-rstar-note">Not scored yet</p>
        </div>`;
  // "UReDI Scoring" ("UReDI Calculator" until 2026-12-10, decision T-2 of notes/uredi-scoring-tabs-plan.md; the
  // user, 2026-12-09): a colleague's UReDI v3 calculator, kept as it came in uredi/index.html, on every card under the
  // R* button. The dataset id goes with it for when the page reads it.
  const uredi = `
        <div class="card-link-block">
          ${link(`uredi/index.html?dataset=${encodeURIComponent(datasetId)}`, "UReDI Scoring", "uredi")}
        </div>`;
  return `
      <div class="card-rstar">
        <div class="card-links">${metadata}${rstar}${uredi}
        </div>
      </div>`;
}

function endpointsHtml(endpoints) {
  const e = escapeHtml;
  if (!endpoints || endpoints.length === 0) return "";
  const rows = endpoints.map(ep => `
      <tr>
        <td>${e(ep.name)}</td>
        <td><a href="${e(ep.url)}" target="_blank" rel="noopener noreferrer">${e(displayUrl(ep.url))}<span class="visually-hidden"> (opens in a new tab)</span></a></td>
      </tr>`).join("");
  return `
          <div class="section-divider"></div>

          <h4 class="details-heading caps">Data access endpoints</h4>
          <table class="endpoints-table">
            <thead>
              <tr><th scope="col">Name</th><th scope="col">Link address</th></tr>
            </thead>
            <tbody>${rows}
            </tbody>
          </table>`;
}

function cardHtml(ds) {
  const r = ds.row;
  const e = escapeHtml;
  const panelId = `details-${ds.id}`;

  const metadata = METADATA_FIELDS.map(([label, col]) => `
    <div class="metadata-item">
      <dt>${e(label)}</dt>
      <dd>${metadataValueHtml(col, r[col])}</dd>
    </div>`).join("");

  return `
  <article class="dataset-card" id="dataset-${ds.id}" data-id="${ds.id}">
    <div class="dataset-header">
      <div class="dataset-number">Dataset ${pad3(ds.number)} / ${e(ds.category.label)}</div>
      <h3 class="dataset-title">
        <button class="dataset-toggle" type="button"
                aria-expanded="false" aria-controls="${panelId}">${e(r[COL.name])}</button>
      </h3>
      <p class="dataset-description">${e(r[COL.basis])}</p>
      <div class="dataset-tags">
        <span class="tag tag-${ds.category.id}">${e(ds.category.label)}</span>
        <span class="tag tag-slate">${e(ds.coverage.label)}</span>
        <span class="tag tag-neutral">${e(shortPeriod(r[COL.period]))}</span>
        ${ds.cdr ? '<span class="tag tag-cdr">NOAA CDR</span>' : ""}
      </div>
${cardLinksHtml(ds.id)}
      <span class="expand-label" aria-hidden="true">Details</span>
      <svg class="expand-icon" viewBox="0 0 24 24" aria-hidden="true">
        <g class="icon-open"><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/></g>
        <polyline class="icon-close" points="5,15 12,8 19,15"/>
      </svg>
    </div>

    <div class="dataset-details" id="${panelId}">
      <div class="details-inner">
        <div class="details-content">
          <h4 class="details-heading caps">Dataset</h4>
          <p class="details-description dataset-full-name">${e(r[COL.name])}</p>

          <h5 class="details-heading details-subheading">Update status</h5>
          <p class="details-description">${e(r[COL.update] || "NA")}</p>

          <div class="section-divider"></div>

          <h4 class="details-heading caps">Dataset metadata</h4>
          <dl class="metadata-grid">${metadata}</dl>
${archivesTableHtml(r[COL.archive])}

          <div class="section-divider"></div>

          <h4 class="details-heading caps">Notes</h4>
          ${notesHtml(r[COL.notes])}
${endpointsHtml(r.access_endpoints)}
        </div>
      </div>
    </div>
  </article>`;
}

function filterButtonsHtml(groupName, options, datasets) {
  const all = `<button type="button" class="filter-button" data-group="${groupName}"
     data-value="all" aria-pressed="true">All datasets<span class="filter-count">${datasets.length}</span></button>`;
  // Every option with a dataset gets a button; the coverage counts then follow the data source filter
  // (applyFilters), so a coverage can show 0.
  const rest = options
    .map(o => ({ ...o, n: datasets.filter(d => d[groupName].id === o.id).length }))
    .filter(o => o.n > 0)
    .map(o => `<button type="button" class="filter-button" data-group="${groupName}"
       data-value="${o.id}" aria-pressed="false">${escapeHtml(o.label)}<span class="filter-count">${o.n}</span></button>`)
    .join("");
  return all + rest;
}

/* ---------- State (kept in the URL) ---------- */

// Each filter group holds a set of selected option ids; an empty set
// means "All datasets". Options in one group combine with OR, and the
// two groups combine with AND.
const FILTER_GROUPS = ["category", "coverage"];

const state = { search: "", category: new Set(), coverage: new Set(), open: new Set(), sort: DEFAULT_SORT };

const listParam = value => (value || "").split(",").filter(Boolean);

function readStateFromUrl() {
  const p = new URLSearchParams(location.search);
  state.search = p.get("q") || "";
  FILTER_GROUPS.forEach(g => { state[g] = new Set(listParam(p.get(g))); });
  state.open = new Set(listParam(p.get("open")));
  state.sort = SORTS.some(o => o.id === p.get("sort")) ? p.get("sort") : DEFAULT_SORT;
}

function writeStateToUrl() {
  const p = new URLSearchParams();
  if (state.search) p.set("q", state.search);
  FILTER_GROUPS.forEach(g => { if (state[g].size) p.set(g, [...state[g]].join(",")); });
  if (state.sort !== DEFAULT_SORT) p.set("sort", state.sort);
  if (state.open.size) p.set("open", [...state.open].sort().join(","));
  const qs = p.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  document.querySelectorAll(".dataset-about-link").forEach(a => {
    a.href = aboutHref(a.dataset.about, a.dataset.dataset);
  });
}

/* ---------- Behaviour ---------- */

function applyFilters(datasets) {
  const terms = state.search.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;

  datasets.forEach(ds => {
    const visible =
      FILTER_GROUPS.every(g => state[g].size === 0 || state[g].has(ds[g].id)) &&
      terms.every(t => ds.searchText.includes(t));
    ds.card.hidden = !visible;
    if (visible) shown++;
  });

  document.getElementById("datasetCount").textContent =
    `${String(shown).padStart(2, "0")} OF ${datasets.length} DATASETS`;
  document.getElementById("noResults").hidden = shown > 0;

  // The coverage counts are for the datasets the data source filter lets through (the user, 2026-12-08): with
  // "Satellite" pressed, each coverage button counts satellite datasets only. The search doesn't change them.
  const bySource = datasets.filter(ds => state.category.size === 0 || state.category.has(ds.category.id));
  document.querySelectorAll('.filter-button[data-group="coverage"]').forEach(btn => {
    const n = btn.dataset.value === "all"
      ? bySource.length
      : bySource.filter(ds => ds.coverage.id === btn.dataset.value).length;
    btn.querySelector(".filter-count").textContent = n;
    btn.classList.toggle("filter-button-empty", n === 0);
  });

  document.querySelectorAll(".filter-button").forEach(btn => {
    const selected = state[btn.dataset.group];
    const pressed = btn.dataset.value === "all"
      ? selected.size === 0
      : selected.has(btn.dataset.value);
    btn.setAttribute("aria-pressed", String(pressed));
  });

  writeStateToUrl();
}

// Put the cards in the chosen order (the "no results" line stays last).
function applySort(datasets) {
  const sort = SORTS.find(o => o.id === state.sort);
  const list = document.getElementById("datasetList");
  [...datasets].sort((a, b) => sort.compare(a, b) || a.number - b.number)
    .forEach(ds => list.insertBefore(ds.card, document.getElementById("noResults")));
  document.getElementById("sortSelect").value = state.sort;
}

function setExpanded(card, expanded) {
  card.classList.toggle("expanded", expanded);
  card.querySelector(".dataset-toggle").setAttribute("aria-expanded", String(expanded));
  // "Details" by a closed card's +, "Hide" by an open card's arrow (the user, 2026-12-11)
  card.querySelector(".expand-label").textContent = expanded ? "Hide" : "Details";
  const id = card.dataset.id;
  if (expanded) state.open.add(id); else state.open.delete(id);
}

// Text the search box matches against: every text field, plus the
// endpoint names and addresses.
function searchTextOf(row) {
  const fields = Object.values(row).filter(v => typeof v === "string");
  const endpoints = (row.access_endpoints || []).flatMap(ep => [ep.name, ep.url]);
  return [...fields, ...endpoints].join(" ").toLowerCase();
}

// Scroll to the card with dataset id `id` and put keyboard focus on its
// title. If the search or filters hide that card, they are cleared first.
function jumpToCard(datasets, id, searchInput) {
  const target = datasets.find(ds => ds.id === id);
  if (!target) return;
  if (target.card.hidden) {
    state.search = "";
    searchInput.value = "";
    FILTER_GROUPS.forEach(g => state[g].clear());
    applyFilters(datasets);
  }
  target.card.scrollIntoView({ block: "start" });
  target.card.querySelector(".dataset-toggle").focus({ preventScroll: true });
}

async function init() {
  const list = document.getElementById("datasetList");

  let rows;
  try {
    rows = (await fetchJson(DATA_PATH)).datasets;
  } catch (err) {
    list.innerHTML = loadErrorHtml(DATA_PATH, err);
    return;
  }

  try {
    archiveLinks = (await fetchJson(ARCHIVE_LINKS_PATH)).archive_links || {};
  } catch {
    archiveLinks = {};
  }

  const datasets = rows.map((row, i) => ({
    // Card links and the URL use the dataset's id, so they keep pointing
    // at the same dataset when datasets are added, removed or re-sorted.
    // The number is only the "Dataset 001" label on the card.
    id: row.id,
    number: i + 1,
    row,
    category: categoryOf(row),
    coverage: coverageOf(row),
    cdr: isFormalCDR(row),
    start: startYear(row[COL.period]),
    searchText: searchTextOf(row),
  }));
  datasets.forEach(ds => {
    ds.searchText += " " + [ds.category.label, ds.coverage.label, ds.cdr ? "noaa cdr" : ""]
      .join(" ").toLowerCase();
  });

  document.getElementById("totalCount").textContent = `${datasets.length} DATASETS`;
  document.getElementById("categoryFilters").innerHTML =
    filterButtonsHtml("category", CATEGORIES, datasets);
  document.getElementById("coverageFilters").innerHTML =
    filterButtonsHtml("coverage", COVERAGES, datasets);
  const sortSelect = document.getElementById("sortSelect");
  sortSelect.innerHTML = SORTS.map(o => `<option value="${o.id}">${escapeHtml(o.label)}</option>`).join("");

  list.innerHTML = datasets.map(cardHtml).join("") +
    `<p class="status-message" id="noResults" hidden>
       No datasets match the current search and filters.</p>`;
  datasets.forEach(ds => {
    ds.card = list.querySelector(`[data-id="${ds.id}"]`);
  });

  // Restore state from the URL. A "#dataset-<id>" hash (used by the links on
  // the archive page) scrolls to that card; read it now, because
  // writeStateToUrl() rewrites the address without it.
  readStateFromUrl();
  // Drop open-card ids that match no dataset (e.g. card numbers such as
  // "21" left in old bookmarks from before ids were used), so they stop
  // riding along in the archive-page links.
  const knownIds = new Set(datasets.map(ds => ds.id));
  state.open = new Set([...state.open].filter(id => knownIds.has(id)));
  const jumpTo = (location.hash.match(/^#dataset-([a-z0-9-]+)$/) || [])[1];
  const searchInput = document.getElementById("searchInput");
  searchInput.value = state.search;
  datasets.forEach(ds => {
    if (state.open.has(ds.id)) setExpanded(ds.card, true);
  });
  applySort(datasets);
  applyFilters(datasets);
  jumpToCard(datasets, jumpTo, searchInput);

  // Sort
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    applySort(datasets);
    writeStateToUrl();
  });

  // Search
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value.trim();
    applyFilters(datasets);
  });

  // Filter buttons (one listener for both groups). An option button
  // toggles that option; "All datasets" clears the group's selections.
  document.querySelector(".filter-section").addEventListener("click", ev => {
    const btn = ev.target.closest(".filter-button");
    if (!btn) return;
    const selected = state[btn.dataset.group];
    const value = btn.dataset.value;
    if (value === "all") selected.clear();
    else if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    applyFilters(datasets);
  });

  // Expand / collapse dataset cards
  list.addEventListener("click", ev => {
    // Archive websites not filled in yet (href="#"): don't jump to the top.
    if (ev.target.closest('a[href="#"]')) {
      ev.preventDefault();
      return;
    }
    const toggle = ev.target.closest(".dataset-toggle");
    if (!toggle) return;
    const card = toggle.closest(".dataset-card");
    setExpanded(card, !card.classList.contains("expanded"));
    writeStateToUrl();
  });
}

init();
