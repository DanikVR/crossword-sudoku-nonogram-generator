// Japanese crosswords (nonograms): the numbers of a picture, the solver, and the mending of a picture until it can be
// solved. One module for the editor, the print, the online edition and the connector.
// What a good puzzle is (nonograms.org, webpbn.com): exactly one solution, reached line by line, with no guessing.
// So the solver here reasons as a person does — one line at a time, never trying things out. What it solves has one
// solution only: every cell is proved from the lines. The line rule is exact (all the placements of the blocks at once).
export const JAP = { min: 5, max: 50 };
// A picture is rows of '0' and '1'. It comes out of a saved document, so it is read as data.
export function cleanRows(rows) {
  if (!Array.isArray(rows)) return null;
  const l = rows.slice(0, JAP.max).map((r) => String(r ?? '').slice(0, JAP.max).replace(/[^01]/g, '0')), w = Math.max(0, ...l.map((r) => r.length));
  return l.length >= JAP.min && w >= JAP.min ? l.map((r) => r.padEnd(w, '0')) : null;
}
const blocks = (s) => (s.match(/1+/g) || []).map((x) => x.length);
export const columnsOf = (rows) => Array.from({ length: rows[0].length }, (_, x) => rows.map((r) => r[x]).join(''));
export const cluesOf = (rows) => ({ rows: rows.map(blocks), cols: columnsOf(rows).map(blocks) });

