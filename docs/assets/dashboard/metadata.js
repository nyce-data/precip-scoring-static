/* The Metadata page: metadata.html?id=<dataset id>[&tab=research|archives|details|graph|dataset-graph]
 * (added 2026-12-06; plans: notes/metadata-page-plan.md, notes/relationships-tab-plan.md).
 *
 * One page per dataset, reached from the "Metadata" link on its dashboard
 * card, with six views, linked as tabs in the header:
 *   Overview (no "tab"): the dataset's metadata (overview.js).
 *   Web research (tab=research[&part=<N>][&rq=<words>]): the research
 *     summary, one part, and the research search (dataset.js,
 *     dataset-search.js).
 *   Archive research (tab=archives[&archive=<id>][&page=<page id>]; named
 *     "Archives" until 2026-12-08): one tab per
 *     archive on the dataset's card, in the card's order, starting on the
 *     first one that has a page on this site; an archive's own pages
 *     (Threat assessment, Repository resilience) are smaller tabs under it
 *     (archive-view.js draws them). An archive with no page gets a tab
 *     saying so. Its id is its archives.json id, or its name in lower
 *     case with dashes when it has no page.
 *   Dataset details (tab=details; named "Relationships", tab=relationships,
 *     until 2026-12-07): the dataset's links to other datasets, people,
 *     organizations, instruments and algorithms, from
 *     content/datasets/<id>/relationships.json.
 *   Data flow (tab=graph; named "Relationships graph" until 2026-12-06):
 *     the dataset's lineage drawn as a flow chart, flowing downward (relationship-graph.js; plan:
 *     notes/relationships-graph-plan.md).
 *   Dataset graph (tab=dataset-graph): the dataset as a hub, with its people,
 *     organizations, inputs, derived datasets, instruments, observing
 *     platforms, archives and predecessors around it (dataset-graph.js;
 *     plan: notes/dataset-graph-plan.md).
 *
 * Each view is its own address, so links, Back and reload keep the place;
 * choosing an archive or page tab updates the address in place. The
 * dashboard's own parameters (q, category, coverage, sort, open) ride along, so
 * "Back to dashboard" returns to the same search and filters, with this
 * dataset's card open.
 */

(function () {

const params = new URLSearchParams(location.search);
const datasetId = params.get("id") || "";
const backQuery = dashboardQuery(location.search);
const $ = id => document.getElementById(id);
const e = escapeHtml;

// In this order since 2026-12-08 (the user; Web research and Archives came second and third before). The
// "Archive research" tab was named "Archives" until 2026-12-08; its address stays tab=archives.
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "details", label: "Dataset details" },
  { id: "graph", label: "Data flow" },
  { id: "dataset-graph", label: "Dataset graph" },
  { id: "research", label: "Web research" },
  { id: "archives", label: "Archive research" },
];
const tab = TABS.find(t => t.id === params.get("tab")) || TABS[0];

// This dataset's archive tabs' ids; links in the text to one of these
// archives open it in the Archives tab.
let ownArchiveIds = new Set();

/* ---------- Addresses ---------- */

// Address of one view of a dataset's Metadata page, keeping the
// dashboard state.
function metadataHref(id, { tab: tabId, part, rq, archive, page, hash } = {}) {
  const p = new URLSearchParams({ id });
  if (tabId && tabId !== "overview") p.set("tab", tabId);
  if (part) p.set("part", String(part));
  if (rq) p.set("rq", rq);
  if (archive) p.set("archive", archive);
  if (page) p.set("page", page);
  return `metadata.html?${p}${backQuery ? `&${backQuery}` : ""}${hash ? `#${encodeURIComponent(hash)}` : ""}`;
}

// Change parameters of this page's address in place (null removes one).
function setParams(changes) {
  const p = new URLSearchParams(location.search);
  Object.entries(changes).forEach(([k, v]) => (v == null ? p.delete(k) : p.set(k, v)));
  history.replaceState(null, "", `?${p}`);
}

