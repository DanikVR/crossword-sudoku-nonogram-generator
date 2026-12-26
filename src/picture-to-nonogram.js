// A picture or a photo into the cells of a Japanese crossword. Works on plain RGBA pixels: in the browser and on the server.
//   shape — what is dark in the drawing is black (a drawing with solid parts, an emblem)
//   solid — the whole figure is black, the lines inside it stay white (outline drawings: such puzzles are solved best)
//   tone  — dark into black, light into white over the whole field (photos, portraits)
export const PIC_MODES = ['shape', 'solid', 'tone'];
const lumOf = (d, i) => { const a = d[i + 3] / 255; return (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * a + 255 * (1 - a); };
// The figure apart from its ground, which is reached from the edges through transparent pixels or through one colour.
// What is closed in by lines belongs to the figure. null — there is no plain ground.
function figure(d, w, h) {
  let clear = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 40) clear++;
  const edge = []; for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x); for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1);
  const glass = clear > w * h * 0.04, med = [0, 1, 2].map((c) => edge.map((i) => d[i * 4 + c]).sort((a, b) => a - b)[edge.length >> 1]);
  const same = glass ? (i) => d[i * 4 + 3] < 110 : (i) => Math.abs(d[i * 4] - med[0]) + Math.abs(d[i * 4 + 1] - med[1]) + Math.abs(d[i * 4 + 2] - med[2]) < 66;
  const q = edge.filter(same); if (q.length < edge.length * (glass ? 0.3 : 0.75)) return null;
  const m = new Uint8Array(w * h).fill(1); for (const i of q) m[i] = 0;
  while (q.length) { const i = q.pop(), x = i % w; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < m.length && m[j] && same(j)) { m[j] = 0; q.push(j); } }
  const n = m.reduce((s, v) => s + v, 0); return n > w * h * 0.02 && n < w * h * 0.97 ? m : null;
}
// the light at which dark and light parts come apart best
const otsu = (v) => {
  const H = new Float64Array(256); for (const x of v) H[Math.max(0, Math.min(255, x | 0))]++;
  let sum = 0; for (let i = 0; i < 256; i++) sum += i * H[i];
  let wB = 0, sB = 0, best = -1, lo = 128, hi = 128;
  for (let t = 0; t < 256; t++) { wB += H[t]; if (!wB) continue; const wF = v.length - wB; if (!wF) break; sB += t * H[t]; const k = wB * wF * (sB / wB - (sum - sB) / wF) ** 2; if (k > best * 1.000001) { best = k; lo = hi = t; } else if (k >= best * 0.999999) hi = t; }
  return (lo + hi) / 2 + 0.5;
};
// size — cells along the longer side; dark — −1…1, less or more black
export function toCells({ data: d, width: w, height: h }, { size = 20, mode = '', dark = 0, invert = false, grid = null } = {}) {
  const fig = figure(d, w, h), way = PIC_MODES.includes(mode) ? mode : fig ? 'shape' : 'tone', L = new Float32Array(w * h); for (let i = 0; i < L.length; i++) L[i] = lumOf(d, i * 4);
  let x0 = 0, y0 = 0, x1 = w, y1 = h;                             // the empty ground around the figure is cut off
  if (fig) { x0 = w; y0 = h; x1 = 0; y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (fig[y * w + x]) { if (x < x0) x0 = x; if (x >= x1) x1 = x + 1; if (y < y0) y0 = y; if (y >= y1) y1 = y + 1; } }
  const bw = x1 - x0, bh = y1 - y0, n = Math.max(5, Math.min(50, Math.round(size)));
  const inside = []; for (let i = 0; i < L.length; i += 1 + (L.length >> 17)) if (!fig || fig[i]) inside.push(L[i]);
  const flat = Math.max(...inside.slice(0, 5000)) - Math.min(...inside.slice(0, 5000)) < 40, cut = flat ? 200 : otsu(inside), tone = way === 'tone' || !fig;
  // sums over the picture: the figure, its dark, the light — any cell is then four numbers
  const W1 = w + 1, sums = [0, 1, 2].map(() => new Float64Array(W1 * (h + 1)));
  for (let y = 0; y < h; y++) { let f = 0, b = 0, s = 0; for (let x = 0; x < w; x++) { const i = y * w + x, on = fig ? fig[i] : 1, q = (y + 1) * W1 + x + 1; f += on; b += on && L[i] < cut ? 1 : 0; s += L[i] - 255; sums[0][q] = sums[0][q - W1] + f; sums[1][q] = sums[1][q - W1] + b; sums[2][q] = sums[2][q - W1] + s; } }
  const read = (g) => {
    const A = [], D = [], M = [], X = (v) => Math.max(0, Math.min(w, Math.round(v))), Y = (v) => Math.max(0, Math.min(h, Math.round(v))), k = Math.max(1, g.sx * g.sy); let crisp = 0;
    for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) {
      const ax = X(g.x + g.sx * c), bx = X(g.x + g.sx * (c + 1)), ay = Y(g.y + g.sy * r), by = Y(g.y + g.sy * (r + 1)), [f, b, s] = sums.map((S) => (S[by * W1 + bx] - S[ay * W1 + bx] - S[by * W1 + ax] + S[ay * W1 + ax]) / k);
      A.push(f); D.push(b); M.push(255 + s); crisp += Math.abs(2 * Math.min(1, f) - 1) + Math.abs(2 * Math.min(1, b) - 1);
    }
    return { A, D, M, crisp: crisp / A.length };
  };
  // Where the grid lies on the drawing matters: an eye of one cell and a half comes out as one or as two. Of several
  // places the one is taken where the edges of the drawing fall on the lines of the grid most exactly.
  const long = Math.max(bw, bh), few = (v) => Math.max(5, Math.min(50, v));
  if (!grid) {
    const base = { cols: few(Math.round(bw / (long / n))), rows: few(Math.round(bh / (long / n))), x: x0, y: y0 }; base.sx = bw / base.cols; base.sy = bh / base.rows; grid = base;
    if (!tone) {
      let best = read(base).crisp + 0.01;
      for (const pad of [0, 0.25, 0.5, 0.75]) for (const at of [0, 0.5, 1]) for (const side of [0, 0.5, 1]) {
        const st = long / (n - pad), other = few(Math.ceil(Math.min(bw, bh) / st - 0.3)), slack = other * st - Math.min(bw, bh), wide = bw >= bh;
        const g = { cols: wide ? n : other, rows: wide ? other : n, sx: st, sy: st, x: x0 - (wide ? pad * st * at : slack * side), y: y0 - (wide ? slack * side : pad * st * at) }, v = read(g).crisp;
        if (v > best) { best = v; grid = g; }
      }
    }
  }
  const { cols, rows } = grid, { A, D, M } = read(grid);
  const body = (c, r) => c >= 0 && r >= 0 && c < cols && r < rows && A[r * cols + c] > 0.5, deepIn = (c, r) => body(c, r) && body(c - 1, r) && body(c + 1, r) && body(c, r - 1) && body(c, r + 1);
  const toneCut = otsu(M) + dark * 80, out = [];
  for (let r = 0; r < rows; r++) { let s = ''; for (let c = 0; c < cols; c++) {
    const i = r * cols + c; let v;
    if (tone) v = M[i] < toneCut !== invert;
    else if (way === 'solid') v = body(c, r) && !(deepIn(c, r) && D[i] > 0.42 + dark * 0.4);
    else v = D[i] > 0.42 - dark * 0.35;
    if (!tone && invert) v = body(c, r) && !v;
    s += v ? '1' : '0'; } out.push(s); }
  return { rows: out, mode: tone ? 'tone' : way, figure: !!fig, grid };
}