// One line. line: 0 — not known, 1 — filled, -1 — empty. Gives the line with everything that follows from it, or null
// when the numbers cannot stand so. pre[j][i] — the first j blocks can be put into the first i cells; suf — from the end.
export function lineSolve(clue, line) {
  const n = line.length, k = clue.length, W = n + 2, pre = new Uint8Array((k + 1) * W), suf = new Uint8Array((k + 2) * W);
  const full = new Int16Array(n + 1), empty = new Int16Array(n + 1);           // how many known filled / empty cells stand before i
  for (let i = 0; i < n; i++) { full[i + 1] = full[i] + (line[i] === 1); empty[i + 1] = empty[i] + (line[i] === -1); }
  pre[0] = 1; for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] && line[i - 1] !== 1 ? 1 : 0;
  for (let j = 1; j <= k; j++) for (let i = 1; i <= n; i++) {
    const c = clue[j - 1], s = i - c; let ok = line[i - 1] !== 1 && pre[j * W + i - 1];
    if (!ok && s >= 0 && empty[i] === empty[s]) ok = s === 0 ? j === 1 : line[s - 1] !== 1 && pre[(j - 1) * W + s - 1];
    pre[j * W + i] = ok ? 1 : 0;
  }
  if (!pre[k * W + n]) return null;
  suf[k * W + n] = 1; for (let i = n - 1; i >= 0; i--) suf[k * W + i] = suf[k * W + i + 1] && line[i] !== 1 ? 1 : 0;
  for (let j = k - 1; j >= 0; j--) for (let i = n - 1; i >= 0; i--) {
    const c = clue[j], e = i + c; let ok = line[i] !== 1 && suf[j * W + i + 1];
    if (!ok && e <= n && empty[e] === empty[i]) ok = e === n ? j === k - 1 : line[e] !== 1 && suf[(j + 1) * W + e + 1];
    suf[j * W + i] = ok ? 1 : 0;
  }
  const canFill = new Int16Array(n + 1), canEmpty = new Uint8Array(n);
  for (let j = 0; j < k; j++) for (let s = 0, c = clue[j]; s + c <= n; s++) {
    if (empty[s + c] !== empty[s]) continue;
    if (!(s === 0 ? j === 0 : line[s - 1] !== 1 && pre[j * W + s - 1])) continue;
    if (!(s + c === n ? j === k - 1 : line[s + c] !== 1 && suf[(j + 1) * W + s + c + 1])) continue;
    canFill[s]++; canFill[s + c]--;
  }
  for (let j = 0; j <= k; j++) for (let i = 0; i < n; i++) if (line[i] !== 1 && pre[j * W + i] && suf[j * W + i + 1]) canEmpty[i] = 1;
  const out = new Int8Array(n); let f = 0;
  for (let i = 0; i < n; i++) { f += canFill[i]; if (f > 0) out[i] = canEmpty[i] ? 0 : 1; else if (canEmpty[i]) out[i] = -1; else return null; }
  return out;
}
// The whole puzzle, round by round: all the rows, then all the columns, until nothing new follows.
// solved — every cell is proved; open — cells left unknown ([x, y]); rounds — how many times a person goes over the grid.
export function solve({ rows, cols }) {
  const h = rows.length, w = cols.length, g = Array.from({ length: h }, () => new Int8Array(w)); let rounds = 0, left = w * h, first = 0;
  let dirtyR = new Set(rows.keys()), dirtyC = new Set(cols.keys());
  while (left && (dirtyR.size || dirtyC.size)) {
    rounds++; const R = dirtyR; dirtyR = new Set();
    for (const y of R) { const o = lineSolve(rows[y], g[y]); if (!o) return { solved: false, wrong: true, rounds, open: [] }; for (let x = 0; x < w; x++) if (o[x] && !g[y][x]) { g[y][x] = o[x]; left--; dirtyC.add(x); } }
    const C = dirtyC; dirtyC = new Set();
    for (const x of C) { const l = new Int8Array(h); for (let y = 0; y < h; y++) l[y] = g[y][x]; const o = lineSolve(cols[x], l); if (!o) return { solved: false, wrong: true, rounds, open: [] }; for (let y = 0; y < h; y++) if (o[y] && !l[y]) { g[y][x] = o[y]; left--; dirtyR.add(y); } }
    if (rounds === 1) first = 1 - left / (w * h);
  }
  const open = []; if (left) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!g[y][x]) open.push([x, y]);
  return { solved: !left, rounds, first, open, rows: left ? null : g.map((r) => [...r].map((v) => (v === 1 ? '1' : '0')).join('')) };
}
// Everything that is said about a picture as a puzzle. level 1–3 — from its size and from how many rounds it takes.
const seen = new Map();
export function judge(rows) {
  const key = rows.join('/'); if (seen.has(key)) return seen.get(key);
  const c = cluesOf(rows), s = solve(c), n = rows.length * rows[0].length, fill = rows.join('').replace(/0/g, '').length / n;
  const hard = Math.sqrt(n) / 9 + s.rounds / 4;
  const out = { solved: s.solved, rounds: s.rounds, open: s.open, fill, level: hard < 2.9 ? 1 : hard < 4.6 ? 2 : 3, clues: c };
  if (seen.size > 300) seen.clear(); seen.set(key, out);
  return out;
}
// Empty lines at the edges say nothing: they are cut off.
export function trim(rows) {
  let r = [...rows]; const bare = (s) => !s.includes('1');
  while (r.length > JAP.min && bare(r[0])) r.shift(); while (r.length > JAP.min && bare(r.at(-1))) r.pop();
  const col = (x) => r.every((s) => s[x] !== '1');
  while (r[0].length > JAP.min && col(0)) r = r.map((s) => s.slice(1)); while (r[0].length > JAP.min && col(r[0].length - 1)) r = r.map((s) => s.slice(0, -1));
  return r;
}
// A picture that cannot be solved without guessing is mended: as few cells as possible are changed, each where it shows
// least — at the edge of a black or a white patch, never a lone dot. Returns { rows, changed: [[x, y]…], solved }.
export function mend(rows, { most = 0.07, time = 2500 } = {}) {
  let g = rows.map((r) => [...r]); const h = g.length, w = g[0].length, max = Math.max(4, Math.round(w * h * most)), t0 = Date.now(), done = new Map(), text = (a) => a.map((r) => r.join(''));
  const at = (x, y) => (g[y]?.[x] === '1' ? 1 : 0), near = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].reduce((s, [a, b], i) => s + at(x + a, y + b) * (i < 4 ? 1 : 0.5), 0);
  let s = solve(cluesOf(text(g))), best = s.open.length;
  while (!s.solved && done.size < max && Date.now() - t0 < time) {
    // how ugly the change is: 0 — the cell sits among cells of its new colour, 6 — it would be a lone dot or a lone hole
    const ugly = (x, y) => (at(x, y) ? near(x, y) : 6 - near(x, y)), key = (x, y) => x + ',' + y;
    const pool = new Map(); for (const [x, y] of s.open) for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if (g[y + b]?.[x + a] != null && !done.has(key(x + a, y + b))) pool.set(key(x + a, y + b), [x + a, y + b]);
    const list = [...pool.values()].map(([x, y]) => [x, y, ugly(x, y)]).sort((p, q) => p[2] - q[2]).slice(0, 90);
    let pick = null;
    for (const [x, y, u] of list) {
      const was = g[y][x]; g[y][x] = was === '1' ? '0' : '1'; const r = solve(cluesOf(text(g))); g[y][x] = was;
      const v = r.open.length + u * 1.5 + (r.solved ? -8 : 0); if (!pick || v < pick.v) pick = { x, y, v, r };
    }
    if (!pick) break;
    g[pick.y][pick.x] = g[pick.y][pick.x] === '1' ? '0' : '1'; done.set(key(pick.x, pick.y), [pick.x, pick.y]); s = pick.r; best = Math.min(best, s.open.length);
  }
  return { rows: text(g), changed: [...done.values()], solved: s.solved };
}

// ---------- on paper ----------
// The numbers stand against the grid; their cells are a little narrower than those of the grid. Every fifth line is thick.
// Cells: not under 4 mm, or the pencil does not fit; not over 8.
export const JAP_CELL = { min: 4, max: 8.5 }, SIDE = 0.84;
export const depthOf = (c) => ({ left: Math.max(1, ...c.rows.map((l) => l.length)), top: Math.max(1, ...c.cols.map((l) => l.length)) });
export function japCell(w, h, c) { const d = depthOf(c); return Math.min(JAP_CELL.max, (w - 0.5) / (c.cols.length + d.left * SIDE), (h - 0.5) / (c.rows.length + d.top * SIDE)); }
