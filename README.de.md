# Kreuzworträtsel-Generator mit eigenen Wörtern, Sudoku und Nonogramme zum Ausdrucken

[English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Polski](README.pl.md) · **Deutsch** · [Français](README.fr.md)

Erstellen Sie ein **Kreuzworträtsel aus eigenen Wörtern**, ein **Sudoku mit Lösung** oder ein **Nonogramm** (japanisches Kreuzworträtsel) als Vektor-SVG in Millimetern, fertig zum Ausdrucken. Reines JavaScript ohne Abhängigkeiten, im Browser und in Node, für jedes Alphabet.

[**Schwedenrätsel online erstellen, mit Lösungswort: Gazetify →**](https://gazetify.nsju.org.ua/de/) · [Zeitungsvorlagen](https://github.com/DanikVR/newspaper-templates-pdf-html/blob/main/README.de.md) · [Wer es nutzen darf](#license)

<a href="https://gazetify.nsju.org.ua/de/"><img src="media/making-an-arrowword.gif" alt="Schwedenrätsel online erstellen, mit Lösungswort: Gazetify" width="760"></a>

So entsteht in Gazetify ein Schwedenrätsel für die echte Januarausgabe der ukrainischen Zeitung „Moi lita“ (Wartezeit verkürzt). Der Schwedenrätsel-Generator gehört zu Gazetify und liegt nicht in diesem Repository; der Code der drei einfacheren Rätsel liegt hier.

## Rätsel in echten Zeitungen

| Kreuzworträtsel und Sudoku, „Moi lita“ | Schwedenrätsel, „Moi lita“ |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Kreuzworträtsel und Sudoku, „Moi lita“" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Schwedenrätsel, „Moi lita“" width="400"></a> |
| **Schwedenrätsel, „Pensiina hazeta“** | **Schwedenrätsel mit Bildern, „Sovetchitsa“** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Schwedenrätsel, „Pensiina hazeta“" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Schwedenrätsel mit Bildern, „Sovetchitsa“" width="400"></a> |

## Zum Ausdrucken, mit Lösungen

PDF: [Deutsch](examples/puzzles-de.pdf) · [English](examples/puzzles-en.pdf) · [Українська](examples/puzzles-uk.pdf) · [Русский](examples/puzzles-ru.pdf) · [Polski](examples/puzzles-pl.pdf) · [Français](examples/puzzles-fr.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Eigene Rätsel im Browser: `npx serve .` in diesem Ordner, dann die angezeigte Adresse öffnen.

## In Ihrem Code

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

## Was die Rätsel gut macht

- **Sudoku**: eine Lösung, symmetrisch, durch Nachdenken lösbar. Die Stufe richtet sich nach dem schwersten nötigen Schritt, nicht nach der Zahl der Ziffern.
- **Nonogramm**: Zeile für Zeile ohne Raten lösbar; `picToPuzzle` macht es aus einem Bild.
- **Kreuzworträtsel**: Ihre Wörter zuerst, möglichst viele Kreuzungen.
- **Für den Druck**: nur Schwarz, Maße in Millimetern, scharf in jeder Größe.
- **Silbentrennung** (`hyphenate`) und geschützte Leerzeichen (`noBreakSpaces`) für russische und ukrainische Spalten.

Tests: `npm test`.

## Entwicklung und Anpassung nach Ihren Wünschen

Ich entwickle Software beruflich und nehme Aufträge an: eine Funktion für Ihre Redaktion, eigene Rätsel oder Vorlagen, die Anbindung von Gazetify an Ihre Website, ein Programm oder ein Bot für Ihre Aufgabe. Schnell, sorgfältig, preiswert.

**Schreiben Sie mir auf Telegram:** [@GuruAppSheet](https://t.me/GuruAppSheet)

Möchten Sie Gazetify zuerst ausprobieren? [Öffnen Sie unsere Website](https://gazetify.nsju.org.ua/de/) und schreiben Sie mir: Sie bekommen einen Testzugang.

<a name="license"></a>

## Wer es nutzen darf

Kostenlos für nichtkommerzielle Zwecke, für Mitglieder von NUJU, der Unabhängigen Mediengewerkschaft der Ukraine, IFJ, EFJ und IPI in eigenen Veröffentlichungen sowie für Hilfsorganisationen, die ukrainische Journalisten unterstützen. **Kommerzielle Nutzung: bitte auf Telegram schreiben, [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
