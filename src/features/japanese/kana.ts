// Kana and romaji, both ways. Pure tables and rules, so a learner can type on any keyboard and
// read before they know the script.

const ROWS: [consonant: string, kana: string][] = [
  ['', 'あいうえお'],
  ['k', 'かきくけこ'],
  ['g', 'がぎぐげご'],
  ['s', 'さしすせそ'],
  ['z', 'ざじずぜぞ'],
  ['t', 'たちつてと'],
  ['d', 'だぢづでど'],
  ['n', 'なにぬねの'],
  ['h', 'はひふへほ'],
  ['b', 'ばびぶべぼ'],
  ['p', 'ぱぴぷぺぽ'],
  ['m', 'まみむめも'],
  ['r', 'らりるれろ'],
];
const VOWELS = 'aiueo';

/** Hepburn, which is how signs and phrasebooks write Japanese. */
const HEPBURN: Record<string, string> = {
  し: 'shi',
  じ: 'ji',
  ち: 'chi',
  つ: 'tsu',
  ぢ: 'ji',
  づ: 'zu',
  ふ: 'fu',
  や: 'ya',
  ゆ: 'yu',
  よ: 'yo',
  わ: 'wa',
  を: 'o',
  ゔ: 'vu',
};

const toRomaji = new Map<string, string>();
for (const [consonant, row] of ROWS)
  [...row].forEach((kana, index) =>
    toRomaji.set(kana, HEPBURN[kana] ?? `${consonant}${VOWELS[index]}`),
  );
Object.entries(HEPBURN).forEach(([kana, romaji]) => toRomaji.set(kana, romaji));
// きゃ, しゃ, ちゃ and the rest: the consonant of the first kana, then ya, yu, yo.
for (const [first, start] of [
  ['き', 'ky'],
  ['ぎ', 'gy'],
  ['し', 'sh'],
  ['じ', 'j'],
  ['ち', 'ch'],
  ['に', 'ny'],
  ['ひ', 'hy'],
  ['び', 'by'],
  ['ぴ', 'py'],
  ['み', 'my'],
  ['り', 'ry'],
] as const)
  for (const [small, vowel] of [
    ['ゃ', 'a'],
    ['ゅ', 'u'],
    ['ょ', 'o'],
  ] as const)
    toRomaji.set(first + small, start + vowel);
// Sounds that only borrowed words have.
for (const [kana, romaji] of [
  ['ふぁ', 'fa'],
  ['ふぃ', 'fi'],
  ['ふぇ', 'fe'],
  ['ふぉ', 'fo'],
  ['てぃ', 'ti'],
  ['でぃ', 'di'],
  ['でゅ', 'dyu'],
  ['とぅ', 'tu'],
  ['うぃ', 'wi'],
  ['うぇ', 'we'],
  ['うぉ', 'wo'],
  ['しぇ', 'she'],
  ['じぇ', 'je'],
  ['ちぇ', 'che'],
  ['ゔぁ', 'va'],
  ['ゔぃ', 'vi'],
])
  toRomaji.set(kana, romaji);

/** Katakana as hiragana; the long mark ー stays. */
export const toHiragana = (text: string) =>
  text.replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60));

/**
 * Kana as romaji, letter by letter: とうきょう is "toukyou". `.` marks a border that keeps two
 * vowels apart (おも.う), and other characters stay as they are.
 */
export function spellRomaji(kana: string) {
  const text = toHiragana(kana);
  let out = '';
  let double = false;
  for (let index = 0; index < text.length; index++) {
    const pair = toRomaji.get(text.slice(index, index + 2));
    const sound = pair ?? toRomaji.get(text[index]);
    if (text[index] === 'っ') {
      double = true;
      continue;
    }
    if (text[index] === 'ん') {
      const next = toRomaji.get(text[index + 1] ?? '') ?? '';
      out += /^[aiueoy]/.test(next) ? 'n’' : 'n';
      continue;
    }
    if (text[index] === 'ー') {
      out += /[aiueo]$/.test(out) ? out.at(-1) : '';
      continue;
    }
    if (!sound) {
      out += text[index];
      double = false;
      continue;
    }
    out += double && /^[^aiueon]/.test(sound) ? (sound.startsWith('ch') ? 't' : sound[0]) : '';
    out += sound;
    double = false;
    if (pair) index++;
  }
  return out;
}

