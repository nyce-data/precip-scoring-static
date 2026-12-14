/* The Overview tab of the Metadata page (metadata.html?id=<dataset id>).
 *
 * Shows content/datasets/<id>/overview.json (copied from the user's
 * metadata JSON by rstar-pipeline/processing/scripts/dashboard/import_dataset_overviews.py)
 * as sections: summary, time, space, data format, versions, archives,
 * access and references. Empty fields and sections are left out. Its
 * people, instruments and related products aren't shown: the Dataset
 * details tab has them, checked against the sources (the user,
 * 2026-12-07), and so are references marked "overview": false, which back
 * only those. Fields the page doesn't know yet are
 * still shown (text and numbers only), labeled from their key, so new
 * metadata appears without a code change.
 *
 * metadata.js calls OverviewView.html(meta) for the tab's content and
 * OverviewView.metaLine(meta) for the header's status line.
 */

(function () {

const e = escapeHtml;

/* ---------- Formatting ---------- */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// "1880-01-01" -> "1 January 1880", "1998-01" -> "January 1998",
// "present" -> "Present"; anything else is shown as it is.
function formatDate(value) {
  if (!value) return "";
  if (/^present$/i.test(value)) return "Present";
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value);
  if (!m) return value;
  const month = MONTHS[Number(m[2]) - 1];
  return m[3] ? `${Number(m[3])} ${month} ${m[1]}` : `${month} ${m[1]}`;
}

// "land_ocean" -> "Land ocean", "access-service" -> "Access service"
function humanize(key) {
  const s = String(key).replace(/[_-]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const lat = v => (v < 0 ? `${-v}°S` : v > 0 ? `${v}°N` : "0°");
const lon = v => (v < 0 ? `${-v}°W` : v > 0 ? `${v}°E` : "0°");

function extentText(x) {
  if (!x) return "";
  const lats = `${lat(x.lat_min)}–${lat(x.lat_max)}`;
  const lons = x.lon_max > 180 ? `${x.lon_min}°–${x.lon_max}° longitude` : `${lon(x.lon_min)}–${lon(x.lon_max)}`;
  return `${lats}; ${lons}`;
}

function gridText(g) {
  if (!g) return "";
  const parts = [];
  if (g.spacing_deg) parts.push(`${g.spacing_deg}° spacing`);
  if (g.dimensions) parts.push(g.dimensions);
  if (g.type) parts.push(g.type);
  if (g.approx_km) parts.push(`about ${g.approx_km} km`);
  if (g.approx_km_at_equator) parts.push(`about ${g.approx_km_at_equator} km at the equator`);
  return parts.join("; ");
}

/* ---------- HTML pieces ---------- */

// An outside link, opened in a new tab. Only http(s) addresses become
// links; anything else is shown as text.
function extLink(url, text) {
  if (!url || !/^https?:\/\//i.test(url)) return e(text || url || "");
  return `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(text || url)}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
}

const doiLink = doi => (doi ? extLink(`https://doi.org/${doi}`, doi) : "");
const displayAddress = url => url.replace(/^https?:\/\//i, "").replace(/\/$/, "");

// In the metadata a key with no value is null, shown as NA; a key that isn't there is left out.
const NA = "NA";
const naParagraph = label => `<p><strong>${e(label)}:</strong> ${NA}</p>`;
// value === null -> NA, missing or "" -> nothing, else fmt(value)
const orNA = (value, fmt = v => e(v)) => (value === null ? NA : value === undefined || value === "" ? "" : fmt(value));

const listHtml = items => (items && items.length
  ? `<ul>${items.map(i => `<li>${e(i)}</li>`).join("")}</ul>` : "");
// A free-text note; a null one shows "<label>: NA".
const paragraph = (text, label = "Note") => (text === null ? naParagraph(label) : text ? `<p>${e(text)}</p>` : "");

// Label / value table. rows: [label, html]; empty values are left out (a null one arrives as "NA").
function factsTable(rows, label) {
  const shown = rows.filter(([, html]) => html);
  if (!shown.length) return "";
  return `
    <table class="facts-table" aria-label="${e(label)}">
      <tbody>${shown.map(([k, v]) => `
        <tr><th scope="row">${e(k)}</th><td>${v}</td></tr>`).join("")}
      </tbody>
    </table>`;
}

// Rows for an object's known fields, in the given order, then any other
// text or number fields it has. known: [key, label, format?]
function factRows(obj, known, skip = []) {
  if (!obj) return [];
  const rows = known.map(([key, label, fmt]) =>
    [label, orNA(obj[key], fmt)]);
  const done = new Set([...known.map(k => k[0]), ...skip]);
  Object.entries(obj).forEach(([key, value]) => {
    if (done.has(key)) return;
    if (value === null || typeof value === "string" || typeof value === "number") rows.push([humanize(key), orNA(value)]);
  });
  return rows;
}

// Table with a column for each field that at least one item has.
// columns: [heading, (item) => html]
function dataTable(items, columns, label) {
  if (items === null) return `<p>${NA}</p>`;
  if (!items || !items.length) return "";
  const used = columns.filter(([, cell]) => items.some(item => cell(item)));
  return `
    <div class="table-scroll">
      <table aria-label="${e(label)}">
        <thead><tr>${used.map(([h]) => `<th scope="col">${e(h)}</th>`).join("")}</tr></thead>
        <tbody>${items.map(item => `
          <tr>${used.map(([, cell]) => `<td>${cell(item) || ""}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

const field = key => item => orNA(item[key]);

/* ---------- Sections ---------- */

function summarySection(m) {
  const id = m.identification || {};
  const status = m.status || {};
  const shortNames = id.short_names
    ? Object.entries(id.short_names).map(([k, v]) => `${humanize(k)}: ${v}`).join("; ") : "";
  const otherDois = (id.other_dois || [])
    .map(d => {
      const about = [d.issuer, d.note].filter(Boolean).map(e).join("; ");
      return `${doiLink(d.doi)}${about ? ` (${about})` : ""}`;
    }).join("<br>");
  const citation = id.citation
    ? `${e(id.citation)}${id.citation_source ? `<br><span class="fact-note">Source: ${extLink(id.citation_source, "dataset metadata page")}</span>` : ""}` : "";

  const facts = factRows(id, [
    ["full_name", "Full name"],
    ["abbreviations", "Also called", v => e(v.join(", "))],
    ["version", "Version"],
    ["dataset_type", "Data type"],
    ["processing_level", "Processing level"],
    ["product", "Product"],
    ["project", "Project"],
    ["data_provider", "Data provider"],
    ["publisher", "Publisher"],
    ["publication_date", "Published", formatDate],
    ["doi", "DOI", doiLink],
    ["doi_note", "About the DOI"],
    ["doi_source", "DOI source", url => extLink(url, displayAddress(url))],
  ], ["description", "doi_url", "short_names", "other_dois", "citation", "citation_source"]);
  facts.splice(3, 0, ["Status", e(status.label || status.state || "")]);
  facts.push(["Short names", e(shortNames)], ["Other DOIs", otherDois], ["How to cite", citation]);

  const evidence = status.evidence && status.evidence.length
    ? `<h3>Why it counts as ${e((status.state || "ongoing").toLowerCase())}</h3>${listHtml(status.evidence)}` : "";

  return paragraph(id.description, "Description") + factsTable(facts, "Dataset facts") + paragraph(status.purpose, "Purpose") + evidence;
}

function timeSection(t) {
  if (!t) return "";
  const rows = factRows(t, [
    ["start", "Start", formatDate],
    ["start_note", "About the start"],
    ["earliest_observation", "Earliest observation", formatDate],
    ["end", "End", formatDate],
    ["end_note", "About the end"],
    ["frequency", "Frequency"],
    ["input_frequency", "Input frequency"],
    ["accumulation_period", "Accumulation period"],
    ["update_frequency", "Update frequency"],
    ["latency", "Latency"],
    ["record_length", "Record length"],
  ], ["note", "other_frequencies", "latest_data_check"]);
  const check = t.latest_data_check;
  if (check) {
    rows.push(["Latest data", `${e(check.note || "")}${(check.urls || []).map(u =>
      `<br>${extLink(u, displayAddress(u))}`).join("")}`]);
  }
  const other = t.other_frequencies && t.other_frequencies.length
    ? `<h3>Other time steps</h3>${dataTable(t.other_frequencies, [
      ["Time step", field("frequency")], ["Availability", field("availability")]], "Other time steps")}`
    : "";
  return factsTable(rows, "Temporal Range") + paragraph(t.note) + other;
}

function spaceSection(s) {
  if (!s) return "";
  return factsTable(factRows(s, [
    ["coverage", "Coverage"],
    ["extent", "Extent", extentText],
    ["land_ocean", "Land or ocean"],
    ["resolution", "Resolution"],
    ["grid", "Grid", gridText],
    ["station_count", "Stations"],
    ["countries", "Countries and territories"],
  ], ["note"]), "Spatial Range") + paragraph(s.note);
}

function formatSection(f) {
  if (!f) return "";
  const table = f.formats && f.formats.length
    ? dataTable(f.formats, [
      ["Format", field("format")], ["Extension", item => orNA(item.extension, v => `<code>${e(v)}</code>`)],
      ["Description", field("description")]], "File formats")
    : "";
  return factsTable(factRows(f, [
    ["format", "Format"], ["variable", "Variable"], ["units", "Units"],
  ], ["formats", "note"]).filter(([label]) => !(table && label === "Format")), "Data format") + table + paragraph(f.note);
}

function versionsSection(v) {
  return dataTable(v, [
    ["Version", field("version")],
    ["Status", item => orNA(item.status, v => e(humanize(v)))],
    ["DOI", item => orNA(item.doi, doiLink)],
    ["Resolution", field("resolution")],
    ["Starts", item => orNA(item.start, v => e(formatDate(v)))],
    ["Note", field("note")],
  ], "Versions");
}

function archivesSection(a) {
  return dataTable(a, [
    ["Archive", field("name")],
    ["Role", item => orNA(item.role, v => e(humanize(v)))],
    ["Description", field("description")],
  ], "Archives");
}

function endpointNotes(ep) {
  const notes = [];
  if (ep.role === "primary") notes.push("<strong>Primary</strong>");
  if (ep.purpose) notes.push(e(ep.purpose));
  else if (ep.type) notes.push(e(humanize(ep.type)));
  // details is usually labelled values ({ format: "netCDF" }), but some metadata gives a sentence: shown as written
  // (it was split into one numbered line per letter until 2026-12-08).
  if (typeof ep.details === "string") notes.push(e(ep.details));
  else if (ep.details && typeof ep.details === "object") {
    notes.push(Object.entries(ep.details).map(([k, v]) => `${e(humanize(k))}: ${e(v)}`).join("<br>"));
  }
  return notes.join("<br>");
}

function accessSection(m) {
  const eps = m.access_endpoints || [];
  const columns = [
    ["Name", field("name")],
    ["Link address", ep => extLink(ep.url, displayAddress(ep.url))],
    ["Notes", endpointNotes],
  ];
  const docs = eps.filter(ep => ep.role === "documentation");
  const data = eps.filter(ep => ep.role !== "documentation");
  return paragraph(m.access_note, "Access note")
    + (data.length ? `<h3>Get the data</h3>${dataTable(data, columns, "Data access endpoints")}` : "")
    + (docs.length ? `<h3>Documentation</h3>${dataTable(docs, columns, "Documentation")}` : "");
}

// A reference marked "overview": false backs only People, Instruments and
// inputs or Related products, which this tab no longer shows.
function referencesSection(all) {
  if (all === null) return `<p>${NA}</p>`;
  const refs = (all || []).filter(r => r.overview !== false);
  if (!refs.length) return "";
  return `<ul class="reference-list">${refs.map(r => {
    const doi = r.doi && !(r.url || "").includes(r.doi) ? ` DOI: ${doiLink(r.doi)}` : "";
    return `<li>${extLink(r.url, r.title)}${doi}</li>`;
  }).join("")}</ul>`;
}

/* ---------- The tab ---------- */

// "ONGOING · VERSION 3.32" (a version already written "Version 3" isn't
// given a second "Version").
function metaLine(meta) {
  const version = meta.identification && meta.identification.version;
  const state = meta.status && meta.status.state;
  const versionText = version && (/^version\b/i.test(version) ? version : `Version ${version}`);
  return [state, versionText].filter(Boolean).join(" · ").toUpperCase();
}

function html(meta) {
  const sections = [
    ["summary", "Summary", summarySection(meta)],
    // Headings "Time" and "Space" until 2026-12-08 (the user); the section ids stay, so #time and #space still work.
    ["time", "Temporal Range", timeSection(meta.temporal)],
    ["space", "Spatial Range", spaceSection(meta.spatial)],
    ["data-format", "Data format", formatSection(meta.data_format)],
    ["versions", "Versions", versionsSection(meta.versions)],
    ["archives", "Archives", archivesSection(meta.archives)],
    ["access", "Data access", accessSection(meta)],
    ["references", "References", referencesSection(meta.references)],
  ].filter(([, , body]) => body.replace(/<[^>]*>/g, "").trim());

  const toc = `
    <nav class="overview-toc" aria-label="On this page">
      <h2 class="overview-toc-heading">On this page</h2>
      <ul>${sections.map(([id, title]) => `<li><a href="#${id}">${e(title)}</a></li>`).join("")}</ul>
    </nav>`;

  return `
    <div class="prose dataset-prose overview-prose">
      ${toc}
      ${sections.map(([id, title, body]) => `
      <section class="overview-section" aria-labelledby="${id}">
        <h2 id="${id}">${e(title)}</h2>
        ${body}
      </section>`).join("")}
    </div>`;
}

// A "Back to top" link at the end of each section whose content is taller
// than ten lines of text (user's request, 2026-12-06). It is measured as
// drawn, so it follows the screen width: call this again after the fonts
// load or the window is resized. "#top" is the page's header.
const BACK_TO_TOP_LINES = 10;

function addBackToTop(root) {
  root.querySelectorAll(".back-to-top").forEach(link => link.remove());
  const prose = root.querySelector(".overview-prose");
  if (!prose) return;
  const line = parseFloat(getComputedStyle(prose).lineHeight) || 25;
  prose.querySelectorAll(".overview-section").forEach(section => {
    const heading = section.querySelector("h2");
    const height = section.getBoundingClientRect().height - (heading ? heading.getBoundingClientRect().height : 0);
    if (height > BACK_TO_TOP_LINES * line) {
      section.insertAdjacentHTML("beforeend",
        '<p class="back-to-top"><a href="#top"><span aria-hidden="true">↑ </span>Back to top</a></p>');
    }
  });
}

window.OverviewView = { html, metaLine, addBackToTop };

})();
