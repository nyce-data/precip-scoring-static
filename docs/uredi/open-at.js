/* Open the UReDI Calculator at a part (this project's addition to the colleague's page, like prefill.js; G-18 of
   notes/view-scores-graphs-plan.md). A node of the UReDI graph on View Scores links to index.html#qb-<part> (a
   question, the page's own ids: qb-SAS, qb-Iint, ...) or #cardU, #cardRD, #cardI (a dimension's card). The page
   starts with every card closed, so the browser's own jump to the address's #part lands on a closed card: this opens
   the card, scrolls the part to the top and focuses it. It waits for the pre-fill and the scorer's save
   (open-save.js sets <html data-saved> after prefill.js's data-prefill; M21), whose notes move the questions down;
   the colleague's scoring code is not changed. */
(function () {
  "use strict";

  const PART = /^#(qb-[A-Za-z]+|card(?:U|RD|I))$/;
  const root = document.documentElement;

  // Open a part's card, scroll the part to the top and focus it. The UReDI Graph tab's nodes call it too, as
  // window.UrediOpenAt("#qb-SAS"), once tabs.js has shown the Calculator tab (S2 of notes/uredi-scoring-tabs-plan.md).
  function openAt(hash) {
    const match = PART.exec(hash || "");
    const target = match && document.getElementById(match[1]);
    if (!target) return;
    const card = target.closest(".card");
    if (card) card.classList.remove("closed");
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.style.scrollMarginTop = "1rem"; // a little room above it
    target.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
  }
  window.UrediOpenAt = openAt;

  const hash = window.location.hash;
  if (!PART.test(hash)) return;
  let done = false;
  function go() {
    if (done) return;
    done = true;
    openAt(hash);
  }

  if (root.dataset.saved) {
    go();
    return;
  }
  const watch = new MutationObserver(() => {
    if (!root.dataset.saved) return;
    watch.disconnect();
    go();
  });
  watch.observe(root, { attributes: true, attributeFilter: ["data-saved"] });
  // If the pre-fill or the save never says it has finished, open the part anyway.
  setTimeout(() => {
    watch.disconnect();
    go();
  }, 3000);
})();
