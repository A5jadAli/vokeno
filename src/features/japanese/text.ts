// Japanese as the course writes it: words apart, and the reading beside each kanji word,
//
//   {駅|えき} は どこ です か。
//
// From that one line come the written form for the voice (駅はどこですか。), the kana, and the
// romaji (eki wa doko desu ka). In English text, Japanese stands in 「 」.
import { romajiOf, spellRomaji, toHiragana, toKana } from './kana';

const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/;
export const isJapanese = (text: string) => JAPANESE.test(text);

const READING = /\{([^|}]+)\|([^}]+)\}/g;
const PUNCTUATION = /[。、！？!?.,…・「」『』（）()“”"':;〜~]/g;

/** As a Japanese person would write it: for the voice, the clip's name and screen readers. */
export const written = (text: string) =>
  isJapanese(text)
    ? text
        .replace(READING, '$1')
        .replace(
          /(?<=[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]) +(?=[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef])/g,
          '',
        )
    : text;

/** All in kana, words still apart. A reading's `.` (おも.う) stays for the romaji. */
const readings = (text: string) => text.replace(READING, '$2');
export const kanaOf = (text: string) => readings(text).replace(/(?<=[ぁ-ヶ])\.(?=[ぁ-ヶ])/g, '');

/** Particles, and greetings that contain one, are not said the way they are spelt. */
const SPOKEN: Record<string, string> = {
  は: 'wa',
  へ: 'e',
  を: 'o',
  では: 'dewa',
  には: 'niwa',
  とは: 'towa',
  こんにちは: 'konnichiwa',
  こんばんは: 'konbanwa',
};

const MARKS: Record<string, string> = { '。': '.', '、': ',', '！': '!', '？': '?', '〜': '~' };

function wordRomaji(word: string) {
  // A name keeps its さん apart: haru-san.
  const kana = readings(word.replace(/(?<=[ァ-ヶー}])さん/, '-さん'));
  const bare = kana.replace(PUNCTUATION, '');
  const spoken = SPOKEN[bare];
  const text = spoken
    ? kana.replace(bare, spoken)
    : // A reading's border dot is between kana; a full stop is not.
      romajiOf(kana);
  return text.replace(/[。、！？〜]/g, (mark) => MARKS[mark]).replace(/[・「」『』]/g, '');
}

export const romaji = (text: string) => text.split(' ').map(wordRomaji).join(' ');

export type Word = {
  /** What the word looks like on the screen. */
  text: string;
  /** Kana over a kanji word. */
  reading?: string;
  /** Romaji under a word that has kana the learner has not met yet. */
  romaji?: string;
};

/** How much help reading gets: romaji until the kana is known, always, or never. */
export type ReadingHelp = 'fade' | 'always' | 'never';
export type Reader = { help: ReadingHelp; known: ReadonlySet<string> };

/** The kanji words of a text as they are written in it: {駅|えき}. A card teaches each of these. */
export const kanjiWords = (text: string) => text.match(READING) ?? [];

/**
 * A word as this reader sees it. Kanji that no lesson has taught yet stand in kana, as in a
 * Japanese children's book; without help everything is in kanji.
 */
const print = (word: string, { help, known }: Reader) =>
  word.replace(READING, (_, kanji: string, reading: string) =>
    help === 'never' || (help === 'fade' && [...kanji].every((char) => known.has(char)))
      ? kanji
      : reading.replace(/\./g, ''),
  );

/** The kana above a word whose kanji are shown but which was not itself on a card (今日 is kyō). */
const readingFor = (word: string, reader: Reader) =>
  kanjiWords(word).some(
    (item) => !reader.known.has(item) && /[\u3400-\u9fff]/.test(print(item, reader)),
  )
    ? kanaOf(word).replace(PUNCTUATION, '')
    : undefined;

const needsRomaji = (word: string, reader: Reader) =>
  isJapanese(word) &&
  (reader.help === 'always' ||
    (reader.help === 'fade' &&
      [...print(word, reader)].some(
        (char) => /[ぁ-んァ-ヶ]/.test(char) && !reader.known.has(char),
      )));

/** A line word by word, with the help this reader needs. */
export function words(text: string, reader: Reader): Word[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const reading = readingFor(word, reader);
      return {
        text: print(word, reader),
        ...(reading ? { reading } : {}),
        ...(needsRomaji(word, reader) ? { romaji: wordRomaji(word).replace(/[.,!?~]/g, '') } : {}),
      };
    });
}

/** A line inside a sentence or a label, with the reading in brackets while it is needed. */
export function inline(text: string, reader: Reader) {
  if (!isJapanese(text)) return text;
  const all = text.split(/\s+/);
  const help = all.some((word) => needsRomaji(word, reader))
    ? romaji(text)
    : all.some((word) => readingFor(word, reader))
      ? kanaOf(text)
      : '';
  const shown = print(text, reader);
  return help ? `${shown} (${help.replace(/[.,!?。、！？]+$/, '')})` : shown;
}

