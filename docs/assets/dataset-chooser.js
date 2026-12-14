/* The header's dataset box and its "Change dataset" panel, on the R* pages (app.js), the Metadata page (metadata.js)
   and the UReDI page (uredi/dataset-box.js). The user, 2026-12-11: option 2 of the dataset picker mockup, in place of
   the "Dataset" lists, which had grown to 35 datasets.

   The box names the open dataset beside a "Change dataset" button ("None chosen" and "Choose a dataset" when none is
   open). The button opens a modal panel: a search box, a coverage list, a sort list and data-source buttons, then the
   datasets as buttons, the open one marked "Open now". The data source and coverage are the dashboard's tags, which
   build_datasets.py writes into datasets.json (data_source, coverage_group).

   DatasetChooser.create(opts) returns the box's element. opts:
     current   { id, name } of the open dataset, or null
     load()    → a Promise of datasets.json's rows; called when the panel first opens, and kept
     statusOf  (id) → a tag such as "No web research yet", or "" (the R* pages only)
     onPick    (id) → the page opens that dataset; called after the panel has closed, and not for the open one
   Only one panel is in the page: a new box (the R* pages draw their header again) replaces the last one's.

   Everything is built with textContent; dataset names never go through innerHTML. The styles are in
   dataset-chooser.css, every rule under .dsc, so the UReDI page's own CSS doesn't reach them. */
