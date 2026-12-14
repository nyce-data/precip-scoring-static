/* The UReDI page's dataset box in the header and the dataset details box (the user, 2026-12-09; this project's
   addition, like prefill.js).

   The header's box, in the navy header since 2026-12-10 (uredi-header.css; notes/uredi-scoring-tabs-plan.md), names
   the dataset with a "Change dataset" button whose panel lists every dataset in ../data/datasets.json, as on the
   Metadata and R* pages (../assets/dataset-chooser.js; the user, 2026-12-11; a "Dataset" list before). Picking one
   opens this page for it
   (index.html?dataset=<id>, the dashboard's parameters and the shown tab kept). If the scorer has changed anything since
   the form was filled in or last saved, the page asks first, as switching drops what isn't saved.

   The box under the header (and the colleague's teal block) gives the dataset's name, archive, curator, DOI, period and updates, as on the R* Scoring
   Calculator page (a null value shows as NA; a missing or empty one is left out). Without ?dataset=, or for an id
   datasets.json doesn't have, the header reads "None chosen" with a "Choose a dataset" button, and there is no box.

   <html data-dataset-box="..."> says what happened: "done" or "failed". */
(function () {
  "use strict";

  const root = document.documentElement;
  const picker = document.getElementById("urediDatasetPicker");
  // The box on the Calculator tab (on the colleague's paper) and the one on the Graph tab (the R* pages' white box,
  // .dataset-strip in graph-tab.css; S2b of notes/uredi-scoring-tabs-plan.md): the same content.
  const strip = document.getElementById("urediStrip");
  const strips = [strip, document.getElementById("urediGraphStrip")].filter(Boolean);
  if (!picker || !strip) return;
  const current = new URLSearchParams(window.location.search).get("dataset") || "";

  const FIELDS = [
    ["Archive", "data_archive"],
    ["Curator", "curator"],
    ["DOI", "doi"],
    ["Period", "period_of_record"],
    ["Updates", "update_status"],
  ];

  function el(tag, text) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  }

  function fillStrip(d) {
    const dl = el("dl");
    FIELDS.forEach(function (pair) {
      if (!(pair[1] in d)) return;
      const value = d[pair[1]] === null ? "NA" : d[pair[1]];
      if (!value) return;
      const row = el("div");
      row.append(el("dt", pair[0]), el("dd", value));
      dl.appendChild(row);
    });
    strips.forEach(function (box) {
      box.replaceChildren(el("h2", d.name), dl.cloneNode(true));
      box.hidden = false;
    });
  }

  /* ---------- Unsaved changes ---------- */

  // Everything the scorer can set on the form: Parts A and B, each component's level and Reasoning box. The save
  // card's scorer ID is left out (the "Change dataset" panel is outside main), and so are the UReDI Guide tab's "Try it"
  // sliders (guide-tab.js), which aren't part of the form.
  function snapshot() {
    const values = [];
    document.querySelectorAll("main input, main textarea, main select").forEach(function (f) {
      if (f.closest("#urediSave") || f.closest("#urediGuidePanel")) return;
      values.push(f.type === "radio" || f.type === "checkbox" ? f.checked : f.value);
    });
    return JSON.stringify(values);
  }

  let baseline = null;
  function markSaved() {
    baseline = snapshot();
  }
  function isDirty() {
    return baseline !== null && snapshot() !== baseline;
  }
  let savedHere = false; // Save or "Download score" on this visit

  // For the UReDI Graph tab's line (graph-tab.js): unsaved changes, and whether the form as it was last marked is a
  // save (one opened by open-save.js, or saved on this visit).
  window.UrediForm = {
    isDirty: isDirty,
    isSaved: function () {
      return savedHere || root.dataset.saved === "opened";
    },
  };

  // The form counts as unchanged once prefill.js has filled it in (or found nothing to fill), and again once
  // open-save.js has put the scorer's save back (or found none): opening a save isn't a change (2026-12-10; before,
  // the list asked "Switch datasets?" after an opened save that the scorer hadn't touched).
  function whenFilled() {
    const marked = {};
    function check() {
      ["prefill", "saved"].forEach(function (k) {
        if (root.dataset[k] && !marked[k]) {
          marked[k] = true;
          markSaved();
        }
      });
      return marked.prefill && marked.saved;
    }
    if (check()) return;
    const watch = new MutationObserver(function () {
      if (check()) watch.disconnect();
    });
    watch.observe(root, { attributes: true, attributeFilter: ["data-prefill", "data-saved"] });
  }

  // And again after each save: save.js's status line starts "Saved" after Save on the server and after "Download
  // score" (both keep a copy of the form).
  let lastStatus = "";
  function watchSaves() {
    new MutationObserver(function () {
      const status = document.querySelector("#urediSave .save-status");
      const text = status ? status.textContent : "";
      if (text !== lastStatus) {
        lastStatus = text;
        if (/^Saved /.test(text)) {
          savedHere = true;
          markSaved();
        }
      }
    }).observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  function openDataset(next) {
    if (!next || next === current) return;
    if (isDirty() && !window.confirm("Switch datasets? Your unsaved changes will be lost.")) return;
    const p = new URLSearchParams(window.location.search);
    p.set("dataset", next);
    // In place of this page in the history, as the R* pages do.
    window.location.replace("?" + p);
  }

  function showPicker(datasets, found) {
    if (!window.DatasetChooser) return;
    picker.replaceChildren(window.DatasetChooser.create({
      current: found ? { id: found.id, name: found.name } : null,
      load: function () {
        return datasets ? Promise.resolve(datasets) : Promise.reject(new Error("not loaded"));
      },
      onPick: openDataset,
    }));
  }

  whenFilled();
  watchSaves();

  fetch("../data/datasets.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (data) {
      const datasets = (data && data.datasets) || [];
      const found = datasets.find(function (d) {
        return d.id === current;
      });
      showPicker(datasets, found);
      if (found) fillStrip(found);
      root.dataset.datasetBox = "done";
    })
    .catch(function (err) {
      showPicker(null, null);
      root.dataset.datasetBox = "failed";
      console.warn("UReDI dataset list not loaded:", err);
    });
})();
