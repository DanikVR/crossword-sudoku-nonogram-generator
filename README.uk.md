# Генератор кросвордів із власних слів, судоку та японських кросвордів для друку

[English](README.md) · **Українська** · [Русский](README.ru.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

Створіть **кросворд зі своїх слів**, **судоку з відповідями** або **японський кросворд**: векторний SVG у міліметрах, готовий роздрукувати. Чистий JavaScript без залежностей, у браузері та Node, будь-яка абетка.

[**Створити сканворд онлайн із ключовим словом: Gazetify →**](https://gazetify.nsju.org.ua/) · [Шаблони газет](https://github.com/DanikVR/newspaper-templates-pdf-html/blob/main/README.uk.md) · [Хто може користуватися](#license)

<a href="https://gazetify.nsju.org.ua/"><img src="media/making-an-arrowword.gif" alt="Створити сканворд онлайн із ключовим словом: Gazetify" width="760"></a>

Так у Gazetify складається сканворд для справжнього січневого номера газети «Мої літа» (очікування скорочено). Генератор сканвордів належить Gazetify, у цьому репозиторії його немає; код трьох простіших головоломок — тут.

## Головоломки у справжніх газетах

| Кросворд і судоку, «Мої літа» | Сканворд, «Мої літа» |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Кросворд і судоку, «Мої літа»" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Сканворд, «Мої літа»" width="400"></a> |
| **Сканворд, «Пенсійна газета»** | **Сканворд із малюнками, «Советчица»** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Сканворд, «Пенсійна газета»" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Сканворд із малюнками, «Советчица»" width="400"></a> |

## Роздрукувати з відповідями

PDF: [Українська](examples/puzzles-uk.pdf) · [English](examples/puzzles-en.pdf) · [Русский](examples/puzzles-ru.pdf) · [Polski](examples/puzzles-pl.pdf) · [Deutsch](examples/puzzles-de.pdf) · [Français](examples/puzzles-fr.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Свої головоломки в браузері: `npx serve .` у цій папці, потім відкрийте адресу, яку він покаже.

## У вашому коді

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

## Чим вони добрі

- **Судоку**: одне розв’язання, симетрія, розв’язується міркуванням. Складність — за найважчим потрібним прийомом, а не за кількістю цифр.
- **Японський кросворд**: розв’язується рядок за рядком без угадування; `picToPuzzle` робить його з малюнка.
- **Кросворд**: спершу ваші слова, якнайбільше перетинів.
- **Для друку**: лише чорна фарба, розміри в міліметрах, чітко в будь-якому масштабі.
- **Переноси** (`hyphenate`) і нерозривні пробіли (`noBreakSpaces`) для українських і російських колонок.

Тести: `npm test`.

## Розробка й доопрацювання під ваші завдання

Професійно займаюся розробкою та надаю послуги: нова функція для вашої редакції, свої головоломки або шаблон, підключення Gazetify до вашого сайту, програма чи бот під ваше завдання. Швидко, якісно, недорого.

**Пишіть мені в Telegram:** [@GuruAppSheet](https://t.me/GuruAppSheet)

Хочете спершу спробувати Gazetify? [Відкрийте наш сайт](https://gazetify.nsju.org.ua/) і напишіть мені: дам тестовий доступ.

<a name="license"></a>

## Хто може користуватися

Безкоштовно для некомерційного використання, для членів НСЖУ, Незалежної медіапрофспілки України, IFJ, EFJ та IPI у власних виданнях і для благодійних фондів, що допомагають українським журналістам. **Комерційне використання: пишіть у Telegram [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
