/* overview.html and dataset.html moved into the Metadata page
 * (2026-12-06): forward their addresses there, keeping every parameter
 * (part, rq, the dashboard's own) and the #section. The script tag's
 * data-tab says which tab ("" for the Overview).
 */
(function () {
  const from = new URLSearchParams(location.search);
  const to = new URLSearchParams({ id: from.get("id") || "" });
  const tab = document.currentScript.dataset.tab;
  if (tab) to.set("tab", tab);
  for (const [key, value] of from) if (key !== "id" && key !== "tab") to.append(key, value);
  const target = `metadata.html?${to}${location.hash}`;
  document.getElementById("forwardLink").href = target;
  location.replace(target);
})();
