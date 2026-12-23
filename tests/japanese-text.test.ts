import { describe, expect, it } from '@jest/globals';

import { checkFoundationWriting } from '@/features/foundations/catalog';
import { spellRomaji, toKana, withVoiced } from '@/features/japanese/kana';
import {
  explain,
  gradeJapanese,
  type JapaneseGrade,
  inline,
  romaji,
  sameJapaneseWords,
  words,
  written,
  type Reader,
} from '@/features/japanese/text';

const beginner: Reader = { help: 'fade', known: new Set() };
const reader: Reader = { help: 'fade', known: new Set('えきはどこでかわたし') };

describe('Japanese text', () => {
  const line = '{駅|えき} は どこ です か。';

  it('gives the voice a line as Japanese people write it', () => {
    expect(written(line)).toBe('駅はどこですか。');
    expect(written('コーヒー を ふたつ ください。')).toBe('コーヒーをふたつください。');
    expect(written('Tür für Öl')).toBe('Tür für Öl');
  });

  it.each([
    [line, 'eki wa doko desu ka.'],
    ['こんにちは！', 'konnichiwa!'],
    ['{東京|とうきょう} へ {行|い}きます', 'tōkyō e ikimasu'],
    ['{切手|きって}', 'kitte'],
    ['まっちゃ', 'matcha'],
    ['コーヒー', 'kōhī'],
    ['{本屋|ほんや}', 'hon’ya'],
    ['パーティー', 'pātī'],
    ['{先生|せんせい}', 'sensei'],
    ['ハルさん は', 'haru-san wa'],
  ])('reads %s', (text, expected) => {
    expect(romaji(text).replace('ii', 'ī')).toBe(expected);
  });

  it('keeps two vowels apart where a verb ends', () => {
    expect(romaji('{思う|おも.う}')).toBe('omou');
    expect(romaji('{買う|かう}')).toBe('kau');
  });

  it('drops romaji word by word as the kana is learned', () => {
    expect(words(line, beginner).map((word) => word.romaji)).toEqual([
      'eki',
      'wa',
      'doko',
      'desu',
      'ka',
    ]);
    expect(words(line, reader).map((word) => word.romaji)).toEqual([
      undefined,
      undefined,
      undefined,
      'desu',
      undefined,
    ]);
  });

  it('shows a kanji only once it has been taught', () => {
    expect(words(line, reader)[0]).toEqual({ text: 'えき' });
    const taught = { ...reader, known: new Set([...reader.known, '駅']) };
    expect(words(line, taught)[0]).toEqual({ text: '駅', reading: 'えき' });
    // The word from the card itself is read without help.
    const met = { ...taught, known: new Set([...taught.known, '{駅|えき}']) };
    expect(words(line, met)[0]).toEqual({ text: '駅' });
    expect(inline('{駅|えき}', met)).toBe('駅');
    expect(inline('{駅|えき}', taught)).toBe('駅 (えき)');
    // Without help, the real spelling with its reading above.
    expect(words(line, { ...reader, help: 'never' })[0]).toEqual({ text: '駅', reading: 'えき' });
    expect(words(line, { ...reader, help: 'never' }).some((word) => word.romaji)).toBe(false);
    expect(words(line, { ...taught, help: 'always' })[0]).toEqual({ text: 'えき', romaji: 'eki' });
  });

  it('knows ガ from カ and が', () => {
    expect([...withVoiced(['カ', 'ヤ'])]).toEqual(['カ', 'ヤ']);
    expect(withVoiced(['カ', 'ヤ', 'が', 'ゃ'])).toEqual(
      new Set(['カ', 'ヤ', 'が', 'ゃ', 'ガ', 'ャ']),
    );
  });

  it('explains Japanese inside English', () => {
    expect(explain('「は」 marks the topic.', beginner)).toBe('は (wa) marks the topic.');
    expect(explain('「は」 marks the topic.', reader)).toBe('は marks the topic.');
    expect(inline('{駅|えき}', reader)).toBe('えき');
    expect(inline('{駅|えき}', beginner)).toBe('えき (eki)');
    expect(inline('Station', beginner)).toBe('Station');
    // Somebody quoting a word in Japanese: a line, not an explanation.
    expect(explain('「さん」！ モチ は うれしい です。', beginner)).toBe(
      '「さん」！ モチ は うれしい です。',
    );
  });
});

