// Sudoku: the maker, the solver and the grader. 9×9 and a small 6×6 for children. Written for the editor, the connector
// and the online edition alike.
// What a good newspaper sudoku is: one solution; the givens lie symmetrically (turned by 180° the pattern is the same);
// it is solved by reasoning, with no trying out; and its level is what a person has to see, not how many numbers stand.
// So every puzzle here is solved twice: by a search, which counts the solutions, and by the moves of a person in the order
// of their difficulty — the hardest move needed is the level:
//   1 — the only place for a number (hidden and naked singles)
//   2 — the same with fewer givens, or a pair / a number locked in a box and a line
//   3 — triples, hidden pairs, X-wing, XY-wing
export const BOX = { 9: [3, 3], 6: [3, 2] };        // width × height of a box
const geo = {};
function geoOf(n) {
  if (geo[n]) return geo[n];
  const [bw, bh] = BOX[n], N = n * n, rows = [], cols = [], boxes = [], boxOf = (i) => Math.floor(Math.floor(i / n) / bh) * (n / bw) + Math.floor((i % n) / bw);
  for (let k = 0; k < n; k++) { rows.push([]); cols.push([]); boxes.push([]); }
  for (let i = 0; i < N; i++) { rows[Math.floor(i / n)].push(i); cols[i % n].push(i); boxes[boxOf(i)].push(i); }
  const units = [...rows, ...cols, ...boxes], peers = Array.from({ length: N }, (_, i) => [...new Set(units.filter((u) => u.includes(i)).flat())].filter((j) => j !== i));
  return (geo[n] = { n, N, rows, cols, boxes, units, peers, all: (1 << n) - 1, sees: peers.map((l) => new Set(l)) });
}
const bits = (m) => { let c = 0; while (m) { m &= m - 1; c++; } return c; }, num = (m) => 32 - Math.clz32(m), list = (m) => { const l = []; for (let k = 0; m; k++, m >>= 1) if (m & 1) l.push(1 << k); return l; };
// A puzzle out of a saved document: digits only, zero or anything else is an empty cell.
export function cleanSud(s, n = 9) { const t = String(s ?? '').replace(/\s/g, ''); if (!BOX[n] || t.length !== n * n) return null; return [...t].map((c) => (+c >= 1 && +c <= n ? c : '0')).join(''); }
const start = (s, G) => { const c = new Int32Array(G.N).fill(G.all), v = new Int8Array(G.N); for (let i = 0; i < G.N; i++) if (+s[i]) { const m = 1 << (+s[i] - 1); if (!(c[i] & m)) return null; v[i] = +s[i]; c[i] = 0; for (const j of G.peers[i]) { if (v[j] === v[i]) return null; c[j] &= ~m; } } return { c, v }; };

// how many solutions there are, up to `most`; the first one found comes along
export function solutions(s, n = 9, most = 2, rnd = null) {
  const G = geoOf(n), st = start(s, G); let count = 0, first = null; if (!st) return { count: 0, first: null };
  const go = (c, v) => {
    let at = -1, few = 99;
    for (let i = 0; i < G.N; i++) if (!v[i]) { const b = bits(c[i]); if (b < few) { few = b; at = i; if (b < 2) break; } }
    if (at < 0) { count++; first ||= [...v].join(''); return count >= most; }
    if (!few) return false;
    const opts = list(c[at]); if (rnd) opts.sort(() => rnd() - 0.5);
    for (const m of opts) { const c2 = c.slice(), v2 = v.slice(); v2[at] = num(m); c2[at] = 0; for (const j of G.peers[at]) c2[j] &= ~m; if (go(c2, v2)) return true; }
    return false;
  };
  go(st.c, st.v);
  return { count, first };
}

