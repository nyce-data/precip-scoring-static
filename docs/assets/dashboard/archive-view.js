/* One archive or instrument page (a Markdown file under content/archives/,
 * listed in data/archives.json), drawn into a given element. Used by the
 * archive page (archive.js) and the Metadata page's Archives tab
 * (metadata.js). Needs shared.js and markdown.js first.
 */

// "2026-12-03" -> "December 3, 2026"
function archiveDateText(iso) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// The page's "query" file (rstar_query.md, copied in by the import
// script), rendered from Markdown. Its top heading becomes an <h3> under
// the page title, whatever its level in the file, so a "#" heading can't
// add a second <h1> to the page (2026-12-03). Returns "" if there is none
// or it can't load.
async function archiveRstarQueryHtml(page) {
  if (!page.query) return "";
  try {
    const res = await fetch(page.query, { cache: "no-cache" });
    if (!res.ok) return "";
    const text = await res.text();
    const levels = [...text.matchAll(/^(#{1,6})\s/gm)].map(m => m[1].length);
    const headingOffset = levels.length ? 3 - Math.min(...levels) : 0;
    return `<div class="rstar-query">${renderMarkdown(text, { headingOffset })}</div>`;
  } catch {
    return "";
  }
}

// From the page's "record" file (written by rstar-pipeline/processing/scripts/dashboard/import_archive_page.py
// from the research-record.json): the question asked and the
// subquestions searched. Returns "" if the page has no record or it
// can't be loaded.
async function archiveResearchScopeHtml(page) {
  if (!page.record) return "";
  let rec;
  try {
    rec = await fetchJson(page.record);
  } catch {
    return "";
  }
  // Headings under the report's <h2> title: "Question" <h3>, "Searched
  // on" <h4>, drawn at the same sizes as on the dataset pages.
  const question = rec.question ? `
    <h3 class="question-heading">Question</h3>
    <p class="research-question">${escapeHtml(rec.question)}</p>` : "";
  const items = rec.searched_on || [];
  const searched = items.length ? `
    <h4 class="searched-on-heading">Searched on</h4>
    <ul class="searched-on">${items.map(q => `<li>${escapeHtml(q)}</li>`).join("")}</ul>` : "";
  return question || searched ? `<div class="research-scope">${question}${searched}</div>` : "";
}

// Draw one page into `panel`: its date, its text (the file's "#" title
// becomes the <h2>), then under that title the R* query and the research
// question. fixLinks(root), if given, rewrites the links in the text for
// the page showing it.
//
// Its three files are asked for together and the page is drawn in one step
// once they are all in (2026-12-08; it drew the text first, then added the
// query and question after a second round of requests). Until then the panel
// keeps what it showed, and if another page is chosen meanwhile, the slower
// one is dropped.
const archivePageWanted = new WeakMap();   // panel -> the page last asked for

async function showArchivePage(panel, page, fixLinks) {
  const token = {};
  archivePageWanted.set(panel, token);
  panel.setAttribute("aria-busy", "true");
  const textLoaded = fetch(page.file, { cache: "no-cache" })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    })
    .then(text => ({ text }), err => ({ err }));
  const [loaded, query, scope] = await Promise.all([
    textLoaded, archiveRstarQueryHtml(page), archiveResearchScopeHtml(page)]);
  if (archivePageWanted.get(panel) !== token) return;

  const box = document.createElement("div");
  if (loaded.err) {
    box.innerHTML = loadErrorHtml(page.file, loaded.err);
  } else {
    const date = page.as_of
      ? `<p class="page-date">As of <time datetime="${escapeHtml(page.as_of)}">${escapeHtml(archiveDateText(page.as_of))}</time></p>`
      : "";
    // renderMarkdown escapes the file's text before adding markup.
    box.innerHTML = `<article class="prose">${date}${renderMarkdown(loaded.text, { headingOffset: 1 })}</article>`;
    if (fixLinks) fixLinks(box);
    const title = box.querySelector(".prose h2");
    if (title && (query || scope)) title.insertAdjacentHTML("afterend", query + scope);
  }
  panel.replaceChildren(...box.childNodes);
  panel.removeAttribute("aria-busy");
}
