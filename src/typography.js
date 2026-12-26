// Hyphenation for Russian / Ukrainian: soft hyphens are inserted by us rather than left to the browser, so every
// browser and the print renderer break lines the same way. A word is broken between its syllables; consonants that
// begin a syllable together stay together («суще-ственно», «про-грамма», not «сущес-твенно», «прог-рамма»).
const VOWEL = /[аеёиоуыэюяіїє]/, SIGN = /[йьъ]/, SHY = '\u00ad';
const TRIO = /(ств|стр|скр|спр|здр|скл|спл|втр|встр)$/, PAIR = /([пткбдгфвх]р|[пкбгф]л)$/, SOFT = /(с[тквпнмл]|зд|зв|зн|шк|шт|дв|тв|кв|гн|вн|хв)$/;
// where a run of consonants between two vowels may be parted: how many of them stay on the first line
function cuts(k) {
  const n = k.length; if (n < 2) return [0];
  for (let i = n - 1; i > 0; i--) if (k[i] === k[i - 1]) return [i];                      // «кас-са», «агрес-сия»
  if (TRIO.test(k)) return [n - RegExp.$1.length];
  if (PAIR.test(k)) return [n - 2];
  if (SOFT.test(k)) return [n - 2, n - 1];
  return n > 2 ? [1, n - 1] : [1];
}
// A prefix that ends in a consonant, before a consonant, is not split: «под-сказывает», «раз-бить», «без-дна», «від-повідь»
// (never «подс-казывает»). Only before a consonant: «по-душка», «ра-зум» are not prefixed words; nor before a pair that
// begins syllables (д + р, б + л…): «подруга» is «по-друга».
const PREFIX = /^(?:перед|пред|через|черес|роз|раз|рас|без|бес|воз|вос|над|под|від|під|між|меж|от|об|из|ис)(?=[бвгґджзклмнпрстфхцчшщ])/;
function points(w) {
  const at = new Set(), v = []; for (let i = 0; i < w.length; i++) if (VOWEL.test(w[i])) v.push(i);
  // «д» with «р» may begin the root itself («по-друга», «по-дробно»): there the prefix is not sure, the old rule stays
  const p0 = (w.match(PREFIX) || [''])[0].length, pre = p0 && !/^(?:[пткбдгфвх]р|[пкбгф]л)$/.test(w.slice(p0 - 1, p0 + 1)) ? p0 : 0;
  for (let q = 1; q < v.length; q++) {
    const from = v[q - 1] + 1, k = w.slice(from, v[q]); let sign = -1; for (let i = 0; i < k.length; i++) if (SIGN.test(k[i])) sign = i;
    if (sign >= 0 && from + sign + 1 <= w.length - 2) { at.add(from + sign + 1); continue; }
    let list = cuts(sign >= 0 ? k.slice(0, sign) : k);
    if (pre > from && pre < v[q]) list = [...new Set([...list.filter((c) => from + c < pre), pre - from])];   // never a letter of the root left with the prefix
    // «дж», «дз» are one sound in Ukrainian: never parted («са-джан-ці», «хо-джу», «приїж-джа-ти»), but a prefix ends where it ends («від-жати», «під-земний»)
    const dz = (c) => c > 0 && w[from + c - 1] === 'д' && /[жз]/.test(w[from + c] || '') && from + c !== pre;
    if (list.some(dz)) { const d = list.find(dz); list = list.filter((c) => !dz(c)); if (!list.length) list = [d - 1]; }
    const low = from + Math.min(...list);
    for (const c of list) at.add(from + c);
    if (low < 2 && k.length > 1) at.add(from + 1);                                          // a letter never stands alone: «об-ращение»
  }
  return [...at].filter((i) => i >= 2 && i <= w.length - 2 && !SIGN.test(w[i])).sort((a, b) => a - b);
}
export function hyphenate(text) {
  return text.replace(/[а-яёіїєґ]{5,}/gi, (w) => { let out = '', from = 0; for (const i of points(w.toLowerCase())) { out += w.slice(from, i) + SHY; from = i; } return out + w.slice(from); });
}

// No-break spaces of good typesetting: a number and its unit (12 000 грн, 15 mm), a day and its month (5 січня), № 5,
// initials and surname (Т. Г. Шевченко). The Cyrillic rules match Cyrillic words only.
const UP = 'А-ЯЁІЇЄҐ', LO = 'а-яёіїєґ', L = `${UP}${LO}`;
const UNITS = ['грн', 'коп', 'руб', 'тис', 'тыс', 'млн', 'млрд', 'мм', 'см', 'дм', 'м', 'км', 'кг', 'г', 'мг', 'т', 'л', 'мл', 'га', 'шт', 'кВт', 'Вт', 'мин', 'хв', 'сек', 'год', 'ч', 'р', 'рр', 'гг', 'грам', 'гр', 'коп',
  '%', '‰', '°', '°C', '€', '$', '₴', '₽', '£', 'mm', 'cm', 'm', 'km', 'kg', 'g', 'mg', 'l', 'ml', 'ha', 'kW', 'W', 'EUR', 'USD', 'PLN', 'UAH', 'zł', 'Kč', 'min', 'h', 'pt'];
const UNIT = new RegExp(`(\\d) (?=(?:${UNITS.map((u) => u.replace(/[$.]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|')})(?![\\p{L}\\d]))`, 'gu');
const MONTHS = 'января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря|січня|лютого|березня|квітня|травня|червня|липня|серпня|вересня|жовтня|листопада|грудня';
const MONTH = new RegExp(`(?<!\\d)(\\d{1,2}) (?=(?:${MONTHS})(?![\\p{L}]))`, 'giu');
const GROUPS = /(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d])/g;
const NO = /№ (?=\d)/g;
// not after a number: «5 м. Далі» is metres at the end of a sentence
const ABBR = new RegExp(`(?<!\\d )(?<![\\p{L}])((?:с|г|м|вул|ул|просп|пр|пл|обл|стр|рис|табл|тел|им|ім|св)\\.) (?=[\\p{L}\\d«"(])`, 'gu');
const INIT_FIRST = new RegExp(`(?<![${L}])([${UP}]\\.)(?: ?([${UP}]\\.))? (?=[${UP}][${LO}’'ʼ-]{1,})`, 'gu');
const INITS = new RegExp(`(?<![${L}])([${UP}]\\.) (?=[${UP}]\\.)`, 'gu');
const INIT_AFTER = new RegExp(`(?<![${L}])([${UP}][${LO}’'ʼ-]{1,}) (?=[${UP}]\\.(?: ?[${UP}]\\.)?(?![${L}]))`, 'gu');

const TIE = '\u00a0';
export function noBreakSpaces(text) {
  let t = String(text || ''); if (!/\d|[.№]/.test(t)) return t;
  t = t.replace(ABBR, `$1${TIE}`).replace(NO, '№' + TIE);
  t = t.replace(GROUPS, (g) => g.replace(/ /g, TIE));
  t = t.replace(UNIT, `$1${TIE}`).replace(MONTH, `$1${TIE}`);
  t = t.replace(INIT_FIRST, (all, a, b) => (b ? a + (all.startsWith(a + ' ') ? TIE : '') + b : a) + TIE);
  return t.replace(INIT_AFTER, `$1${TIE}`).replace(INITS, `$1${TIE}`);
}
