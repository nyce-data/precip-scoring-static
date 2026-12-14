/* The Dataset graph tab (metadata.html?id=<id>&tab=dataset-graph; added
 * 2026-12-06, plan: notes/dataset-graph-plan.md).
 *
 * Draws content/datasets/<id>/dataset-graph.json, written by the pipeline's
 * build_relationships.py: the dataset as a hub in the middle, a node per
 * branch around it (people, organizations, inputs, derived datasets,
 * instruments, observing platforms, archives, predecessors), and each
 * branch's nodes beyond it. People are grouped by organization, a middle
 * node per organization, like the user's example (a car group, its brands,
 * their models).
 *
 * Layout: worked out, not simulated, so it's the same every time. Every
 * graph keeps GHCN-Daily's sides and order (the user, 2026-12-07):
 * organizations, people, archives and derived datasets on the left, top to
 * bottom; predecessors, inputs, observing platforms and instruments on the
 * right; each branch in its own colour (dashboard.css, .dg-b-<branch>). A
 * side is centred on the hub, however short. Each side's nodes are stacked one row
 * apart on a curve (half an ellipse) around the hub, with their labels
 * level and outside the curve, so no two labels overlap and none is turned
 * on its side. A branch's node sits on an inner curve, level with the
 * middle of its nodes; People's organizations on a curve between.
 *
 * Lines: solid for a strong link (a direct input, the primary archive, a
 * current team member, the main funder), dashed for a weaker one (a
 * secondary input, a mirror or access service, an earlier or unconfirmed
 * team member, a smaller funding route): each relation type's "strength".
 *
 * A click on a node, or Enter on it, opens its details beside it: what it
 * is, how it relates, a person's title and status, the note from the
 * relationships file and where the facts come from. A node that is another
 * dataset on this site is ringed and links to that dataset's own Dataset
 * graph, or its Data flow if it has none yet.
 */