/**
 * English text with Japanese in 「 」: each piece shown with the help this reader needs. A Japanese
 * line that quotes something stays as it is written; `Line` and the voice need it whole.
 */
export const explain = (text: string, reader: Reader) =>
  isJapanese(text.replace(/「[^」]+」/g, ''))
    ? text
    : text.replace(/「([^」]+)」/g, (_, japanese: string) => inline(japanese, reader));

/** The same for a whole lesson step: only what stands in 「 」 changes. */
export function explainAll<T>(value: T, reader: Reader): T {
  if (typeof value === 'string') return explain(value, reader) as T;
  if (Array.isArray(value)) return value.map((item) => explainAll(item, reader)) as T;
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, explainAll(item, reader)]),
    ) as T;
  return value;
}

/**
 * A lesson step for this reader. The explanation stays raw: the player may first join it to what
 * was heard, and the result sheet explains the whole message at once.
 */
export const explainStep = <T extends object>(step: T, reader: Reader): T => ({
  ...explainAll(step, reader),
  ...('explanation' in step ? { explanation: step.explanation } : {}),
});

/** A line quoted in a message: Japanese in its own marks, so `explain` can add the reading. */
export const quote = (text: string) => (isJapanese(text) ? `「${text}」` : `“${text}”`);

/** Sounds only: no spaces or marks, one spelling for what is said the same way. */
function sounds(text: string, asSpoken: boolean) {
  const kana = text
    .split(/\s+/)
    .map((word) => {
      const bare = kanaOf(word).replace(PUNCTUATION, '');
      if (!asSpoken || !(bare in SPOKEN)) return bare;
      return bare.replace(/は$/, 'わ').replace(/^へ$/, 'え');
    })
    .join('');
  return spellRomaji(
    toHiragana(kana).replace(/を/g, 'お').replace(/ぢ/g, 'じ').replace(/づ/g, 'ず'),
  )
    .replace(/[’.]/g, '')
    .replace(/ou/g, 'oo')
    .replace(/ei/g, 'ee');
}

const short = (text: string) => text.replace(/([aiueo])\1+/g, '$1');

/**
 * What was typed, as kana. Kanji typed for a word of the answer reads as that word. "ti" is the ティ
 * of パーティー, as the app spells it; where the answer has no such sound it is ち, as Japanese
 * keyboards take it. The same for "di" and ぢ.
 */
function typedKana(typed: string, accepted: string) {
  // The longest first: 日本語 before the 日本 inside it.
  const readings = [...accepted.matchAll(READING)].sort((a, b) => b[1].length - a[1].length);
  const kana = toKana(
    readings.reduce((text, [, kanji, reading]) => text.split(kanji).join(reading), typed),
  );
  return /[テデ]ィ/.test(accepted) ? kana : kana.replace(/てぃ/g, 'ち').replace(/でぃ/g, 'ぢ');
}

export type JapaneseGrade = 'correct' | 'long-vowels' | 'wrong';

/**
 * An answer in romaji, kana or kanji against an accepted line. Particles count however they are
 * spelt (wa or ha, o or wo). A missed long vowel is accepted and shown, since it changes words.
 */
export function gradeJapanese(accepted: string, typed: string): JapaneseGrade {
  const said = sounds(typedKana(typed, accepted), false);
  if (!said) return 'wrong';
  const targets = [sounds(accepted, true), sounds(accepted, false)];
  if (targets.includes(said)) return 'correct';
  return targets.some((target) => short(target) === short(said)) ? 'long-vowels' : 'wrong';
}

/** The sounds of an answer, for telling a typing slip from a wrong answer. */
export const soundsOf = (text: string) => sounds(isJapanese(text) ? text : toKana(text), true);

/** Words that stand alone in front of the verb and can move there: 昨日, よく, 二つ. */
const FREE = new Set(
  'きのう きょう あした けさ こんばん まいにち まいあさ まいばん まいしゅう こんしゅう らいしゅう せんしゅう しゅうまつ らいげつ らいねん さいきん はじめて すこし いま よく ときどき いつも いちばん それから そのあと ひとつ ふたつ みっつ よっつ いつつ'.split(
    ' ',
  ),
);
const MARKERS = new Set('は が を に へ で と も から まで より では には とは'.split(' '));
/** Forms that end a clause: what stands around one keeps its place. */
const CLAUSE = /(です|ます|でした|ました|ません|ましょう|たい|だ|[てで]|から|たら|とき|ので|けど)$/;

const bareWords = (line: string) =>
  line
    .split(/\s+/)
    .map((word) => kanaOf(word).replace(PUNCTUATION, ''))
    .filter(Boolean);

