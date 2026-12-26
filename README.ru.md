# Генератор кроссвордов из своих слов, судоку и японских кроссвордов для печати

[English](README.md) · [Українська](README.uk.md) · **Русский** · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Составьте **кроссворд из своих слов**, **судоку с ответами** или **японский кроссворд**: векторный SVG в миллиметрах, готовый распечатать. Чистый JavaScript без зависимостей, в браузере и Node, любой алфавит.

[**Создать сканворд онлайн с ключевым словом: Gazetify →**](https://gazetify.nsju.org.ua/ru/) · [Шаблоны газет](https://github.com/DanikVR/newspaper-templates-pdf-html/blob/main/README.ru.md) · [Кто может пользоваться](#license)

<a href="https://gazetify.nsju.org.ua/ru/"><img src="media/making-an-arrowword.gif" alt="Создать сканворд онлайн с ключевым словом: Gazetify" width="760"></a>

Так в Gazetify собирается сканворд для настоящего январского номера газеты «Мої літа» (ожидание сокращено). Генератор сканвордов принадлежит Gazetify, в этом репозитории его нет; код трёх более простых головоломок — здесь.

## Головоломки в настоящих газетах

| Кроссворд и судоку, «Мої літа» | Сканворд, «Мої літа» |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Кроссворд и судоку, «Мої літа»" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Сканворд, «Мої літа»" width="400"></a> |
| **Сканворд, «Пенсійна газета»** | **Сканворд с рисунками, «Советчица»** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Сканворд, «Пенсійна газета»" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Сканворд с рисунками, «Советчица»" width="400"></a> |

## Распечатать с ответами

PDF: [Русский](examples/puzzles-ru.pdf) · [English](examples/puzzles-en.pdf) · [Українська](examples/puzzles-uk.pdf) · [Polski](examples/puzzles-pl.pdf) · [Deutsch](examples/puzzles-de.pdf) · [Français](examples/puzzles-fr.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Свои головоломки в браузере: `npx serve .` в этой папке, потом откройте адрес, который он покажет.

## В вашем коде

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

## Чем они хороши

- **Судоку**: одно решение, симметрия, решается рассуждением. Сложность — по самому трудному нужному приёму, а не по числу цифр.
- **Японский кроссворд**: решается строка за строкой без угадывания; `picToPuzzle` делает его из рисунка.
- **Кроссворд**: сначала ваши слова, как можно больше пересечений.
- **Для печати**: только чёрная краска, размеры в миллиметрах, чётко в любом масштабе.
- **Переносы** (`hyphenate`) и неразрывные пробелы (`noBreakSpaces`) для русских и украинских колонок.

Тесты: `npm test`.

## Разработка и доработка под ваши задачи

Профессионально занимаюсь разработкой и оказываю услуги: новая функция для вашей редакции, свои головоломки или шаблон, подключение Gazetify к вашему сайту, программа или бот под вашу задачу. Быстро, качественно, недорого.

**Пишите мне в Telegram:** [@GuruAppSheet](https://t.me/GuruAppSheet)

Хотите сначала попробовать Gazetify? [Откройте наш сайт](https://gazetify.nsju.org.ua/ru/) и напишите мне: дам тестовый доступ.

<a name="license"></a>

## Кто может пользоваться

Бесплатно для некоммерческого использования, для членов НСЖУ, Независимого медиапрофсоюза Украины, IFJ, EFJ и IPI в собственных изданиях и для благотворительных фондов, которые помогают украинским журналистам. **Коммерческое использование: пишите в Telegram [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