// The moves of a person. Returns { solved, level, steps: { name: times }, score, full }
const COST = { naked: 1, hidden: 1, locked: 3, pair: 4, triple: 7, hpair: 7, xwing: 9, xywing: 10, htriple: 10, swordfish: 12 };
const LEVEL = { naked: 1, hidden: 1, locked: 2, pair: 2, triple: 3, hpair: 3, xwing: 3, xywing: 3, htriple: 3, swordfish: 3 };
function combos(l, k, f, from = 0, got = []) { if (got.length === k) return f(got); for (let i = from; i < l.length; i++) if (combos(l, k, f, i + 1, [...got, l[i]])) return true; return false; }
export function grade(s, n = 9) {
  const G = geoOf(n), st = start(s, G), steps = {}; if (!st) return { solved: false, level: 0, steps, score: 0 };
  const { c, v } = st, put = (i, m) => { v[i] = num(m); c[i] = 0; for (const j of G.peers[i]) c[j] &= ~m; };
  const drop = (cells, m, keep) => { let ch = false; for (const i of cells) if (!keep.has(i) && c[i] & m) { c[i] &= ~m; ch = true; } return ch; };
  let score = 0, level = 0, left = v.filter((x) => !x).length;
  const did = (name) => { steps[name] = (steps[name] || 0) + 1; score += COST[name]; level = Math.max(level, LEVEL[name]); return true; };
  const single = () => {
    for (const u of G.boxes) for (let k = 0; k < n; k++) { const m = 1 << k, l = u.filter((i) => c[i] & m); if (l.length === 1) { put(l[0], m); left--; return did('hidden'); } }
    for (const u of G.units) for (let k = 0; k < n; k++) { const m = 1 << k, l = u.filter((i) => c[i] & m); if (l.length === 1) { put(l[0], m); left--; return did('hidden'); } }
    for (let i = 0; i < G.N; i++) if (!v[i] && bits(c[i]) === 1) { put(i, c[i]); left--; return did('naked'); }
    return false;
  };
  const locked = () => { for (const b of G.boxes) for (const l of [...G.rows, ...G.cols]) { const both = b.filter((i) => l.includes(i)); if (both.length < 2) continue; const K = new Set(both); for (let k = 0; k < n; k++) { const m = 1 << k; if (!both.some((i) => c[i] & m)) continue; const inB = b.some((i) => !K.has(i) && c[i] & m), inL = l.some((i) => !K.has(i) && c[i] & m); if (inB !== inL && drop(inB ? b : l, m, K)) return did('locked'); } } return false; };
  const naked = (k, name) => { for (const u of G.units) { const free = u.filter((i) => c[i] && bits(c[i]) <= k); if (combos(free, k, (g) => { const m = g.reduce((s, i) => s | c[i], 0); return bits(m) === k && drop(u, m, new Set(g)); })) return did(name); } return false; };
  const hidden = (k, name) => { for (const u of G.units) { const ds = []; for (let d = 0; d < n; d++) { const t = u.filter((i) => c[i] & (1 << d)).length; if (t > 1 && t <= k) ds.push(d); } if (combos(ds, k, (g) => { const m = g.reduce((s, d) => s | (1 << d), 0), cells = u.filter((i) => c[i] & m); if (cells.length !== k) return false; let ch = false; for (const i of cells) if (c[i] & ~m) { c[i] &= m; ch = true; } return ch; })) return did(name); } return false; };
  const fish = (k, name) => { for (const [A, B, at] of [[G.rows, G.cols, (i) => i % n], [G.cols, G.rows, (i) => Math.floor(i / n)]]) for (let d = 0; d < n; d++) { const m = 1 << d, L = A.map((u) => u.filter((i) => c[i] & m)).filter((l) => l.length > 1 && l.length <= k); if (combos(L, k, (g) => { const over = new Set(g.flat().map(at)); if (over.size !== k) return false; const K = new Set(g.flat()); let ch = false; for (const o of over) if (drop(B[o], m, K)) ch = true; return ch; })) return did(name); } return false; };
  const xy = () => { const two = []; for (let i = 0; i < G.N; i++) if (bits(c[i]) === 2) two.push(i); for (const p of two) { const w = two.filter((i) => G.sees[p].has(i) && bits(c[i] & c[p]) === 1); if (combos(w, 2, ([a, b]) => { const z = c[a] & c[b]; if (bits(z) !== 1 || z & c[p] || (c[a] | c[b] | c[p]) !== (c[p] | z) || c[a] === c[b]) return false; let ch = false; for (const i of G.peers[a]) if (G.sees[b].has(i) && i !== p && c[i] & z) { c[i] &= ~z; ch = true; } return ch; })) return did('xywing'); } return false; };
  while (left && (single() || locked() || naked(2, 'pair') || naked(3, 'triple') || hidden(2, 'hpair') || fish(2, 'xwing') || xy() || hidden(3, 'htriple') || fish(3, 'swordfish')));
  const given = G.N - [...s].filter((x) => !+x).length;
  if (level === 1 && given < (n === 9 ? 32 : 13)) level = 2;
  return { solved: !left, level: left ? 0 : level, steps, score, given, full: left ? null : [...v].join('') };
}

// ---------- the maker ----------
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const shuffled = (l, r) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// level 1–3. From a full grid the numbers are taken away in symmetrical pairs while the solution stays one and the moves
// needed stay within the level. Puzzles that came out easier than asked are made again.
const KEEP = { 9: { 1: 36, 2: 27, 3: 23 }, 6: { 1: 14, 2: 10, 3: 8 } };
export function makeSudoku({ n = 9, level = 1, seed = 1, tries = 150 } = {}) {
  const G = geoOf(n), top = n === 6 ? Math.min(2, level) : level; let best = null;
  for (let t = 0; t < tries; t++) {
    const r = rng(seed * 1009 + t * 7919 + n), full = solutions('0'.repeat(G.N), n, 1, r).first, g = [...full]; let given = G.N;
    const half = shuffled(Array.from({ length: Math.ceil(G.N / 2) }, (_, i) => i), r);
    for (const i of half) {
      const j = G.N - 1 - i, k = i === j ? 1 : 2; if (given - k < KEEP[n][level]) continue;
      const a = g[i], b = g[j]; g[i] = '0'; g[j] = '0'; const s = g.join(''), q = grade(s, n);
      // a person can solve it: then the solution is one; moves over the level are not let in
      if (!q.solved || (q.level > top)) { g[i] = a; g[j] = b; } else given -= k;
    }
    const s = g.join(''), q = grade(s, n), rec = { given: s, full, level: q.level, score: q.score };
    if (!best || Math.abs(rec.level - top) < Math.abs(best.level - top) || (rec.level === best.level && rec.score > best.score)) best = rec;
    if (rec.level === top) break;
  }
  return best;
}
