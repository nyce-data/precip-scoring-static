/* Archive page: archive.html?id=<archive id>[&page=<page id>]
 *
 * Shows the pages listed for one archive in data/archives.json (each a
 * Markdown file under content/), as tabs once there are two or more, and
 * lists the dashboard datasets held in that archive.
 *
 * Entries with "kind": "instrument" (e.g. NOAA Satellites) use the same
 * page, labelled "Instrument", without the dataset list.
 *
 * The text is drawn by archive-view.js (also used by the Metadata page's
 * Archives tab).
 *
 * The dashboard's own parameters (q, category, coverage, open) ride along
 * in this page's URL, so "Back to dashboard" returns to the same search,
 * filters and open cards.
 */

const params = new URLSearchParams(location.search);
const archiveId = params.get("id") || "";
const backQuery = dashboardQuery(location.search);

const $ = id => document.getElementById(id);

// Words for the page's labels, by the entry's "kind" in archives.json.
const KIND_LABELS = {
  archive: { title: "Data archive", noun: "archive" },
  instrument: { title: "Instrument", noun: "instrument" },
};

function setPageParam(pageId) {
  const p = new URLSearchParams(location.search);
  p.set("page", pageId);
  history.replaceState(null, "", `?${p}`);
}

/* ---------- Pages and tabs ---------- */

// Links in the text to another archive page keep the dashboard state,
// so "Back to dashboard" still returns to the same view from there.
// Links to a dataset's research or overview go to its Metadata page.
function fixArchiveLinks(root) {
  root.querySelectorAll('a[href^="archive.html?"], a[href^="dataset.html?"], a[href^="overview.html?"]').forEach(a => {
    if (backQuery) a.href = `${a.getAttribute("href")}&${backQuery}`;
  });
}

const showPage = page => showArchivePage($("archiveContent"), page, fixArchiveLinks);

// One tab per page (see setupTabs in shared.js).
function buildTabs(archive, selected) {
  const tablist = $("archiveTabs");
  tablist.hidden = false;
  setupTabs({
    tablist,
    panel: $("archiveContent"),
    items: archive.pages.map(p => ({ id: p.id, label: p.title })),
    selectedId: selected.id,
    idPrefix: "tab",
    onSelect: (item, { first }) => {
      if (!first) setPageParam(item.id);
      showPage(archive.pages.find(p => p.id === item.id));
    },
  });
}

/* ---------- Datasets in this archive ---------- */

// Link to one dataset on the dashboard: the dashboard comes back as it
// was, with this dataset's card also open, and scrolls to that card
// (see jumpToCard in dashboard.js).
function datasetHref(id) {
  const p = new URLSearchParams(backQuery);
  const open = new Set((p.get("open") || "").split(",").filter(Boolean));
  open.add(id);
  p.set("open", [...open].sort().join(","));
  return `index.html?${p}#dataset-${id}`;
}

function showDatasets(archive, rows, archives) {
  const matches = rows
    .filter(row => splitArchiveNames(row.data_archive)
      .some(name => findArchive(archives, name) === archive));

  $("archiveDatasetCount").textContent =
    `${matches.length} ${matches.length === 1 ? "DATASET" : "DATASETS"} ON THE DASHBOARD`;
  if (matches.length === 0) return;

  $("archiveDatasetList").innerHTML = matches.map(row => `
    <li><a href="${escapeHtml(datasetHref(row.id))}">${escapeHtml(row.name)}</a>
      <span class="archive-dataset-archives">${escapeHtml(row.data_archive)}</span></li>`).join("");
  $("archiveDatasets").hidden = false;
}

/* ---------- Start ---------- */

async function init() {

  let archives;
  try {
    archives = (await fetchJson(ARCHIVES_PATH)).archives;
  } catch (err) {
    $("archiveContent").innerHTML = loadErrorHtml(ARCHIVES_PATH, err);
    return;
  }

  const archive = archives.find(a => a.id === archiveId);
  if (!archive) {
    $("archiveTitle").textContent = "Archive not found";
    $("archiveContent").innerHTML = `<p class="status-message">There is no page for
      the archive <code>${escapeHtml(archiveId || "(none given)")}</code>.
      Use “Back to dashboard” to return to the dataset list.</p>`;
    return;
  }

  const kind = KIND_LABELS[archive.kind] || KIND_LABELS.archive;
  document.title = `${archive.name} — Precipitation Workshop Datasets`;
  $("kindLabel").textContent = `Precipitation workshop / ${kind.title}`;
  $("archiveTabs").setAttribute("aria-label", `Pages about this ${kind.noun}`);
  $("archiveTitle").textContent = archive.name;
  $("archiveFullName").textContent = archive.full_name || "";
  const n = archive.pages.length;
  $("archivePageCount").textContent =
    `${n} ${n === 1 ? "PAGE" : "PAGES"} ABOUT THIS ${kind.noun.toUpperCase()}`;

  const selected = archive.pages.find(p => p.id === params.get("page")) || archive.pages[0];
  if (!selected) {
    $("archiveContent").innerHTML = `<p class="status-message">No pages about this archive yet.</p>`;
  } else if (n > 1) {
    buildTabs(archive, selected);
  } else {
    showPage(selected);
  }

  // The dataset list is extra; the page still works without it.
  // Instruments have no dataset field to match on yet, so no list.
  if (archive.kind === "instrument") return;
  try {
    showDatasets(archive, (await fetchJson(DATA_PATH)).datasets, archives);
  } catch {
    /* leave the dataset section hidden */
  }
}

init();
