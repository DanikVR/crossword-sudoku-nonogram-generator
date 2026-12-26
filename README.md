# Crossword generator from your own words, sudoku and nonograms to print

**English** · [Українська](README.uk.md) · [Русский](README.ru.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Make a **crossword from your own words**, a **printable sudoku with answers** or a **nonogram** (picross, Japanese crossword) as vector SVG in millimetres. Plain JavaScript, no dependencies, browser and Node, any alphabet.

[**Arrowword maker with a keyword: open Gazetify →**](https://gazetify.nsju.org.ua/en/) · [Newspaper templates](https://github.com/DanikVR/newspaper-templates-pdf-html) · [Who may use it](#license)

<a href="https://gazetify.nsju.org.ua/en/"><img src="media/making-an-arrowword.gif" alt="Arrowword maker with a keyword: open Gazetify" width="760"></a>

An arrowword being made in Gazetify for the real January 2027 issue of the Ukrainian paper “Moi lita” (the wait is shortened). The arrowword maker belongs to Gazetify and is not in this repository; the code of the three simpler puzzles is.

## Puzzles in real newspapers

| Crossword and sudoku, “Moi lita” | Arrowword, “Moi lita” |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Crossword and sudoku, “Moi lita”" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Arrowword, “Moi lita”" width="400"></a> |
| **Arrowword, “Pensiina hazeta”** | **Arrowword with pictures, “Sovetchitsa”** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Arrowword, “Pensiina hazeta”" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Arrowword with pictures, “Sovetchitsa”" width="400"></a> |

## Printable puzzles with answers

PDF: [English](examples/puzzles-en.pdf) · [Українська](examples/puzzles-uk.pdf) · [Русский](examples/puzzles-ru.pdf) · [Polski](examples/puzzles-pl.pdf) · [Deutsch](examples/puzzles-de.pdf) · [Français](examples/puzzles-fr.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Your own puzzles in the browser: `npx serve .` in this folder, then open the address it prints.

## In your code

```js
import { makeCrossword, crosswordSvg, makeSudoku, sudokuSvg, judge, nonogramSvg } from './src/index.js';

const cw = makeCrossword([
  { word: 'editor', clue: 'Has the last word before print', must: true },
  { word: 'reader', clue: 'The one we write for' },
  { word: 'press', clue: 'It prints, and it is free' },
], { width: 15, height: 15 });
crosswordSvg(cw);                      // cw.left — words that did not fit

const s = makeSudoku({ level: 3 });    // 1 easy, 2 medium, 3 hard; n: 6 — a small one for children
sudokuSvg(s); sudokuSvg(s, { answer: true });

judge(['01110', '11111', '11111', '01110', '00100']).solved;   // true: one solution, no guessing
```

## What makes the puzzles good

- **Sudoku**: one solution, symmetrical, solved by reasoning. The level is the hardest move a person needs, not the number of givens.
- **Nonogram**: solved line by line without guessing; `picToPuzzle` turns a picture into a puzzle.
- **Crossword**: your words first, as many crossings as possible.
- **For print**: black only, sizes in millimetres, sharp at any scale.
- **Hyphenation** (`hyphenate`) and no-break spaces (`noBreakSpaces`) for Russian and Ukrainian columns.

Tests: `npm test`.

## Development and custom work

I develop software professionally and take orders: a feature for your newsroom, your own puzzles or template, integration of Gazetify with your site, a program or a bot for your task. Fast, well made, affordable.

**Write to me in Telegram:** [@GuruAppSheet](https://t.me/GuruAppSheet)

Want to try Gazetify first? [Open the site](https://gazetify.nsju.org.ua/en/) and write to me: I will give you test access.

<a name="license"></a>

## Who may use it

Free for non-commercial use, for members of NUJU, the Independent Media Trade Union of Ukraine, IFJ, EFJ and IPI in their own publications, and for charities that help Ukrainian journalists. **Commercial use: write to Telegram [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
