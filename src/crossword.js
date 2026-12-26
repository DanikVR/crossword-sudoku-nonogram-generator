// A dense classic crossword: the grid grows inside a box of W × H cells, each time taking the word and the place with the
// most crossings (required words first, then the topic). Returns { w, h, words: [{ a, x, y, dir }] } cut to its bounds.
const rng = (seed) => { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
// hole — { x, y, w, h }: a corner no word enters, for the QR code with the answers; the bounds always take it in
function grow(list, W, H, count, rand, hole) {
  const shut = new Uint8Array(W * H); if (hole) for (let y = 0; y < hole.h; y++) for (let x = 0; x < hole.w; x++) shut[(hole.y + y) * W + hole.x + x] = 1;
  const g = Array(W * H).fill(''), own = new Uint8Array(W * H), used = new Set(), placed = []; let crossings = 0;
  const put = (e, x, y, dir) => { const d = dir === 'a' ? 1 : W, at = y * W + x, bit = dir === 'a' ? 1 : 2; for (let i = 0; i < e.a.length; i++) { const p = at + i * d; if (g[p]) crossings++; g[p] = e.a[i]; own[p] |= bit; } used.add(e.a); placed.push({ a: e.a, x, y, dir, e }); };
  const first = list.filter((e) => e.rank === 3).sort((p, q) => q.a.length - p.a.length)[0] || list.filter((e) => e.a.length >= Math.min(7, Math.max(W, H) - 2))[Math.floor(rand() * 12)] || list[0];
  const dir0 = first.a.length <= W && (rand() < 0.5 || first.a.length > H) ? 'a' : 'd';
  if (first.a.length > (dir0 === 'a' ? W : H)) return null;
  put(first, dir0 === 'a' ? Math.floor((W - first.a.length) / 2) : Math.floor(W / 2) - 1, dir0 === 'a' ? Math.floor(H / 2) - 1 : Math.floor((H - first.a.length) / 2), dir0);
  if (hole && g.some((c, i) => c && shut[i])) return null;
  const jitter = new Map(list.map((e) => [e.a, rand() * 3]));
  while (placed.length < count) {
    let best = null;
    const must = list.filter((e) => e.rank === 3 && !used.has(e.a)), from = must.length && count - placed.length <= must.length + 2 ? must : list;
    for (const dir of ['a', 'd']) {
      const d = dir === 'a' ? 1 : W, o = dir === 'a' ? W : 1, bit = dir === 'a' ? 1 : 2, N = dir === 'a' ? W : H, M = dir === 'a' ? H : W;
      for (let u = 0; u < M; u++) for (let s = 0; s < N; s++) {
        const at = dir === 'a' ? u * W + s : s * W + u;
        if (s > 0 && g[at - d]) continue;
        // how far a word may run from here, and the letters it must meet
        const fix = []; let len = 0;
        for (let i = 0; s + i < N && i < 12; i++) {
          const p = at + i * d; if (shut[p]) break;
          if (g[p]) { if (own[p] & bit) break; fix.push([i, g[p]]); } else if ((u > 0 && g[p - o]) || (u < M - 1 && g[p + o])) break;
          len = i + 1;
        }
        if (!fix.length || len < 3) continue;
        for (const e of from) {
          const n = e.a.length; if (n > len || used.has(e.a) || (s + n < N && g[at + n * d])) continue;
          let c = 0, ok = true; for (const [i, ch] of fix) { if (i >= n) break; if (e.a[i] !== ch) { ok = false; break; } c++; }
          if (!ok || !c || c > n - 2 && n > 3) continue;
          const score = c * c * 7 + n * 0.5 + (e.rank === 3 ? 90 : e.rank === 2 ? 9 : 0) - e.f * 4 + jitter.get(e.a) - (Math.abs(u - M / 2) / M + Math.abs(s + n / 2 - N / 2) / N) * 3;
          if (!best || score > best.score) best = { score, e, x: dir === 'a' ? s : u, y: dir === 'a' ? u : s, dir };
        }
      }
    }
    if (!best) break;
    put(best.e, best.x, best.y, best.dir);
  }
  const x0 = Math.min(...placed.map((p) => p.x), hole ? hole.x : W), y0 = Math.min(...placed.map((p) => p.y), hole ? hole.y : H);
  const w = Math.max(...placed.map((p) => p.x + (p.dir === 'a' ? p.a.length : 1)), hole ? hole.x + hole.w : 0) - x0, h = Math.max(...placed.map((p) => p.y + (p.dir === 'd' ? p.a.length : 1)), hole ? hole.y + hole.h : 0) - y0;
  const letters = g.filter(Boolean).length;
  return { w, h, ...(hole ? { qr: { ...hole, x: hole.x - x0, y: hole.y - y0 } } : {}), words: placed.map((p) => ({ a: p.a, x: p.x - x0, y: p.y - y0, dir: p.dir })), crossings, letters, must: placed.filter((p) => p.e.rank === 3).length, topic: placed.filter((p) => p.e.rank === 2).length };
}
// list: [{ a, rank: 3 required | 2 topic | 0, f }]
export function growCross(list, { W, H, count, seed = 1, ms = 900, qr = 0 }) {
  const t0 = Date.now(); let best = null;
  for (let n = 0; n < 24 && (n < 2 || Date.now() - t0 < ms); n++) {
    const hole = qr ? { x: n % 4 > 1 ? W - qr : 0, y: n % 2 ? 0 : H - qr, w: qr, h: qr } : null, r = grow(list, W, H, count, rng(seed * 7919 + n * 104729), hole); if (!r) continue;
    r.score = r.must * 60 + r.topic * 2 + r.words.length * 2 + r.crossings * 3 + r.letters / (r.w * r.h) * 60;
    if (!best || r.score > best.score) best = r;
  }
  return best && { w: best.w, h: best.h, ...(best.qr ? { qr: best.qr } : {}), words: best.words };
}
