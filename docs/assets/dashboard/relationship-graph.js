/* The Data flow tab (named "Relationships graph" until 2026-12-06): a 2-D lineage graph of one dataset
 * (metadata.html?id=<id>&tab=graph). Plan: notes/relationships-graph-plan.md
 * (added 2026-12-06).
 *
 * Draws content/datasets/<id>/graph.json, written by the pipeline's
 * build_relationships.py: the dataset's own lineage (its file's
 * relationships, following each "via" chain). The other sample datasets that
 * share a node with it are left off: the tab shows how data flows, not other
 * datasets (the user, 2026-12-06; the Dataset graph tab shows those links).
 *
 * A node is its entity id (the shared registry, entities.json); with only
 * the dataset's own file drawn, each thing is one box.
 *
 * The graph flows downward, like the ASCII provenance charts in the
 * relationships source files, in labelled stage boxes (STAGES): history,
 * instruments, networks, inputs, supporting inputs, quality-control
 * references, processing (one "Algorithms" box listing the methods in the
 * ASCII chart's order), then the dataset with its archive beside it, what
 * is built from it, the independent validation datasets, the related
 * products (no lines). Each level's
 * boxes take the next colour of the palette in turn (LEVEL_PALETTE; dashboard.css), the
 * archive the one after the dataset's; each stage is a white box outlined in
 * its level's colour; a line has the colour of the box it comes from. Every
 * arrow points down (or, to the archive, sideways). Inside a stage, rows follow its chains. Each
 * row lays its nodes side by side and wraps onto more lines when there are
 * more than fit the window's width.
 *
 * Lines never run behind a box they don't start or end at (the user,
 * 2026-12-06): a line that passes a row goes down the gap between two boxes,
 * or beside the row, in its own lane (route). Clicking a box opens a
 * tooltip above and to its right, over the page, so the graph doesn't move.
 */