describe('typing Japanese on any keyboard', () => {
  it.each([
    ['konnichiwa', 'こんにちわ'],
    ['toukyou', 'とうきょう'],
    ['kitte', 'きって'],
    ['matcha', 'まっちゃ'],
    ['shinbun', 'しんぶん'],
    ['si', 'し'],
    ['zya', 'じゃ'],
    ['hon’ya', 'ほんや'],
    ['ko-hi-', 'こーひー'],
    ['haru-san', 'はるさん'],
    ['onna', 'おんな'],
    ['san', 'さん'],
    ['わたし', 'わたし'],
  ])('%s becomes %s', (typed, kana) => expect(toKana(typed)).toBe(kana));

  it('takes the ti of パーティー, and ti for ち as Japanese keyboards do', () => {
    expect(gradeJapanese('パーティー', 'paatii')).toBe('correct');
    expect(gradeJapanese('パーティー', 'paachii')).toBe('wrong');
    expect(gradeJapanese('{小|ちい}さい です。', 'tiisai desu')).toBe('correct');
  });

  it('spells every kana back to the same sound', () => {
    for (const kana of 'あいうえおかきくけこがぎぐげごさしすせそざじずぜぞたちつてとだでどなにぬねのはひふへほばびぶべぼぱぴぷぺぽまみむめもやゆよらりるれろわん')
      expect(toKana(spellRomaji(kana))).toBe(kana);
  });

  it.each<[string, string, JapaneseGrade]>([
    ['{私|わたし} は {学生|がくせい} です。', 'watashi wa gakusei desu', 'correct'],
    ['{私|わたし} は {学生|がくせい} です。', 'watashi ha gakusei desu', 'correct'],
    ['{私|わたし} は {学生|がくせい} です。', 'わたしはがくせいです', 'correct'],
    ['{私|わたし} は {学生|がくせい} です。', '私は学生です。', 'correct'],
    ['{私|わたし} は {学生|がくせい} です。', '私はがくせいです', 'correct'],
    ['みず を ください。', 'mizu o kudasai', 'correct'],
    ['みず を ください。', 'mizu wo kudasai', 'correct'],
    ['コーヒー', 'koohii', 'correct'],
    ['コーヒー', 'kouhii', 'correct'],
    ['コーヒー', 'kohi', 'long-vowels'],
    ['ありがとう ございます', 'arigato gozaimasu', 'long-vowels'],
    ['こんにちは', 'konnichiwa', 'correct'],
    ['こんにちは', 'konnichiha', 'correct'],
    ['{切手|きって}', 'kite', 'wrong'],
    ['みず', '', 'wrong'],
    ['みず', 'ocha', 'wrong'],
  ])('marks %s typed as “%s”: %s', (accepted, typed, grade) =>
    expect(gradeJapanese(accepted, typed)).toBe(grade),
  );

  const right = (accepted: string[], typed: string) =>
    checkFoundationWriting({ track: 'JA', writing: { accepted } }, typed);

  it.each<[string, string[], string]>([
    ['another order', ['{昨日|きのう} ラーメン を {食|た}べました。'], 'ラーメンを昨日食べました'],
    ['を left out', ['{毎日|まいにち} お{茶|ちゃ} を {飲|の}みます。'], 'ocha mainichi nomimasu'],
    ['は left out', ['{駅|えき} は どこ です か。'], 'eki doko desu ka'],
    [
      'へ for に',
      ['この {電車|でんしゃ} は {京都|きょうと} に {行|い}きます か。'],
      'kono densha wa kyouto e ikimasu ka',
    ],
    [
      'a polite opening',
      ['{会計|かいけい} お{願|ねが}いします。'],
      'sumimasen, kaikei onegaishimasu',
    ],
    ['the number first', ['コーヒー を {一|ひと}つ ください。'], 'hitotsu koohii o kudasai'],
    [
      'もう 一つ first',
      ['ビール を もう {一|ひと}つ お{願|ねが}いします。'],
      'mou hitotsu biiru o onegaishimasu',
    ],
    ['が left out', ['お{腹|なか} が {痛|いた}い です。'], 'onaka itai desu'],
    ['は for を', ['お{茶|ちゃ} を {二|ふた}つ ください。'], 'ocha wa futatsu kudasai'],
    ['てます for て います', ['{今|いま} {食|た}べて います。'], 'ima tabetemasu'],
    ['です left out', ['すごく {楽|たの}しい です。'], 'sugoku tanoshii'],
    [
      'the object before the place',
      ['{部屋|へや} で タバコ を {吸|す}って は いけません。'],
      'tabako o heya de sutte wa ikemasen',
    ],
    [
      'すこし in another place',
      ['{日本語|にほんご} が {少|すこ}し できます。'],
      'sukoshi nihongo ga dekimasu',
    ],
    ['よ at the end', ['たなかさん は {親切|しんせつ} です。'], 'tanakasan wa shinsetsu desu yo'],
    [
      'an opening another answer has',
      [
        '{私|わたし} は {六時|ろくじ} に {起|お}きます。',
        '{六時|ろくじ} に {起|お}きます。',
        '{毎日|まいにち} {六時|ろくじ} に {起|お}きます。',
      ],
      'watashi wa rokuji ni okimasu',
    ],
  ])('accepts %s', (_, accepted, typed) => expect(right(accepted, typed)).toBe(true));

  it.each<[string, string[], string]>([
    ['the wrong particle', ['ラーメン を {食|た}べました。'], 'raamen ga tabemashita'],
    [
      'the verb first',
      ['{昨日|きのう} ラーメン を {食|た}べました。'],
      'tabemashita kinou raamen o',
    ],
    [
      'reason and request the wrong way round',
      ['{寒|さむ}い です から、 {窓|まど} を {閉|し}めて ください。'],
      'mado o samui desu kara shimete kudasai',
    ],
    ['a missing に', ['{六時|ろくじ} に {起|お}きます。'], 'rokuji okimasu'],
    ['another tense', ['{昨日|きのう} {映画|えいが} を {見|み}ました。'], 'eiga o kinou mimasu'],
    ['a missing word', ['{昨日|きのう} {映画|えいが} を {見|み}ました。'], 'eiga o mimashita'],
    ['へ for a place where something is', ['{公園|こうえん} に います。'], 'kouen e imasu'],
  ])('refuses %s', (_, accepted, typed) => expect(right(accepted, typed)).toBe(false));

  it('lets the parts of a built sentence change places, but not the verb', () => {
    const line = 'ライブ は {金曜日|きんようび} の {夜|よる} に あります。';
    expect(
      sameJapaneseWords(line, '{金曜日|きんようび} の {夜|よる} に ライブ は あります。'),
    ).toBe(true);
    expect(
      sameJapaneseWords(line, 'あります。 ライブ は {金曜日|きんようび} の {夜|よる} に'),
    ).toBe(false);
    expect(
      sameJapaneseWords(line, '{夜|よる} の {金曜日|きんようび} に ライブ は あります。'),
    ).toBe(false);
  });
});