(function () {

const e = escapeHtml;

const ROW = 26;            // between two nodes stacked on a side
const BRANCH_GAP = 1;      // rows between two branches on a side
const GROUP_GAP = 0.5;     // rows between two of People's organizations
const HUB_R = 34;
const BRANCH_R = 13;
const MIDDLE_R = 8;
const LEAF = 12;           // a node's square
const LABEL_GAP = 9;       // between a node's square and its label
const PAD = 24;
// The curves, as distance from the hub: at the hub's level (X0 + A) and at
// the top and bottom of the stack (about X0).
const BRANCH_CURVE = { x0: 90, a: 84 };
const MIDDLE_CURVE = { x0: 160, a: 100 };
const LEAF_CURVE = { x0: 250, a: 140 };
const FONT = "13px 'IBM Plex Sans', sans-serif";
const HUB_FONT = "700 17px 'IBM Plex Sans', sans-serif";      // as .dg-hub-label in dashboard.css
const BRANCH_FONT = "700 14px 'IBM Plex Sans', sans-serif";   // .dg-branch-label
const MIDDLE_FONT = "600 12.5px 'IBM Plex Sans', sans-serif"; // .dg-middle-label

const KIND_NAMES = {
  dataset: "Dataset", network: "Network", organization: "Organization", instrument: "Instrument",
  "observing-system": "Observing system", algorithm: "Algorithm", reference: "Reference",
  person: "Person", team: "Team",
};
const SHORT_BRANCH = {
  organizations: "Organizations", people: "People", archives: "Archives", derived: "Derived datasets",
  predecessors: "Predecessors", inputs: "Input datasets", platforms: "Observing platforms",
  instruments: "Instruments",
};

/* ---------- Layout ---------- */

let measurer = null;
function textWidth(text, font = FONT) {
  measurer = measurer || document.createElement("canvas").getContext("2d");
  measurer.font = font;
  return measurer.measureText(text).width;
}

const leavesOf = b => (b.groups ? b.groups.flatMap(g => g.nodes) : b.nodes);
const rowsOf = b => leavesOf(b).length + (b.groups ? (b.groups.length - 1) * GROUP_GAP : 0);

// Each side's branches, top to bottom, as on GHCN-Daily's graph: every graph
// keeps them, a branch it lacks left out, however long one side gets (the
// user, 2026-12-07). A branch not named here goes at the bottom of the right.
const LEFT_SIDE = ["organizations", "people", "archives", "derived"];
const RIGHT_SIDE = ["predecessors", "inputs", "platforms", "instruments"];
function splitSides(branches) {
  const rank = b => (LEFT_SIDE.includes(b.id) ? LEFT_SIDE.indexOf(b.id)
    : RIGHT_SIDE.includes(b.id) ? RIGHT_SIDE.indexOf(b.id) : RIGHT_SIDE.length);
  const sorted = side => side.map((b, i) => [rank(b), i, b]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(p => p[2]);
  return [sorted(branches.filter(b => LEFT_SIDE.includes(b.id))),
    sorted(branches.filter(b => !LEFT_SIDE.includes(b.id)))];
}

function sideRows(branches) {
  return branches.reduce((n, b, i) => n + rowsOf(b) + (i ? BRANCH_GAP : 0), 0);
}

// Where a point at height y sits on a curve, on side s (-1 left, 1 right).
function onCurve(curve, y, halfHeight, s) {
  const t = Math.min(1, Math.abs(y) / halfHeight);
  return s * (curve.x0 + curve.a * Math.sqrt(1 - t * t));
}

// A branch's or organization's label runs toward the hub, so it can run into
// the hub's circle or name (a small graph, whose branches sit near the hub's level) or,
// at the top and bottom, into a label from the other side. Where it would, it
// moves outward just far enough to clear it (labelShift), half each for two
// labels.
const LABEL_CLEAR = 6;
function clearLabels(g, nodes) {
  const hubHalf = textWidth(g.hub.label, HUB_FONT) / 2;
  const hub = { left: -hubHalf, right: hubHalf, top: HUB_R + 22 - 17 * 0.8, bottom: HUB_R + 22 + 17 * 0.25 };
  const labels = nodes.filter(n => n.kind === "branch" || n.kind === "middle").map(n => {
    const branch = n.kind === "branch";
    const size = branch ? 14 : 12.5;
    const base = n.y - (branch ? BRANCH_R : MIDDLE_R) - 6;
    return { n, r: branch ? BRANCH_R : MIDDLE_R, w: textWidth(n.label, branch ? BRANCH_FONT : MIDDLE_FONT),
      top: base - size * 0.8, bottom: base + size * 0.25 };
  });
  // The label's end nearest the hub, as distance from the hub's middle line
  // (negative once it has crossed it).
  const inner = l => Math.abs(l.n.x) + l.r + (l.n.labelShift || 0) - l.w;
  const outer = l => Math.abs(l.n.x) + l.r + (l.n.labelShift || 0);
  const level = (a, b) => a.top < b.bottom + 2 && b.top < a.bottom + 2;
  const shift = (l, by) => { l.n.labelShift = (l.n.labelShift || 0) + by; };
  // An organization level with its branch (People with one organization) has
  // a label that runs into the branch's: it rises above it, into the space
  // between the two nodes, where only the level line between them passes
  // (moving it outward would cross the lines to its people).
  labels.filter(l => l.n.kind === "middle").forEach(m => {
    const b = labels.find(l => l.n.kind === "branch" && l.n.branch === m.n.branch && l.n.side === m.n.side);
    if (!b || !level(m, b) || inner(m) >= outer(b) + LABEL_CLEAR) return;
    const by = m.bottom - b.top + 6;   // Firefox's letter boxes are taller than these estimates
    m.n.labelRaise = by;
    m.top -= by;
    m.bottom -= by;
  });
  labels.forEach(l => {
    // The hub's circle: a label beside it (PREC/L's "Predecessors and
    // versions", 2026-12-07) moves out to clear it where it is widest.
    const clearR = HUB_R + LABEL_CLEAR;
    const nearest = l.top < 0 && l.bottom > 0 ? 0 : Math.min(Math.abs(l.top), Math.abs(l.bottom));
    if (nearest < clearR) {
      const gap = Math.sqrt(clearR * clearR - nearest * nearest) - inner(l);
      if (gap > 0) shift(l, gap);
    }
    const gap = hub.right + LABEL_CLEAR - inner(l);
    if (level(l, hub) && gap > 0) shift(l, gap);
  });
  labels.filter(l => l.n.side < 0).forEach(a => labels.filter(l => l.n.side > 0).forEach(b => {
    const gap = LABEL_CLEAR - inner(a) - inner(b);
    if (level(a, b) && gap > 0) { shift(a, gap / 2); shift(b, gap / 2); }
  }));
}

function layout(g) {
  const [left, right] = splitSides(g.branches);
  const halfHeight = (Math.max(sideRows(left), sideRows(right)) * ROW) / 2 + ROW * 1.2;
  const nodes = [];     // { key, kind: hub|branch|middle|leaf, x, y, side, branch, data, label }
  const lines = [];     // { from, to, strength, branch }
  nodes.push({ key: "hub", kind: "hub", x: 0, y: 0, side: 0, data: g.hub, label: g.hub.label });

  [[left, -1], [right, 1]].forEach(([branches, s]) => {
    let y = -(sideRows(branches) * ROW) / 2 + ROW / 2;
    branches.forEach((b, bi) => {
      if (bi) y += BRANCH_GAP * ROW;
      const bkey = `branch:${b.id}`;
      const placed = [];
      const placeLeaf = (n, parentKey) => {
        const key = `leaf:${b.id}:${n.id}`;
        nodes.push({ key, kind: "leaf", x: onCurve(LEAF_CURVE, y, halfHeight, s), y, side: s, branch: b.id,
          data: n, label: n.label, parent: parentKey });
        lines.push({ from: parentKey, to: key, strength: n.strength, branch: b.id });
        placed.push(y);
        y += ROW;
      };
      if (b.groups) {
        b.groups.forEach((grp, gi) => {
          if (gi) y += GROUP_GAP * ROW;
          const mkey = `middle:${b.id}:${grp.id}`;
          const start = y;
          const middle = { key: mkey, kind: "middle", side: s, branch: b.id, data: grp, label: grp.label,
            parent: bkey };
          nodes.push(middle);
          grp.nodes.forEach(n => placeLeaf(n, mkey));
          middle.y = (start + y - ROW) / 2;
          middle.x = onCurve(MIDDLE_CURVE, middle.y, halfHeight, s);
          lines.push({ from: bkey, to: mkey, strength: "solid", branch: b.id });
        });
      } else {
        b.nodes.forEach(n => placeLeaf(n, bkey));
      }
      const by = (placed[0] + placed[placed.length - 1]) / 2;
      nodes.push({ key: bkey, kind: "branch", x: onCurve(BRANCH_CURVE, by, halfHeight, s), y: by, side: s,
        branch: b.id, data: b, label: b.label, parent: "hub" });
      lines.push({ from: "hub", to: bkey, strength: "solid", branch: b.id });
    });
  });

  clearLabels(g, nodes);

  // The drawing's extent: each leaf's label runs outward from its square.
  let minX = -HUB_R;
  let maxX = HUB_R;
  let minY = -HUB_R;
  let maxY = HUB_R + 30;
  nodes.forEach(n => {
    if (n.kind === "leaf") {
      const w = LEAF / 2 + LABEL_GAP + textWidth(n.data.dataset_id ? `${n.label} ↗` : n.label) + (n.data.dataset_id ? 4 : 0);
      if (n.side < 0) minX = Math.min(minX, n.x - w); else maxX = Math.max(maxX, n.x + w);
    }
    minY = Math.min(minY, n.y - ROW);
    maxY = Math.max(maxY, n.y + ROW);
  });
  const byKey = new Map(nodes.map(n => [n.key, n]));
  return {
    nodes, lines, byKey,
    x0: minX - PAD, y0: minY - PAD,
    width: Math.ceil(maxX - minX + 2 * PAD), height: Math.ceil(maxY - minY + 2 * PAD),
  };
}

/* ---------- Drawing ---------- */

// A line from the hub or a branch out to a node: a gentle S-curve, level at
// both ends.
function linePath(a, b) {
  const dx = (b.x - a.x) / 2;
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} C${(a.x + dx).toFixed(1)},${a.y.toFixed(1)} ${(b.x - dx).toFixed(1)},${
    b.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
}

function nodeName(n, ctx) {
  if (n.kind === "hub") return `${n.data.label}, this dataset, at the centre`;
  if (n.kind === "branch") {
    const count = leavesOf(n.data).length;
    return `${n.data.label}: ${count} ${count === 1 ? "node" : "nodes"}`;
  }
  if (n.kind === "middle") return `${n.data.label}: ${n.data.nodes.length} in People`;
  const d = n.data;
  const bits = [d.label, SHORT_BRANCH[n.branch]];
  if (d.organization && n.branch === "people") bits.push(d.organization);
  if (d.dataset_id) bits.push(`a dataset on this site`);
  return bits.join(", ");
}

function svgHtml(g, lay, ctx) {
  const at = key => lay.byKey.get(key);
  const lineSvg = lay.lines.map(l => `
      <path class="dg-line dg-b-${e(l.branch)}${l.strength === "dashed" ? " is-dashed" : ""}"
        data-from="${e(l.from)}" data-to="${e(l.to)}" d="${linePath(at(l.from), at(l.to))}"/>`).join("");

  const nodeSvg = lay.nodes.map(n => {
    const common = `data-key="${e(n.key)}" role="button" tabindex="0" aria-pressed="false"
        aria-label="${e(nodeName(n, ctx))}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})"`;
    if (n.kind === "hub") {
      return `<g class="dg-node dg-hub" ${common}>
        <circle class="dg-shape" r="${HUB_R}"/>
        <text class="dg-hub-label" y="${HUB_R + 22}" text-anchor="middle">${e(n.label)}</text></g>`;
    }
    if (n.kind === "branch" || n.kind === "middle") {
      // The label sits above the node and runs toward the hub, where no line
      // passes: lines come in level from the hub's side and fan out away from it.
      const r = n.kind === "branch" ? BRANCH_R : MIDDLE_R;
      return `<g class="dg-node dg-${n.kind} dg-b-${e(n.branch)}" ${common}>
        <circle class="dg-shape" r="${r}"/>
        <text class="dg-${n.kind}-label" x="${(n.side * (r + (n.labelShift || 0))).toFixed(1)}" y="${(-r - 6 - (n.labelRaise || 0)).toFixed(1)}"
          text-anchor="${n.side < 0 ? "start" : "end"}">${e(n.label)}</text></g>`;
    }
    const d = n.data;
    const linked = !!d.dataset_id;
    const lx = n.side * (LEAF / 2 + LABEL_GAP + (linked ? 4 : 0));
    return `<g class="dg-node dg-leaf dg-b-${e(n.branch)}${linked ? " is-linked" : ""}${
      d.strength === "dashed" ? " is-weak" : ""}" ${common}>
        ${linked ? `<rect class="dg-ring" x="${-LEAF / 2 - 4}" y="${-LEAF / 2 - 4}" width="${LEAF + 8}"
          height="${LEAF + 8}" rx="4"/>` : ""}
        <rect class="dg-shape" x="${-LEAF / 2}" y="${-LEAF / 2}" width="${LEAF}" height="${LEAF}" rx="2"/>
        <text class="dg-leaf-label" x="${lx}" y="4.5"
          text-anchor="${n.side < 0 ? "end" : "start"}">${e(n.label)}${linked ? " ↗" : ""}</text></g>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" class="dg-svg"
      viewBox="${lay.x0.toFixed(1)} ${lay.y0.toFixed(1)} ${lay.width} ${lay.height}">
      <g class="dg-lines" aria-hidden="true">${lineSvg}</g>
      <g class="dg-nodes">${nodeSvg}</g>
    </svg>`;
}

/* ---------- Details ---------- */

// A node's source, or several (a list): see sourceInfo in metadata.js.
function sourceHtml(src, ctx) {
  const links = [].concat(src || []).map(one => {
    const s = ctx.source(one);
    if (!s) return null;
    const other = typeof one === "string" && /^relationships:(.+)$/.exec(one);
    const label = other ? `${ctx.shortName(other[1])}’s relationships` : s.label;
    if (!s.href) return e(label);
    return s.external
      ? `<a href="${e(s.href)}" target="_blank" rel="noopener noreferrer">${e(label)}<span class="visually-hidden"> (opens in a new tab)</span></a>`
      : `<a href="${e(s.href)}">${e(label)}</a>`;
  }).filter(Boolean);
  if (!links.length) return "";
  return `<p class="dg-tip-source">${links.length > 1 ? "Sources" : "Source"}: ${links.join("; ")}</p>`;
}

function listHtml(nodes) {
  return `<ul class="dg-tip-list">${nodes.map(n => `<li>${e(n.label)}${
    n.strength === "dashed" ? ' <span class="dg-tip-weak">(dashed line)</span>' : ""}</li>`).join("")}</ul>`;
}

function tipHtml(g, n, ctx) {
  let body;
  if (n.kind === "hub") {
    body = `<p class="dg-tip-kind">Dataset${n.data.organization ? ` · ${e(n.data.organization)}` : ""}</p>
      <p>${e(n.data.name)}. Its connections are grouped in ${g.branches.length} branches around it.</p>`;
  } else if (n.kind === "branch") {
    body = `<p class="dg-tip-kind">Branch · ${leavesOf(n.data).length} nodes</p>${n.data.groups
      ? n.data.groups.map(grp => `<h3 class="dg-tip-sub">${e(grp.label)}</h3>${listHtml(grp.nodes)}`).join("")
      : listHtml(n.data.nodes)}`;
  } else if (n.kind === "middle") {
    body = `<p class="dg-tip-kind">People · ${e(n.data.id === "none" ? "No organization given in the sources" : "Organization")}</p>
      ${listHtml(n.data.nodes)}`;
  } else {
    const d = n.data;
    const kind = KIND_NAMES[d.kind] || d.kind;
    let link = "";
    if (d.dataset_id) {
      const what = { "dataset-graph": "Dataset graph", graph: "Data flow", details: "Dataset details" }[d.link_tab];
      link = `<p class="dg-tip-link"><a href="${e(ctx.href(d.dataset_id, d.link_tab))}">${
        e(ctx.shortName(d.dataset_id))}’s ${what}</a></p>`;
    } else if (d.archive_id) {
      link = `<p class="dg-tip-link"><a href="${e(ctx.archiveHref(d.archive_id))}">${e(d.label)}’s archive page</a></p>`;
    }
    body = `<p class="dg-tip-kind">${e(kind)}${d.organization ? ` · ${e(d.organization)}` : ""}</p>
      ${d.name !== d.label ? `<p class="dg-tip-full">${e(d.name)}</p>` : ""}
      <p><span class="relation-label">${e(d.relation)}</span>${d.strength === "dashed"
        ? ' <span class="dg-tip-weak">(dashed line)</span>' : ""}</p>
      ${d.title ? `<p class="dg-tip-title"><strong>${e(d.title)}</strong></p>` : ""}
      ${d.status ? `<p class="dg-tip-status">${e(d.status)}</p>` : ""}
      ${d.note ? `<p>${ctx.inlineMarkdown(d.note)}</p>` : ""}
      ${sourceHtml(d.source, ctx)}${link}`;
  }
  return `
    <button type="button" class="rg-tip-close" aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2,2 L12,12 M12,2 L2,12"/></svg>
    </button>
    <h2 class="rg-tip-name" id="dgTipName">${e(n.data.label)}</h2>
    ${body}`;
}

/* ---------- The tab ---------- */

function legendHtml() {
  return `
    <ul class="rg-legend dg-legend" aria-label="Legend">
      <li><svg width="36" height="10" aria-hidden="true"><line x1="0" y1="5" x2="36" y2="5" class="dg-line dg-key"/></svg>Strong
        link: a direct input, the primary archive, a current team member, the main funder</li>
      <li><svg width="36" height="10" aria-hidden="true"><line x1="0" y1="5" x2="36" y2="5" class="dg-line dg-key is-dashed"/></svg>Weaker
        link: a secondary input, a mirror or access service, an earlier or unconfirmed team member, a smaller funder</li>
      <li><svg width="22" height="22" aria-hidden="true"><rect x="3" y="3" width="16" height="16" rx="4" class="dg-ring"/>
        <rect x="7" y="7" width="8" height="8" rx="2" class="dg-key-square"/></svg>Another dataset on this site ↗</li>
    </ul>`;
}

/* ctx: { graph, title, shortName(id), href(id, tab), archiveHref(id), source(src), inlineMarkdown(text), content } */
function show(ctx) {
  const g = ctx.graph;
  let selected = null;
  let scale = null;     // null: fit the frame's width
  let lay;

  ctx.content.innerHTML = `
    <div class="rg dg">
      <p class="rg-intro">${e(ctx.shortName(g.dataset_id))} at the centre, with its connections grouped in branches
        around it: who makes it and pays for it, its people, where it is kept, what goes into it and what is built
        from it. People are grouped by organization. Click any node, or press Enter on it, to see how it relates and
        where the facts come from.</p>
      <div class="rg-controls">
        <div class="rg-zoom" role="group" aria-label="Zoom">
          <button type="button" data-zoom="in">Zoom in</button>
          <button type="button" data-zoom="out">Zoom out</button>
          <button type="button" data-zoom="fit">Fit</button>
        </div>
      </div>
      ${legendHtml()}
      <div class="rg-graph">
        <div class="rg-frame dg-frame" role="group" aria-label="${e(ctx.title)}"></div>
        <div class="rg-tip dg-tip" role="dialog" aria-labelledby="dgTipName" tabindex="-1" hidden></div>
      </div>
    </div>`;

  const root = ctx.content.querySelector(".dg");
  const wrap = root.querySelector(".rg-graph");
  const frame = root.querySelector(".dg-frame");
  const tip = root.querySelector(".dg-tip");

  const room = () => Math.max(320, frame.clientWidth - 2);
  const applyScale = () => {
    const svg = frame.querySelector("svg");
    const s = scale == null ? Math.min(1, room() / lay.width) : scale;
    svg.setAttribute("width", String(Math.round(lay.width * s)));
    svg.setAttribute("height", String(Math.round(lay.height * s)));
  };
  const nodeEl = key => [...frame.querySelectorAll(".dg-node")].find(n => n.dataset.key === key);

  // The keys on the path from the hub to a node, and the node's own
  // children: their lines stay coloured when it is chosen; the others turn grey.
  const pathKeys = key => {
    const keys = new Set([key]);
    let n = lay.byKey.get(key);
    while (n && n.parent) { keys.add(n.parent); n = lay.byKey.get(n.parent); }
    return keys;
  };

  const highlight = () => {
    const svg = frame.querySelector("svg");
    svg.classList.toggle("has-selection", !!selected);
    const keys = selected ? pathKeys(selected) : new Set();
    svg.querySelectorAll(".dg-node").forEach(n => {
      const on = n.dataset.key === selected;
      n.classList.toggle("is-selected", on);
      n.setAttribute("aria-pressed", String(on));
    });
    svg.querySelectorAll(".dg-line").forEach(p => {
      const lit = !!selected && ((keys.has(p.dataset.from) && keys.has(p.dataset.to)) || p.dataset.from === selected);
      p.classList.toggle("is-lit", lit);
    });
  };

  // The details go beside the chosen node: away from the hub, then above,
  // below or toward the hub, whichever covers the fewest points of the
  // chosen path's lines (so the path can still be followed), inside the
  // graph's width and the window.
  const GAP = 12;
  const SPOTS = [
    (r, tw, th, s) => [s < 0 ? r.left - GAP - tw : r.right + GAP, r.top + r.height / 2 - th / 2],
    (r, tw, th) => [r.left - tw / 2, r.top - GAP - th],
    (r, tw, th) => [r.left - tw / 2, r.bottom + GAP],
    (r, tw, th, s) => [s < 0 ? r.right + GAP : r.left - GAP - tw, r.top + r.height / 2 - th / 2],
  ];
  let spot = 0;
  const litPoints = () => {
    const pts = [];
    frame.querySelectorAll(".dg-line.is-lit").forEach(p => {
      const m = p.getScreenCTM();
      const length = p.getTotalLength();
      for (let d = 0; d <= length; d += 4) {
        const q = p.getPointAtLength(d);
        pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]);
      }
    });
    return pts;
  };
  const tipRect = (i, r, w, side) => {
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let [left, top] = SPOTS[i](r, tw, th, side);
    left = Math.max(w.left, Math.min(left, w.right - tw));
    return { left, top, right: left + tw, bottom: top + th };
  };
  const chooseSpot = () => {
    const node = nodeEl(selected);
    if (!node) return;
    const r = node.querySelector(".dg-shape").getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const side = lay.byKey.get(selected).side;
    const pts = litPoints();
    const cost = i => {
      const t = tipRect(i, r, w, side);
      let c = pts.filter(([x, y]) => x > t.left - 4 && x < t.right + 4 && y > t.top - 4 && y < t.bottom + 4).length;
      if (t.left < r.right && t.right > r.left && t.top < r.bottom && t.bottom > r.top) c += 1000;  // over the node
      if (t.top < 0 || t.bottom > window.innerHeight) c += 500;                                    // off the window
      return c + i * 0.5;   // ties go to the earlier spot
    };
    spot = SPOTS.map((_, i) => i).reduce((best, i) => (cost(i) < cost(best) ? i : best), 0);
  };
  const placeTip = () => {
    if (!selected || tip.hidden) return;
    const node = nodeEl(selected);
    if (!node) return;
    const r = node.querySelector(".dg-shape").getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const t = tipRect(spot, r, w, lay.byKey.get(selected).side);
    tip.style.left = `${Math.round(t.left - w.left)}px`;
    tip.style.top = `${Math.round(t.top - w.top)}px`;
  };

  const openTip = (key, { focus = false } = {}) => {
    selected = key;
    highlight();
    tip.innerHTML = tipHtml(g, lay.byKey.get(key), ctx);
    tip.hidden = false;
    chooseSpot();
    placeTip();
    if (focus) tip.focus();
  };
  const closeTip = ({ refocus = false } = {}) => {
    if (!selected) return;
    const key = selected;
    selected = null;
    tip.hidden = true;
    tip.innerHTML = "";
    highlight();
    if (refocus) nodeEl(key)?.focus();
  };

  const render = () => {
    lay = layout(g);
    frame.innerHTML = svgHtml(g, lay, ctx);
    applyScale();
    highlight();
    if (selected && !tip.hidden) chooseSpot();
    placeTip();
  };

  root.querySelector(".rg-zoom").addEventListener("click", ev => {
    const b = ev.target.closest("button[data-zoom]");
    if (!b) return;
    const now = Number(frame.querySelector("svg").getAttribute("width")) / lay.width;
    if (b.dataset.zoom === "in") scale = Math.min(2.5, now * 1.25);
    else if (b.dataset.zoom === "out") scale = Math.max(0.3, now / 1.25);
    else scale = null;
    applyScale();
    if (selected && !tip.hidden) chooseSpot();
    placeTip();
  });

  const choose = (node, viaKeys) => {
    const key = node.dataset.key;
    if (selected === key) closeTip();
    else openTip(key, { focus: viaKeys });
  };
  frame.addEventListener("click", ev => {
    const node = ev.target.closest(".dg-node");
    if (node) choose(node, false);
  });
  frame.addEventListener("keydown", ev => {
    const node = ev.target.closest(".dg-node");
    if (!node || (ev.key !== "Enter" && ev.key !== " ")) return;
    ev.preventDefault();
    choose(node, true);
  });
  tip.addEventListener("click", ev => {
    if (ev.target.closest(".rg-tip-close")) closeTip({ refocus: true });
  });
  document.addEventListener("click", ev => {
    if (!root.isConnected || !selected) return;
    if (tip.contains(ev.target) || ev.target.closest?.(".dg-node")) return;
    closeTip();
  });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && root.isConnected && selected) closeTip({ refocus: true });
  });
  frame.addEventListener("scroll", placeTip);
  window.addEventListener("resize", () => { applyScale(); placeTip(); });

  render();
  // Labels are measured in the page's font: lay out again once it has loaded.
  if (document.fonts) document.fonts.ready.then(() => { if (root.isConnected) render(); });
}

window.DatasetGraph = { show, layout, splitSides };

})();
