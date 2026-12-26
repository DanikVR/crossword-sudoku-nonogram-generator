// Crosswords, sudoku and nonograms for print. No dependencies: Node 18+, any modern browser.
import { growCross } from './crossword.js';
export { makeSudoku, grade, solutions } from './sudoku.js';
export { judge, solve, mend, trim, cluesOf } from './nonogram.js';
export { toCells, picToPuzzle } from './picture-to-nonogram.js';
export { hyphenate, noBreakSpaces } from './typography.js';
export { sudokuSvg, nonogramSvg, crosswordSvg } from './svg.js';

// A word as it stands in the cells: capitals of any alphabet, no spaces, hyphens or apostrophes.
const letters = (s) => String(s || '').normalize('NFC').toLocaleUpperCase().replace(/ß/g, 'SS').replace(/[^\p{Lu}]/gu, '');

/**
 * A crossword from your own words.
 * @param {{word: string, clue?: string, must?: boolean}[]} words  must — the word has to stand in the grid
 * @param {{width?: number, height?: number, count?: number, seed?: number, ms?: number}} [o]  size in cells
 * @returns {{w: number, h: number, words: {word: string, clue: string, n: number, x: number, y: number, dir: 'a'|'d'}[], left: string[]} | null}
 */
export function makeCrossword(words, { width = 15, height = 15, count = 60, seed = 1, ms = 900 } = {}) {
  const by = new Map(); for (const w of words) { const a = letters(w.word); if (a.length >= 3 && a.length <= Math.max(width, height) && !by.has(a)) by.set(a, w); }
  if (by.size < 2) return null;
  const g = growCross([...by].map(([a, w]) => ({ a, rank: w.must ? 3 : 2, f: 0 })), { W: width, H: height, count, seed, ms }); if (!g) return null;
  // numbers go from left to right and down, as in a newspaper; one cell — one number
  const at = [...new Set(g.words.map((p) => p.y * 1000 + p.x))].sort((a, b) => a - b), n = new Map(at.map((k, i) => [k, i + 1]));
  const out = g.words.map((p) => ({ word: p.a, clue: by.get(p.a).clue || '', n: n.get(p.y * 1000 + p.x), x: p.x, y: p.y, dir: p.dir })).sort((a, b) => a.n - b.n);
  const used = new Set(out.map((p) => p.word));
  return { w: g.w, h: g.h, words: out, left: [...by.keys()].filter((a) => !used.has(a)) };
}