// lone dots of a photo say nothing in a puzzle: a dot with no neighbours goes, a hole in solid black is filled
function calm(rows) {
  const at = (x, y) => rows[y]?.[x] === '1', n = (x, y) => { let s = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if ((a || b) && at(x + a, y + b)) s++; return s; };
  return rows.map((r, y) => [...r].map((c, x) => { const k = n(x, y); return c === '1' ? (k < 2 ? '0' : '1') : k > 6 ? '1' : '0'; }).join(''));
}
// A picture made into a puzzle: the way and the darkness that are not given are chosen here — the ones that need the
// least mending; then it is mended. Returns { rows, solved, changed, mode, dark } or null for an empty picture.
export function picToPuzzle(img, { size = 20, mode = '', dark = null, invert = false } = {}, { judge, mend, trim }) {
  const first = toCells(img, { size, mode, dark: dark || 0, invert }), modes = mode ? [mode] : first.figure ? ['shape', 'solid'] : ['tone'], list = [];
  for (const m of modes) for (const d of dark == null ? [0, -0.2, 0.2, -0.4, 0.4] : [dark]) {
    const raw = toCells(img, { size, mode: m, dark: d, invert, grid: first.grid }).rows, rows = trim(m === 'tone' ? calm(raw) : raw), j = judge(rows), n = rows.length * rows[0].length;
    if (j.fill < 0.04 || (j.fill > 0.97 && list.length)) continue;
    list.push({ rows, mode: m, dark: d, v: j.open.length / n * 3 + Math.abs(j.fill - 0.5) * 0.8 + Math.abs(d) * 0.4 + (m === 'solid' ? 0.12 : 0) });
  }
  if (!list.length) return null;
  list.sort((p, q) => p.v - q.v);
  for (const c of list.slice(0, 3)) { const m = mend(c.rows, { most: 0.08, time: 1500 }); if (m.solved) return { rows: m.rows, solved: true, changed: m.changed.length, mode: c.mode, dark: c.dark }; }
  return { rows: list[0].rows, solved: false, changed: 0, mode: list[0].mode, dark: list[0].dark };
}