const MACRON: Record<string, string> = { aa: 'ā', uu: 'ū', ee: 'ē', oo: 'ō', ou: 'ō' };

/** Romaji to read aloud from: long vowels as one letter with a line, "Tōkyō". */
export const romajiOf = (kana: string) =>
  spellRomaji(kana)
    .replace(/aa|uu|ee|oo|ou/g, (pair) => MACRON[pair])
    .replace(/\./g, '');

const fromRomaji = new Map<string, string>();
// Longer spellings win, and a sound with two kana keeps the usual one (じ, ず, お).
toRomaji.forEach((romaji, kana) => {
  if (!fromRomaji.has(romaji)) fromRomaji.set(romaji, kana);
});
fromRomaji.set('ji', 'じ');
fromRomaji.set('zu', 'ず');
fromRomaji.set('o', 'お');
// What Japanese keyboards accept as well.
for (const [typed, kana] of [
  ['si', 'し'],
  ['tu', 'つ'],
  ['hu', 'ふ'],
  ['zi', 'じ'],
  ['du', 'づ'],
  ['dzu', 'づ'],
  ['wo', 'を'],
  ...(['ゃ', 'ゅ', 'ょ'] as const).flatMap((small, index) => {
    const vowel = 'auo'[index];
    return [
      [`sy${vowel}`, `し${small}`],
      [`ty${vowel}`, `ち${small}`],
      [`cy${vowel}`, `ち${small}`],
      [`zy${vowel}`, `じ${small}`],
      [`jy${vowel}`, `じ${small}`],
    ];
  }),
])
  fromRomaji.set(typed, kana);

const LONG: Record<string, string> = { ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ee', ō: 'ou' };

/**
 * What was typed, as hiragana: "watashi wa" is わたし わ. Kana, kanji and anything that is not
 * romaji stay as they are, so a Japanese keyboard works too.
 */
export function toKana(typed: string) {
  const text = typed
    .normalize('NFC')
    .toLowerCase()
    .replace(/[āīūēō]/g, (vowel) => LONG[vowel])
    .replace(/[âîûêô]/g, (vowel) => LONG['āīūēō'['âîûêô'.indexOf(vowel)]]);
  let out = '';
  for (let index = 0; index < text.length;) {
    const rest = text.slice(index);
    if (/^n['’]/.test(rest)) {
      out += 'ん';
      index += 2;
      continue;
    }
    // "nn" is ん alone, but "konnichiwa" has a syllable starting with the second n.
    if (/^n(?![aiueoy])/.test(rest)) {
      out += 'ん';
      index += /^nn(?![aiueoy])/.test(rest) ? 2 : 1;
      continue;
    }
    if (/^([bcdfghjkmpqrstvwz])\1|^tch/.test(rest)) {
      out += 'っ';
      index += 1;
      continue;
    }
    const length = [4, 3, 2, 1].find((size) => fromRomaji.has(rest.slice(0, size)));
    if (length) {
      out += fromRomaji.get(rest.slice(0, length));
      index += length;
      continue;
    }
    // "ko-hi-" holds its vowels; the hyphen of "haru-san" only ties the title on.
    if (!/^-(san|chan|sama|kun)/.test(rest))
      out += rest[0] === '-' && /[ぁ-ん]$/.test(out) ? 'ー' : rest[0];
    index += 1;
  }
  return out;
}

/**
 * Katakana come after the two dots and the small ゃゅょっ are known from hiragana, so ガ needs no
 * lesson of its own once カ and が are known. The rare ぢ and づ come the same way.
 */
export function withVoiced(known: readonly string[]): ReadonlySet<string> {
  const all = new Set(known);
  for (const char of known) {
    if (!/[ァ-ヶちつ]/.test(char)) continue;
    const add = (marked: string, taughtBy: string) => {
      if (marked.length === 1 && all.has(taughtBy)) all.add(marked);
    };
    add((char + '\u3099').normalize('NFC'), 'が');
    add((char + '\u309a').normalize('NFC'), 'ぱ');
    const small = { ヤ: 'ャ', ユ: 'ュ', ヨ: 'ョ', ツ: 'ッ' }[char];
    if (small) add(small, small === 'ッ' ? 'っ' : 'ゃ');
  }
  return all;
}
