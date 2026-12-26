import { makeCrossword, makeSudoku, crosswordSvg, sudokuSvg, nonogramSvg } from '../src/index.js'; import { WORDS } from '../examples/words.js'; import { PICTURES } from '../examples/pictures.js';
const $ = (s) => document.getElementById(s), L = document.documentElement.lang, W = JSON.parse($('t').textContent);
let kind = 'cross', seed = 1, cur = null, answer = false;
$('words').value = WORDS[L].split('|').map((s) => s.replace(':', ' — ')).join('\n');
$('pic').innerHTML = Object.keys(PICTURES).map((k, i) => `<option value="${k}">${i + 1}</option>`).join('');
const say = (t) => { $('say').textContent = t; };
function make() {
  say('');
  if (kind === 'cross') { const l = $('words').value.split('\n').map((s) => { const [word, ...c] = s.split(/\s+[—–-]\s+/); return { word, clue: c.join(' - ') }; }).filter((w) => w.word?.trim()); cur = makeCrossword(l, { width: 16, height: 16, seed }); if (!cur) say(W.few); else if (cur.left.length) say(W.left + ' ' + cur.left.join(', ')); }
  else if (kind === 'sudoku') cur = makeSudoku({ n: +$('size').value, level: +$('level').value, seed }); else cur = PICTURES[$('pic').value];
  draw();
}
const svg = () => !cur ? '' : kind === 'cross' ? crosswordSvg(cur, { answer }) : kind === 'sudoku' ? sudokuSvg(cur, { cell: 12, answer }) : nonogramSvg(cur, { cell: 6, answer });
function draw() {
  const out = $('out'); out.innerHTML = svg(); if (kind !== 'cross' || !cur) return;
  const box = document.createElement('div'); box.className = 'cl';
  ['a', 'd'].forEach((d, i) => { const p = document.createElement('p'), b = document.createElement('b'); b.textContent = W.dir[i] + '. '; p.append(b, cur.words.filter((w) => w.dir === d).map((w) => `${w.n}. ${w.clue || '…'}`).join(' ')); box.append(p); }); out.append(box);
}
$('kinds').onclick = (e) => { const k = e.target.dataset.k; if (!k) return; kind = k; for (const b of $('kinds').children) b.setAttribute('aria-pressed', b === e.target); for (const x of ['cross', 'sudoku', 'nono']) $(x).hidden = x !== k; make(); };
$('make').onclick = () => { seed++; if (kind === 'nono') { const s = $('pic'); s.selectedIndex = (s.selectedIndex + 1) % s.length; } make(); };
$('ans').onclick = () => { answer = !answer; $('ans').setAttribute('aria-pressed', answer); draw(); };
$('print').onclick = () => print();
$('save').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([svg()], { type: 'image/svg+xml' })); a.download = `${kind}.svg`; a.click(); };
for (const x of ['level', 'size', 'pic', 'words']) $(x).onchange = make; make();
