// Puzzles as vector SVG in millimetres: they stay sharp at any size and go to print in black only.
import { cluesOf } from './nonogram.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FONT = `font-family="'Source Sans 3', Arial, sans-serif" fill="#000" text-anchor="middle"`;
const doc = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" width="${+w.toFixed(2)}mm" height="${+h.toFixed(2)}mm" viewBox="0 0 ${+w.toFixed(2)} ${+h.toFixed(2)}" role="img" aria-label="${esc(title)}">${body}</svg>`;
const line = (x1, y1, x2, y2, w) => `<path d="M${+x1.toFixed(3)} ${+y1.toFixed(3)}L${+x2.toFixed(3)} ${+y2.toFixed(3)}" stroke="#000" stroke-width="${w}" stroke-linecap="square"/>`;
const text = (x, y, size, s, more = '') => `<text x="${+x.toFixed(3)}" y="${+(y + size * 0.35).toFixed(3)}" font-size="${+size.toFixed(2)}" ${FONT} ${more}>${esc(s)}</text>`;

/** puzzle — from makeSudoku; cell — mm; answer — print the solution */
export function sudokuSvg(puzzle, { cell = 8, answer = false } = {}) {
  const s = answer ? puzzle.full : puzzle.given, n = Math.sqrt(s.length), bw = 3, bh = n === 6 ? 2 : 3, S = n * cell, o = 0.6; let b = '';
  for (let k = 0; k <= n; k++) { b += line(o + k * cell, o, o + k * cell, o + S, k % bw ? 0.2 : 0.7); b += line(o, o + k * cell, o + S, o + k * cell, k % bh ? 0.2 : 0.7); }
  [...s].forEach((c, i) => { if (+c) b += text(o + (i % n + 0.5) * cell, o + (Math.floor(i / n) + 0.5) * cell, cell * 0.68, c, answer && puzzle.given[i] === '0' ? 'opacity=".55"' : 'font-weight="600"'); });
  return doc(S + 2 * o, S + 2 * o, b, 'Sudoku');
}

/** rows — strings of 0 and 1; cell — mm; every fifth line is thick */
export function nonogramSvg(rows, { cell = 5, answer = false } = {}) {
  const c = cluesOf(rows), W = rows[0].length, H = rows.length, L = Math.max(1, ...c.rows.map((r) => r.length)) * cell * 0.84, T = Math.max(1, ...c.cols.map((r) => r.length)) * cell * 0.84, o = 0.6, X = o + L, Y = o + T; let b = '';
  if (answer) rows.forEach((r, y) => [...r].forEach((v, x) => { if (v === '1') b += `<rect x="${X + x * cell}" y="${Y + y * cell}" width="${cell}" height="${cell}"/>`; }));
  for (let x = 0; x <= W; x++) b += line(X + x * cell, o, X + x * cell, Y + H * cell, x % 5 && x !== W ? 0.15 : 0.5);
  for (let y = 0; y <= H; y++) b += line(o, Y + y * cell, X + W * cell, Y + y * cell, y % 5 && y !== H ? 0.15 : 0.5);
  c.rows.forEach((r, y) => r.forEach((v, i) => { b += text(X - (r.length - i - 0.5) * cell * 0.84, Y + (y + 0.5) * cell, cell * 0.6, v); }));
  c.cols.forEach((r, x) => r.forEach((v, i) => { b += text(X + (x + 0.5) * cell, Y - (r.length - i - 0.5) * cell * 0.84, cell * 0.6, v); }));
  return doc(X + W * cell + o, Y + H * cell + o, b, 'Nonogram');
}

/** cw — from makeCrossword */
export function crosswordSvg(cw, { cell = 7, answer = false } = {}) {
  const at = new Map(), num = new Map(), o = 0.4;
  for (const p of cw.words) { num.set(`${p.x},${p.y}`, p.n); [...p.word].forEach((ch, i) => at.set(p.dir === 'a' ? `${p.x + i},${p.y}` : `${p.x},${p.y + i}`, ch)); }
  let b = '';
  for (const [k, ch] of at) {
    const [x, y] = k.split(',').map(Number), X = o + x * cell, Y = o + y * cell;
    b += `<rect x="${X}" y="${Y}" width="${cell}" height="${cell}" fill="#fff" stroke="#000" stroke-width=".25"/>`;
    if (num.has(k)) b += `<text x="${X + 0.5}" y="${Y + cell * 0.3}" font-size="${cell * 0.29}" font-family="'Source Sans 3', Arial, sans-serif">${num.get(k)}</text>`;
    if (answer) b += text(X + cell / 2, Y + cell * 0.57, cell * 0.6, ch);
  }
  return doc(cw.w * cell + 2 * o, cw.h * cell + 2 * o, b, 'Crossword');
}