/** 昨日 | 映画 を | 見ました: the parts that can change places, and the verb, which cannot. */
function parts(line: string[]): { free: string[][]; end: string[] } {
  const free: string[][] = [];
  let part: string[] = [];
  for (const [at, word] of line.entries()) {
    part.push(word);
    // 昨日 on its own, but not in 昨日 は or 昨日 の 夜. もう 一つ stays together.
    const alone =
      FREE.has(word) &&
      (part.length === 1 || (word !== 'すこし' && part.join() === `もう,${word}`)) &&
      !MARKERS.has(line[at + 1]) &&
      line[at + 1] !== 'の';
    // 吸って は いけません is one verb; the は in it ends no part.
    const inVerb = part.length > 1 && CLAUSE.test(part[part.length - 2]);
    if (MARKERS.has(word) ? part.length > 1 && !inVerb : alone && at < line.length - 1) {
      free.push(part);
      part = [];
    }
  }
  const fixed =
    !part.length ||
    free.length > 3 ||
    free.some((words) =>
      words.some((word) => !FREE.has(word) && !MARKERS.has(word) && CLAUSE.test(word)),
    );
  return fixed ? { free: [], end: line } : { free, end: part };
}

const orders = <T>(items: T[]): T[][] =>
  items.length < 2
    ? [items]
    : items.flatMap((item, at) =>
        orders([...items.slice(0, at), ...items.slice(at + 1)]).map((rest) => [item, ...rest]),
      );

/** Every way to put the parts together, each part in one of its forms and all orders. */
const phrasings = (free: string[][], formsOf: (part: string[]) => string[][]): string[][] =>
  free
    .reduce<string[][][]>(
      (all, part) => all.flatMap((done) => formsOf(part).map((form) => [...done, form])),
      [[]],
    )
    .flatMap(orders)
    .map((order) => order.flat());

/** お茶 を, and お茶 は: what the sentence is about can always take は. */
const topical = (part: string[]) =>
  /^[がを]$/.test(part.at(-1)!) ? [part, [...part.slice(0, -1), 'は']] : [part];

/** Whether these words are the line in an order Japanese allows: free, but the verb last. */
export function sameJapaneseWords(line: string, words: string): boolean {
  const { free, end } = parts(bareWords(line));
  const answer = bareWords(words).join(' ');
  return phrasings(free, topical).some((start) => [...start, ...end].join(' ') === answer);
}

/** Beginnings one accepted answer has and another leaves out: 私 は, いいえ, 昨日. */
function openings(lines: string[][]): string[][] {
  const found = new Map<string, string[]>([
    ['', []],
    ['すみません', ['すみません']],
  ]);
  for (const long of lines)
    for (const line of lines) {
      const extra = long.slice(0, long.length - line.length);
      if (extra.length && long.slice(extra.length).join(' ') === line.join(' '))
        found.set(extra.join(' '), extra);
    }
  return [...found.values()];
}

/**
 * The same answer said another natural way: another order before the verb, は, が or を left out, は for が or を,
 * へ for に with a verb of going, an opening that another accepted answer has, ね or よ at the end, です left out,
 * てます for て います.
 * Any other particle, and every word of the answer, still has to be right.
 */
export function japaneseVariant(accepted: readonly string[], typed: string): boolean {
  const said = contracted(sounds(typedKana(typed, accepted.join()), false));
  if (!said) return false;
  const lines = accepted.map(bareWords);
  const starts = openings(lines);
  for (const line of lines) {
    const { free, end } = parts(line);
    const going = /^(い[きっ]|か[えっ]|き[まてた])/.test(end[0] ?? '');
    const middles = phrasings(free, (words) => {
      const marker = words.at(-1)!;
      const bare = words.slice(0, -1);
      if (/^[はがを]$/.test(marker)) return [...topical(words), bare];
      if (going && /^[にへ]$/.test(marker) && !/(じ|はん|び|がつ)$/.test(bare.join('')))
        return [
          [...bare, 'に'],
          [...bare, 'へ'],
        ];
      return [words];
    });
    const last = line.at(-1) ?? '';
    const tails = /(か|ね|よ)$/.test(last) ? [''] : ['', 'ね', 'よ'];
    // Among friends です goes: 楽しい です, 楽しい.
    const ends = last === 'です' && end.length > 1 ? [end, end.slice(0, -1)] : [end];
    for (const start of starts)
      for (const middle of middles)
        for (const tail of tails)
          for (const close of ends)
            if (spoken([...start, ...middle, ...close], tail) === said) return true;
  }
  return false;
}

/** 食べて います is said 食べてます. */
const contracted = (said: string) => said.replace(/([td])ee(?=masu)/g, '$1e');

const soundOf = new Map<string, string>();
/** Like `sounds` for words already in kana; each word is worked out once. */
function spoken(words: string[], tail: string) {
  let out = '';
  for (const word of [...words, tail]) {
    if (!word) continue;
    if (!soundOf.has(word)) soundOf.set(word, sounds(word, true));
    out += soundOf.get(word);
  }
  return contracted(out.replace(/ou/g, 'oo').replace(/ei/g, 'ee'));
}
