/* Helpers used by the dashboard (dashboard.js), the archive page
 * (archive.js) and the Metadata page (metadata.js). Loaded first, as a
 * plain script.
 */

const DATA_PATH = "data/datasets.json";
const ARCHIVES_PATH = "data/archives.json";
const ARCHIVE_LINKS_PATH = "data/archive_links.json";
const DATASET_PAGES_PATH = "data/dataset_pages.json";

// Dashboard URL parameters. The archive page passes these back to
// index.html, and drops anything else it was given.
const DASHBOARD_PARAMS = ["q", "category", "coverage", "sort", "open"];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// "no-cache" makes the browser check for a newer file each time, so an
// edited data file shows up on a normal reload.
async function fetchJson(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Message shown when a data file can't be loaded (most often because the
// page was opened as a file instead of through a web server).
function loadErrorHtml(path, err) {
  return `<p class="status-message">Could not load <code>${escapeHtml(path)}</code>
      (${escapeHtml(err.message)}).
      Open this page through a local web server started from the <code>app</code> folder,
      for example <code>python3 -m http.server 3000 --bind 127.0.0.1</code>,
      then visit <code>http://127.0.0.1:3000/</code>.</p>`;
}

// The "data_archive" text can name several archives, separated by ";".
const splitArchiveNames = text =>
  String(text || "").split(";").map(s => s.trim()).filter(Boolean);

// The archive (from archives.json) that a name in "data_archive" refers
// to, or undefined if that archive has no page yet.
function findArchive(archives, name) {
  return archives.find(a => (a.data_archive_names || [a.name]).includes(name));
}

// Keep only the dashboard's own parameters from a query string.
function dashboardQuery(search) {
  const from = new URLSearchParams(search);
  const kept = new URLSearchParams();
  DASHBOARD_PARAMS.forEach(k => { if (from.get(k)) kept.set(k, from.get(k)); });
  return kept.toString();
}

// "GPCP Daily v3.3: Global Precipitation Climatology Project" ->
// short "GPCP Daily v3.3", full "Global Precipitation Climatology Project".
function splitName(name) {
  const i = name.indexOf(": ");
  return i < 0 ? { short: name, full: "" } : { short: name.slice(0, i), full: name.slice(i + 2) };
}

// A row of tabs (the WAI-ARIA tabs pattern): the selected tab is the only
// one in the Tab order, and the arrow keys (plus Home/End) move between
// tabs and select them. The tabs fill `tablist`; `panel` is the one
// panel they control. items: [{ id, label }]. onSelect(item, { first })
// runs for the tab selected at the start (first: true) and for each
// later choice.
function setupTabs({ tablist, panel, items, selectedId, idPrefix, tabClass = "archive-tab", onSelect }) {
  tablist.setAttribute("role", "tablist");
  tablist.innerHTML = items.map(item => `
    <button type="button" role="tab" class="${tabClass}" id="${escapeHtml(`${idPrefix}-${item.id}`)}"
            data-tab-id="${escapeHtml(item.id)}" aria-controls="${escapeHtml(panel.id)}">${escapeHtml(item.label)}</button>`).join("");
  panel.setAttribute("role", "tabpanel");
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  function select(tab, { focus = false, first = false } = {}) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    if (focus) tab.focus();
    onSelect(items.find(item => item.id === tab.dataset.tabId), { first });
  }

  tablist.addEventListener("click", ev => {
    const tab = ev.target.closest('[role="tab"]');
    if (tab && tablist.contains(tab)) select(tab);
  });
  tablist.addEventListener("keydown", ev => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[ev.key];
    if (next === undefined) return;
    ev.preventDefault();
    select(tabs[(next + tabs.length) % tabs.length], { focus: true });
  });

  const start = tabs.find(t => t.dataset.tabId === selectedId) || tabs[0];
  select(start, { first: true });
}
