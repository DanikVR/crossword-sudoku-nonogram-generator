import test from 'node:test'; import assert from 'node:assert/strict';
import { makeCrossword, makeSudoku, solutions, grade, solve, cluesOf, judge, hyphenate, noBreakSpaces, sudokuSvg, nonogramSvg, crosswordSvg } from '../src/index.js';
import { WORDS, wordsOf } from '../examples/words.js'; import { PICTURES } from '../examples/pictures.js';

test('sudoku: one solution, solved by reasoning, symmetrical', () => {
  for (const n of [6, 9]) for (const level of n === 6 ? [1, 2] : [1, 2, 3]) for (const seed of [1, 2, 3]) {
    const p = makeSudoku({ n, level, seed }); assert.ok(p);
    assert.equal(solutions(p.given, n, 2).count, 1); assert.ok(grade(p.given, n).solved);
    [...p.given].forEach((c, i) => { if (c !== '0') assert.equal(c, p.full[i]); assert.equal(c === '0', p.given[n * n - 1 - i] === '0'); });
  }
});
test('nonogram: every ready picture is solved line by line, without guessing', () => {
  for (const [name, rows] of Object.entries(PICTURES)) { assert.ok(judge(rows).solved, name); assert.ok(solve(cluesOf(rows)).solved, name); }
  assert.equal(judge(['10000', '01000', '00100', '00010', '00001']).solved, false);
});
test('crossword: words cross on the same letters, nothing else is spelled', () => {
  for (const l of Object.keys(WORDS)) for (const seed of [1, 2]) {
    const cw = makeCrossword(wordsOf(l), { width: 16, height: 16, seed, ms: 300 }), at = new Map(); assert.ok(cw.words.length >= 8, l);
    for (const p of cw.words) [...p.word].forEach((c, i) => { const k = p.dir === 'a' ? `${p.x + i},${p.y}` : `${p.x},${p.y + i}`; assert.ok(!at.has(k) || at.get(k) === c); at.set(k, c); });
    const read = new Set(); for (let y = 0; y < cw.h; y++) read.add(Array.from({ length: cw.w }, (_, x) => at.get(`${x},${y}`) || ' ').join('')); for (let x = 0; x < cw.w; x++) read.add(Array.from({ length: cw.h }, (_, y) => at.get(`${x},${y}`) || ' ').join(''));
    const runs = [...read].flatMap((s) => s.split(/ +/)).filter((s) => s.length > 1), known = new Set(cw.words.map((p) => p.word)); for (const r of runs) assert.ok(known.has(r), `${l}: ${r}`);
  }
});
test('typography: Russian and Ukrainian', () => {
  assert.equal(hyphenate('существенно подсказывает').replace(/\u00ad/g, '-').split(' ')[1].startsWith('под-ска'), true);
  assert.equal(noBreakSpaces('5 січня, Т. Г. Шевченко, 12 000 грн'), '5\u00a0січня, Т.\u00a0Г.\u00a0Шевченко, 12\u00a0000\u00a0грн');
});
test('svg: valid size and no markup from the words', () => {
  assert.match(sudokuSvg(makeSudoku({})), /^<svg [^>]*width="73\.2mm"/); assert.match(nonogramSvg(PICTURES.cat, { answer: true }), /<rect/);
  assert.ok(!crosswordSvg(makeCrossword([{ word: 'ab<c' }, { word: 'bcd' }]) || { w: 1, h: 1, words: [] }).includes('<c'));
});
