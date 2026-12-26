# Generator krzyżówek z własnych słów, sudoku i obrazków logicznych do druku

[English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · **Polski** · [Deutsch](README.de.md) · [Français](README.fr.md)

Ułóż **krzyżówkę z własnych słów**, **sudoku z rozwiązaniem** lub **obrazek logiczny** (nonogram): wektorowy SVG w milimetrach, gotowy do druku. Czysty JavaScript bez zależności, w przeglądarce i Node, dowolny alfabet.

[**Krzyżówka panoramiczna online z hasłem: Gazetify →**](https://gazetify.nsju.org.ua/pl/) · [Szablony gazet](https://github.com/DanikVR/newspaper-templates-pdf-html/blob/main/README.pl.md) · [Kto może korzystać](#license)

<a href="https://gazetify.nsju.org.ua/pl/"><img src="media/making-an-arrowword.gif" alt="Krzyżówka panoramiczna online z hasłem: Gazetify" width="760"></a>

Tak w Gazetify powstaje krzyżówka panoramiczna do prawdziwego styczniowego numeru ukraińskiej gazety „Moi lita” (oczekiwanie skrócono). Generator krzyżówek panoramicznych należy do Gazetify i nie ma go w tym repozytorium; kod trzech prostszych łamigłówek jest tutaj.

## Łamigłówki w prawdziwych gazetach

| Krzyżówka i sudoku, „Moi lita” | Krzyżówka panoramiczna, „Moi lita” |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Krzyżówka i sudoku, „Moi lita”" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Krzyżówka panoramiczna, „Moi lita”" width="400"></a> |
| **Krzyżówka panoramiczna, „Pensiina hazeta”** | **Krzyżówka panoramiczna z obrazkami, „Sovetchitsa”** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Krzyżówka panoramiczna, „Pensiina hazeta”" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Krzyżówka panoramiczna z obrazkami, „Sovetchitsa”" width="400"></a> |

## Do druku, z rozwiązaniami

PDF: [Polski](examples/puzzles-pl.pdf) · [English](examples/puzzles-en.pdf) · [Українська](examples/puzzles-uk.pdf) · [Русский](examples/puzzles-ru.pdf) · [Deutsch](examples/puzzles-de.pdf) · [Français](examples/puzzles-fr.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Własne łamigłówki w przeglądarce: `npx serve .` w tym folderze, potem otwórz podany adres.

## W Twoim kodzie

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

## Dlaczego są dobre

- **Sudoku**: jedno rozwiązanie, symetria, bez zgadywania. Poziom zależy od najtrudniejszego potrzebnego kroku, a nie od liczby cyfr.
- **Obrazek logiczny**: rozwiązywany wiersz po wierszu bez zgadywania; `picToPuzzle` robi go z obrazka.
- **Krzyżówka**: najpierw Twoje słowa, jak najwięcej skrzyżowań.
- **Do druku**: tylko czarna farba, wymiary w milimetrach, ostrość w każdej skali.
- **Dzielenie wyrazów** (`hyphenate`) i twarde spacje (`noBreakSpaces`) dla rosyjskich i ukraińskich kolumn.

Testy: `npm test`.

## Programowanie i zmiany na zamówienie

Zawodowo tworzę oprogramowanie i przyjmuję zlecenia: nowa funkcja dla redakcji, własne łamigłówki lub szablon, połączenie Gazetify z Twoją stroną, program lub bot do Twojego zadania. Szybko, solidnie, niedrogo.

**Napisz do mnie na Telegramie:** [@GuruAppSheet](https://t.me/GuruAppSheet)

Chcesz najpierw wypróbować Gazetify? [Otwórz naszą stronę](https://gazetify.nsju.org.ua/pl/) i napisz do mnie: dam dostęp testowy.

<a name="license"></a>

## Kto może korzystać

Bezpłatnie do użytku niekomercyjnego, dla członków NUJU, Niezależnego Związku Zawodowego Mediów Ukrainy, IFJ, EFJ i IPI we własnych wydawnictwach oraz dla fundacji pomagających ukraińskim dziennikarzom. **Użycie komercyjne: napisz na Telegramie [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
