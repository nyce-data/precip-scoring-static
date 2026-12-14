/* Shows the star in every "R*" on the page as a superscript (user's choice, 2026-11-28).
   Loaded on every page. It wraps the "*" after an R in <sup class="rstar-star"> (in the score graph's SVG, a raised
   <tspan>), now and whenever the page adds text later, so the scripts that build the pages can keep writing plain
   "R*". The text itself is unchanged ("R*"), so screen readers, search and copy-paste still see "R*".
   Form fields, options, scripts and code are left alone (they can't hold markup or should show the text as typed), and
   so are live regions and screen-reader-only text. */
(function () {
  "use strict";

  const SVGNS = "http://www.w3.org/2000/svg";
  const PATTERN = /R\*/;
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "TITLE", "CODE", "PRE", "SUP", "tspan"]);

  function skipped(node) {
    for (let el = node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (SKIP.has(el.tagName) || (el.classList && el.classList.contains("rstar-star"))) return true;
      if (el.isContentEditable) return true;
      // Live regions and screen-reader-only text: splitting them could make a screen reader read them again.
      if (el.hasAttribute("aria-live") || /^(status|alert|log)$/.test(el.getAttribute("role") || "")) return true;
      if (el.classList && el.classList.contains("sr-only")) return true;
    }
    return false;
  }

  function star(inSvg) {
    if (inSvg) {
      const t = document.createElementNS(SVGNS, "tspan");
      t.setAttribute("class", "rstar-star");
      t.setAttribute("baseline-shift", "super");
      t.setAttribute("font-size", "0.75em");
      t.textContent = "*";
      return t;
    }
    const sup = document.createElement("sup");
    sup.className = "rstar-star";
    sup.textContent = "*";
    return sup;
  }

  // Split one text node at each "R*", putting the star in its own element.
  function wrapText(node) {
    if (!PATTERN.test(node.data) || skipped(node)) return;
    const inSvg = node.parentNode instanceof SVGElement;
    const parts = node.data.split("R*");
    const frag = document.createDocumentFragment();
    parts.forEach((part, i) => {
      if (i > 0) frag.append(star(inSvg));
      const text = i < parts.length - 1 ? `${part}R` : part;
      if (text) frag.append(document.createTextNode(text));
    });
    node.replaceWith(frag);
  }

  function wrapAll(root) {
    if (root.nodeType === 3) return wrapText(root);
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (PATTERN.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const found = [];
    while (walker.nextNode()) found.push(walker.currentNode);
    found.forEach(wrapText);
  }

  function start() {
    wrapAll(document.body);
    new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "characterData") wrapText(r.target);
        else r.addedNodes.forEach(wrapAll);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
