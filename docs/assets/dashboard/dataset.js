/* The Web research tab of the Metadata page:
 * metadata.html?id=<dataset id>&tab=research[&part=<N>][&rq=<words>]
 *
 * Without "part": the summary, one section per research part (its
 * topic, a link to its page, the question and the "Searched on" list).
 * With "part": that part's page: question, "Searched on", then the
 * answer text, with previous / next links at the bottom.
 *
 * The parts are listed in data/dataset_pages.json; their text is in
 * content/datasets/<id>/pt<N>.md and their questions in pt<N>.json, both
 * written by rstar-pipeline/processing/scripts/dashboard/import_dataset_pages.py.
 *
 * The search box searches this dataset's research only; see
 * dataset-search.js. Its words are kept in the URL as "rq".
 *
 * metadata.js calls ResearchView.show(ctx), where ctx has:
 *   datasetId, entry (from dataset_pages.json), names ({ short, full }),
 *   part (one of entry.parts, or null for the summary), query (rq),
 *   href(part, { rq, hash }) (the address of a part, or of the summary
 *   for null), fixLinks(root) (rewrites links in the text), and the
 *   elements content, results, input and status.
 */

(function () {

let ctx = null;

const partFile = (part, ext) =>
  `content/datasets/${encodeURIComponent(ctx.datasetId)}/pt${part.part}.${ext}`;

// The search box changed: keep its words in the URL, and in the
// previous / next links. With no words, the page's search note goes.
function setQuery(query) {
  if (query === ctx.query) return;
  ctx.query = query;
  const p = new URLSearchParams(location.search);
  if (query) p.set("rq", query); else p.delete("rq");
  history.replaceState(null, "", `?${p}${location.hash}`);
  ctx.content.querySelectorAll("a[data-part]").forEach(a => {
    const part = ctx.entry.parts.find(x => String(x.part) === a.dataset.part);
    a.href = ctx.href(part, { rq: query });
  });
  if (!query) ctx.content.querySelectorAll(".search-note").forEach(n => n.remove());
}

// Question and "Searched on" list. headingTag is the level of the
// "Searched on" heading, so headings stay in order on each page.
function questionsHtml(q, headingTag) {
  if (!q) return "";
  const question = q.question
    ? `<p class="research-question"><strong>Question:</strong> ${escapeHtml(q.question)}</p>`
    : "";
  const items = q.searched_on || [];
  const searched = items.length ? `
    <${headingTag} class="searched-on-heading">Searched on</${headingTag}>
    <ul class="searched-on">${items.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : "";
  return question + searched;
}

// On a part's page: a "Question" <h2> with the question as a paragraph,
// then a "Searched on" <h3> and list.
function partQuestionsHtml(q) {
  if (!q) return "";
  const question = q.question ? `
    <h2 class="question-heading">Question</h2>
    <p class="research-question">${escapeHtml(q.question)}</p>` : "";
  const items = q.searched_on || [];
  const searched = items.length ? `
    <h3 class="searched-on-heading">Searched on</h3>
    <ul class="searched-on">${items.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : "";
  return question + searched;
}

async function loadQuestions(part) {
  try {
    return await fetchJson(partFile(part, "json"));
  } catch {
    return null;
  }
}

/* ---------- Summary ---------- */

async function showSummary() {
  const questions = await Promise.all(ctx.entry.parts.map(loadQuestions));
  const sections = ctx.entry.parts.map((part, i) => {
    const headingId = `part-${part.part}`;
    return `
    <section class="research-part" aria-labelledby="${headingId}">
      <h2 id="${headingId}">${escapeHtml(part.topic)}</h2>
      <p class="research-part-link"><a href="${escapeHtml(ctx.href(part))}">Read the web research: ${escapeHtml(part.topic)}</a></p>
      ${questionsHtml(questions[i], "h3")}
    </section>`;
  }).join("");
  // Buttons at the top that jump to each part's section below (the user, 2026-12-08). The parts sit in their own
  // div so the first one keeps its ":first-child" spacing.
  const jumps = jumpNavHtml(ctx.entry.parts.map(part => ({ id: `part-${part.part}`, label: part.topic })),
    "Jump to a research part");
  ctx.content.innerHTML = `<div class="prose dataset-prose">${jumps}<div class="research-parts">${sections}</div></div>`;
}

// A row of buttons that jump to sections of this page: [{ id, label }] (the user, 2026-12-08).
function jumpNavHtml(items, label) {
  if (items.length < 2) return "";
  return `
    <nav class="jump-nav" aria-label="${escapeHtml(label)}">
      <ul>${items.map(it => `<li><a class="jump-btn" href="#${escapeHtml(encodeURIComponent(it.id))}">${escapeHtml(it.label)}</a></li>`).join("")}</ul>
    </nav>`;
}

/* ---------- One part ---------- */

async function showPart(part) {
  const { entry, names, content: panel } = ctx;
  const index = entry.parts.indexOf(part);
  panel.setAttribute("aria-busy", "true");
  // The text and its question are asked for together (one after the other until 2026-12-08).
  const file = partFile(part, "md");
  const [loaded, q] = await Promise.all([
    fetch(file, { cache: "no-cache" })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(text => ({ text }), err => ({ err })),
    loadQuestions(part),
  ]);
  if (loaded.err) {
    panel.innerHTML = loadErrorHtml(file, loaded.err);
    panel.removeAttribute("aria-busy");
    return;
  }
  const { text } = loaded;

  const prev = entry.parts[index - 1];
  const next = entry.parts[index + 1];
  const nav = prev || next ? `
    <nav class="part-nav" aria-label="Other research pages for this dataset">
      ${prev ? `<a class="part-nav-prev" data-part="${prev.part}" href="${escapeHtml(ctx.href(prev, { rq: ctx.query }))}"><span aria-hidden="true">←</span> ${escapeHtml(prev.topic)}</a>` : "<span></span>"}
      ${next ? `<a class="part-nav-next" data-part="${next.part}" href="${escapeHtml(ctx.href(next, { rq: ctx.query }))}">${escapeHtml(next.topic)} <span aria-hidden="true">→</span></a>` : ""}
    </nav>` : "";

  // Opened from a search result: say what is highlighted, with a way
  // back to the results.
  const note = ctx.query ? `
      <p class="search-note">Matches for “${escapeHtml(ctx.query)}” are highlighted.
        <a href="${escapeHtml(ctx.href(null, { rq: ctx.query }))}">Back to search results</a></p>` : "";

  // renderMarkdown escapes the file's text before adding markup. The
  // answer's "##" sections become <h2>s under the page's <h1>, with ids
  // that search results link to.
  panel.innerHTML = `
    <div class="prose dataset-prose">
      <p class="summary-link"><a href="${escapeHtml(ctx.href(null))}"><span aria-hidden="true">←</span> Back to ${escapeHtml(names.short)} web research</a></p>
      ${note}
      <div class="research-scope" id="research-question">${partQuestionsHtml(q)}</div>
      <article>${renderMarkdown(text, { headingIds: true })}</article>
      ${nav}
    </div>`;
  ctx.fixLinks(panel.querySelector("article"));
  // Buttons at the top that jump to the question and to each "##" section of the answer (the user, 2026-12-08). A
  // heading's trailing "(high)"-style confidence note is left off its button.
  const jumps = [{ id: "research-question", label: "Question" }].concat(
    [...panel.querySelectorAll("article h2[id]")].map(h => ({
      id: h.id,
      label: h.textContent.replace(/\s*\([^()]*\)\s*$/, "").trim() || h.textContent.trim(),
    }))
  );
  panel.querySelector(".research-scope").insertAdjacentHTML("beforebegin", jumpNavHtml(jumps, "Jump to a section"));
  panel.removeAttribute("aria-busy");

  if (ctx.query) {
    highlightMatches(panel.querySelector(".research-scope"), ctx.query);
    highlightMatches(panel.querySelector("article"), ctx.query);
  }
  // The text arrives after the page loads, so jump to the #section here:
  // to its first highlighted word if there is one, else its heading.
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    const firstHit = [...panel.querySelectorAll("mark.search-hit")]
      .find(m => target.contains(m) || target.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING);
    if (firstHit) firstHit.scrollIntoView({ block: "center" });
    else target.scrollIntoView();
  }
}

// Returns the drawing (a promise), so the Metadata page can show its header and this text together.
function show(context) {
  ctx = context;
  const drawn = ctx.part ? showPart(ctx.part) : showSummary();
  setupResearchSearch({
    entry: ctx.entry,
    names: ctx.names,
    elements: { input: ctx.input, results: ctx.results, content: ctx.content, status: ctx.status },
    partFile,
    loadQuestions,
    href: ctx.href,
    getQuery: () => ctx.query,
    setQuery,
    showResultsNow: !ctx.part,
  });
  return drawn;
}

window.ResearchView = { show };

})();
