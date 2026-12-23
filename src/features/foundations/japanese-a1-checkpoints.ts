import { build, choose, rule, speak, type } from './steps';
import { defineUnit, type LessonStep, type Skill } from './types';

// Japanese A1 checkpoints: one after every five units, each with one new situation, every skill
// and no new words. Each marked step names its skill and the lesson to revisit if it is missed.
// The retake has the same tasks in the same order with other people and details. The practice
// test at the end follows the JLPT N5 (words, grammar, reading, listening) and adds what that
// test leaves out: writing and talking.

const L = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'listening',
  revisit: `ja-a1-${revisit}`,
});
const R = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'reading',
  revisit: `ja-a1-${revisit}`,
});
const W = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'writing',
  revisit: `ja-a1-${revisit}`,
});

const howItWorks = 'To pass, get 4 in 5 right first time and do the speaking task aloud.';

type Paper = Record<'main' | 'retake', LessonStep[]>;

const cp1: Paper = {
  main: [
    rule(
      'A new neighbour',
      `Someone new has moved in next door. Use Units 1 to 5: say hello, find out who it is and get a snack together. ${howItWorks}`,
    ),
    choose(
      'Listen. Where is he from?',
      ['India', 'Italy', 'Indonesia'],
      'You heard 「インド から きました。」',
      { audio: 'はじめまして。 アルン です。 インド から きました。', ...L('u2-from') },
    ),
    type(
      'He has introduced himself. Say “Nice to meet you” the way everyone does the first time.',
      [
        'はじめまして。',
        'よろしく お{願|ねが}いします。',
        'はじめまして。 よろしく お{願|ねが}いします。',
        'はじめまして。 サム です。',
        'はじめまして。 サム です。 よろしく お{願|ねが}いします。',
      ],
      'haji-…',
      '「はじめまして」, only the very first time.',
      W('u1-nice'),
    ),
    choose(
      'Read his name card. What does he do?',
      ['He works for a company.', 'He’s a teacher.', 'He’s a student.'],
      '「{会社員|かいしゃいん}」: a company employee.',
      {
        context: 'アルン です。 {会社員|かいしゃいん} です。 インド から きました。',
        ...R('u2-also'),
      },
    ),
    build(
      'Say: “Me? I’m a student.”',
      '{私|わたし} は {学生|がくせい} です。',
      '「は」 after the topic, 「です」 at the end.',
      { extra: ['の', 'か。'], ...W('u1-names') },
    ),
    type(
      'You didn’t catch what he said. Ask him to say it once more.',
      [
        'もう {一度|いちど} お{願|ねが}いします。',
        'すみません、 もう {一度|いちど} お{願|ねが}いします。',
        'もう {一度|いちど}。',
        'すみません、 もう {一度|いちど}。',
        'もう {一度|いちど}、 ゆっくり お{願|ねが}いします。',
      ],
      'mou i-…',
      '「もう {一度|いちど} お{願|ねが}いします」.',
      W('u2-name'),
    ),
    choose(
      'In the shop. Listen: what does the clerk want to know?',
      ['if you need a bag', 'if you’d like chopsticks', 'if she should heat it up'],
      'You heard 「{袋|ふくろ} は いります か。」',
      { audio: '{袋|ふくろ} は いります か。', ...L('u3-clerk') },
    ),
    type(
      'Listen to the price. Write it in digits.',
      ['450'],
      'four hundred…',
      '「{四百|よんひゃく}{五|ご}{十|じゅう}{円|えん}」: 450 yen.',
      {
        audio: '{四百|よんひゃく}{五|ご}{十|じゅう}{円|えん} です。',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    type(
      'At the counter. Order one ramen.',
      [
        'ラーメン {一|ひと}つ お{願|ねが}いします。',
        'ラーメン {一|ひと}つ ください。',
        'ラーメン を {一|ひと}つ ください。',
        'ラーメン を {一|ひと}つ お{願|ねが}いします。',
        'ラーメン お{願|ねが}いします。',
        'ラーメン ください。',
        'すみません、 ラーメン {一|ひと}つ お{願|ねが}いします。',
        'ラーメン {一|ひと}つ で お{願|ねが}いします。',
        'ラーメン で お{願|ねが}いします。',
      ],
      'raamen hito-…',
      '「ラーメン {一|ひと}つ お{願|ねが}いします」.',
      W('u4-order'),
    ),
    choose(
      'You’ve finished eating and stand up. What do you call to the cook?',
      ['ごちそうさまでした！', 'いただきます！', 'ただいま！'],
      '「いただきます」 comes before, 「ごちそうさまでした」 after.',
      R('u4-machine'),
    ),
    build(
      'An umbrella is left over. Say: “That’s not mine.”',
      '{私|わたし} の じゃ ない です。',
      '「{私|わたし} の」 is mine; 「じゃ ない です」 turns it into not.',
      { extra: ['は', 'です か。'], ...W('u5-not') },
    ),
    choose(
      'Listen. Whose umbrella is it?',
      ['Tanaka-san’s', 'Ken’s', 'Haru’s'],
      'You heard 「たなかさん の です。」',
      { audio: 'ケンさん の じゃ ない です。 たなかさん の です。', ...L('u5-whose') },
    ),
    speak(
      'Introduce yourself to the neighbour: greeting, name, where from, what you do, and the line that usually ends an introduction.',
      [
        'はじめまして。 サム です。',
        'カナダ から きました。 {学生|がくせい} です。',
        'よろしく お{願|ねが}いします。',
      ],
      {
        mission: {
          checks: ['I said five things.', 'I ended with 「よろしく お{願|ねが}いします」.'],
          twist: 'Ask one question back, using the neighbour’s name.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A new student',
      `Someone new joins your Japanese class. Use Units 1 to 5 again with a new person. ${howItWorks}`,
    ),
    choose(
      'Listen. Where is she from?',
      ['France', 'Finland', 'the Philippines'],
      'You heard 「フランス から きました。」',
      { audio: 'こんにちは。 クレア です。 フランス から きました。', ...L('u2-from') },
    ),
    type(
      'She says 「よろしく お{願|ねが}いします」. Give the perfect reply.',
      [
        'こちらこそ。',
        'こちらこそ、 よろしく お{願|ねが}いします。',
        'こちらこそ よろしく お{願|ねが}いします。',
        'よろしく お{願|ねが}いします。',
      ],
      'kochi-…',
      '「こちらこそ」: same to you.',
      W('u1-nice'),
    ),
    choose(
      'Read her name card. What does she do?',
      ['She’s a student.', 'She’s a teacher.', 'She works for a company.'],
      '「{学生|がくせい}」: a student.',
      { context: 'クレア です。 {学生|がくせい} です。 フランス から きました。', ...R('u2-also') },
    ),
    build(
      'Another classmate works for a company. Say: “I work for a company too.”',
      '{私|わたし} も {会社員|かいしゃいん} です。',
      '「も」 takes the place of 「は」: too.',
      { extra: ['は', 'の'], ...W('u2-also') },
    ),
    type(
      'She speaks very fast. Ask her to say it slowly.',
      [
        'ゆっくり お{願|ねが}いします。',
        'すみません、 ゆっくり お{願|ねが}いします。',
        'もう {一度|いちど}、 ゆっくり お{願|ねが}いします。',
        'もう {少|すこ}し ゆっくり お{願|ねが}いします。',
      ],
      'yuk-…',
      '「ゆっくり お{願|ねが}いします」.',
      W('u2-name'),
    ),
    choose(
      'In the shop. Listen: what does the clerk want to know?',
      ['if he should heat it up', 'if you need a bag', 'if that’s all'],
      'You heard 「{温|あたた}めます か。」',
      { audio: 'お{弁当|べんとう}、 {温|あたた}めます か。', ...L('u3-clerk') },
    ),
    type(
      'Listen to the price. Write it in digits.',
      ['580'],
      'five hundred…',
      '「{五百|ごひゃく}{八|はち}{十|じゅう}{円|えん}」: 580 yen.',
      {
        audio: '{五百|ごひゃく}{八|はち}{十|じゅう}{円|えん} です。',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    type(
      'At the counter. Order two beers.',
      [
        'ビール {二|ふた}つ お{願|ねが}いします。',
        'ビール {二|ふた}つ ください。',
        'ビール を {二|ふた}つ ください。',
        'ビール を {二|ふた}つ お{願|ねが}いします。',
        'すみません、 ビール {二|ふた}つ お{願|ねが}いします。',
        'ビール {二|ふた}つ で お{願|ねが}いします。',
      ],
      'biiru futa-…',
      '「ビール {二|ふた}つ お{願|ねが}いします」.',
      W('u3-shop'),
    ),
    choose(
      'Your food is in front of you. What do you say before you start?',
      ['いただきます。', 'ごちそうさまでした。', 'おやすみなさい。'],
      '「いただきます」, even when you eat alone.',
      R('u4-machine'),
    ),
    build(
      'Someone holds up a key. Ask: “Whose is it?”',
      '{誰|だれ} の です か。',
      '「{誰|だれ}」 is who; 「の」 makes it whose.',
      { extra: ['{何|なに}', 'は'], ...W('u5-whose') },
    ),
    choose(
      'Listen. Whose key is it?',
      ['Haru’s', 'Mia’s', 'Tanaka-san’s'],
      'You heard 「ハルさん の です。」',
      { audio: 'ミアさん の じゃ ない です。 ハルさん の です。', ...L('u5-whose') },
    ),
    speak(
      'Introduce yourself to the class: greeting, name, where from, what you do, and the line that usually ends an introduction.',
      [
        'はじめまして。 サム です。',
        'カナダ から きました。 {会社員|かいしゃいん} です。',
        'よろしく お{願|ねが}いします。',
      ],
      {
        mission: {
          checks: ['I said five things.', 'I ended with 「よろしく お{願|ねが}いします」.'],
          twist: 'React to the answer of your neighbour in class: surprised, impressed, polite.',
        },
      },
    ),
  ],
};

const cp2: Paper = {
  main: [
    rule(
      'Your sister is coming',
      `She lands in Tokyo on Saturday, and you do the talking. Use Units 6 to 10: times, places, trains and what happened. ${howItWorks}`,
    ),
    type(
      'A shop sign gives the opening hour. Type what you read.',
      ['くじ', '{九時|くじ}'],
      'The number is nine: ku-…',
      '「くじ」: nine o’clock.',
      { context: 'くじ', ...R('u6-time') },
    ),
    choose(
      'Listen. Until when is the museum shop open?',
      ['half past five', 'half past six', 'five o’clock'],
      'You heard 「{五時|ごじ} {半|はん} まで です。」',
      {
        audio: '{午前|ごぜん} {十時|じゅうじ} から {午後|ごご} {五時|ごじ} {半|はん} まで です。',
        ...L('u6-open'),
      },
    ),
    type(
      'Your phone is empty and her plane lands soon. Ask someone what time it is now.',
      [
        '{今|いま} {何時|なんじ} です か。',
        'すみません、 {今|いま} {何時|なんじ} です か。',
        '{何時|なんじ} です か。',
      ],
      'ima nan-…',
      '「{今|いま} {何時|なんじ} です か」.',
      W('u6-time'),
    ),
    build(
      'She asks about your day. Say: “I drink coffee every day.”',
      '{毎日|まいにち} コーヒー を {飲|の}みます。',
      '「を」 marks the coffee; the verb comes last.',
      { extra: ['が', '{食|た}べます。'], ...W('u7-object') },
    ),
    choose(
      'Read the message. What does Mia not do on Sundays?',
      ['work', 'read', 'watch films'],
      '「{働|はたら}きません」: she doesn’t work.',
      {
        context:
          '{日曜日|にちようび} は {働|はたら}きません。 {映画|えいが} を {見|み}ます。 {時々|ときどき} {本|ほん} を {読|よ}みます。',
        ...R('u7-smalltalk'),
      },
    ),
    choose(
      'You ask the way. Listen: where is the station?',
      ['straight on, then right', 'straight on, then left', 'left at the bank'],
      'You heard 「まっすぐ です。 {信号|しんごう} を {右|みぎ} です。」',
      {
        audio: '{駅|えき} です か。 まっすぐ です。 {信号|しんごう} を {右|みぎ} です。',
        ...L('u8-police'),
      },
    ),
    type(
      'Your sister needs a toilet, quickly. Ask where it is.',
      [
        'トイレ は どこ です か。',
        'すみません、 トイレ は どこ です か。',
        'トイレ は どこ に あります か。',
        'すみません、 トイレ は どこ に あります か。',
      ],
      'toire wa …',
      '「トイレ は どこ です か」.',
      W('u8-places'),
    ),
    build(
      'On the platform. Ask: “Does this train go to Shinjuku?”',
      'この {電車|でんしゃ} は {新宿|しんじゅく} に {行|い}きます か。',
      '「この {電車|でんしゃ} は」, the place with 「に」, then the verb.',
      { extra: ['を', '{来|き}ます'], ...W('u9-station') },
    ),
    choose(
      'Listen. How does he get to work?',
      ['by bicycle', 'by train', 'on foot'],
      'You heard 「{自転車|じてんしゃ} で {行|い}きます。」',
      { audio: '{会社|かいしゃ} に {自転車|じてんしゃ} で {行|い}きます。', ...L('u9-how') },
    ),
    type(
      'Sunday evening. Say you went to Kamakura yesterday.',
      [
        '{昨日|きのう} {鎌倉|かまくら} に {行|い}きました。',
        '{昨日|きのう}、 {鎌倉|かまくら} へ {行|い}きました。',
        '{昨日|きのう} は {鎌倉|かまくら} に {行|い}きました。',
        '{私|わたし} は {昨日|きのう} {鎌倉|かまくら} に {行|い}きました。',
      ],
      'kinou kamakura ni …',
      '「{昨日|きのう} {鎌倉|かまくら} に {行|い}きました」.',
      W('u10-did'),
    ),
    choose(
      'Read her diary. How was the day?',
      ['tiring but fun', 'boring but cheap', 'fun but cold'],
      '「{疲|つか}れました。 でも、 {楽|たの}しかった です。」',
      {
        context:
          '{海|うみ} と お{寺|てら} に {行|い}きました。 {疲|つか}れました。 でも、 {楽|たの}しかった です。',
        ...R('u10-how'),
      },
    ),
    speak(
      'Tell your sister about your weekend: three things you did, with whom, and how it was.',
      [
        '{土曜日|どようび} に {友達|ともだち} と {映画|えいが} を {見|み}ました。',
        'それから、 ラーメン を {食|た}べました。',
        'その{後|あと}、 {買|か}い{物|もの} を しました。 すごく {楽|たの}しかった です。',
      ],
      {
        mission: {
          checks: ['three things I did', 'with whom', 'how it was'],
          twist: 'Add one thing you did not do.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A friend in town',
      `An old friend has one weekend in Tokyo. Use Units 6 to 10 once more, with new times and places. ${howItWorks}`,
    ),
    type(
      'A sign on a café door gives the closing hour. Type what you read.',
      ['しちじ', '{七時|しちじ}'],
      'The number is seven: shi-…',
      '「しちじ」: seven o’clock.',
      { context: 'しちじ', ...R('u6-time') },
    ),
    choose(
      'Listen. From when is the pool open?',
      ['half past nine', 'half past eight', 'nine o’clock'],
      'You heard 「{九時|くじ} {半|はん} から です。」',
      {
        audio: '{午前|ごぜん} {九時|くじ} {半|はん} から {午後|ごご} {八時|はちじ} まで です。',
        ...L('u6-open'),
      },
    ),
    type(
      'The bakery looks dark. Ask someone: “What day is it today?”',
      [
        '{今日|きょう} は {何曜日|なんようび} です か。',
        'すみません、 {今日|きょう} は {何曜日|なんようび} です か。',
        '{何曜日|なんようび} です か。',
        '{今日|きょう} {何曜日|なんようび} です か。',
      ],
      'kyou wa nan-…',
      '「{今日|きょう} は {何曜日|なんようび} です か」.',
      W('u6-open'),
    ),
    build(
      'Your friend asks about your mornings. Say: “Breakfast? I don’t eat it.”',
      '{朝|あさ}ご{飯|はん} は {食|た}べません。',
      '「{食|た}べます」 becomes 「{食|た}べません」, with 「は」 for what you don’t do.',
      { extra: ['が', '{飲|の}みません。'], ...W('u7-object') },
    ),
    choose(
      'Read the message. What does Ken often do at night?',
      ['work', 'sleep', 'play video games'],
      '「よく {働|はたら}きます」: he often works.',
      {
        context:
          '{夜|よる} は よく {働|はたら}きます。 {朝|あさ}、 {寝|ね}ます。 {時々|ときどき} ゲーム を します。',
        ...R('u7-smalltalk'),
      },
    ),
    choose(
      'You ask the way. Listen: where is the park?',
      ['left at the corner', 'right at the corner', 'behind the station'],
      'You heard 「{角|かど} を {左|ひだり} です。」',
      {
        audio: '{公園|こうえん} です か。 まっすぐ です。 {角|かど} を {左|ひだり} です。',
        ...L('u8-police'),
      },
    ),
    type(
      'Your friend has no yen left. Ask where the bank is.',
      [
        '{銀行|ぎんこう} は どこ です か。',
        'すみません、 {銀行|ぎんこう} は どこ です か。',
        '{銀行|ぎんこう} は どこ に あります か。',
        'すみません、 {銀行|ぎんこう} は どこ に あります か。',
      ],
      'ginkou wa …',
      '「{銀行|ぎんこう} は どこ です か」.',
      W('u8-places'),
    ),
    build(
      'Say: “I’m going to Kamakura with a friend.”',
      '{友達|ともだち} と {鎌倉|かまくら} に {行|い}きます。',
      '「と」 is with; 「に」 is to.',
      { extra: ['で', 'を'], ...W('u9-how') },
    ),
    choose(
      'Listen. How does she get to university?',
      ['by bus', 'by train', 'by bicycle'],
      'You heard 「バス で {行|い}きます。」',
      { audio: '{大学|だいがく} に バス で {行|い}きます。', ...L('u9-how') },
    ),
    type(
      'Monday morning. Say you watched a film yesterday.',
      [
        '{昨日|きのう} {映画|えいが} を {見|み}ました。',
        '{昨日|きのう}、 {映画|えいが} を {見|み}ました。',
        '{昨日|きのう} は {映画|えいが} を {見|み}ました。',
        '{私|わたし} は {昨日|きのう} {映画|えいが} を {見|み}ました。',
      ],
      'kinou eiga o …',
      '「{昨日|きのう} {映画|えいが} を {見|み}ました」.',
      W('u10-did'),
    ),
    choose(
      'Read his diary. How was the restaurant?',
      ['good but far away', 'good and near', 'not good'],
      '「おいしかった です。 でも、 {遠|とお}かった です。」',
      {
        context:
          '{友達|ともだち} と {魚|さかな} を {食|た}べました。 おいしかった です。 でも、 {遠|とお}かった です。',
        ...R('u10-how'),
      },
    ),
    speak(
      'Tell your friend about yesterday: three things you did, with whom, and how it was.',
      [
        '{昨日|きのう} は {友達|ともだち} と {公園|こうえん} に {行|い}きました。',
        'それから、 {買|か}い{物|もの} を しました。',
        'その{後|あと}、 ラーメン を {食|た}べました。',
        'よかった です。 でも、 {疲|つか}れました。',
      ],
      {
        mission: {
          checks: ['three things I did', 'with whom', 'how it was'],
          twist: 'Ask what your friend did, and react.',
        },
      },
    ),
  ],
};

const cp3: Paper = {
  main: [
    rule(
      'The birthday present',
      `Haru’s birthday is on Saturday, and nobody has a present. Use Units 11 to 15: tastes, clothes, family and a plan. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Haru like best?',
      ['music', 'cooking', 'sport'],
      'You heard 「{音楽|おんがく} が {一番|いちばん} {好|す}き です。」',
      {
        audio:
          '{料理|りょうり} も {好|す}き です。 でも、 {音楽|おんがく} が {一番|いちばん} {好|す}き です。',
        ...L('u11-which'),
      },
    ),
    type(
      'Ask Mia what kind of music Haru likes.',
      [
        'ハルさん は どんな {音楽|おんがく} が {好|す}き です か。',
        'どんな {音楽|おんがく} が {好|す}き です か。',
        'どんな {音楽|おんがく} が {好|す}き？',
      ],
      'Haru-san wa donna …',
      '「ハルさん は どんな {音楽|おんがく} が {好|す}き です か」. Name her: without 「ハルさん は」 you would be asking about Mia.',
      W('u11-like'),
    ),
    choose(
      'Read the shop’s note. What is the shop like?',
      ['small but famous', 'big and cheap', 'new and quiet'],
      '「{小|ちい}さい です。 でも、 とても {有名|ゆうめい} です。」',
      {
        context: 'この {店|みせ} は {小|ちい}さい です。 でも、 とても {有名|ゆうめい} です。',
        ...R('u12-opposites'),
      },
    ),
    build(
      'Say: “It’s a quiet room.”',
      '{静|しず}か な {部屋|へや} です。',
      '「{静|しず}か」 takes 「な」 before a noun.',
      { extra: ['の', 'い'], ...W('u12-two-kinds') },
    ),
    type(
      'The sign above the T-shirts. Type what you read.',
      ['しゃつ', 'シャツ'],
      'shi with a small ya: sha-…',
      '「シャツ」: shirts.',
      { context: 'シャツ', ...R('u13-clothes') },
    ),
    type(
      'The red one is too small. Ask for a slightly bigger one.',
      [
        'もう {少|すこ}し {大|おお}きい の は あります か。',
        'もう {少|すこ}し {大|おお}きい の あります か。',
        'もう {少|すこ}し {大|おお}きい シャツ は あります か。',
        'もう {少|すこ}し {大|おお}きい の を ください。',
        'もう {少|すこ}し {大|おお}きい シャツ を ください。',
        'もう {少|すこ}し {大|おお}きい の を お{願|ねが}いします。',
        'もう {少|すこ}し {大|おお}きい シャツ を お{願|ねが}いします。',
        'すみません、 もう {少|すこ}し {大|おお}きい の は あります か。',
        'もう {少|すこ}し {大|おお}きい の は ありません か。',
        'もう ちょっと {大|おお}きい の は あります か。',
      ],
      'mou sukoshi ookii no …',
      '「もう {少|すこ}し {大|おお}きい の は あります か」.',
      W('u13-more'),
    ),
    choose(
      'Listen. Which one does he take?',
      ['the black one', 'the white one', 'both'],
      'You heard 「{黒|くろ}い の に します。」',
      {
        audio: '{白|しろ}い の も いい です ね。 でも、 {黒|くろ}い の に します。',
        ...L('u13-decide'),
      },
    ),
    choose(
      'Listen. Who lives in Osaka?',
      ['her older brother', 'her younger brother', 'her father'],
      'You heard 「{兄|あに} は {大阪|おおさか} に {住|す}んで います。」',
      {
        audio:
          '{兄|あに} は {大阪|おおさか} に {住|す}んで います。 {弟|おとうと} は {学生|がくせい} です。',
        ...L('u14-photo'),
      },
    ),
    type(
      'Ask Ken when his birthday is.',
      [
        '{誕生日|たんじょうび} は いつ です か。',
        'ケンさん、 {誕生日|たんじょうび} は いつ です か。',
        'ケンさん の {誕生日|たんじょうび} は いつ です か。',
        'お{誕生日|たんじょうび} は いつ です か。',
      ],
      'tanjoubi wa …',
      '「{誕生日|たんじょうび} は いつ です か」.',
      W('u14-birthday'),
    ),
    build(
      'Invite him: “Would you like to see a film together?”',
      '{一緒|いっしょ} に {映画|えいが} を {見|み}ません か。',
      '「〜ません か」 is the kind way to invite.',
      { extra: ['{見|み}ました', 'が'], ...W('u15-invite') },
    ),
    choose(
      'Read his answer. What does it mean?',
      ['He can’t on Friday.', 'He’ll come a bit later on Friday.', 'He likes Fridays.'],
      '「{金曜日|きんようび} は ちょっと…」 is a clear no.',
      { context: '{金曜日|きんようび} は ちょっと…。 {残念|ざんねん} です。', ...R('u15-no') },
    ),
    speak(
      'Call Mia: invite her to a film for Haru’s birthday, suggest a day and a time, and say where you’ll meet.',
      [
        '{土曜日|どようび}、 {暇|ひま} です か。',
        '{一緒|いっしょ} に {映画|えいが} を {見|み}ません か。',
        '{二時|にじ} に {駅|えき} で {会|あ}いましょう。',
      ],
      {
        mission: {
          checks: ['an invitation', 'a day and a time', 'a meeting place'],
          twist: 'She can’t on that day. Say it’s a pity and suggest another.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A visit to the flea market',
      `Sunday, the big market in Koenji, and Ken needs new clothes. Use Units 11 to 15 once more. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Ken like best?',
      ['video games', 'sleeping', 'films'],
      'You heard 「ゲーム が {一番|いちばん} {好|す}き です。」',
      {
        audio:
          '{映画|えいが} も {好|す}き です。 でも、 ゲーム が {一番|いちばん} {好|す}き です。',
        ...L('u11-which'),
      },
    ),
    type(
      'Ask Ken what his hobbies are.',
      [
        '{趣味|しゅみ} は {何|なん} です か。',
        'ケンさん、 {趣味|しゅみ} は {何|なん} です か。',
        'ケンさん の {趣味|しゅみ} は {何|なん} です か。',
        '{趣味|しゅみ} は？',
      ],
      'shumi wa …',
      '「{趣味|しゅみ} は {何|なん} です か」.',
      W('u11-hobby'),
    ),
    choose(
      'Read the note about a café. What is it like?',
      ['old but clean', 'new and expensive', 'big and lively'],
      '「{古|ふる}い です。 でも、 きれい です。」',
      {
        context: 'この カフェ は {古|ふる}い です。 でも、 とても きれい です。',
        ...R('u12-opposites'),
      },
    ),
    build(
      'Say: “It’s a famous shop.”',
      '{有名|ゆうめい} な {店|みせ} です。',
      '「{有名|ゆうめい}」 takes 「な」 before a noun.',
      { extra: ['の', 'い'], ...W('u12-two-kinds') },
    ),
    type(
      'The sign above the trousers. Type what you read.',
      ['ずぼん', 'ズボン'],
      'su with two strokes: zu-…',
      '「ズボン」: trousers.',
      { context: 'ズボン', ...R('u13-clothes') },
    ),
    type(
      'These are too long. Ask for slightly shorter ones.',
      [
        'もう {少|すこ}し {短|みじか}い の は あります か。',
        'もう {少|すこ}し {短|みじか}い の あります か。',
        'もう {少|すこ}し {短|みじか}い ズボン は あります か。',
        'もう {少|すこ}し {短|みじか}い の を ください。',
        'もう {少|すこ}し {短|みじか}い ズボン を ください。',
        'もう {少|すこ}し {短|みじか}い の を お{願|ねが}いします。',
        'もう {少|すこ}し {短|みじか}い ズボン を お{願|ねが}いします。',
        'すみません、 もう {少|すこ}し {短|みじか}い の は あります か。',
        'もう {少|すこ}し {短|みじか}い の は ありません か。',
        'もう ちょっと {短|みじか}い の は あります か。',
      ],
      'mou sukoshi mijikai no …',
      '「もう {少|すこ}し {短|みじか}い の は あります か」.',
      W('u13-more'),
    ),
    choose(
      'Listen. Which one does she take?',
      ['the blue one', 'the red one', 'neither'],
      'You heard 「{青|あお}い の に します。」',
      {
        audio: '{赤|あか}い の は ちょっと {高|たか}い です。 {青|あお}い の に します。',
        ...L('u13-decide'),
      },
    ),
    choose(
      'Listen. Who is a teacher?',
      ['his mother', 'his older sister', 'his father'],
      'You heard 「{母|はは} は {先生|せんせい} です。」',
      {
        audio: '{父|ちち} は {会社員|かいしゃいん} です。 {母|はは} は {先生|せんせい} です。',
        ...L('u14-family'),
      },
    ),
    type(
      'The man at the next stall has a small child with him. Ask how old the child is.',
      [
        '{何歳|なんさい} です か。',
        'お いくつ です か。',
        'お{子|こ}さん は {何歳|なんさい} です か。',
        'お{子|こ}さん は お いくつ です か。',
        'いくつ です か。',
      ],
      'nan-…',
      '「{何歳|なんさい} です か」.',
      W('u14-count'),
    ),
    build(
      'Invite her: “Would you like to eat together?”',
      '{一緒|いっしょ} に ご{飯|はん} を {食|た}べません か。',
      '「〜ません か」 is the kind way to invite.',
      { extra: ['{食|た}べました', 'が'], ...W('u15-invite') },
    ),
    choose(
      'Read her answer. What does it mean?',
      ['She has other plans.', 'She’ll ask her family.', 'She’d love to.'],
      '「{約束|やくそく} が あります」: other plans.',
      {
        context:
          'すみません、 {日曜日|にちようび} は {約束|やくそく} が あります。 また {今度|こんど}。',
        ...R('u15-no'),
      },
    ),
    speak(
      'Call Ken: invite him to something, suggest a day and a time, and say where you’ll meet.',
      [
        '{日曜日|にちようび}、 {暇|ひま} です か。',
        '{一緒|いっしょ} に ラーメン を {食|た}べません か。',
        '{十二時|じゅうにじ} に {駅|えき} で {会|あ}いましょう。',
      ],
      {
        mission: {
          checks: ['an invitation', 'a day and a time', 'a meeting place'],
          twist: 'He says 「ちょっと…」. Understand it, and offer another day.',
        },
      },
    ),
  ],
};

const cp4: Paper = {
  main: [
    rule(
      'Two nights at the inn',
      `A trip with the house, and Ken isn’t feeling well. Use Units 16 to 20: wishes, requests, rules and the body. ${howItWorks}`,
    ),
    choose(
      'Listen. What does she want to do?',
      ['eat something', 'go into the bath', 'sleep'],
      'You heard 「{何|なに} か {食|た}べたい です。」',
      { audio: 'お{腹|なか} が すきました。 {何|なに} か {食|た}べたい です。', ...L('u16-want') },
    ),
    type(
      'Call the inn: you’d like to make a reservation.',
      [
        '{予約|よやく} を お{願|ねが}いします。',
        'すみません、 {予約|よやく} を お{願|ねが}いします。',
        '{予約|よやく} お{願|ねが}いします。',
        '{予約|よやく} したい です。',
        '{予約|よやく} を したい です。',
      ],
      'yoyaku o …',
      '「{予約|よやく} を お{願|ねが}いします」.',
      W('u16-inn'),
    ),
    type(
      'The sign over the door you should use. Type what you read.',
      ['いりぐち', '{入口|いりぐち}'],
      'go in + mouth',
      '「{入口|いりぐち}」: the entrance.',
      { context: '{入口|いりぐち}', ...R('u18-life') },
    ),
    build(
      'It’s cold in the room. Ask: “Please close the window.”',
      '{窓|まど} を {閉|し}めて ください。',
      'The 「て」 form plus 「ください」.',
      { extra: ['が', '{開|あ}けて'], ...W('u17-please') },
    ),
    choose(
      'Read the instructions in the kitchen. What comes first?',
      ['washing the vegetables', 'cutting the vegetables', 'adding water'],
      '「{最初|さいしょ} に {野菜|やさい} を {洗|あら}って ください」.',
      {
        context:
          '{最初|さいしょ} に {野菜|やさい} を {洗|あら}って ください。 {次|つぎ} に {切|き}って ください。 それから {水|みず} を {入|い}れて ください。',
        ...R('u17-recipe'),
      },
    ),
    type(
      'Your phone rings: “What are you doing right now?” Say you’re waiting.',
      [
        '{待|ま}って います。',
        '{今|いま} {待|ま}って います。',
        '{今|いま}、 {待|ま}って います。',
        '{駅|えき} で {待|ま}って います。',
        '{友達|ともだち} を {待|ま}って います。',
      ],
      'matte …',
      '「{待|ま}って います」: right now, still going on.',
      W('u18-now'),
    ),
    choose(
      'Listen. Where is the bag?',
      ['on the train', 'in the room', 'at the station'],
      'You heard 「{電車|でんしゃ} に {忘|わす}れました。」',
      { audio: 'すみません、 かばん を {電車|でんしゃ} に {忘|わす}れました。', ...L('u18-phone') },
    ),
    type(
      'A lovely garden. Ask if you may take a photo.',
      [
        '{写真|しゃしん} を {撮|と}って も いい です か。',
        'すみません、 {写真|しゃしん} を {撮|と}って も いい です か。',
        'ここ で {写真|しゃしん} を {撮|と}って も いい です か。',
        '{写真|しゃしん} {撮|と}って も いい です か。',
        '{撮|と}って も いい です か。',
        'ここ で {撮|と}って も いい です か。',
      ],
      'shashin o totte …',
      '「{写真|しゃしん} を {撮|と}って も いい です か」.',
      W('u19-may'),
    ),
    choose(
      'Read the sign by the pond. What mustn’t you do?',
      ['go in', 'touch', 'take photos'],
      '「{入|はい}らない で ください」: please don’t go in.',
      { context: '{入|はい}らない で ください。', ...R('u19-mustnt') },
    ),
    choose(
      'Listen. What’s wrong with Ken?',
      ['He has a headache.', 'His stomach hurts.', 'His tooth hurts.'],
      'You heard 「{頭|あたま} が {痛|いた}い です。」',
      { audio: 'すみません… {頭|あたま} が {痛|いた}い です。', ...L('u20-hurts') },
    ),
    build(
      'Tell the doctor: “He has had a fever since yesterday.”',
      '{昨日|きのう} から {熱|ねつ} が あります。',
      '「{昨日|きのう} から」, then the fever with 「が」.',
      { extra: ['まで', 'を'], ...W('u20-doctor') },
    ),
    speak(
      'At the pharmacy for Ken: say what’s wrong, since when, ask for medicine and ask when to take it.',
      [
        '{友達|ともだち} は {昨日|きのう} から {熱|ねつ} が あります。',
        '{風邪|かぜ} の {薬|くすり} は あります か。',
        'いつ {飲|の}みます か。',
      ],
      {
        mission: {
          checks: ['what’s wrong', 'since when', 'a question about the medicine'],
          twist: 'The answer comes too fast. Ask them to write it down.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'House-sitting',
      `Tanaka-san is away, and you look after the house, the cat and a sick Mia. Use Units 16 to 20 again. ${howItWorks}`,
    ),
    choose(
      'Listen. What does he want to do?',
      ['drink something', 'go home', 'go to the sea'],
      'You heard 「{何|なに} か {飲|の}みたい です。」',
      { audio: '{喉|のど} が かわきました。 {何|なに} か {飲|の}みたい です。', ...L('u16-want') },
    ),
    type(
      'You are leaving the inn. At the door, say you want to come again next year.',
      [
        '{来年|らいねん} も {来|き}たい です。',
        '{来年|らいねん} また {来|き}たい です。',
        '{来年|らいねん} も また {来|き}たい です。',
        '{来年|らいねん} もう {一度|いちど} {来|き}たい です。',
        '{来年|らいねん} {来|き}たい です。',
      ],
      'rainen mata …',
      '「{来年|らいねん} また {来|き}たい です」.',
      W('u16-postcard'),
    ),
    type(
      'The sign that gets you out of the station. Type what you read.',
      ['でぐち', '{出口|でぐち}'],
      'come out + mouth',
      '「{出口|でぐち}」: the exit.',
      { context: '{出口|でぐち}', ...R('u18-life') },
    ),
    build(
      'It’s dark. Ask: “Please turn on the light.”',
      '{電気|でんき} を つけて ください。',
      'The 「て」 form plus 「ください」.',
      { extra: ['が', '{消|け}して'], ...W('u17-rules') },
    ),
    choose(
      'Read Tanaka-san’s note. What comes first?',
      ['feeding Mochi', 'opening the window', 'washing up'],
      '「{最初|さいしょ} に モチ に ご{飯|はん} を あげて ください」.',
      {
        context:
          '{最初|さいしょ} に モチ に ご{飯|はん} を あげて ください。 {次|つぎ} に {窓|まど} を {開|あ}けて ください。',
        ...R('u17-rules'),
      },
    ),
    type(
      'Haru calls: “What are you doing right now?” Say you’re studying.',
      [
        '{勉強|べんきょう} して います。',
        '{今|いま} {勉強|べんきょう} して います。',
        '{今|いま}、 {勉強|べんきょう} して います。',
        '{日本語|にほんご} を {勉強|べんきょう} して います。',
        '{今|いま}、 {日本語|にほんご} を {勉強|べんきょう} して います。',
        '{勉強|べんきょう} を して います。',
        '{日本語|にほんご} の {勉強|べんきょう} を して います。',
        '{今|いま} {日本語|にほんご} の {勉強|べんきょう} を して います。',
      ],
      'benkyou shi-…',
      '「{勉強|べんきょう} して います」: right now, still going on.',
      W('u18-now'),
    ),
    choose(
      'Listen. Where does her sister live?',
      ['in Kyoto', 'in Tokyo', 'in Osaka'],
      'You heard 「{京都|きょうと} に {住|す}んで います。」',
      {
        audio:
          '{姉|あね} は {京都|きょうと} に {住|す}んで います。 {大学|だいがく} で {働|はたら}いて います。',
        ...L('u18-life'),
      },
    ),
    type(
      'The only free chair is next to someone. Ask if you may sit down.',
      [
        '{座|すわ}って も いい です か。',
        'すみません、 {座|すわ}って も いい です か。',
        'ここ に {座|すわ}って も いい です か。',
        'すみません、 ここ に {座|すわ}って も いい です か。',
        'ここ、 {座|すわ}って も いい です か。',
      ],
      'suwatte …',
      '「{座|すわ}って も いい です か」.',
      W('u19-may'),
    ),
    choose(
      'Read the note on the cake. What mustn’t you do?',
      ['touch it', 'photograph it', 'cut it'],
      '「{触|さわ}らない で ください」: please don’t touch.',
      { context: '{触|さわ}らない で ください。', ...R('u19-mustnt') },
    ),
    choose(
      'Listen. What’s wrong with Mia?',
      ['She has a sore throat.', 'She has toothache.', 'She has a headache.'],
      'You heard 「{喉|のど} が {痛|いた}い です。」',
      { audio: 'すみません… {喉|のど} が {痛|いた}い です。', ...L('u20-hurts') },
    ),
    build(
      'Read the packet aloud: “Take it three times a day.”',
      '{一日|いちにち} {三回|さんかい} {飲|の}んで ください。',
      'Medicine is drunk in Japanese: 「{飲|の}みます」.',
      { extra: ['{食|た}べて', 'を'], ...W('u20-pharmacy') },
    ),
    speak(
      'Call Mia’s boss: say who you are, what’s wrong with her, since when, and that she’s staying home today.',
      [
        'もしもし、 サム です。',
        'ミアさん は {昨日|きのう} から {熱|ねつ} が あります。',
        '{今日|きょう} は {休|やす}みます。 すみません。',
      ],
      {
        mission: {
          checks: ['who I am', 'what’s wrong and since when', 'that she stays home'],
          twist: 'The boss says 「お{大事|だいじ}に」. Say thank you and end the call politely.',
        },
      },
    ),
  ],
};

const testOne: Paper = {
  main: [
    rule(
      'The test, part one',
      'This follows the easiest official test, the JLPT N5: words, grammar, a short text, then listening. The real one takes about an hour and a half and asks its questions in Japanese and only for ticks. Here the questions are in English, and you also build and type. Aim for 80 per cent.',
    ),
    type(
      'How is it read? Type the sound.',
      ['でんしゃ', '{電車|でんしゃ}'],
      'electricity + car',
      '「{電車|でんしゃ}」: a train.',
      { context: '{電車|でんしゃ}', ...R('u18-now') },
    ),
    type(
      'How is it read? Type the sound.',
      ['せんせい', '{先生|せんせい}'],
      'before + life',
      '「{先生|せんせい}」: a teacher, a doctor.',
      { context: '{先生|せんせい}', ...R('u20-doctor') },
    ),
    choose(
      'Which word fits? 「{毎日|まいにち} コーヒー を ___。」',
      ['{飲|の}みます', '{食|た}べます', '{聞|き}きます'],
      'Coffee is drunk.',
      R('u7-object'),
    ),
    choose(
      'Which one fits? 「{駅|えき} ___ {友達|ともだち} を {待|ま}って います。」',
      ['で', 'に', 'を'],
      'What you do somewhere takes 「で」.',
      R('u15-meet'),
    ),
    choose(
      'Which one fits? 「この {部屋|へや} は ___ です。」',
      ['{静|しず}か', '{静|しず}か な', '{静|しず}かい'],
      'Before 「です」 there is no 「な」.',
      R('u12-two-kinds'),
    ),
    build(
      'Put it in order: “I went to Kyoto with my family last week.”',
      '{先週|せんしゅう} {家族|かぞく} と {京都|きょうと} に {行|い}きました。',
      'When, with whom, where to, then the verb.',
      { extra: ['で', '{行|い}きます。'], ...W('u10-did') },
    ),
    build(
      'Put it in order: “You mustn’t take photos here.”',
      'ここ で {写真|しゃしん} を {撮|と}って は いけません。',
      'The 「て」 form plus 「は いけません」.',
      { extra: ['も', 'いい です。'], ...W('u19-house') },
    ),
    choose(
      'Read. What does Yuki ask Sam to bring?',
      ['drinks', 'food', 'a camera'],
      '「{飲|の}み{物|もの} を お{願|ねが}いします」.',
      {
        context:
          'サムさん、 {土曜日|どようび} の ライブ は {五時|ごじ} から です。 {私|わたし} は {食|た}べ{物|もの} を {買|か}います。 サムさん は {飲|の}み{物|もの} を お{願|ねが}いします。 ユキ',
        ...R('u15-lets'),
      },
    ),
    choose(
      'Read Ken’s note. When will he be back?',
      ['at eight', 'at four', 'tomorrow'],
      '「{八時|はちじ} に {帰|かえ}ります」.',
      {
        context:
          '{四時|よじ} に {銀行|ぎんこう} に {行|い}きます。 それから、 {買|か}い{物|もの} を します。 {八時|はちじ} に {帰|かえ}ります。 ケン',
        ...R('u23-move'),
      },
    ),
    choose(
      'Listen to the announcement. What’s the problem?',
      ['The train is delayed.', 'The train is full.', 'The station is closed.'],
      'You heard 「{電車|でんしゃ} が {遅|おく}れて います。」',
      {
        audio:
          '{申|もう}し{訳|わけ} ありません。 {電車|でんしゃ} が {十五分|じゅうごふん} {遅|おく}れて います。',
        ...L('u23-late'),
      },
    ),
    choose(
      'Listen. When does she want to meet?',
      ['Friday at seven', 'Thursday at seven', 'Friday at six'],
      'You heard 「{金曜日|きんようび} の {七時|しちじ}」.',
      {
        audio:
          '{木曜日|もくようび} は {都合|つごう} が {悪|わる}い です。 {金曜日|きんようび} の {七時|しちじ} は どう です か。',
        ...L('u23-move'),
      },
    ),
    type(
      'Listen and write the price in digits.',
      ['1280'],
      'one thousand…',
      '「{千|せん}{二百|にひゃく}{八|はち}{十|じゅう}{円|えん}」: 1,280 yen.',
      {
        audio: '{全部|ぜんぶ} で {千|せん}{二百|にひゃく}{八|はち}{十|じゅう}{円|えん} です。',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    choose(
      'Listen. What does the doctor say?',
      ['Take the medicine after meals.', 'Take the medicine before meals.', 'Don’t eat today.'],
      'You heard 「ご{飯|はん} の {後|あと} に」.',
      {
        audio:
          'この {薬|くすり} は {一日|いちにち} {二回|にかい}、 ご{飯|はん} の {後|あと} に {飲|の}んで ください。',
        ...L('u20-pharmacy'),
      },
    ),
  ],
  retake: [
    rule(
      'The test, second paper',
      'New questions in the same order: words, grammar, two short texts, listening. Listen twice if you need to; in the real test you hear everything once.',
    ),
    type(
      'How is it read? Type the sound.',
      ['がっこう', '{学校|がっこう}'],
      'learning + a school building',
      '「{学校|がっこう}」: a school.',
      { context: '{学校|がっこう}', ...R('u21-can') },
    ),
    type(
      'How is it read? Type the sound.',
      ['ひだり', '{左|ひだり}'],
      'the hand with the ruler: hi-…',
      '「{左|ひだり}」: left.',
      { context: '{左|ひだり}', ...R('u19-may') },
    ),
    choose(
      'Which word fits? 「{毎日|まいにち} {音楽|おんがく} を ___。」',
      ['{聞|き}きます', '{読|よ}みます', '{飲|の}みます'],
      'Music is listened to.',
      R('u7-smalltalk'),
    ),
    choose(
      'You go to work by bus. Which one fits? 「バス ___ {会社|かいしゃ} に {行|い}きます。」',
      ['で', 'に', 'が'],
      'The way you travel takes 「で」.',
      R('u9-how'),
    ),
    choose(
      'Which one fits? 「ここ は ___ {店|みせ} です。」',
      ['{有名|ゆうめい} な', '{有名|ゆうめい}', '{有名|ゆうめい}い'],
      'Before a noun: 「{有名|ゆうめい} な」.',
      R('u12-two-kinds'),
    ),
    build(
      'Put it in order: “I ate sushi with a friend yesterday.”',
      '{昨日|きのう} {友達|ともだち} と すし を {食|た}べました。',
      'When, with whom, what, then the verb.',
      { extra: ['に', '{食|た}べます。'], ...W('u10-did') },
    ),
    build(
      'Put it in order: “May I open the window?”',
      '{窓|まど} を {開|あ}けて も いい です か。',
      'The 「て」 form plus 「も いい です か」.',
      { extra: ['は', 'いけません。'], ...W('u19-may') },
    ),
    choose(
      'Read. What does Mia ask Ken to do?',
      ['buy eggs', 'make breakfast', 'call Haru'],
      '「{卵|たまご} を {買|か}って きて ください」: please go and get eggs.',
      {
        context:
          'ケンさん、 {明日|あした} ケーキ を {作|つく}ります。 {仕事|しごと} の {後|あと}、 {卵|たまご} を {買|か}って きて ください。 ミア',
        ...R('u17-please'),
      },
    ),
    choose(
      'Read. Where is Haru now?',
      ['in Shinjuku', 'at home', 'at the doctor’s'],
      '「{今|いま} {新宿|しんじゅく} で」: now, in Shinjuku.',
      {
        context:
          '{今|いま} {新宿|しんじゅく} で ギター を {弾|ひ}いて います。 {十時|じゅうじ} に {帰|かえ}ります。 ハル',
        ...R('u18-now'),
      },
    ),
    choose(
      'Listen to the announcement. What’s the next stop?',
      ['Shibuya', 'Shinjuku', 'Koenji'],
      'You heard 「{次|つぎ} は {渋谷|しぶや}」.',
      {
        audio:
          '{次|つぎ} は {渋谷|しぶや}、 {渋谷|しぶや} です。 お{出口|でぐち} は {右側|みぎがわ} です。',
        ...L('u9-station'),
      },
    ),
    choose(
      'Listen. Where does he want to meet?',
      ['in front of the bank', 'in front of the station', 'at the café'],
      'You heard 「{銀行|ぎんこう} の {前|まえ}」.',
      {
        audio:
          '{駅|えき} は {人|ひと} が たくさん います から、 {銀行|ぎんこう} の {前|まえ} で {会|あ}いましょう。',
        ...L('u15-meet'),
      },
    ),
    type(
      'Listen and write the price in digits.',
      ['3500'],
      'three thousand…',
      '「{三千|さんぜん}{五百|ごひゃく}{円|えん}」: 3,500 yen.',
      {
        audio: '{全部|ぜんぶ} で {三千|さんぜん}{五百|ごひゃく}{円|えん} です。',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    choose(
      'Listen. What does the landlady say?',
      ['Please be quiet at night.', 'Please lock the door.', 'Please close the window.'],
      'You heard 「{夜|よる} は {静|しず}か に して ください。」',
      {
        audio: '{夜|よる} は {静|しず}か に して ください。 お{願|ねが}いします。',
        ...L('u17-rules'),
      },
    ),
  ],
};

const testTwo: Paper = {
  main: [
    rule(
      'The test, part two',
      'The official test never asks you to speak. We do: a person is waiting on the other side. A few messages first, then the conversation.',
    ),
    type(
      'Your friend writes: 「{今夜|こんや}、 ラーメン {食|た}べる？」 Answer like a friend: yes, you’ll eat.',
      [
        'うん、 {食|た}べる！',
        'うん！',
        'うん、 {食|た}べる よ。',
        '{食|た}べる よ。',
        '{食|た}べたい！',
        'うん、 {食|た}べる。',
        '{食|た}べる！',
        '{食|た}べる。',
        'うん、 {行|い}く！',
        '{行|い}く！',
        'うん、 {食|た}べたい！',
        'いい よ！',
        'いい ね！',
      ],
      'un, ta-…',
      '「うん、 {食|た}べる！」 No 「です」, no 「ます」.',
      W('u22-friends'),
    ),
    type(
      'You’re on the bus and late. Write to your teacher that you’ll be ten minutes late.',
      [
        'すみません、 {十分|じゅっぷん} {遅|おく}れます。',
        '{十分|じゅっぷん} {遅|おく}れます。',
        '{十分|じゅっぷん} {遅|おく}れます。 すみません。',
        '{先生|せんせい}、 すみません、 {十分|じゅっぷん} {遅|おく}れます。',
        '{先生|せんせい}、 {十分|じゅっぷん} {遅|おく}れます。',
        '{申|もう}し{訳|わけ} ありません。 {十分|じゅっぷん} {遅|おく}れます。',
      ],
      'sumimasen, juppun …',
      '「すみません、 {十分|じゅっぷん} {遅|おく}れます」.',
      W('u23-late'),
    ),
    build(
      'Write to a new friend: “I can read a little Japanese.”',
      '{日本語|にほんご} を {少|すこ}し {読|よ}む こと が できます。',
      'The dictionary form plus 「こと が できます」.',
      { extra: ['{読|よ}みます', 'は'], ...W('u21-koto') },
    ),
    type(
      'Someone asks you: 「どうして {日本語|にほんご} を {勉強|べんきょう} して います か。」 Answer: because you like Japanese films.',
      [
        '{日本|にほん} の {映画|えいが} が {好|す}き です から。',
        '{日本|にほん} の {映画|えいが} が {好|す}き だ から。',
        '{私|わたし} は {日本|にほん} の {映画|えいが} が {好|す}き です から。',
        '{日本|にほん} の {映画|えいが} が {大好|だいす}き です から。',
        '{日本|にほん} の {映画|えいが} が {好|す}き です。',
        '{日本|にほん} の {映画|えいが} が {好|す}き です から、 {日本語|にほんご} を {勉強|べんきょう} して います。',
        '{日本|にほん} の {映画|えいが} が {大好|だいす}き です。',
      ],
      'nihon no eiga ga …',
      'The reason ends in 「から」.',
      W('u21-interview'),
    ),
    choose(
      'Listen. How does the conversation partner want you to answer?',
      ['say what you did at the weekend', 'say what you’ll do at the weekend', 'say what you like'],
      'You heard 「{週末|しゅうまつ}、 {何|なに} を しました か。」',
      { audio: '{週末|しゅうまつ}、 {何|なに} を しました か。', ...L('u10-did') },
    ),
    choose(
      'Listen. What does she think of Tokyo?',
      ['fun, but expensive', 'cheap, but too big', 'too lively'],
      'You heard 「{楽|たの}しい です けど、 {高|たか}い と {思|おも}います。」',
      {
        audio: '{東京|とうきょう} は {楽|たの}しい です けど、 {高|たか}い と {思|おも}います。',
        ...L('u24-think'),
      },
    ),
    speak(
      'First minute: introduce yourself. Name, country, where you live, what you do, what you like.',
      [
        'はじめまして。 サム です。 カナダ から {来|き}ました。',
        '{今|いま} {高円寺|こうえんじ} に {住|す}んで います。 {日本語|にほんご} を {勉強|べんきょう} して います。',
        '{趣味|しゅみ} は {料理|りょうり} です。 よろしく お{願|ねが}いします。',
      ],
    ),
    speak('Second minute: tell what you did last weekend, and how it was.', [
      '{土曜日|どようび} に {友達|ともだち} と {山|やま} に {行|い}きました。',
      '{天気|てんき} が よかった です。 {写真|しゃしん} を たくさん {撮|と}りました。',
      'すごく {疲|つか}れました けど、 {楽|たの}しかった です。',
    ]),
    speak(
      'Third minute: ask. Three questions to someone you’ve just met, with a reaction after each answer.',
      [
        'お{国|くに} は どちら です か。',
        'へえ、 そう です か。 {趣味|しゅみ} は {何|なん} です か。',
        '{私|わたし} も {好|す}き です！ よく ここ に {来|き}ます か。',
      ],
    ),
    speak(
      'Last two minutes: invite your partner, agree on a day, time and place, and say goodbye.',
      [
        '{日曜日|にちようび}、 {一緒|いっしょ} に お{茶|ちゃ} を {飲|の}みません か。',
        '{二時|にじ} に {駅|えき} の {前|まえ} で {会|あ}いましょう。',
        '{楽|たの}しみ です。 じゃあ、 また {日曜日|にちようび}！',
      ],
      {
        mission: {
          checks: [
            'I spoke for about five minutes in all.',
            'I used no English.',
            'I asked as much as I answered.',
          ],
          twist:
            'Now the real thing: call Taisho or Haru in the app, or talk to a Japanese person this week.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'Talking, second paper',
      'New messages and another person. The same order: write, listen, then talk for five minutes.',
    ),
    type(
      'Your friend writes: 「{昨日|きのう} {何|なに} した？」 Answer like a friend: you watched a film.',
      [
        '{映画|えいが} {見|み}た。',
        '{映画|えいが} を {見|み}た。',
        '{映画|えいが} {見|み}た よ。',
        '{映画|えいが} を {見|み}た よ。',
        '{映画|えいが} {見|み}た！',
        '{昨日|きのう} {映画|えいが} {見|み}た。',
        '{昨日|きのう} {映画|えいが} を {見|み}た。',
      ],
      'eiga …',
      '「{映画|えいが} {見|み}た よ」. Friends leave out the 「を」.',
      W('u22-forms'),
    ),
    type(
      'Your appointment is tomorrow at two, but it doesn’t suit you. Ask if you may change the time.',
      [
        '{時間|じかん} を {変|か}えて も いい です か。',
        'すみません、 {時間|じかん} を {変|か}えて も いい です か。',
        '{予約|よやく} の {時間|じかん} を {変|か}えて も いい です か。',
        '{予約|よやく} を {変|か}えて も いい です か。',
        '{明日|あした} は {都合|つごう} が {悪|わる}い です。 {時間|じかん} を {変|か}えて も いい です か。',
        '{明日|あした} の {予約|よやく} の {時間|じかん} を {変|か}えて も いい です か。',
        '{明日|あした} の {予約|よやく} を {変|か}えて も いい です か。',
      ],
      'jikan o …',
      '「{時間|じかん} を {変|か}えて も いい です か」.',
      W('u23-move'),
    ),
    build(
      'Write to a new friend: “I can play the guitar a little.”',
      'ギター を {少|すこ}し {弾|ひ}く こと が できます。',
      'The dictionary form plus 「こと が できます」.',
      { extra: ['{弾|ひ}きます', 'は'], ...W('u21-koto') },
    ),
    type(
      'Someone asks you: 「どうして {日本|にほん} に {来|き}ました か。」 Answer: because you like Japanese music.',
      [
        '{日本|にほん} の {音楽|おんがく} が {好|す}き です から。',
        '{日本|にほん} の {音楽|おんがく} が {好|す}き だ から。',
        '{私|わたし} は {日本|にほん} の {音楽|おんがく} が {好|す}き です から。',
        '{日本|にほん} の {音楽|おんがく} が {大好|だいす}き です から。',
        '{日本|にほん} の {音楽|おんがく} が {好|す}き です。',
        '{日本|にほん} の {音楽|おんがく} が {好|す}き です から、 {日本|にほん} に {来|き}ました。',
        '{日本|にほん} の {音楽|おんがく} が {大好|だいす}き です。',
      ],
      'nihon no ongaku ga …',
      'The reason ends in 「から」.',
      W('u24-story'),
    ),
    choose(
      'Listen. What does your partner want to know?',
      ['what you want to do from now on', 'what you did in Japan', 'what you’re doing now'],
      'You heard 「これから {何|なに} を したい です か。」',
      { audio: 'これから {何|なに} を したい です か。', ...L('u24-story') },
    ),
    choose(
      'Listen. What does he think of Japanese?',
      ['difficult, but interesting', 'easy, but boring', 'difficult and boring'],
      'You heard 「{難|むずか}しい です けど、 {面白|おもしろ}い と {思|おも}います。」',
      {
        audio:
          '{日本語|にほんご} は {難|むずか}しい です けど、 {面白|おもしろ}い と {思|おも}います。',
        ...L('u24-think'),
      },
    ),
    speak(
      'First minute: introduce yourself. Name, country, where you live, what you do, what you like.',
      [
        'はじめまして。 サム と {申|もう}します。',
        'カナダ から {来|き}ました。 {会社|かいしゃ} で {働|はたら}いて います。',
        '{映画|えいが} と {音楽|おんがく} が {好|す}き です。 よろしく お{願|ねが}いします。',
      ],
    ),
    speak('Second minute: tell what you can do, what you can’t, and what you want to learn.', [
      '{料理|りょうり} が できます。 {運転|うんてん} は できません。',
      '{漢字|かんじ} を {少|すこ}し {読|よ}む こと が できます。',
      'もっと {日本語|にほんご} を {話|はな}したい です。',
    ]),
    speak(
      'Third minute: you’re at a counter next to a stranger. Three questions, with a reaction after each answer.',
      [
        'ここ、 {空|あ}いて います か。',
        '{何|なに} が おいしい です か。',
        'へえ、 そう です か。 よく ここ に {来|き}ます か。',
      ],
    ),
    speak(
      'Last two minutes: suggest something, hear a polite no, suggest another day, and say goodbye.',
      [
        '{土曜日|どようび}、 {一緒|いっしょ} に {映画|えいが} を {見|み}ません か。',
        'そう です か。 {残念|ざんねん} です。 {日曜日|にちようび} は どう です か。',
        'じゃあ、 {日曜日|にちようび} の {三時|さんじ} に。 {楽|たの}しみ です！',
      ],
      {
        mission: {
          checks: [
            'I spoke for about five minutes in all.',
            'I used no English.',
            'I asked as much as I answered.',
          ],
          twist:
            'Now the real thing: call Taisho or Haru in the app, or talk to a Japanese person this week.',
        },
      },
    ),
  ],
};

const checkpoint = (number: number, after: number, title: string, canDo: string, steps: Paper) =>
  defineUnit(
    'JA',
    'A1',
    {
      id: `ja-a1-cp${number}`,
      number: after,
      checkpoint: number,
      title,
      canDo,
      icon: 'flag-checkered',
    },
    [
      {
        id: `ja-a1-cp${number}`,
        session: 'Mixed practice',
        title: `Checkpoint ${number}: ${title}`,
        outcome:
          'See how reading, listening, writing and speaking are going, and what to practise next.',
        minutes: 8,
        steps: steps.main,
        retakeSteps: steps.retake,
      },
    ],
  );

export const japaneseA1Checkpoint1 = checkpoint(
  1,
  5,
  'The new neighbour',
  'Use Units 1 to 5 together with a person you have not met before.',
  cp1,
);
export const japaneseA1Checkpoint2 = checkpoint(
  2,
  10,
  'A guest in Tokyo',
  'Use Units 6 to 10 to find the time, the place and the train, and tell how it was.',
  cp2,
);
export const japaneseA1Checkpoint3 = checkpoint(
  3,
  15,
  'A present for Haru',
  'Use Units 11 to 15 to choose, compare and invite.',
  cp3,
);
export const japaneseA1Checkpoint4 = checkpoint(
  4,
  20,
  'Two nights away',
  'Use Units 16 to 20 to ask, follow rules and help someone who is ill.',
  cp4,
);

export const japaneseA1PracticeTest = defineUnit(
  'JA',
  'A1',
  {
    id: 'ja-a1-cp5',
    number: 24,
    checkpoint: 5,
    title: 'The big test',
    canDo:
      'Work through a test in the style of the JLPT N5, then talk for five minutes. Do it again for a second paper.',
    icon: 'certificate-outline',
  },
  [
    {
      id: 'ja-a1-cp5-reading-listening',
      session: 'Reading and listening',
      title: 'Words, grammar, reading, listening',
      outcome: 'Find out whether you are ready for the written test.',
      minutes: 12,
      steps: testOne.main,
      retakeSteps: testOne.retake,
    },
    {
      id: 'ja-a1-cp5-talking',
      session: 'Writing and talking',
      title: 'Five minutes in Japanese',
      outcome: 'Write three messages and hold a whole conversation.',
      minutes: 12,
      steps: testTwo.main,
      retakeSteps: testTwo.retake,
    },
  ],
);