(function () {
  "use strict";

  // The dashboard's coverage filter order, smallest area first (assets/dashboard/dashboard.js, COVERAGES).
  const COVERAGE_ORDER = ["CONUS", "North America", "Africa", "Global land", "Quasi-global", "Sites", "Global"];
  const SORTS = [
    { id: "source", label: "Data source" },
    { id: "name", label: "Name" },
    { id: "coverage", label: "Coverage" },
  ];

  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    [].concat(children || []).forEach((c) => c !== null && c !== undefined && n.append(c));
    return n;
  }

  function splitName(name) {
    const i = name.indexOf(": ");
    return i > 0 ? { short: name.slice(0, i), long: name.slice(i + 2) } : { short: name, long: "" };
  }

  const tokensOf = (q) => q.toLowerCase().split(/\s+/).filter(Boolean);
  const compact = (s) => s.replace(/[^a-z0-9]/g, "");

  // The text with each searched word marked.
  function marked(text, tokens) {
    const lower = text.toLowerCase();
    const spans = [];
    tokens.forEach((t) => {
      for (let i = lower.indexOf(t); i !== -1; i = lower.indexOf(t, i + t.length)) spans.push([i, i + t.length]);
    });
    if (!spans.length) return [text];
    spans.sort((a, b) => a[0] - b[0]);
    const merged = [spans[0].slice()];
    spans.slice(1).forEach((s) => {
      const last = merged[merged.length - 1];
      if (s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
      else merged.push(s.slice());
    });
    const out = [];
    let at = 0;
    merged.forEach(([a, b]) => {
      if (a > at) out.push(text.slice(at, a));
      out.push(el("mark", { text: text.slice(a, b) }));
      at = b;
    });
    if (at < text.length) out.push(text.slice(at));
    return out;
  }

  function toRows(datasets, statusOf) {
    return datasets.map((d, i) => {
      const n = splitName(d.name);
      const source = d.data_source || "";
      const coverage = d.coverage_group || "";
      const hay = [d.name, d.id, d.data_archive || "", d.spatial_coverage || "", source, coverage].join(" ").toLowerCase();
      return {
        id: d.id,
        name: d.name,
        short: n.short,
        long: n.long,
        source,
        coverage,
        status: statusOf ? statusOf(d.id) || "" : "",
        order: i,
        hay,
        hayCompact: compact(hay),
      };
    });
  }

  // Every word must appear; "ghcnd" finds "GHCN-D" (the compact form drops spaces and punctuation).
  const matches = (row, tokens) =>
    tokens.every((t) => row.hay.includes(t) || (compact(t) !== "" && row.hayCompact.includes(compact(t))));

  const byName = (a, b) => a.short.localeCompare(b.short, "en", { sensitivity: "base", numeric: true });
  const coverageRank = (r) => {
    const i = COVERAGE_ORDER.indexOf(r.coverage);
    return i < 0 ? COVERAGE_ORDER.length : i;
  };
  function sorted(rows, sortId) {
    const list = rows.slice();
    if (sortId === "name") list.sort(byName);
    else if (sortId === "coverage") list.sort((a, b) => coverageRank(a) - coverageRank(b) || byName(a, b));
    else list.sort((a, b) => a.order - b.order); // datasets.json: data source, then coverage, then name
    return list;
  }

  let panel = null; // the one panel in the page: { dialog, owner }

  function create(opts) {
    const current = opts.current || null;
    const nameEl = el("span", {
      class: "dsc-name",
      id: "dsc-name",
      title: current ? current.name : null,
      text: current ? current.name : "None chosen",
    });
    const opener = el("button", {
      type: "button",
      class: "dsc-open",
      "aria-haspopup": "dialog",
      "aria-describedby": "dsc-name",
      text: current ? "Change dataset" : "Choose a dataset",
    });
    const box = el("div", { class: "dsc", "data-current": current ? current.id : "" }, [
      el("span", { class: "dsc-label", text: "Dataset" }),
      nameEl,
      opener,
    ]);

    let rows = null; // after load()
    let source = "all";

    // The panel's parts (built once per box; a new box replaces the panel).
    const search = el("input", { id: "dsc-search", type: "search", autocomplete: "off", spellcheck: "false" });
    const coverage = el("select", { id: "dsc-coverage" }, [el("option", { value: "all", text: "All coverages" })]);
    const sortSelect = el("select", { id: "dsc-sort" }, SORTS.map((s) => el("option", { value: s.id, text: s.label })));
    const sourceGroup = el("div", { class: "dsc-sources", role: "group", "aria-labelledby": "dsc-sources-label" }, [
      el("span", { class: "dsc-field-label", id: "dsc-sources-label", text: "Data source" }),
    ]);
    const count = el("p", { class: "dsc-count", role: "status" });
    const list = el("ul", { class: "dsc-results", "aria-label": "Datasets" });
    const close = el("button", { type: "button", class: "dsc-close", text: "Close" });
    const dialog = el("dialog", { class: "dsc-dialog", "aria-labelledby": "dsc-title" }, [
      el("div", { class: "dsc-head" }, [el("h2", { class: "dsc-title", id: "dsc-title", text: "Choose a dataset" }), close]),
      el("div", { class: "dsc-controls" }, [
        el("div", { class: "dsc-field dsc-field-search" }, [el("label", { class: "dsc-field-label", for: "dsc-search", text: "Search" }), search]),
        el("div", { class: "dsc-field" }, [el("label", { class: "dsc-field-label", for: "dsc-coverage", text: "Coverage" }), coverage]),
        el("div", { class: "dsc-field" }, [el("label", { class: "dsc-field-label", for: "dsc-sort", text: "Sort by" }), sortSelect]),
        sourceGroup,
      ]),
      count,
      list,
    ]);

    function setSourceButtons() {
      sourceGroup.querySelectorAll(".dsc-source").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.source === source))
      );
    }

    function fillControls() {
      // The data sources and coverages these datasets have, in datasets.json's order and the coverage order.
      const sources = [...new Set(rows.map((r) => r.source).filter(Boolean))];
      ["all", ...sources].forEach((s) => {
        const b = el("button", { type: "button", class: "dsc-source", "data-source": s, text: s === "all" ? "All" : s });
        b.addEventListener("click", () => {
          source = s;
          setSourceButtons();
          render();
        });
        sourceGroup.append(b);
      });
      setSourceButtons();
      COVERAGE_ORDER.filter((c) => rows.some((r) => r.coverage === c)).forEach((c) =>
        coverage.append(el("option", { value: c, text: c }))
      );
    }

    function resultButton(row, tokens) {
      const isOpen = current && row.id === current.id;
      const b = el("button", {
        type: "button",
        class: "dsc-result",
        "data-dataset-id": row.id,
        "aria-current": isOpen ? "true" : null,
      }, [
        el("span", { class: "dsc-result-text" }, [
          el("strong", { class: "dsc-short" }, marked(row.short, tokens)),
          row.long ? el("span", { class: "dsc-long" }, marked(row.long, tokens)) : null,
          isOpen ? el("span", { class: "dsc-now", text: "Open now" }) : null,
        ]),
        el("span", { class: "dsc-tags" }, [
          row.source ? el("span", { class: "dsc-tag dsc-tag-source", "data-source": row.source, text: row.source }) : null,
          row.coverage ? el("span", { class: "dsc-tag dsc-tag-coverage", text: row.coverage }) : null,
          row.status ? el("span", { class: "dsc-tag dsc-tag-status", text: row.status }) : null,
        ]),
      ]);
      b.addEventListener("click", () => pick(row.id));
      return el("li", {}, b);
    }

    function render() {
      if (!rows) return;
      const tokens = tokensOf(search.value);
      const shown = sorted(
        rows.filter(
          (r) =>
            (source === "all" || r.source === source) &&
            (coverage.value === "all" || r.coverage === coverage.value) &&
            matches(r, tokens)
        ),
        sortSelect.value
      );
      count.textContent =
        shown.length === rows.length ? `${rows.length} datasets` : `${shown.length} of ${rows.length} datasets`;
      list.replaceChildren(
        ...(shown.length
          ? shown.map((r) => resultButton(r, tokens))
          : [el("li", { class: "dsc-empty", text: "No dataset matches. Clear the search, or choose “All” and “All coverages”." })])
      );
    }

    function pick(id) {
      dialog.close();
      if (current && id === current.id) return;
      opts.onPick(id);
    }

    function open() {
      if (!dialog.isConnected) {
        if (panel && panel.dialog.isConnected) panel.dialog.remove();
        document.body.append(dialog);
        panel = { dialog };
      }
      dialog.showModal();
      search.focus();
      if (rows) {
        render();
        return;
      }
      count.textContent = "Loading the datasets…";
      Promise.resolve(opts.load())
        .then((datasets) => {
          rows = toRows(datasets || [], opts.statusOf);
          fillControls();
          render();
        })
        .catch(() => {
          count.textContent = "The dataset list didn't load. Close this and try again.";
        });
    }

    opener.addEventListener("click", open);
    close.addEventListener("click", () => dialog.close());
    // Focus back to the button; on the R* pages, which draw the header again after a pick, to the new box's button.
    dialog.addEventListener("close", () => {
      const target = opener.isConnected ? opener : document.querySelector(".dsc-open");
      if (target) target.focus();
    });
    // A click on the dimmed page around the panel closes it.
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    // A search box's own Escape only empties it; here one Escape closes the panel.
    search.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dialog.close();
      }
    });
    search.addEventListener("input", render);
    coverage.addEventListener("change", render);
    sortSelect.addEventListener("change", render);

    return box;
  }

  window.DatasetChooser = { create, splitName };
})();