(function () {

const SVGNS = "http://www.w3.org/2000/svg";
const e = escapeHtml;

const NODE_W = 200;
const SLOT_W = 248;     // node to node, side by side (a 48px gap: five lanes for the lines)
const ROW_GAP = 46;     // between rows: room for the lines to bend, then run straight into the arrow (the user,
                        // 2026-12-06: less space, the lines still into the arrows' tops)
const LINE_GAP = ROW_GAP; // between the wrapped lines of one row: they look like rows, and need the same room
const PAD = 24;         // around the stage boxes; lines may pass there
const STAGE_PAD = 18;   // inside a stage box, beside its rows
const CLEAR = 5;        // a passing line keeps this far from a box
const LANE = 8;         // at least this between two lines passing a row
const LINE_CHARS = 22;  // characters per label line (14.4px text in NODE_W)
const MAX_LINES = 2;
const KIND_Y = 19;      // the kind's baseline (12.8px capitals)
const NAME_Y = 39;      // the name's first baseline (14.4px)
const NAME_LINE = 18;   // between the name's lines
const NODE_H = NAME_Y + NAME_LINE * (MAX_LINES - 1) + 11;
// Every arrowhead is the same size, whatever the line's width, and a line
// runs straight down for STEM before its box, so it goes into the top of
// the arrow, never its side (the user, 2026-12-06).
const ARROW = 12;
const STEM = ARROW + 8;


const KIND_NAMES = {
  dataset: "Dataset",
  network: "Network",
  instrument: "Instrument",
  "observing-system": "Observing system",
  algorithm: "Algorithm",
  organization: "Organization",
  reference: "Reference",
  archive: "Archive",
  algorithms: "Algorithms",
};
// An archive is drawn as its own kind of box, beside the dataset (the user,
// 2026-12-06): a storage place, not an input, a method or a product.
const ARCHIVE = "archive";
const ARCHIVE_TYPES = ["maintained-by"];
const ARCHIVE_GAP = SLOT_W - NODE_W;   // the arrow from the dataset to its archive

/* ---------- Layout ---------- */

// The stages, top to bottom, each drawn as a labelled box (like the boxes
// in the ASCII charts and the user's flowchart example, 2026-12-06), each in
// its own colour. A node's stage comes from its relation type (relation-
// types.json) in this dataset's own file. Inputs are above the dataset and
// everything else below it (the user, 2026-12-06): the quality-control
// references feed the quality control, so they sit above the algorithms;
// the validation datasets sit below, with a dashed line down to them from
// the dataset; the related products are last, with no lines (their name says
// they aren't derived from it). The dataset's own archives sit to its right,
// stacked, with an arrow to each.
const STAGES = [
  { id: "history", label: "History and predecessors", types: ["predecessor", "historical-source"] },
  { id: "instruments", label: "Instruments and observing systems", types: ["instrument", "observing-system"] },
  { id: "networks", label: "Observing networks and programs", types: ["contributing-network"] },
  { id: "inputs", label: "Input datasets and data streams", types: ["direct-input", "secondary-input", "indirect-input"] },
  { id: "supporting", label: "Supporting (non-precipitation) inputs", types: ["supporting-input"] },
  { id: "qc", label: "Quality-control references", types: ["qc-reference"] },
  { id: "algorithms", label: "Processing", types: ["processing-method", "quality-control"] },
  { id: "focus", label: null, types: [] },
  { id: "built", label: "Built from it", types: ["derived-product"] },
  { id: "validation", label: null, types: ["validated-against", "evaluation-method"] },
  { id: "related", label: "Related products", types: ["consistency-reference", "related", "companion-dataset"] },
];
// Left off the graph: a method that acts on a related product, not on this
// dataset (nClimGrid-Daily's PHA, for the monthly product's temperatures).
const LEFT_OFF = ["indirect-method"];
// Drawn from the dataset down to the node, dashed, without an arrow.
const DOWN_FROM_DATASET = ["validation"];
// No lines to these stages' nodes, and none of these relation types from any
// dataset's file: "related" says a thing isn't derived from the dataset (the
// user, 2026-12-06: PRISM and Daymet aren't joined in nClimGrid-Daily's chart).
const NO_LINES = ["related"];
const NO_LINE_TYPES = ["related", "companion-dataset", "consistency-reference"];

// The colours, by level (the user, 2026-12-06): each level takes the next of
// the palette's, in order, starting again after the last; the dataset's
// archive takes the one after the dataset's. Three palettes are kept, with the
// number of colours in each (the user, 2026-12-07); dashboard.css has them
// under .rg-svg[data-palette=…]. LEVEL_PALETTE names the one in use.
//   "pastels-9": all nine "Spring Pastels" colours, 5 points less saturated,
//     red and green included (the colour only marks a level; in use since
//     2026-12-07);
//   "spring-pastels": the "Spring Pastels" palette without its red and green,
//     which mean stance elsewhere on this site (2026-12-06 to 2026-12-07);
//   "dataset-graph": the Dataset graph's eight branch colours, from
//     Organizations and funders' blue (tried on 2026-12-07, the user kept
//     "spring-pastels"; saved for another try).
const PALETTES = { "pastels-9": 9, "spring-pastels": 7, "dataset-graph": 8 };
const LEVEL_PALETTE = "pastels-9";
const LEVEL_COLOURS = PALETTES[LEVEL_PALETTE];

// The validation stage's label names the dataset it is compared against.
function stageLabel(st, members, g) {
  if (st.id !== "validation") return st.label;
  const focus = g.nodes[g.focus].label;
  return members.every(n => g.nodes[n].kind === "dataset")
    ? `Independent validation datasets (compared against ${focus})`
    : `Validation (compared against ${focus})`;
}

const ownEdges = g => g.edges.filter(x => x.owner === g.dataset_id && !LEFT_OFF.includes(x.type));

// The dataset's methods are one box, "Algorithms", in the "Processing" level,
// with their names listed in it in order (the user, 2026-12-06), not a box
// each. The order is the file's step levels' (its ASCII chart's levels, in
// graph.json's step_levels), then the chains'. Lines to or from any method go
// to or from the box; lines between two methods are inside it, so they go.
const ALGORITHMS = "algorithms";   // the box's key
const ALGORITHM_TYPES = ["processing-method", "quality-control"];

function withAlgorithmsBox(g) {
  const own = ownEdges(g);
  const members = [...new Set(own.filter(x => ALGORITHM_TYPES.includes(x.type)).map(x => x.entity))];
  if (!members.length) return g;
  const steps = (g.step_levels || []).flatMap(lv => lv.entities.map(id => ({ id, step: lv.label })));
  const rank = id => { const i = steps.findIndex(st => st.id === id); return i < 0 ? Infinity : i; };
  // How many methods follow it along its chain: the more, the earlier.
  const depth = {};
  const after = id => {
    if (id in depth) return depth[id];
    depth[id] = 0;
    let d = 0;
    own.forEach(x => { if (x.from === id && x.to !== id && members.includes(x.to)) d = Math.max(d, after(x.to) + 1); });
    return (depth[id] = d);
  };
  members.sort((a, b) => rank(a) - rank(b) || after(b) - after(a) || g.nodes[a].label.localeCompare(g.nodes[b].label));
  const nodes = { ...g.nodes };
  members.forEach(id => { delete nodes[id]; });
  nodes[ALGORITHMS] = {
    label: "Algorithms", name: "Algorithms", kind: "algorithms", organization: null, dataset_id: null, claims: [],
    items: members.map(id => ({ key: id, step: (steps.find(st => st.id === id) || {}).step || null, ...g.nodes[id] })),
  };
  const map = id => (members.includes(id) ? ALGORITHMS : id);
  const edges = g.edges.map(x => {
    const moved = { ...x, from: map(x.from), to: map(x.to) };
    if (members.includes(x.entity)) Object.assign(moved, { entity: ALGORITHMS, type: ALGORITHM_TYPES[0] });
    return moved;
  }).filter(x => x.from !== x.to);
  return { ...g, nodes, edges };
}

// The Algorithms box's list: each name numbered, wrapped, the wrapped lines
// indented.
const ITEM_GAP = 4;    // between two names
function algorithmLines(n) {
  const out = [];
  n.items.forEach((it, i) => {
    wrap(`${i + 1}. ${it.label}`, Infinity).forEach((text, k) => out.push({ text, indent: k > 0, first: k === 0 && i > 0 }));
  });
  return out;
}
function boxHeight(g, key) {
  if (key !== ALGORITHMS || !g.nodes[key] || !g.nodes[key].items) return NODE_H;
  const lines = algorithmLines(g.nodes[key]);
  const gaps = lines.filter(l => l.first).length;
  return NAME_Y + NAME_LINE * (lines.length - 1) + ITEM_GAP * gaps + 11;
}
const LABEL_Y = 21;     // a stage label's baseline (13.6px), about 10 below the stage's top
// Under the label: twice the room above it, or more for the lines' straight run
// into the first row's arrows, which starts below the label's white halo
// (the user, 2026-12-06).
const STAGE_TOP = Math.max(LABEL_Y + 20, LABEL_Y + 7 + STEM);
const STAGE_BOTTOM = 12;
const STAGE_GAP = 24;   // between stages, room for the lines (the user, 2026-12-06: closer together)

// width: the room the graph has (px). Returns each node's top-left corner,
// the stage boxes, and the bands (the strips of the graph that hold a line
// of boxes, with what a passing line must go around).
function layout(g, width) {
  const focus = g.focus;
  const own = ownEdges(g);
  const perLine = Math.max(2, Math.floor((width - 2 * PAD - 2 * STAGE_PAD + SLOT_W - NODE_W) / SLOT_W));

  // Each entity's own relationship in the focus file (its first edge).
  const rel = {};
  own.forEach(x => { if (!(x.entity in rel)) rel[x.entity] = x; });
  const nodes = new Set([focus]);
  own.forEach(x => { nodes.add(x.from); nodes.add(x.to); });

  const allStages = STAGES;
  const stageOf = {};
  const archives = [];
  nodes.forEach(n => {
    if (n === focus) { stageOf[n] = "focus"; return; }
    if (ARCHIVE_TYPES.includes(rel[n].type)) { stageOf[n] = ARCHIVE; archives.push(n); return; }
    stageOf[n] = (allStages.find(st => st.types.includes(rel[n].type)) ||
                  allStages.find(st => st.id === "inputs")).id;
  });
  archives.sort((a, b) => g.nodes[a].label.localeCompare(g.nodes[b].label));

  // Within a stage, rows follow its chains: a node goes above the nodes of
  // the same stage that its lines run to.
  const within = {};
  const levelOf = n => {
    if (n in within) return within[n];
    within[n] = 0; // a placeholder; the build script rejects loops
    let d = 0;
    own.forEach(x => {
      if (x.from === n && x.to !== n && stageOf[x.to] === stageOf[n]) d = Math.max(d, levelOf(x.to) + 1);
    });
    return (within[n] = d);
  };
  Object.keys(stageOf).forEach(levelOf);

  const label = n => g.nodes[n].label;
  const groupRank = n => g.groups.indexOf((rel[n] || {}).group);
  const byKind = (a, b) => groupRank(a) - groupRank(b) || label(a).localeCompare(label(b));

  const stages = allStages.map(st => {
    const members = Object.keys(stageOf).filter(n => stageOf[n] === st.id);
    const levels = [...new Set(members.map(n => within[n]))].sort((x, y) => y - x);
    return { ...st, label: members.length ? stageLabel(st, members, g) : st.label,
             rows: levels.map(l => ({ nodes: members.filter(n => within[n] === l) })) };
  }).filter(st => st.rows.length);
  stages.forEach(st => st.rows.forEach(r => { r.lines = Math.ceil(r.nodes.length / perLine); }));

  // The dataset's line is three slots wide when it has an archive beside it.
  let widest = Math.min(perLine, Math.max(...stages.flatMap(st => st.rows.map(r => r.nodes.length))));
  if (archives.length) widest = Math.max(widest, 3);
  const inner = widest * SLOT_W - (SLOT_W - NODE_W);
  const boxW = inner + 2 * STAGE_PAD;
  const centre = PAD + boxW / 2;

  const pos = {};
  const place = row => {
    row.nodes.forEach((n, i) => {
      const line = Math.floor(i / perLine);
      const inLine = Math.min(perLine, row.nodes.length - line * perLine);
      pos[n] = { x: centre + ((i % perLine) - (inLine - 1) / 2) * SLOT_W - NODE_W / 2, line };
    });
  };

  // Order each row so its nodes sit above (or below) the nodes their lines
  // run to: from the dataset outwards, upwards for the stages above it.
  const bary = n => {
    const xs = [];
    g.edges.forEach(x => {
      if (x.from === n && pos[x.to]) xs.push(pos[x.to].x);
      if (x.to === n && pos[x.from]) xs.push(pos[x.from].x);
    });
    return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : Infinity;
  };
  const orderAndPlace = row => {
    row.nodes.sort((a, b) => bary(a) - bary(b) || byKind(a, b));
    place(row);
  };
  const fi = stages.findIndex(st => st.id === "focus");
  stages[fi].rows.forEach(place);
  stages[fi].rows[0].lines = Math.max(1, archives.length);
  archives.forEach((a, i) => { pos[a] = { x: pos[focus].x + NODE_W + ARCHIVE_GAP, line: i }; });
  for (let i = fi - 1; i >= 0; i--) [...stages[i].rows].reverse().forEach(orderAndPlace);
  for (let i = fi + 1; i < stages.length; i++) stages[i].rows.forEach(orderAndPlace);

  // Heights, top to bottom. A line of boxes is as tall as its tallest box.
  Object.keys(pos).forEach(n => { pos[n].h = boxHeight(g, n); });
  const boxes = [];
  let y = PAD;
  stages.forEach(st => {
    const boxed = !!st.label;
    const top = y;
    if (boxed) y += STAGE_TOP;
    st.rows.forEach((row, r) => {
      const inRow = st.id === "focus" ? [...row.nodes, ...archives] : row.nodes;
      const lineH = [];
      inRow.forEach(n => { lineH[pos[n].line] = Math.max(lineH[pos[n].line] || 0, pos[n].h); });
      const tops = [];
      let ly = y;
      for (let l = 0; l < row.lines; l++) { tops[l] = ly; ly += (lineH[l] || NODE_H) + LINE_GAP; }
      inRow.forEach(n => { pos[n].y = tops[pos[n].line]; });
      y = ly - LINE_GAP;
      if (r < st.rows.length - 1) y += ROW_GAP;
    });
    if (boxed) {
      y += STAGE_BOTTOM;
      boxes.push({ x: PAD, y: top, width: boxW, height: y - top, label: st.label, id: st.id });
    }
    y += STAGE_GAP;
  });

  // The bands: one per line of boxes. A stage's first band also covers its
  // label, so lines pass beside the label too.
  const bands = new Map();
  Object.keys(pos).forEach(n => {
    const top = pos[n].y;
    if (!bands.has(top)) bands.set(top, { top, bottom: top + pos[n].h, obs: [] });
    const bd = bands.get(top);
    bd.bottom = Math.max(bd.bottom, top + pos[n].h);
    bd.obs.push([pos[n].x, pos[n].x + NODE_W]);
  });
  boxes.forEach(b => {
    const first = bands.get(b.y + STAGE_TOP);
    if (!first) return;
    first.top = b.y + 4;
    first.obs.push([b.x + 6, b.x + 18 + b.label.length * 7.8]);
  });

  // Each level's colour, top to bottom; the archive takes the next one after
  // the dataset's.
  const colourOf = {};
  let next = 0;
  stages.forEach(st => {
    const c = next++ % LEVEL_COLOURS;
    st.rows.forEach(row => row.nodes.forEach(n => { colourOf[n] = c; }));
    const b = boxes.find(x => x.id === st.id);
    if (b) b.colour = c;
    if (st.id === "focus" && archives.length) {
      const a = next++ % LEVEL_COLOURS;
      archives.forEach(n => { colourOf[n] = a; });
    }
  });

  return { pos, stageOf, archives, colourOf, boxes, bands: [...bands.values()].sort((p, q) => p.top - q.top),
           width: boxW + 2 * PAD, height: y - STAGE_GAP + PAD, focus };
}

/* ---------- Routing the lines ---------- */

// The free stretches of a band between minX and maxX, keeping CLEAR from
// each box.
function freeIntervals(obs, minX, maxX) {
  const free = [];
  let at = minX;
  [...obs].sort((p, q) => p[0] - q[0]).forEach(([l, r]) => {
    if (l - CLEAR > at) free.push([at, l - CLEAR]);
    at = Math.max(at, r + CLEAR);
  });
  if (maxX > at) free.push([at, maxX]);
  return free;
}

// The points of a line from (sx, sy) down to (tx, ty): through each band in
// between, it goes straight down a free stretch, the one nearest the
// straight line to the target; between bands it bends. Lines that share a
// narrow gap get their own lanes (lanes counts them per gap).
function routeDown(lay, sx, sy, tx, ty, lanes, stem = 0) {
  const pts = [[sx, sy]];
  let px = sx;
  let py = sy;
  lay.bands.forEach((bd, bi) => {
    if (bd.top < sy || bd.bottom > ty) return;
    const mid = (bd.top + bd.bottom) / 2;
    const want = px + (tx - px) * ((mid - py) / Math.max(1, ty - py));
    let best = null;
    let bestD = Infinity;
    freeIntervals(bd.obs, PAD + 4, lay.width - PAD - 4).forEach(([l, r]) => {
      const d = Math.abs(Math.min(Math.max(want, l), r) - want);
      if (d < bestD) { bestD = d; best = [l, r]; }
    });
    const [l, r] = best;
    // Its lane: as near its course as it can be (the middle of a narrow gap)
    // while keeping LANE from every other line through this band, so a line
    // is never drawn on top of, or right against, another (the user,
    // 2026-12-06: a dashed line looked merged into a solid one).
    const used = (lanes[bi] ||= []);
    const base = r - l >= 48 ? Math.min(Math.max(want, l + 8), r - 8) : (l + r) / 2;
    let x = null;
    for (let k = 0; k <= 40 && x == null; k++) {
      for (const c of k ? [base + k * LANE, base - k * LANE] : [base]) {
        if (c >= l + 3 && c <= r - 3 && used.every(u => Math.abs(u - c) >= LANE)) { x = c; break; }
      }
    }
    if (x == null) x = Math.min(Math.max(base, l + 3), r - 3);
    used.push(x);
    (lanes.passes ||= []).push({ pts, i: pts.length, bi, gap: l });
    pts.push([x, bd.top], [x, bd.bottom]);
    px = x;
    py = bd.bottom;
  });
  // The straight run into the arrow: a bend to above the box, then straight down.
  if (stem) pts.push([tx, ty - stem]);
  pts.push([tx, ty]);
  return pts;
}

// Lines don't cross where they needn't (the user, 2026-12-06: two lines from
// one box crossed just below it). Routing hands out the lanes first come
// first served, and each box edge's attachment points by where each line
// ends, so lines can swap sides on the way. Afterwards: each gap's lanes go
// to its lines in the order they come in from above; then a local search
// tries swapping two neighbouring lanes of a gap, two neighbouring points of
// a box edge, or two lines' points together with the lanes they go on to
// share, and keeps a swap when it means fewer crossings, counted on the
// curves as drawn (a crossing of two lines that share a box counts three
// times). Every point and lane stays where it was; only which line has it
// changes. Some crossings remain where two lines' bends differ in height.
function untangle(routes, passes) {
  // Each route as the polyline it is drawn as: its bends sampled along the
  // same curves pathThrough draws, its straight runs as they are.
  const poly = r => {
    if (r.poly) return r.poly;
    const out = [r.pts[0]];
    for (let i = 1; i < r.pts.length; i++) {
      const [x0, y0] = r.pts[i - 1];
      const [x1, y1] = r.pts[i];
      if (i % 2) {
        const my = (y0 + y1) / 2;
        for (let k = 1; k <= 6; k++) {
          const t = k / 6;
          const u = 1 - t;
          out.push([u * u * u * x0 + 3 * u * u * t * x0 + 3 * u * t * t * x1 + t * t * t * x1,
                    u * u * u * y0 + 3 * u * u * t * my + 3 * u * t * t * my + t * t * t * y1]);
        }
      } else {
        out.push([x1, y1]);
      }
    }
    const xs = out.map(q => q[0]);
    r.box = [Math.min(...xs), Math.max(...xs), out[0][1], out[out.length - 1][1]];
    return (r.poly = out);
  };
  const shares = (a, b) => a.edge.from === b.edge.from || a.edge.to === b.edge.to ||
    a.edge.from === b.edge.to || a.edge.to === b.edge.from;
  // How often two routes swap sides, walking down both together, from one
  // point of either to the next.
  const xAt = (pts, k, y) => {
    const [[x0, y0], [x1, y1]] = [pts[k - 1], pts[k]];
    return y1 === y0 ? x1 : x0 + (x1 - x0) * (y - y0) / (y1 - y0);
  };
  const cross = (a, b) => {
    const [pa, pb] = [poly(a), poly(b)];
    // Lines whose boxes don't overlap can't cross.
    if (a.box[1] < b.box[0] || b.box[1] < a.box[0] || a.box[3] < b.box[2] || b.box[3] < a.box[2]) return 0;
    const lo = Math.max(pa[0][1], pb[0][1]) + 0.5;
    const hi = Math.min(pa[pa.length - 1][1], pb[pb.length - 1][1]) - 0.5;
    if (hi <= lo) return 0;
    let [i, j, sign, n, y] = [1, 1, 0, 0, lo];
    for (;;) {
      while (i < pa.length - 1 && pa[i][1] < y) i++;
      while (j < pb.length - 1 && pb[j][1] < y) j++;
      const d = xAt(pa, i, y) - xAt(pb, j, y);
      if (Math.abs(d) >= 0.5) {
        if (sign && Math.sign(d) !== sign) n++;
        sign = Math.sign(d);
      }
      if (y >= hi) break;
      let next = hi;
      for (let k = i; k < pa.length; k++) if (pa[k][1] > y) { next = Math.min(next, pa[k][1]); break; }
      for (let k = j; k < pb.length; k++) if (pb[k][1] > y) { next = Math.min(next, pb[k][1]); break; }
      y = next > y ? next : hi;
    }
    return n * (shares(a, b) ? 3 : 1);
  };
  // Each pair's count, kept until one of the two changes.
  routes.forEach((r, i) => { r.id = i; });
  const rows = routes.map(() => new Array(routes.length).fill(null));
  const pair = (a, b) => {
    if (rows[a.id][b.id] == null) rows[a.id][b.id] = rows[b.id][a.id] = cross(a, b);
    return rows[a.id][b.id];
  };
  const changed = r => { rows[r.id].fill(null); rows.forEach(row => { row[r.id] = null; }); };
  const restore = (r, row) => { rows[r.id] = row; row.forEach((v, i) => { rows[i][r.id] = v; }); };
  const cost = r => routes.reduce((sum, o) => (o === r ? sum : sum + pair(r, o)), 0);

  // The moves: [routeA, routeB, swap()] for neighbours in a gap or on a box edge.
  const moves = [];
  const groups = new Map();
  passes.forEach(p => {
    const k = `${p.bi}|${p.gap}`;
    (groups.get(k) || groups.set(k, []).get(k)).push(p);
  });
  const owner = new Map(routes.map(r => [r.pts, r]));
  groups.forEach(list => {
    if (list.length < 2) return;
    moves.push({ kind: "gap", list });
  });
  const sides = new Map();
  routes.forEach(r => {
    (sides.get(r.startKey) || sides.set(r.startKey, []).get(r.startKey)).push({ r, end: "start" });
    (sides.get(r.endKey) || sides.set(r.endKey, []).get(r.endKey)).push({ r, end: "end" });
  });
  sides.forEach(list => { if (list.length > 1) moves.push({ kind: "side", list }); });

  const laneX = p => p.pts[p.i][0];
  const setLane = (p, x) => { p.pts[p.i][0] = x; p.pts[p.i + 1][0] = x; owner.get(p.pts).poly = null; };
  const portX = ({ r, end }) => (end === "start" ? r.pts[0][0] : r.pts[r.pts.length - 1][0]);
  const setPort = ({ r, end }, x) => {
    r.poly = null;
    if (end === "start") { r.pts[0][0] = x; return; }
    r.pts[r.pts.length - 1][0] = x;
    if (r.stem) r.pts[r.pts.length - 2][0] = x;
  };

  // A start: band by band from the top, each gap's lanes go to its lines in
  // the order they come in from above (then by where they end).
  [...groups.entries()].sort((g, h) => +g[0].split("|")[0] - +h[0].split("|")[0]).forEach(([, list]) => {
    if (list.length < 2) return;
    const xs = list.map(laneX).sort((a, b) => a - b);
    const entry = p => p.pts[p.i - 1][0];
    const end = p => p.pts[p.pts.length - 1][0];
    [...list].sort((p, q) => entry(p) - entry(q) || end(p) - end(q)).forEach((p, k) => setLane(p, xs[k]));
  });

  // Each route's passes, top to bottom.
  const passesOf = new Map(routes.map(r => [r, []]));
  passes.forEach(p => passesOf.get(owner.get(p.pts)).push(p));
  passesOf.forEach(list => list.sort((p, q) => p.bi - q.bi));
  // The lanes two routes share from their shared box edge on: from the top
  // for two lines leaving one box, from the bottom for two ending at one.
  const sharedLanes = (a, b, end) => {
    const [pa, pb] = [passesOf.get(a), passesOf.get(b)].map(l => (end === "start" ? l : [...l].reverse()));
    const out = [];
    for (let k = 0; k < Math.min(pa.length, pb.length); k++) {
      if (pa[k].bi !== pb[k].bi || pa[k].gap !== pb[k].gap) break;
      out.push([pa[k], pb[k]]);
    }
    return out;
  };
  // Tries a swap; keeps it if it means fewer crossings.
  const attempt = (a, b, swap) => {
    const before = cost(a) + cost(b) - pair(a, b);
    const saved = [[...rows[a.id]], [...rows[b.id]]];
    swap();
    changed(a); changed(b);
    if (cost(a) + cost(b) - pair(a, b) < before) return true;
    swap();
    changed(a); changed(b);
    restore(a, saved[0]);
    restore(b, saved[1]);
    rows[a.id][b.id] = rows[b.id][a.id] = saved[0][b.id];
    return false;
  };
  const swapLanes = (p, q) => { const [xp, xq] = [laneX(p), laneX(q)]; setLane(p, xq); setLane(q, xp); };
  const swapPorts = (p, q) => { const [xp, xq] = [portX(p), portX(q)]; setPort(p, xq); setPort(q, xp); };

  for (let pass = 0; pass < 8; pass++) {
    let better = false;
    moves.forEach(({ kind, list }) => {
      const get = kind === "gap" ? laneX : portX;
      const routeOf = kind === "gap" ? p => owner.get(p.pts) : s => s.r;
      list.sort((p, q) => get(p) - get(q));
      for (let k = 0; k + 1 < list.length; k++) {
        const [p, q] = [list[k], list[k + 1]];
        const [a, b] = [routeOf(p), routeOf(q)];
        if (a === b) continue;
        let done = false;
        if (kind === "gap") {
          done = attempt(a, b, () => swapLanes(p, q));
        } else {
          // Two lines on one box edge: swap their points, or their points and
          // the lanes they go on to share (where swapping one alone would only
          // move the crossing).
          done = attempt(a, b, () => swapPorts(p, q));
          if (!done && p.end === q.end) {
            const lanes = sharedLanes(a, b, p.end);
            if (lanes.length) {
              done = attempt(a, b, () => { swapPorts(p, q); lanes.forEach(([u, v]) => swapLanes(u, v)); });
            }
          }
        }
        if (done) { better = true; list[k] = q; list[k + 1] = p; }
      }
    });
    if (!better) break;
  }
}

// A path through the points: a bend between bands, straight down a band.
function pathThrough(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if (i % 2) {
      const my = (y0 + y1) / 2;
      d += ` C${x0},${my} ${x1},${my} ${x1},${y1}`;
    } else {
      d += ` L${x1},${y1}`;
    }
  }
  return d;
}

// Every line's path. Each box spreads the lines on its top and bottom edges
// across that edge, in the order of the boxes at their other ends, so lines
// don't all meet at one point.
function routeAll(lay, edges) {
  const pos = lay.pos;
  const cx = n => pos[n].x + NODE_W / 2;
  const sides = {};
  const port = (node, side, edge, end) => {
    (sides[`${node}|${side}`] ||= []).push({ edge, end, other: cx(end === "from" ? edge.to : edge.from) });
  };
  edges.forEach(x => {
    const a = pos[x.from];
    const b = pos[x.to];
    if (b.y >= a.y + a.h) { x.dir = "down"; port(x.from, "bottom", x, "from"); port(x.to, "top", x, "to"); }
    else if (b.y + b.h <= a.y) { x.dir = "up"; port(x.from, "top", x, "from"); port(x.to, "bottom", x, "to"); }
    else if (x.archive) { x.dir = "archive"; }
    else if (Math.abs(b.x - a.x) <= SLOT_W + 1) { x.dir = "beside"; }
    else { x.dir = "under"; port(x.from, "bottom", x, "from"); port(x.to, "bottom", x, "to"); }
  });
  Object.entries(sides).forEach(([k, list]) => {
    const node = k.split("|")[0];
    list.sort((p, q) => p.other - q.other);
    const step = list.length > 1 ? Math.min(18, (NODE_W - 20) / (list.length - 1)) : 0;
    list.forEach((p, i) => { p.edge[`${p.end}X`] = cx(node) + (i - (list.length - 1) / 2) * step; });
  });

  const lanes = {};
  const paths = new Map();
  const routed = [];
  edges.forEach(x => {
    const a = pos[x.from];
    const b = pos[x.to];
    let d;
    if (x.dir === "archive") {
      // From the dataset's right side to the archive's left side.
      const [sx, sy, tx, ty] = [a.x + NODE_W, a.y + a.h / 2, b.x, b.y + b.h / 2];
      const mx = (sx + tx) / 2;
      d = sy === ty ? `M${sx},${sy} L${tx},${ty}` : `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}`;
    } else if (x.dir === "down") {
      const stem = x.directed ? STEM : 0;
      routed.push({ pts: routeDown(lay, x.fromX, a.y + a.h, x.toX, b.y, lanes, stem), stem, edge: x, up: false,
                    startKey: `${x.from}|bottom`, endKey: `${x.to}|top` });
      return;
    } else if (x.dir === "up") {
      routed.push({ pts: routeDown(lay, x.toX, b.y + b.h, x.fromX, a.y, lanes), stem: 0, edge: x, up: true,
                    startKey: `${x.to}|bottom`, endKey: `${x.from}|top` });
      return;
    } else if (x.dir === "beside") {
      const my = a.y + a.h / 2;
      const [ax, bx] = b.x > a.x ? [a.x + NODE_W, b.x] : [a.x, b.x + NODE_W];
      d = `M${ax},${my} L${bx},${my}`;
    } else {
      // On the same line, further apart: an arc under the line.
      const y = a.y + a.h;
      const low = y + Math.min(ROW_GAP - 6, 14 + Math.abs(b.x - a.x) / 40);
      d = `M${x.fromX},${y} C${x.fromX},${low} ${x.toX},${low} ${x.toX},${y}`;
    }
    paths.set(x, d);
  });
  untangle(routed, lanes.passes || []);
  routed.forEach(r => paths.set(r.edge, pathThrough(r.up ? [...r.pts].reverse() : r.pts)));
  return paths;
}

/* ---------- Nodes and lines ---------- */

// The lines to draw. The validation nodes' lines run from the dataset down
// to them, without an arrow; the related products have none; a line with an
// arrow that would point upward is left off; only this dataset's own archive
// line is drawn (the user, 2026-12-06), so every arrow points down or, to the
// archive, sideways.
function graphParts(g, lay) {
  const nodes = new Map();
  Object.keys(lay.pos).forEach(n => nodes.set(n, {
    key: n, ...g.nodes[n], kind: lay.archives.includes(n) ? ARCHIVE : g.nodes[n].kind, pos: lay.pos[n] }));
  const edges = new Map();
  g.edges.forEach(raw => {
    let x = raw;
    if (!nodes.has(x.from) || !nodes.has(x.to)) return;
    if (NO_LINES.includes(lay.stageOf[x.from]) || NO_LINES.includes(lay.stageOf[x.to])) return;
    if (NO_LINE_TYPES.includes(x.type)) return;
    const archiveLine = lay.archives.includes(x.to) && ARCHIVE_TYPES.includes(x.type);
    if (archiveLine && (x.owner !== g.dataset_id || x.from !== lay.focus)) return;
    if (x.owner === g.dataset_id && x.to === lay.focus && DOWN_FROM_DATASET.includes(lay.stageOf[x.from])) {
      x = { ...x, from: x.to, to: x.from, directed: false, style: "dashed" };
    }
    if (x.directed && lay.pos[x.to].y + lay.pos[x.to].h <= lay.pos[x.from].y) return;
    const id = `${x.from}>${x.to}`;
    const old = edges.get(id);
    const ownLine = x.owner === g.dataset_id;
    if (old) {
      old.owners.add(x.owner);
      if (ownLine) Object.assign(old, { style: x.style, directed: x.directed, relation: x.relation });
      return;
    }
    edges.set(id, { from: x.from, to: x.to, style: x.style, directed: x.directed, relation: x.relation,
                    owners: new Set([x.owner]), archive: archiveLine });
  });
  return { nodes, edges: [...edges.values()] };
}

/* ---------- Drawing ---------- */

// max: the most lines (the Algorithms box's list has no limit: the box grows).
function wrap(text, max = MAX_LINES) {
  const lines = [""];
  text.split(/\s+/).forEach(w => {
    const line = lines[lines.length - 1];
    if (!line) lines[lines.length - 1] = w;
    else if ((line + " " + w).length <= LINE_CHARS) lines[lines.length - 1] = `${line} ${w}`;
    else lines.push(w);
  });
  if (lines.length > max) {
    lines.length = max;
    lines[max - 1] = `${lines[max - 1].slice(0, LINE_CHARS - 1)}…`;
  }
  return lines.map(l => (l.length > LINE_CHARS + 2 ? `${l.slice(0, LINE_CHARS)}…` : l));
}

function svgHtml(g, lay, parts) {
  const paths = routeAll(lay, parts.edges);
  // A line has the colour of the box it comes from (the user, 2026-12-06).
  const lvl = key => `lvl-${lay.colourOf[key]}`;
  const edgeSvg = parts.edges.map(x => {
    const colour = lvl(x.from);
    const cls = ["rg-edge", `from-${colour}`, x.style === "dashed" ? "is-dashed" : ""].join(" ");
    const marker = x.directed ? `url(#rg-arrow-${colour})` : "";
    return `<path class="${cls}" data-from="${e(x.from)}" data-to="${e(x.to)}"
      d="${paths.get(x)}"${marker ? ` marker-end="${marker}" data-marker="${marker}"` : ""}/>`;
  }).join("");
  // An arrowhead per colour, and a grey one for the lines greyed out when a
  // box is chosen.
  const markers = [...new Set(parts.edges.filter(x => x.directed).map(x => lvl(x.from))), "grey"].map(k => `
      <marker id="rg-arrow-${e(k)}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse"
        markerWidth="${ARROW}" markerHeight="${ARROW}" orient="auto-start-reverse"><path d="M0,1.5 L10,5 L0,8.5 z"
        class="rg-arrowhead from-${e(k)}"/></marker>`).join("");

  // Each stage is a white box outlined in its level's colour (the user,
  // 2026-12-06).
  const bandSvg = lay.boxes.map(b => `
    <rect class="rg-stage stage-${e(b.id)} outline-lvl-${b.colour}" x="${b.x}" y="${b.y}" width="${b.width}"
      height="${b.height}" rx="6"/>`).join("");
  // The labels go over the lines, with a white halo, so a line that bends
  // into a stage's first row never runs through the words.
  const labelSvg = lay.boxes.map(b => `
    <text class="rg-stage-label stage-${e(b.id)}" x="${b.x + 12}" y="${b.y + LABEL_Y}">${e(b.label)}</text>`).join("");

  const nodeSvg = [...parts.nodes.values()].map(n => {
    const { x, y, h } = n.pos;
    const lines = wrap(n.label);
    const kind = KIND_NAMES[n.kind] || n.kind;
    const list = n.items ? algorithmLines(n) : null;
    const focus = n.key === lay.focus;
    const sample = g.samples.includes(n.key);
    const name = list
      ? `Algorithms, ${n.items.length} in order: ${n.items.map(it => it.label).join("; ")}`
      : `${n.label}, ${kind.toLowerCase()}${focus ? ", this dataset" : ""}`;
    let ly = NAME_Y;
    const text = list
      ? list.map((l, i) => {
        if (i) ly += NAME_LINE + (l.first ? ITEM_GAP : 0);
        return `<tspan x="${l.indent ? 30 : 14}" y="${ly}">${e(l.text)}</tspan>`;
      }).join("")
      : lines.map((l, i) => `<tspan x="14" dy="${i ? NAME_LINE : 0}">${e(l)}</tspan>`).join("");
    const cls = ["rg-node", `kind-${n.kind}`, lvl(n.key), focus ? "is-focus" : "", sample && !focus ? "is-sample" : ""]
      .join(" ");
    return `<g class="${cls}" data-key="${e(n.key)}" transform="translate(${x} ${y})"
        role="button" tabindex="0" aria-pressed="false" aria-label="${e(name)}">
      <rect class="rg-box" width="${NODE_W}" height="${h}" rx="8"/>
      <rect class="rg-stripe" width="6" height="${h}" rx="3"/>
      <text class="rg-kind" x="14" y="${KIND_Y}">${e(kind.toUpperCase())}</text>
      <text class="rg-label" x="14" y="${NAME_Y}">${text}</text>
    </g>`;
  }).join("");

  return `<svg xmlns="${SVGNS}" viewBox="0 0 ${lay.width} ${lay.height}" class="rg-svg" data-palette="${LEVEL_PALETTE}">
      <defs>${markers}</defs>
      <g aria-hidden="true">${bandSvg}</g>
      <g class="rg-edges" aria-hidden="true">${edgeSvg}</g>
      <g aria-hidden="true">${labelSvg}</g>
      <g class="rg-nodes">${nodeSvg}</g>
    </svg>`;
}

/* ---------- The tab ---------- */

function legendHtml() {
  return `
    <ul class="rg-legend" aria-label="Legend">
      <li>Each level’s boxes have their own colour, and each box names its kind. A line has the colour of the box it
        comes from:</li>
      <li><svg class="rg-line-key" width="36" height="10" aria-hidden="true"><line x1="0" y1="5" x2="36" y2="5" class="rg-edge"/></svg>Production input</li>
      <li><svg class="rg-line-key" width="36" height="10" aria-hidden="true"><line x1="0" y1="5" x2="36" y2="5" class="rg-edge is-dashed"/></svg>Validation or history</li>
    </ul>`;
}

// Each file's claim about a box, with its sources as on the Dataset details tab
// (the user, 2026-12-06; ctx.sourceLink is metadata.js's).
function claimsHtml(claims, ctx) {
  return claims.length ? `<ul class="rg-claims">${claims.map(c => `
      <li><strong>${e(ctx.shortName(c.owner))}’s file:</strong> <span class="relation-label">${e(c.relation)}</span>
        ${ctx.inlineMarkdown(c.note)}${ctx.sourceLink ? ctx.sourceLink(c.source) : ""}</li>`).join("")}</ul>` : "";
}

// The Algorithms box's details: each method in order, with its step (the
// ASCII chart's level), its organization and what each file says about it.
function algorithmsTip(n, ctx) {
  return `<ol class="rg-algorithms">${n.items.map(it => `
      <li><span class="rg-algorithm-name">${e(it.name)}</span>${
        it.step || it.organization ? `<span class="rg-tip-kind">${
          [it.step, it.organization].filter(Boolean).map(e).join(" · ")}</span>` : ""}
        ${claimsHtml(it.claims, ctx)}</li>`).join("")}</ol>`;
}

function tipHtml(g, parts, key, ctx) {
  const n = parts.nodes.get(key);
  let link = "";
  if (n.dataset_id && n.dataset_id !== g.dataset_id) {
    const tab = g.samples.includes(key) ? "graph" : "details";
    link = `<p class="rg-tip-link"><a href="${e(ctx.href(n.dataset_id, tab))}">${
      e(ctx.shortName(n.dataset_id))}’s ${tab === "graph" ? "data flow" : "dataset details"}</a></p>`;
  }
  return `
    <button type="button" class="rg-tip-close" aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2,2 L12,12 M12,2 L2,12"/></svg>
    </button>
    <h2 class="rg-tip-name" id="rgTipName">${e(n.name)}</h2>
    ${n.items ? algorithmsTip(n, ctx) : `
    <p class="rg-tip-kind">${e(KIND_NAMES[n.kind] || n.kind)}${n.organization ? ` · ${e(n.organization)}` : ""}</p>
    ${claimsHtml(n.claims, ctx)}`}
    ${link}`;
}

/* ctx: { graph, title, shortName(datasetId), href(datasetId, tab), sourceLink(source), inlineMarkdown(text), content } */
function show(ctx) {
  const g = withAlgorithmsBox(ctx.graph);
  let selected = null;
  let scale = null;     // null: fit the frame's width
  let lay;
  let parts;

  ctx.content.innerHTML = `
    <div class="rg">
      <p class="rg-intro">How data flows into ${e(ctx.shortName(g.dataset_id))}, from its relationships file, read
        from the top down. Click a box to see what the file says about it.</p>
      <div class="rg-controls">
        <div class="rg-zoom" role="group" aria-label="Zoom">
          <button type="button" data-zoom="in">Zoom in</button>
          <button type="button" data-zoom="out">Zoom out</button>
          <button type="button" data-zoom="fit">Fit</button>
        </div>
      </div>
      ${legendHtml()}
      <div class="rg-graph">
        <div class="rg-frame" role="group" aria-label="${e(ctx.title)}"></div>
        <div class="rg-tip" role="dialog" aria-labelledby="rgTipName" tabindex="-1" hidden></div>
      </div>
    </div>`;

  const root = ctx.content.querySelector(".rg");
  const wrap = root.querySelector(".rg-graph");
  const frame = root.querySelector(".rg-frame");
  const tip = root.querySelector(".rg-tip");

  const room = () => Math.max(320, frame.clientWidth - 2);
  const applyScale = () => {
    const svg = frame.querySelector("svg");
    const s = scale == null ? Math.min(1, room() / lay.width) : scale;
    svg.setAttribute("width", String(Math.round(lay.width * s)));
    svg.setAttribute("height", String(Math.round(lay.height * s)));
  };
  const nodeEl = key => [...frame.querySelectorAll(".rg-node")].find(n => n.dataset.key === key);

  // The tooltip sits above the chosen box and to its right, over the page,
  // so the graph doesn't move. Where there's no room above the box in the
  // window when it opens, it goes below it; it stays inside the graph's width.
  // Where the tooltip may go, in order of preference, given the box's
  // rectangle r and the tooltip's size (window coordinates).
  const GAP = 8;
  const SPOTS = [
    (r, tw, th) => [r.left + r.width * 0.6, r.top - th - GAP],          // above, to the right
    (r, tw, th) => [r.right + GAP, r.top + r.height / 2 - th / 2],      // to the right
    (r, tw, th) => [r.right - r.width * 0.6 - tw, r.top - th - GAP],    // above, to the left
    (r, tw, th) => [r.left - GAP - tw, r.top + r.height / 2 - th / 2],  // to the left
    (r, tw, th) => [r.left + r.width * 0.6, r.bottom + GAP],            // below, to the right
    (r, tw, th) => [r.right - r.width * 0.6 - tw, r.bottom + GAP],      // below, to the left
  ];
  // Points along the chosen box's lines, in window coordinates.
  const litPoints = () => {
    const pts = [];
    frame.querySelectorAll(".rg-edge.is-lit").forEach(p => {
      const m = p.getScreenCTM();
      const length = p.getTotalLength();
      for (let s = 0; s <= length; s += 5) {
        const q = p.getPointAtLength(s);
        pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]);
      }
    });
    return pts;
  };
  // The tooltip goes above the chosen box and to its right, unless that
  // covers the box's lines (the user, 2026-12-06) or is off the window: then
  // at the spot that covers the fewest of them, inside the graph's width.
  let spot = 0;
  const tipRect = (i, r, w) => {
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let [left, top] = SPOTS[i](r, tw, th);
    left = Math.max(w.left, Math.min(left, w.right - tw));
    return { left, top, right: left + tw, bottom: top + th };
  };
  const chooseSpot = () => {
    const node = nodeEl(selected);
    if (!node) return;
    const r = node.querySelector(".rg-box").getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const pts = litPoints();
    const cost = i => {
      const t = tipRect(i, r, w);
      const inside = (x, y, pad) => x > t.left - pad && x < t.right + pad && y > t.top - pad && y < t.bottom + pad;
      let c = pts.filter(([x, y]) => inside(x, y, 4)).length;
      if (t.left < r.right && t.right > r.left && t.top < r.bottom && t.bottom > r.top) c += 1000;  // over the box
      if (t.top < 0 || t.bottom > window.innerHeight) c += 500;                                    // off the window
      return c;
    };
    spot = SPOTS.map((_, i) => i).reduce((best, i) => (cost(i) < cost(best) ? i : best), 0);
  };
  const placeTip = () => {
    if (!selected || tip.hidden) return;
    const node = nodeEl(selected);
    if (!node) return;
    const r = node.querySelector(".rg-box").getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const t = tipRect(spot, r, w);
    tip.style.left = `${Math.round(t.left - w.left)}px`;
    tip.style.top = `${Math.round(t.top - w.top)}px`;
  };

  const highlight = () => {
    const svg = frame.querySelector("svg");
    svg.classList.toggle("has-selection", !!selected);
    svg.querySelectorAll(".rg-node").forEach(n => {
      const on = n.dataset.key === selected;
      n.classList.toggle("is-selected", on);
      n.setAttribute("aria-pressed", String(on));
    });
    // The chosen box's lines keep their colour and are drawn on top; the
    // others turn grey, so its path can be followed (the user, 2026-12-06).
    const lit = [];
    svg.querySelectorAll("path.rg-edge").forEach(p => {
      const on = !!selected && (p.dataset.from === selected || p.dataset.to === selected);
      p.classList.toggle("is-lit", on);
      if (p.dataset.marker) p.setAttribute("marker-end", selected && !on ? "url(#rg-arrow-grey)" : p.dataset.marker);
      if (on) lit.push(p);
    });
    const group = svg.querySelector(".rg-edges");
    lit.forEach(p => group.appendChild(p));
  };

  const openTip = (key, { focus = false } = {}) => {
    selected = key;
    highlight();
    tip.innerHTML = tipHtml(g, parts, key, ctx);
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
    lay = layout(g, room());
    parts = graphParts(g, lay);
    frame.innerHTML = svgHtml(g, lay, parts);
    applyScale();
    highlight();
    if (selected && !tip.hidden) chooseSpot();
    placeTip();
  };

  root.querySelector(".rg-zoom").addEventListener("click", ev => {
    const b = ev.target.closest("button[data-zoom]");
    if (!b) return;
    const now = Number(frame.querySelector("svg").getAttribute("width")) / lay.width;
    if (b.dataset.zoom === "in") scale = Math.min(2, now * 1.25);
    else if (b.dataset.zoom === "out") scale = Math.max(0.3, now / 1.25);
    else scale = null;
    applyScale();
    if (selected && !tip.hidden) chooseSpot();
    placeTip();
  });

  // A click on a box opens its tooltip, or closes it if it's open; a click
  // anywhere else but the tooltip closes it.
  const choose = (node, viaKeys) => {
    const key = node.dataset.key;
    if (selected === key) closeTip();
    else openTip(key, { focus: viaKeys });
  };
  frame.addEventListener("click", ev => {
    const node = ev.target.closest(".rg-node");
    if (node) choose(node, false);
  });
  frame.addEventListener("keydown", ev => {
    const node = ev.target.closest(".rg-node");
    if (!node || (ev.key !== "Enter" && ev.key !== " ")) return;
    ev.preventDefault();
    choose(node, true);
  });
  tip.addEventListener("click", ev => {
    if (ev.target.closest(".rg-tip-close")) closeTip({ refocus: true });
  });
  document.addEventListener("click", ev => {
    if (!root.isConnected || !selected) return;
    if (tip.contains(ev.target) || ev.target.closest?.(".rg-node")) return;
    closeTip();
  });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && root.isConnected && selected) closeTip({ refocus: true });
  });
  frame.addEventListener("scroll", placeTip);

  // The rows wrap to the window's width, so lay the graph out again when the
  // width changes (keeping the chosen node).
  let width = frame.clientWidth;
  let timer = 0;
  window.addEventListener("resize", () => {
    if (frame.clientWidth === width) { placeTip(); return; }
    width = frame.clientWidth;
    clearTimeout(timer);
    timer = setTimeout(render, 150);
  });

  render();
}

window.RelationshipGraph = { show, layout };

})();