// Links in the research and archive text point at the old pages
// (dataset.html, overview.html, archive.html). Point them here instead:
// a dataset's research or overview opens its Metadata page, and one of
// this dataset's archives opens in its Archives tab. Other archives (and
// the instrument pages) keep their own page, with the dashboard state.
function fixLinks(root) {
  if (!root) return;
  root.querySelectorAll("a[href]").forEach(a => {
    const m = /^(dataset|overview|archive)\.html\?([^#]*)(#.*)?$/.exec(a.getAttribute("href"));
    if (!m) return;
    const q = new URLSearchParams(m[2]);
    const id = q.get("id") || "";
    const hash = m[3] ? decodeURIComponent(m[3].slice(1)) : "";
    if (m[1] === "dataset") {
      a.setAttribute("href", metadataHref(id, { tab: "research", part: q.get("part"), hash }));
    } else if (m[1] === "overview") {
      a.setAttribute("href", metadataHref(id, { hash }));
    } else if (ownArchiveIds.has(id)) {
      a.setAttribute("href", metadataHref(datasetId, { tab: "archives", archive: id, page: q.get("page") }));
    } else if (backQuery) {
      a.setAttribute("href", `archive.html?${m[2]}&${backQuery}${m[3] || ""}`);
    }
  });
}

/* ---------- Header ---------- */

function setHeader(names, title, meta = "") {
  document.title = `${names.short}: ${title} — Precipitation Workshop Datasets`;
  $("pageTitle").textContent = `${names.short}: ${title}`;
  $("pageSubtitle").textContent = names.full;
  $("pageMeta").textContent = meta;
}

function headerLinks(row) {
  $("pageTabs").innerHTML = `<ul>${TABS.map(t => `
    <li><a href="${e(metadataHref(datasetId, { tab: t.id }))}"${t === tab ? ' aria-current="page"' : ""}>${e(t.label)}</a></li>`).join("")}
  </ul>`;
  $("pageMenuCurrent").textContent = tab.label;
  wirePageMenu();
  // The header's "R* scoring →" link went on 2026-12-09 (the user): the top bar (assets/topnav.js) leads to the
  // dataset's R* Vulnerability Scoring page.
}

// The dataset box and its "Change dataset" panel, as on the R* pages (assets/dataset-chooser.js; the user,
// 2026-12-11; a "Dataset" list of short names from 2026-12-08). Picking a dataset opens the same tab for it (an
// archive or research part chosen here is not carried over).
function datasetPicker(datasets, row) {
  if (!window.DatasetChooser) return;
  $("datasetPicker").replaceChildren(window.DatasetChooser.create({
    current: { id: row.id, name: row.name },
    load: () => Promise.resolve(datasets),
    onPick: id => {
      location.href = metadataHref(id, { tab: tab.id });
    },
  }));
}

// On a phone the tabs fold into the "Menu" button (metadata.html; the user, 2026-12-08). Escape closes the list.
function wirePageMenu() {
  const button = $("pageMenuButton");
  const nav = $("pageTabs");
  if (!button || button.dataset.wired) return;
  button.dataset.wired = "1";
  const setMenu = open => {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      button.focus();
    }
  });
}

// metadata.html holds the tab row's room with a hidden placeholder until headerLinks() fills it; a page with no
// dataset to show drops it.
function clearHeaderPlaceholders() {
  $("pageTabs").innerHTML = "";
  $("pageMenuButton").hidden = true;
  $("datasetPicker").hidden = true;
}

const message = text => `<p class="status-message">${text}</p>`;

/* ---------- Overview ---------- */

