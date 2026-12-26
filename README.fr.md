# Générateur de mots croisés avec vos mots, sudoku et nonogrammes à imprimer

[English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · **Français**

Créez des **mots croisés avec vos propres mots**, un **sudoku avec solution** ou un **nonogramme** (picross, logigraphe) en SVG vectoriel, en millimètres, prêt à imprimer. JavaScript pur, sans dépendances, navigateur et Node, tous les alphabets.

[**Créer des mots fléchés en ligne avec un mot-clé : Gazetify →**](https://gazetify.nsju.org.ua/fr/) · [Modèles de journaux](https://github.com/DanikVR/newspaper-templates-pdf-html/blob/main/README.fr.md) · [Qui peut l’utiliser](#license)

<a href="https://gazetify.nsju.org.ua/fr/"><img src="media/making-an-arrowword.gif" alt="Créer des mots fléchés en ligne avec un mot-clé : Gazetify" width="760"></a>

Voici comment Gazetify construit une grille de mots fléchés pour le vrai numéro de janvier du journal ukrainien « Moi lita » (attente raccourcie). Le générateur de mots fléchés appartient à Gazetify et n’est pas dans ce dépôt ; le code des trois jeux plus simples s’y trouve.

## Des jeux dans de vrais journaux

| Mots croisés et sudoku, « Moi lita » | Mots fléchés, « Moi lita » |
|---|---|
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-13.webp" alt="Mots croisés et sudoku, « Moi lita »" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/moi-lita-uk.pdf"><img src="media/real-moi-lita-uk-16.webp" alt="Mots fléchés, « Moi lita »" width="400"></a> |
| **Mots fléchés, « Pensiina hazeta »** | **Mots fléchés avec images, « Sovetchitsa »** |
| <a href="https://gazetify.nsju.org.ua/welcome/pdf/pensionnaya-uk.pdf"><img src="media/real-pensionnaya-uk-04.webp" alt="Mots fléchés, « Pensiina hazeta »" width="400"></a> | <a href="https://gazetify.nsju.org.ua/welcome/pdf/sovetchitsa-ru.pdf"><img src="media/real-sovetchitsa-ru-04.webp" alt="Mots fléchés avec images, « Sovetchitsa »" width="400"></a> |

## À imprimer, avec solutions

PDF: [Français](examples/puzzles-fr.pdf) · [English](examples/puzzles-en.pdf) · [Українська](examples/puzzles-uk.pdf) · [Русский](examples/puzzles-ru.pdf) · [Polski](examples/puzzles-pl.pdf) · [Deutsch](examples/puzzles-de.pdf)

[**danikvr.github.io/crossword-sudoku-nonogram-generator**](https://danikvr.github.io/crossword-sudoku-nonogram-generator/)

Vos propres jeux dans le navigateur : `npx serve .` dans ce dossier, puis ouvrez l’adresse affichée.

## Dans votre code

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

## Pourquoi ces jeux sont bons

- **Sudoku** : une seule solution, symétrique, se résout par le raisonnement. Le niveau dépend de l’étape la plus difficile, pas du nombre de chiffres.
- **Nonogramme** : se résout ligne par ligne sans deviner ; `picToPuzzle` en fait un à partir d’une image.
- **Mots croisés** : vos mots d’abord, le plus de croisements possible.
- **Pour l’impression** : noir seul, dimensions en millimètres, net à toute échelle.
- **Coupure des mots** (`hyphenate`) et espaces insécables (`noBreakSpaces`) pour les colonnes en russe et en ukrainien.

Tests: `npm test`.

## Développement et adaptation à vos besoins

Le développement est mon métier et je prends des commandes : une fonction pour votre rédaction, vos propres jeux ou modèles, la connexion de Gazetify à votre site, un programme ou un bot pour votre tâche. Rapide, soigné, abordable.

**Écrivez-moi sur Telegram :** [@GuruAppSheet](https://t.me/GuruAppSheet)

Envie d’essayer Gazetify d’abord ? [Ouvrez notre site](https://gazetify.nsju.org.ua/fr/) et écrivez-moi : je vous donnerai un accès de test.

<a name="license"></a>

## Qui peut l’utiliser

Gratuit pour un usage non commercial, pour les membres de la NUJU, du Syndicat indépendant des médias d’Ukraine, de la FIJ, de la FEJ et de l’IPI dans leurs propres publications, et pour les associations qui aident les journalistes ukrainiens. **Usage commercial : écrivez sur Telegram [@GuruAppSheet](https://t.me/GuruAppSheet).** [COMMERCIAL.md](COMMERCIAL.md) · [LICENSE.md](LICENSE.md) · [NOTICE.md](NOTICE.md)