function showOverview(row, names, loaded) {
  setHeader(names, "Overview");
  if (!row.overview_url) {
    $("pageContent").innerHTML = message(`No overview yet for ${e(names.short)}.`);
    return;
  }
  if (loaded.err) {
    $("pageContent").innerHTML = loadErrorHtml(tabFile("overview"), loaded.err);
    return;
  }
  const meta = loaded.data;
  $("pageMeta").textContent = OverviewView.metaLine(meta);
  $("pageContent").innerHTML = OverviewView.html(meta);
  // "Back to top" links depend on how tall each section is drawn, so place
  // them again once the web fonts are in and whenever the width changes.
  const placeLinks = () => OverviewView.addBackToTop($("pageContent"));
  placeLinks();
  if (document.fonts) document.fonts.ready.then(placeLinks);
  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(placeLinks, 150);
  });
  // The content arrives after the page loads, so jump to the #section here.
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView();
}

/* ---------- Web research ---------- */

function showResearch(names, pages) {
  if (!pages) {
    setHeader(names, "Web research");
    $("pageContent").innerHTML = loadErrorHtml(DATASET_PAGES_PATH, new Error("not loaded"));
    return;
  }
  const entry = pages.datasets.find(d => d.id === datasetId);
  if (!entry || !entry.parts.length) {
    setHeader(names, "Web research");
    $("pageContent").innerHTML = message(`No web research yet for ${e(names.short)}.`);
    return;
  }
  const n = entry.parts.length;
  const partParam = params.get("part");
  const part = partParam === null ? null : entry.parts.find(p => String(p.part) === partParam);
  if (partParam !== null && !part) {
    setHeader(names, "Web research");
    $("pageContent").innerHTML = message(`${e(names.short)} has no research part <code>${e(partParam)}</code>.
      <a href="${e(metadataHref(datasetId, { tab: "research" }))}">See all of its web research</a>.`);
    return;
  }
  if (part) setHeader(names, part.topic, `PART ${entry.parts.indexOf(part) + 1} OF ${n}`);
  else setHeader(names, "Web research", `${n} ${n === 1 ? "PAGE" : "PAGES"} OF WEB RESEARCH`);

  $("researchSearchBox").hidden = false;
  return ResearchView.show({
    datasetId,
    entry,
    names,
    part,
    query: (params.get("rq") || "").trim(),
    href: (p, { rq = "", hash = "" } = {}) =>
      metadataHref(datasetId, { tab: "research", part: p && p.part, rq, hash }),
    fixLinks,
    content: $("pageContent"),
    results: $("searchResults"),
    input: $("researchSearch"),
    status: $("searchStatus"),
  });
}

/* ---------- Archive research (tab=archives) ---------- */

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// One item per archive name on the card: { id, label, archive } (archive
// is its archives.json entry, or undefined when it has no page here).
function archiveItems(row, archives) {
  const seen = new Set();
  return splitArchiveNames(row.data_archive).map(name => {
    const archive = findArchive(archives, name);
    let id = archive ? archive.id : slug(name);
    for (let i = 2; seen.has(id); i++) id = `${archive ? archive.id : slug(name)}-${i}`;
    seen.add(id);
    return { id, label: name, archive };
  });
}

function showArchives(row, names, data) {
  if (!data.archives) {
    setHeader(names, "Archive research");
    $("pageContent").innerHTML = loadErrorHtml(ARCHIVES_PATH, new Error("not loaded"));
    return;
  }
  const items = archiveItems(row, data.archives);
  setHeader(names, "Archive research", `${items.length} ${items.length === 1 ? "ARCHIVE" : "ARCHIVES"}`);
  if (!items.length) {
    $("pageContent").innerHTML = message(`No archives are listed for ${e(names.short)}.`);
    return;
  }

  $("pageContent").innerHTML = `
    <div class="archive-tabs" id="archiveTabs" aria-label="Archives"></div>
    <div class="archive-tab-panel" id="archivePanel"></div>`;
  const wanted = params.get("archive");
  const start = items.find(i => i.id === wanted)
    || items.find(i => i.archive && i.archive.pages.length)
    || items[0];
  let drawn;
  setupTabs({
    tablist: $("archiveTabs"),
    panel: $("archivePanel"),
    items,
    selectedId: start.id,
    idPrefix: "archive-tab",
    onSelect: (item, { first }) => {
      if (!first) setParams({ archive: item.id, page: null });
      const shown = showArchive(item, first && item.id === wanted ? params.get("page") : null, data);
      if (first) drawn = shown;
    },
  });
  return drawn;
}

// The archive last chosen; a slower one chosen before it is dropped when its page arrives.
let archiveWanted = null;

// An archive's panel is built off the page and put in place in one step once its page is drawn (2026-12-08): until
// then the panel keeps the archive it showed, rather than emptying and filling in a piece at a time.
function showArchive(item, pageId, data) {
  const panel = $("archivePanel");
  const token = {};
  archiveWanted = token;
  const site = (data.links || {})[item.label];
  const siteHtml = site ? `
    <p class="archive-site"><a href="${e(site)}" target="_blank" rel="noopener noreferrer">${e(item.label)} website<span class="visually-hidden"> (opens in a new tab)</span></a></p>` : "";
  const pages = item.archive ? item.archive.pages : [];
  if (!pages.length) {
    panel.innerHTML = `${message("No page about this archive on this site yet.")}${siteHtml}`;
    panel.removeAttribute("aria-busy");
    return;
  }

  const box = document.createElement("div");
  box.innerHTML = `
    ${siteHtml}
    ${pages.length > 1 ? `<div class="archive-tabs archive-page-tabs" id="archivePageTabs" aria-label="Pages about ${e(item.label)}"></div>` : ""}
    <div id="archivePageContent"></div>
    ${archiveDatasetsHtml(item, data)}`;
  panel.setAttribute("aria-busy", "true");
  const putInPlace = () => {
    if (archiveWanted !== token) return;
    panel.replaceChildren(...box.childNodes);
    panel.removeAttribute("aria-busy");
  };

  const content = box.querySelector("#archivePageContent");
  if (pages.length === 1) return showArchivePage(content, pages[0], fixLinks).then(putInPlace);
  let drawn;
  setupTabs({
    tablist: box.querySelector("#archivePageTabs"),
    panel: content,
    items: pages.map(p => ({ id: p.id, label: p.title })),
    selectedId: pageId,
    idPrefix: "page-tab",
    tabClass: "archive-tab archive-page-tab",
    onSelect: (page, { first }) => {
      if (!first) setParams({ archive: item.id, page: page.id });
      const shown = showArchivePage(content, pages.find(p => p.id === page.id), fixLinks);
      if (first) drawn = shown;
    },
  });
  return drawn.then(putInPlace);
}

// The dashboard's datasets held in this archive, each linked to its own
// Metadata page with this archive open.
function archiveDatasetsHtml(item, data) {
  const rows = (data.datasets || []).filter(r =>
    splitArchiveNames(r.data_archive).some(name => findArchive(data.archives, name) === item.archive));
  if (!rows.length) return "";
  const headingId = `archive-datasets-${item.id}`;
  return `
    <section class="archive-datasets" aria-labelledby="${e(headingId)}">
      <h2 id="${e(headingId)}">Datasets in this archive</h2>
      <ul class="archive-dataset-list" aria-labelledby="${e(headingId)}">${rows.map(r => `
        <li><a href="${e(metadataHref(r.id, { tab: "archives", archive: item.archive.id }))}"${r.id === datasetId ? ' aria-current="page"' : ""}>${e(r.name)}</a>
          <span class="archive-dataset-archives">${e(r.data_archive)}</span></li>`).join("")}
      </ul>
    </section>`;
}

/* ---------- Dataset details (the relationships) ---------- */

// content/datasets/<id>/relationships.json, written by the pipeline's
// build_relationships.py from rstar-pipeline/output/relationships/. Plan:
// notes/relationships-tab-plan.md. The page shows: the summary; one table
// per group (Name | Organization | How it relates); "Used by"; the fuller
// explanation; where the two ChatGPT answers differ; the sources.

// The table's roles are written out because the phone layout (CSS) shows
// each row as a block, which makes some browsers drop the table semantics.

// Markdown for a short piece of text, without the paragraph around it.
const inlineMarkdown = text => renderMarkdown(text || "").replace(/^\s*<p>([\s\S]*)<\/p>\s*$/, "$1");

function relationshipName(row) {
  if (row.dataset_id && row.dataset_id !== datasetId) {
    return `<a href="${e(metadataHref(row.dataset_id, { tab: "details" }))}">${e(row.name)}</a>`;
  }
  if (row.archive_id) {
    const href = ownArchiveIds.has(row.archive_id)
      ? metadataHref(datasetId, { tab: "archives", archive: row.archive_id })
      : `archive.html?id=${encodeURIComponent(row.archive_id)}${backQuery ? `&${backQuery}` : ""}`;
    return `<a href="${e(href)}">${e(row.name)}</a>`;
  }
  return e(row.name);
}

// The dashboard's short names, for "<id>:ptN" sources; set once the data has loaded.
let datasetShortNames = {};

// Where a row's facts come from (every row once its file is checked;
// notes/relationships-check-plan.md, 2026-12-06): "metadata" (the Overview
// tab), "ptN" (a part of this dataset's web research), "<id>:ptN" (a part of
// another dataset's), "relationships:<id>" (another dataset's relationships),
// or { label, url } (a readme, product page or paper the build resolved). A
// row may have several, as a list.
function sourceInfo(source) {
  if (!source) return null;
  if (typeof source === "object") {
    return { label: source.label, href: source.url && /^https?:\/\//i.test(source.url) ? source.url : null, external: true };
  }
  if (source === "metadata") return { label: "Overview", href: metadataHref(datasetId) };
  const part = /^pt(\d+)$/.exec(source);
  if (part) return { label: `Web research, Part ${part[1]}`, href: metadataHref(datasetId, { tab: "research", part: part[1] }) };
  const otherPart = /^([a-z0-9-]+):pt(\d+)$/.exec(source);
  if (otherPart) {
    return { label: `${datasetShortNames[otherPart[1]] || otherPart[1]} web research, Part ${otherPart[2]}`,
             href: metadataHref(otherPart[1], { tab: "research", part: otherPart[2] }) };
  }
  // "<id>:metadata": another dataset's metadata, from a Data flow claim of its file.
  const otherMeta = /^([a-z0-9-]+):metadata$/.exec(source);
  if (otherMeta) return { label: `${datasetShortNames[otherMeta[1]] || otherMeta[1]} overview`, href: metadataHref(otherMeta[1]) };
  const other = /^relationships:(.+)$/.exec(source);
  if (other) return { label: "its Dataset details", href: metadataHref(other[1], { tab: "details" }) };
  return null;
}

// One source as a link (a new tab for a page outside the site), or its name when it has no address.
function sourceAnchor(s) {
  if (!s.href) return e(s.label);
  return s.external
    ? `<a href="${e(s.href)}" target="_blank" rel="noopener noreferrer">${e(s.label)}<span class="visually-hidden"> (opens in a new tab)</span></a>`
    : `<a href="${e(s.href)}">${e(s.label)}</a>`;
}

function sourceLink(source) {
  const found = [].concat(source || []).map(sourceInfo).filter(Boolean);
  if (!found.length) return "";
  return ` <span class="relation-source">(${found.length > 1 ? "Sources" : "Source"}: ${
    found.map(s => `<span class="relation-source-item">${sourceAnchor(s)}</span>`).join("; ")})</span>`;
}

function relationshipTable(group, headingId) {
  return `
    <div class="table-scroll" role="region" aria-labelledby="${headingId}" tabindex="0">
      <table class="relationship-table" role="table" aria-labelledby="${headingId}">
        <thead role="rowgroup"><tr role="row">
          <th scope="col" role="columnheader">Name</th><th scope="col" role="columnheader">Organization</th><th scope="col" role="columnheader">How it relates</th>
        </tr></thead>
        <tbody role="rowgroup">${group.rows.map(row => `
          <tr role="row">
            <td role="cell">${relationshipName(row)}</td>
            <td role="cell" data-label="Organization">${row.organization ? e(row.organization) : "—"}</td>
            <td role="cell"><span class="relation-label">${e(row.relation)}</span> ${row.title ? `<strong>${e(row.title)}.</strong> ` : ""}${
              row.status ? `${e(row.status)}. ` : ""}${inlineMarkdown(row.note)}${sourceLink(row.source)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function usedByList(usedBy, names) {
  return `<ul class="used-by-list">${usedBy.map(u => `
    <li><a href="${e(metadataHref(u.dataset_id, { tab: "details" }))}">${e(names[u.dataset_id] || u.dataset_id)}</a>
      <span class="relation-label">${e(u.relation)}</span></li>`).join("")}
  </ul>`;
}

function differencesHtml(differences) {
  return differences.map(d => `
    <h3>${e(d.topic)}</h3>
    <ul class="answer-claims">${d.claims.map(c => `
      <li><strong>${e(c.from)}:</strong> ${inlineMarkdown(c.text)}</li>`).join("")}
    </ul>`).join("");
}

function sourcesHtml(sources) {
  return `<ul class="reference-list">${sources.map(s => {
    const title = s.url && /^https?:\/\//i.test(s.url)
      ? `<a href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${e(s.title)}<span class="visually-hidden"> (opens in a new tab)</span></a>`
      : e(s.title);
    return `<li>${title}${s.note ? `: ${e(s.note)}` : ""}</li>`;
  }).join("")}</ul>`;
}

// One part of the fuller explanation, under its own heading.
const explanationHtml = s => `
      <h3>${e(s.heading)}</h3>
      ${renderMarkdown(s.markdown, { headingOffset: 3 })}`;

// The Dataset details sections in the user's order (2026-12-08): predecessors, instruments, inputs, supporting
// inputs, algorithms, archives, datasets built from it, related datasets, used by, organizations, people, sources.
// "Observing networks and programs" and "Quality-control and validation references", not in the user's list, follow
// the instruments and the algorithms; a section with no table ("What was left out") and "Where the answers differ"
// come just before the sources; a group not named here goes there too.
const DETAILS_ORDER = [
  "rel-predecessors", "rel-instruments", "rel-networks", "rel-inputs", "rel-supporting", "rel-algorithms",
  "rel-validation", "rel-distribution", "rel-downstream", "rel-related", "used-by", "rel-organizations",
  "rel-people", "*", "differences", "sources",
];
function detailsRank(id) {
  const i = DETAILS_ORDER.indexOf(id);
  return i >= 0 ? i : DETAILS_ORDER.indexOf("*");
}

function relationshipsHtml(data, shortNames) {
  // A part of the fuller explanation with a "group" goes right under that
  // group's table (the user, 2026-12-06); one with none gets its own
  // heading after the tables.
  const explanations = data.sections || [];
  const sections = (data.groups || []).map(g => {
    const notes = explanations.filter(s => s.group === g.id);
    return [`rel-${g.id}`, g.heading, `${relationshipTable(g, `rel-${g.id}`)}${notes.length
      ? `<div class="relationship-notes">${notes.map(explanationHtml).join("")}</div>` : ""}`];
  });
  explanations.filter(s => !s.group || !(data.groups || []).some(g => g.id === s.group)).forEach((s, i) => {
    sections.push([`more-${i + 1}`, s.heading, renderMarkdown(s.markdown, { headingOffset: 2 })]);
  });
  if (data.used_by && data.used_by.length) {
    sections.push(["used-by", "Used by", `<p>The datasets on this site whose relationships name ${e(shortNames[datasetId])}:</p>
      ${usedByList(data.used_by, shortNames)}`]);
  }
  if (data.differences && data.differences.length) {
    sections.push(["differences", "Where the answers differ", `<p>The relationships come from two answers to the
      same question. Where they disagree, both are given.</p>${differencesHtml(data.differences)}`]);
  }
  if (data.sources && data.sources.length) sections.push(["sources", "Sources", sourcesHtml(data.sources)]);
  // A stable sort, so sections of one rank keep the file's order.
  sections.sort((a, b) => detailsRank(a[0]) - detailsRank(b[0]));

  return `
    <div class="prose dataset-prose overview-prose relationships-prose">
      <nav class="overview-toc" aria-label="On this page">
        <h2 class="overview-toc-heading">On this page</h2>
        <ul>${sections.map(([id, title]) => `<li><a href="#${id}">${e(title)}</a></li>`).join("")}</ul>
      </nav>
      ${data.summary ? `<div class="relationships-summary">${renderMarkdown(data.summary)}</div>` : ""}
      ${sections.map(([id, title, body]) => `
      <section class="overview-section" aria-labelledby="${id}">
        <h2 id="${id}">${e(title)}</h2>
        ${body}
      </section>`).join("")}
    </div>`;
}

function showRelationships(names, datasets, data) {
  setHeader(names, "Dataset details");
  const shortNames = Object.fromEntries(datasets.map(d => [d.id, splitName(d.name).short]));

  if (!data || !data.has_relationships) {
    const usedBy = data && data.used_by && data.used_by.length
      ? `<section class="overview-section" aria-labelledby="used-by">
          <h2 id="used-by">Used by</h2>
          <p>The datasets on this site whose relationships name ${e(names.short)}:</p>
          ${usedByList(data.used_by, shortNames)}
        </section>` : "";
    $("pageContent").innerHTML = `${message(`No dataset details yet for ${e(names.short)}.`)}
      ${usedBy ? `<div class="prose dataset-prose overview-prose relationships-prose">${usedBy}</div>` : ""}`;
    return;
  }

  // No "N RELATIONSHIPS" line in the header (the user, 2026-12-08).
  $("pageContent").innerHTML = relationshipsHtml(data, shortNames);
  const placeLinks = () => OverviewView.addBackToTop($("pageContent"));
  placeLinks();
  if (document.fonts) document.fonts.ready.then(placeLinks);
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView();
}

/* ---------- Data flow ---------- */

// content/datasets/<id>/graph.json, written by build_relationships.py; only
// the comparison sample (GHCN-Daily, nClimGrid-Daily, Daymet) has a graph
// for now, drawn with shared nodes. The second version (a node per dataset)
// is set aside until the user has looked at this one (2026-12-06).
function showGraph(names, datasets, graph) {
  setHeader(names, "Data flow");
  if (!graph || !graph.has_graph) {
    $("pageContent").innerHTML = message(`No data flow yet for ${e(names.short)}. Its relationships, where there are
      any, are in the <a href="${e(metadataHref(datasetId, { tab: "details" }))}">Dataset details tab</a>.`);
    return;
  }
  const shortNames = Object.fromEntries(datasets.map(d => [d.id, splitName(d.name).short]));
  RelationshipGraph.show({
    graph,
    title: `Data flow of ${names.short}`,
    shortName: id => shortNames[id] || id,
    href: (id, tabId) => metadataHref(id, { tab: tabId }),
    sourceLink,
    inlineMarkdown,
    content: $("pageContent"),
  });
}

/* ---------- Dataset graph ---------- */

// content/datasets/<id>/dataset-graph.json, written by build_relationships.py
// for each dataset whose relationships file names people (GHCN-Daily first,
// 2026-12-06).
function showDatasetGraph(names, datasets, graph) {
  setHeader(names, "Dataset graph");
  if (!graph || !graph.has_graph) {
    $("pageContent").innerHTML = message(`No dataset graph yet for ${e(names.short)}. Its connections, where there
      are any, are in the <a href="${e(metadataHref(datasetId, { tab: "details" }))}">Dataset details</a> and
      <a href="${e(metadataHref(datasetId, { tab: "graph" }))}">Data flow</a> tabs.`);
    return;
  }
  const shortNames = Object.fromEntries(datasets.map(d => [d.id, splitName(d.name).short]));
  DatasetGraph.show({
    graph,
    title: `Dataset graph of ${names.short}`,
    shortName: id => shortNames[id] || id,
    href: (id, tabId) => metadataHref(id, { tab: tabId }),
    archiveHref: archiveId => (ownArchiveIds.has(archiveId)
      ? metadataHref(datasetId, { tab: "archives", archive: archiveId })
      : `archive.html?id=${encodeURIComponent(archiveId)}${backQuery ? `&${backQuery}` : ""}`),
    source: sourceInfo,
    inlineMarkdown,
    content: $("pageContent"),
  });
}

/* ---------- Start ---------- */

const loadOrNull = path => fetchJson(path).catch(() => null);

// The file each tab draws from, under content/datasets/<id>/ (the Web research and Archives tabs read data/ files).
const TAB_FILES = {
  overview: "overview.json",
  details: "relationships.json",
  graph: "graph.json",
  "dataset-graph": "dataset-graph.json",
};
const tabFile = tabId => `content/datasets/${encodeURIComponent(datasetId)}/${TAB_FILES[tabId]}`;

// The header and the content are drawn together, once their files are in: the page starts with class
// "page-loading" (metadata.html), which hides what the script fills in (dashboard.css), and showPage() removes it.
// Until 2026-12-08 each part showed as its file arrived, one after another, which on the live site drew the page a
// piece at a time. If drawing takes longer than SHOW_ANYWAY_MS, the page shows what it has.
const SHOW_ANYWAY_MS = 4000;
function showPage() {
  document.body.classList.remove("page-loading");
  document.querySelector(".content-panel").removeAttribute("aria-busy");
}

async function init() {
  // Every file this view needs, asked for at once (they were loaded one after another until 2026-12-08). The
  // archive list is needed on every view: links in the research text to this dataset's archives open the Archives
  // tab.
  const own = TAB_FILES[tab.id]
    ? fetchJson(tabFile(tab.id)).then(data => ({ data }), err => ({ err, data: null }))
    : null;
  const [datasetsLoaded, archives, pages, links, tabLoaded] = await Promise.all([
    fetchJson(DATA_PATH).then(d => ({ datasets: d.datasets }), err => ({ err })),
    loadOrNull(ARCHIVES_PATH).then(d => d && d.archives),
    tab.id === "research" ? loadOrNull(DATASET_PAGES_PATH) : null,
    tab.id === "archives" ? loadOrNull(ARCHIVE_LINKS_PATH).then(d => d && d.archive_links) : null,
    own,
  ]);

  if (datasetsLoaded.err) {
    clearHeaderPlaceholders();
    $("pageContent").innerHTML = loadErrorHtml(DATA_PATH, datasetsLoaded.err);
    return;
  }
  const { datasets } = datasetsLoaded;
  const row = datasets.find(d => d.id === datasetId);
  datasetShortNames = Object.fromEntries(datasets.map(d => [d.id, splitName(d.name).short]));
  if (!row) {
    clearHeaderPlaceholders();
    document.title = "Page not found — Precipitation Workshop Datasets";
    $("pageTitle").textContent = "Page not found";
    $("pageContent").innerHTML = message(`There is no dataset
      <code>${e(datasetId || "(none given)")}</code>.
      Use “Back to dashboard” to return to the dataset list.`);
    return;
  }

  const names = splitName(row.name);
  headerLinks(row);
  datasetPicker(datasets, row);
  ownArchiveIds = new Set(archiveItems(row, archives || []).map(i => i.id));
  const data = tabLoaded && tabLoaded.data;

  if (tab.id === "research") await showResearch(names, pages);
  else if (tab.id === "archives") await showArchives(row, names, { archives, links, datasets });
  else if (tab.id === "details") showRelationships(names, datasets, data);
  else if (tab.id === "graph") showGraph(names, datasets, data);
  else if (tab.id === "dataset-graph") showDatasetGraph(names, datasets, data);
  else showOverview(row, names, tabLoaded);
}

setTimeout(showPage, SHOW_ANYWAY_MS);
init().catch(err => console.error(err)).finally(showPage);

})();
