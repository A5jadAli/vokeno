import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 11 to 13: likes, describing things, and buying clothes. Katakana goes on,
// one or two characters a session, always from a word on a real sign.

export const japaneseA1Units11to13 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u11',
      number: 11,
      icon: 'heart-outline',
      title: 'Suki!',
      canDo: 'Say what you like, what you’re good at and what your hobbies are.',
    },
    [
      {
        id: 'ja-a1-u11-like',
        session: 'Words',
        title: 'I love this song',
        outcome: 'Say what you like and love.',
        minutes: 6,
        steps: [
          scene('One speaker, three tastes', 'Saturday cleaning. The music is a problem.', [
            says('Haru', 'この {歌|うた} が {大好|だいす}き です！', 'I love this song!', {
              real: 'この {歌|うた} {大好|だいす}き！',
              realMeaning: 'Love this song!',
            }),
            says('Ken', '{私|わたし} は ジャズ が {好|す}き です。', 'I like jazz.', {
              real: 'おれ は ジャズ が いい な。',
              realMeaning: 'I’d rather have jazz.',
            }),
            says(
              'Haru',
              'たなかさん は どんな {音楽|おんがく} が {好|す}き です か。',
              'What kind of music do you like, Tanaka-san?',
            ),
            says('Tanaka-san', 'ロック が {好|す}き です。', 'I like rock.'),
            says('Ken', 'えっ、 {本当|ほんとう} です か。', 'What, really?'),
            says(
              'Tanaka-san',
              '{昔|むかし} は ギター を {弾|ひ}いて いました よ。',
              'I used to play the guitar, you know.',
            ),
          ]),
          teach(
            'What you love',
            [
              '{好|す}き です。',
              'I like it.',
              'The moment says what you like. If there is nothing else in sight, it may be them.',
            ],
            ['{大好|だいす}き です。', 'I love it.'],
            ['{歌|うた}', 'song'],
            ['スポーツ', 'sport'],
            ['{動物|どうぶつ}', 'animals'],
            [
              'どんな {音楽|おんがく} が {好|す}き です か。',
              'What kind of music do you like?',
              '「どんな」: what kind of.',
            ],
            [
              'ギター を {弾|ひ}きます',
              'play the guitar',
              '「{弾|ひ}きます」 is only for strings and keys.',
            ],
          ),
          rule(
            'が {好|す}き です',
            'In English you like something. In Japanese something is likeable to you, so it takes 「が」, not 「を」.',
            {
              examples: [
                '{猫|ねこ} が {好|す}き です。',
                '{日本|にほん} の {映画|えいが} が {好|す}き です。',
              ],
            },
          ),
          build(
            'Say: “I like animals.”',
            '{動物|どうぶつ} が {好|す}き です。',
            'The thing, 「が」, 「{好|す}き です」.',
            { extra: ['を', '{食|た}べます。'] },
          ),
          type(
            'Say you love ramen.',
            [
              'ラーメン が {大好|だいす}き です。',
              '{私|わたし} は ラーメン が {大好|だいす}き です。',
              'ラーメン {大好|だいす}き です。',
              'ラーメン が {大好|だいす}き！',
              'ラーメン {大好|だいす}き！',
            ],
            'raamen ga dai…',
            '「ラーメン が {大好|だいす}き です」. Try it on Taisho.',
          ),
          choose(
            'Listen. What does she like?',
            ['Japanese films', 'Japanese music', 'French films'],
            'You heard 「{日本|にほん} の {映画|えいが} が {好|す}き です。」',
            { audio: '{日本|にほん} の {映画|えいが} が {好|す}き です。' },
          ),
          choose(
            'You want to know what kind of films Yuki likes. How do you start?',
            [
              'どんな {映画|えいが}',
              '{誰|だれ} の {映画|えいが}',
              '{何時|なんじ} の {映画|えいが}',
            ],
            '「どんな」 before the thing: what kind of.',
          ),
          kana(
            'Read “guitar”',
            [
              'キ',
              'ki',
              '「き」 without the curve: the same old KEY. With two lines: 「ギ」, gi.',
              'ギター',
              'guitar',
            ],
            ['テ', 'te', 'A TElephone pole. With two lines: 「デ」, de.', 'テレビ', 'television'],
          ),
          type(
            'A shop window full of strings. Type what you read.',
            ['ギター'],
            'gi-ta, and hold.',
            '「ギター」. Haru lives in there.',
            { context: 'ギター' },
          ),
          speak('Say one thing you like, one you love, and ask your friend about music.', [
            'スポーツ が {好|す}き です。',
            '{猫|ねこ} が {大好|だいす}き です。',
            'どんな {音楽|おんがく} が {好|す}き です か。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u11-good',
        session: 'Grammar',
        title: 'Good at it, bad at it',
        outcome: 'Praise others, and be modest about yourself.',
        minutes: 6,
        steps: [
          scene('Karaoke', 'A small room, two microphones, no mercy.', [
            says(
              'Mia',
              'ハルさん は {歌|うた} が {上手|じょうず} です ね！',
              'Haru, you’re such a good singer!',
              { real: 'ハルさん、 {歌|うた} うまい！', realMeaning: 'Haru, you can sing!' },
            ),
            says(
              'Haru',
              'いえいえ、 まだまだ です。 {次|つぎ} は ケンさん！',
              'No, no, not at all. Ken’s next!',
            ),
            says('Ken', '{私|わたし} は {歌|うた} が {下手|へた} です。', 'I’m a bad singer.', {
              real: 'おれ、 {下手|へた} だ から。',
              realMeaning: 'I can’t sing.',
            }),
            says('Sam', '{大丈夫|だいじょうぶ} です よ！', 'It’s fine!'),
            says('Ken', 'ララー、 ラララー♪', 'La la, la la la…'),
            says('Mia', '…{本当|ほんとう} です ね。', '…He was right.'),
          ]),
          rule(
            'が {上手|じょうず}, が {下手|へた}',
            '「{上手|じょうず}」 good at, 「{下手|へた}」 bad at: again with 「が」. Praise others with 「{上手|じょうず}」. About yourself it sounds like showing off; say what you like instead: 「{好|す}き です」.',
            {
              examples: [
                'ミアさん は {料理|りょうり} が {上手|じょうず} です。',
                '{私|わたし} は {歌|うた} が {下手|へた} です。',
              ],
            },
          ),
          rule(
            'Not: 「じゃ ない です」',
            'These words are made “not” like nouns: 「{好|す}き じゃ ない です」. Softer: 「あまり {好|す}き じゃ ない です」, I don’t like it much.',
            {
              examples: ['お{酒|さけ} は あまり {好|す}き じゃ ない です。'],
            },
          ),
          teach(
            'How good',
            ['{上手|じょうず} です ね。', 'You’re good at that!'],
            ['{下手|へた}', 'bad at'],
            ['あまり', 'not very (with “not”)'],
            ['{料理|りょうり}', 'cooking, dish'],
            ['お{酒|さけ}', 'alcohol; sake'],
            ['いえいえ', 'no, no (modest)'],
          ),
          build(
            'Say: “Mia is good at cooking.”',
            'ミアさん は {料理|りょうり} が {上手|じょうず} です。',
            'Mia 「は」, cooking 「が」.',
            { extra: ['を', '{下手|へた}'] },
          ),
          type(
            'Say that you don’t like coffee very much.',
            [
              'コーヒー は あまり {好|す}き じゃ ない です。',
              'コーヒー が あまり {好|す}き じゃ ない です。',
              '{私|わたし} は コーヒー が あまり {好|す}き じゃ ない です。',
              '{私|わたし} は コーヒー は あまり {好|す}き じゃ ない です。',
              'コーヒー は あまり {好|す}き じゃ ありません。',
              'コーヒー が あまり {好|す}き じゃ ありません。',
              'あまり コーヒー が {好|す}き じゃ ない です。',
            ],
            'koohii wa amari …',
            '「あまり」 always comes with a “not”.',
          ),
          choose(
            'Someone says 「{日本語|にほんご} が {上手|じょうず} です ね」 to you. The modest answer?',
            [
              'いえいえ、 まだまだ です。',
              'はい、 {上手|じょうず} です。',
              'いいえ、 {食|た}べません。',
            ],
            'You know this one from Unit 2. It never fails.',
          ),
          choose(
            'Listen. What about Ken?',
            ['He doesn’t like sport much.', 'He loves sport.', 'He’s good at sport.'],
            'You heard 「ケンさん は スポーツ が あまり {好|す}き じゃ ない です。」',
            { audio: 'ケンさん は スポーツ が あまり {好|す}き じゃ ない です。' },
          ),
          kana(
            'Read “rock”',
            ['ロ', 'ro', 'A square ROad block.', 'ロック', 'rock music'],
            [
              'ッ',
              '(pause)',
              'Small 「ツ」: silent, it holds the next sound, like 「っ」.',
              'ロック',
              'rock music',
            ],
          ),
          type(
            'Tanaka-san’s old record box. Type what you read.',
            ['ロック'],
            'ro, hold, ku.',
            'She has every album from 1972.',
            { context: 'ロック' },
          ),
          speak(
            'Praise Mia’s cooking, be modest about your singing, and say what you don’t like much.',
            [
              'ミアさん は {料理|りょうり} が {上手|じょうず} です ね。',
              '{私|わたし} は {歌|うた} が {下手|へた} です。',
              'お{酒|さけ} は あまり {好|す}き じゃ ない です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u11-which',
        session: 'Real talk',
        title: 'Which do you like best?',
        outcome: 'Compare favourites and disagree nicely.',
        minutes: 6,
        steps: [
          scene('The great ramen debate', 'Four people, one counter, one question.', [
            says(
              'Haru',
              '{一番|いちばん} {好|す}き な ラーメン は {何|なん} です か。',
              'What’s your favourite ramen?',
              {
                real: '{一番|いちばん} {好|す}き な ラーメン、 {何|なに}？',
                realMeaning: 'What’s your favourite ramen?',
              },
            ),
            says('Sam', '{味噌|みそ} が {一番|いちばん} {好|す}き です。', 'I like miso best.'),
            says('Mia', '{私|わたし} も！', 'Me too!'),
            says('Ken', '{私|わたし} は {塩|しお} です ね。', 'For me it’s salt.', {
              real: 'おれ は {塩|しお} かな。',
              realMeaning: 'Salt for me, I guess.',
            }),
            says('Taisho', '{全部|ぜんぶ} おいしい です！', 'They’re ALL good!', {
              real: '{全部|ぜんぶ} うまい！',
              realMeaning: 'They’re ALL good!',
            }),
            says('Haru', 'そう です ね。 すみません。', 'That’s true. Sorry.'),
          ]),
          teach(
            'Favourites',
            [
              '{一番|いちばん} {好|す}き です。',
              'I like it best.',
              '「{一番|いちばん}」 is “number one”.',
            ],
            ['{何|なに} が {一番|いちばん} {好|す}き です か。', 'What do you like best?'],
            ['{私|わたし} も です。', 'Me too.'],
            ['そう です ね。', 'That’s true. / Let me think…', 'Slow and long, it buys you time.'],
            ['{私|わたし} は ちょっと…', 'I’m not so sure…', 'Trailing off is a polite no.'],
          ),
          choose(
            'A friend loves horror films. You really don’t. The kind answer?',
            [
              '{私|わたし} は ちょっと…',
              '{私|わたし} も です。',
              '{一番|いちばん} {好|す}き です。',
            ],
            'Leave the sentence unfinished. Everybody understands.',
          ),
          build(
            'Say: “I like sushi best.”',
            'すし が {一番|いちばん} {好|す}き です。',
            '「{一番|いちばん}」 stands before 「{好|す}き」.',
            { extra: ['を', '{二番|にばん}'] },
          ),
          type(
            'Ask Yuki what food she likes best.',
            [
              '{何|なに} が {一番|いちばん} {好|す}き です か。',
              '{食|た}べ{物|もの} は {何|なに} が {一番|いちばん} {好|す}き です か。',
              'どんな {食|た}べ{物|もの} が {一番|いちばん} {好|す}き です か。',
              '{一番|いちばん} {好|す}き な {食|た}べ{物|もの} は {何|なん} です か。',
              'ゆきさん は {何|なに} が {一番|いちばん} {好|す}き です か。',
              '{食|た}べ{物|もの} で {何|なに} が {一番|いちばん} {好|す}き です か。',
            ],
            'nani ga ichi…',
            '「{何|なに} が {一番|いちばん} {好|す}き です か」 fits food, films and seasons.',
          ),
          choose(
            'Listen. Do they agree?',
            ['Yes, both like cats.', 'No, one prefers dogs.', 'Neither likes cats.'],
            'You heard 「{猫|ねこ} が {一番|いちばん} {好|す}き です。」 「{私|わたし} も です。」',
            { audio: '{猫|ねこ} が {一番|いちばん} {好|す}き です。 {私|わたし} も です。' },
          ),
          kana(
            'Read “piano”',
            ['ノ', 'no', 'One stroke: a NOse in profile.', 'ピアノ', 'piano'],
            ['ホ', 'ho', 'A HOly cross with light. With a bubble: 「ポ」, po.', 'ホテル', 'hotel'],
          ),
          type(
            'A tall building with a revolving door. Type what you read.',
            ['ホテル'],
            'ho-te-…',
            '「ホテル」. You could check in now.',
            { context: 'ホテル' },
          ),
          speak(
            'Talk about food: what you like best, agree with one friend, and politely pass on another idea.',
            [
              'ラーメン が {一番|いちばん} {好|す}き です。',
              '{私|わたし} も です。',
              '{私|わたし} は ちょっと…',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u11-hobby',
        session: 'Use it yourself',
        title: 'What are your hobbies?',
        outcome: 'Hold a getting-to-know-you conversation.',
        minutes: 6,
        steps: [
          scene('The new neighbour', 'Someone is moving in next door.', [
            says(
              'Passerby',
              'はじめまして。 {隣|となり} の {山田|やまだ} です。',
              'Nice to meet you. I’m Yamada from next door.',
            ),
            says(
              'Sam',
              'はじめまして。 サム です。 よろしく お{願|ねが}いします。',
              'Nice to meet you. I’m Sam.',
            ),
            says(
              'Passerby',
              'サムさん の {趣味|しゅみ} は {何|なん} です か。',
              'What are your hobbies?',
              {
                real: 'サムさん、 {趣味|しゅみ} とか あります か。',
                realMeaning: 'Got any hobbies, Sam?',
              },
            ),
            says(
              'Sam',
              '{写真|しゃしん} です。 よく {公園|こうえん} で {写真|しゃしん} を {撮|と}ります。',
              'Photography. I often take photos in the park.',
            ),
            says(
              'Passerby',
              '{私|わたし} も {写真|しゃしん} が {好|す}き です！',
              'I like photography too!',
            ),
            says(
              'Sam',
              '{本当|ほんとう} です か！ どんな {写真|しゃしん} を {撮|と}ります か。',
              'Really! What kind of photos do you take?',
            ),
          ]),
          teach(
            'About you',
            ['{趣味|しゅみ} は {何|なん} です か。', 'What are your hobbies?'],
            ['{写真|しゃしん} を {撮|と}ります', 'take photos'],
            ['ゲーム', 'video games'],
            ['{散歩|さんぽ}', 'a walk'],
            ['{旅行|りょこう}', 'travelling, trip'],
          ),
          build(
            'Say: “My hobby is travelling.”',
            '{私|わたし} の {趣味|しゅみ} は {旅行|りょこう} です。',
            'my hobby, pointer, travelling.',
            { extra: ['が', '{好|す}き'] },
          ),
          type(
            'Ask your neighbour about their hobbies.',
            [
              '{趣味|しゅみ} は {何|なん} です か。',
              '{山田|やまだ}さん の {趣味|しゅみ} は {何|なん} です か。',
              '{山田|やまだ}さん、 {趣味|しゅみ} は {何|なん} です か。',
              'ご{趣味|しゅみ} は {何|なん} です か。',
              '{趣味|しゅみ} は？',
              '{趣味|しゅみ} は あります か。',
              '{趣味|しゅみ} とか あります か。',
            ],
            'shumi wa …',
            '「{趣味|しゅみ} は {何|なん} です か」.',
          ),
          match(
            'Match them.',
            ['{散歩|さんぽ}', 'a walk'],
            ['{旅行|りょこう}', 'travelling'],
            ['{歌|うた}', 'song'],
            ['{料理|りょうり}', 'cooking'],
          ),
          choose(
            'Listen. What does he do every morning?',
            ['He goes for a walk.', 'He takes photos.', 'He plays games.'],
            'You heard 「{毎朝|まいあさ} {散歩|さんぽ} を します。」',
            { audio: '{毎朝|まいあさ} {散歩|さんぽ} を します。' },
          ),
          kana('One more', [
            'リ',
            'ri',
            'Two REEds again, almost the same as 「り」.',
            'リズム',
            'rhythm',
          ]),
          type(
            'Printed on Haru’s drum stool. Type what you read.',
            ['リズム'],
            'ri-zu-…',
            '「リズム」.',
            { context: 'リズム' },
          ),
          speak(
            'Meet your new neighbour: introduce yourself, talk about hobbies, and ask back.',
            [
              'はじめまして。 サム です。',
              '{趣味|しゅみ} は {音楽|おんがく} です。 ギター を {弾|ひ}きます。',
              '{料理|りょうり} も {好|す}き です。 でも、 {下手|へた} です。',
              '{趣味|しゅみ} は {何|なん} です か。',
            ],
            {
              mission: {
                checks: ['「が {好|す}き」 or 「も {好|す}き」', 'one honest “but”', 'ask back'],
                twist:
                  'Their hobby is something you find boring. Stay friendly and ask one more question.',
              },
            },
          ),
        ],
      },
    ],
  ),
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u12',
      number: 12,
      icon: 'weather-sunny',
      title: 'Dō deshita ka?',
      canDo: 'Describe things, people, places and the weather, now and in the past.',
    },
    [
      {
        id: 'ja-a1-u12-opposites',
        session: 'Words',
        title: 'Big room, small rent',
        outcome: 'Describe a place with simple opposites.',
        minutes: 6,
        steps: [
          scene('Flat hunting', 'Mia wants to move to Koenji. Sam comes along to look.', [
            says(
              'Staff',
              'この {部屋|へや} は {新|あたら}しい です。 {駅|えき} も {近|ちか}い です。',
              'This flat is new. The station is close too.',
            ),
            says(
              'Mia',
              'わあ、 {大|おお}きい {窓|まど} です ね！ いくら です か。',
              'Wow, big window! How much is it?',
            ),
            says(
              'Staff',
              '{一|いっ}か{月|げつ} {十五万円|じゅうごまんえん} です。',
              '150,000 yen a month.',
            ),
            says('Mia', '…{高|たか}い です ね。', '…That’s expensive.', {
              real: '…たっか。',
              realMeaning: '…Whoa, pricey.',
            }),
            says(
              'Staff',
              'こちら は {安|やす}い です。 でも、 {古|ふる}い です。',
              'This one is cheap. But it’s old.',
            ),
            says(
              'Sam',
              'モチ の {部屋|へや} は もっと {小|ちい}さい です よ。',
              'Mochi’s room is even smaller.',
            ),
          ]),
          teach(
            'Four pairs',
            ['{大|おお}きい', 'big'],
            ['{小|ちい}さい', 'small', 'For a cramped room people also say 「{狭|せま}い」.'],
            ['{新|あたら}しい', 'new'],
            ['{古|ふる}い', 'old (things)', 'Never for people.'],
            ['{高|たか}い', 'expensive; high'],
            ['{安|やす}い', 'cheap'],
            ['いい', 'good'],
            ['{悪|わる}い', 'bad'],
          ),
          match(
            'Find the opposite.',
            ['{大|おお}きい', '{小|ちい}さい'],
            ['{新|あたら}しい', '{古|ふる}い'],
            ['{高|たか}い', '{安|やす}い'],
            ['いい', '{悪|わる}い'],
          ),
          build(
            'Say: “It’s a big window.”',
            '{大|おお}きい {窓|まど} です。',
            'Describing word first, then the thing, as in English.',
            { extra: ['の', '{高|たか}い'] },
          ),
          type(
            'Say this restaurant is cheap.',
            [
              'この レストラン は {安|やす}い です。',
              'ここ は {安|やす}い です。',
              'この {店|みせ} は {安|やす}い です。',
              'レストラン は {安|やす}い です。',
              '{安|やす}い です。',
              'こちら は {安|やす}い です。',
              '{安|やす}い {店|みせ} です。',
            ],
            'kono resutoran wa …',
            '「この レストラン は {安|やす}い です」.',
          ),
          choose(
            'Listen. What’s wrong with the flat?',
            ['It’s old.', 'It’s expensive.', 'It’s small.'],
            'You heard 「{安|やす}い です。 でも、 {古|ふる}い です。」',
            { audio: '{安|やす}い です。 でも、 {古|ふる}い です。' },
          ),
          kana('Read “cake”', ['ケ', 'ke', 'A sideways K.', 'ケーキ', 'cake']),
          type(
            'It’s on a pretty box in the fridge. Type what you read.',
            ['ケーキ'],
            'ke, hold, ki.',
            'Tanaka-san has already seen it.',
            { context: 'ケーキ' },
          ),
          speak('Describe your room to Mia: size, age, and what’s good about it.', [
            '{私|わたし} の {部屋|へや} は {小|ちい}さい です。',
            '{古|ふる}い です。 でも、 {安|やす}い です。',
            '{駅|えき} が {近|ちか}い です。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u12-two-kinds',
        session: 'Grammar',
        title: 'Two kinds of describing words',
        outcome: 'Say that something is not big, not quiet, not far.',
        minutes: 7,
        steps: [
          scene('First night', 'Mia has moved in. The neighbours have a drum kit.', [
            says('Sam', '{新|あたら}しい {部屋|へや} は どう です か。', 'How’s the new flat?', {
              real: '{新|あたら}しい {部屋|へや}、 どう？',
              realMeaning: 'How’s the new flat?',
            }),
            says('Mia', 'きれい な {部屋|へや} です。 でも…', 'It’s a lovely flat. But…'),
            says('Sam', 'でも？', 'But?'),
            says('Mia', '{静|しず}か じゃ ない です。', 'It isn’t quiet.', {
              real: '{全然|ぜんぜん} {静|しず}か じゃ ない！',
              realMeaning: 'It’s not quiet at all!',
            }),
            says('Sam', '{高|たか}くない です か。', 'Isn’t it expensive?'),
            says(
              'Mia',
              '{高|たか}くない です。 …{理由|りゆう} が わかりました。',
              'It’s not expensive. …Now I know why.',
            ),
          ]),
          rule(
            'Kind one: ends in 「い」',
            'Before a thing it stays as it is: 「{大|おお}きい {部屋|へや}」. For “not”, the 「い」 becomes 「くない」: 「{大|おお}きくない です」.',
            {
              table: [
                ['{高|たか}い', '{高|たか}くない です'],
                ['{遠|とお}い', '{遠|とお}くない です'],
                ['いい', 'よくない です'],
              ],
            },
          ),
          rule(
            'Kind two: needs 「な」',
            'Before a thing it takes 「な」: 「{静|しず}か な {部屋|へや}」. “Not” works as with nouns: 「{静|しず}か じゃ ない です」. 「{好|す}き」 and 「{上手|じょうず}」 belong here too.',
            {
              examples: ['きれい な {海|うみ} です。', '{有名|ゆうめい} な お{寺|てら} です。'],
            },
          ),
          teach(
            '「な」-words',
            ['きれい', 'beautiful; clean', 'Ends in i, but belongs to the 「な」 group.'],
            ['{静|しず}か', 'quiet'],
            ['にぎやか', 'lively'],
            ['{有名|ゆうめい}', 'famous'],
            ['{便利|べんり}', 'handy, convenient'],
            ['{親切|しんせつ}', 'kind'],
          ),
          choose(
            '“a famous temple”',
            [
              '{有名|ゆうめい} な お{寺|てら}',
              '{有名|ゆうめい} お{寺|てら}',
              '{有名|ゆうめい}い お{寺|てら}',
            ],
            'A 「な」 word: 「{有名|ゆうめい} な お{寺|てら}」.',
          ),
          type(
            '“Is it far?” It isn’t. Write “It’s not far.”',
            [
              '{遠|とお}くない です。',
              'いいえ、 {遠|とお}くない です。',
              '{遠|とお}く ない です。',
              '{遠|とお}く ありません。',
              'いいえ、 {遠|とお}く ありません。',
              '{遠|とお}くない です よ。',
            ],
            'too-ku-…',
            '「{遠|とお}くない です」: the last 「い」 turns into 「くない」.',
          ),
          build(
            'Say: “It’s a quiet room.”',
            '{静|しず}か な {部屋|へや} です。',
            'quiet, 「な」, room.',
            { extra: ['の', 'きれい'] },
          ),
          choose(
            'Listen. How is the café?',
            ['not cheap, but nice', 'cheap and nice', 'quiet but old'],
            'You heard 「{安|やす}くない です。 でも、 きれい な カフェ です。」',
            { audio: '{安|やす}くない です。 でも、 きれい な カフェ です。' },
          ),
          type(
            'Say that Tanaka-san is a kind person.',
            [
              'たなかさん は {親切|しんせつ} な {人|ひと} です。',
              'たなかさん は とても {親切|しんせつ} な {人|ひと} です。',
              '{親切|しんせつ} な {人|ひと} です。',
              'たなかさん は {親切|しんせつ} です。',
              '{親切|しんせつ} です。',
              'すごく {親切|しんせつ} です。',
              'とても {親切|しんせつ} です。',
              'すごく {親切|しんせつ} な {人|ひと} です。',
            ],
            '… shinsetsu na …',
            '「{親切|しんせつ} な {人|ひと} です」.',
          ),
          kana('Read “manga”', ['マ', 'ma', 'A MAma’s hug, arms out.', 'マンガ', 'comics']),
          type(
            'A whole shelf in the café has this label. Type what you read.',
            ['マンガ'],
            'ma-n-…',
            'Best reading practice there is: little text, big faces.',
            { context: 'マンガ' },
          ),
          speak('Describe your town: one thing it is, one thing it isn’t, and one famous place.', [
            'にぎやか な {町|まち} です。',
            '{静|しず}か じゃ ない です。',
            '{有名|ゆうめい} な お{寺|てら} が あります。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u12-weather',
        session: 'Real talk',
        title: 'Hot today, isn’t it?',
        outcome: 'Do the small talk every neighbour expects.',
        minutes: 6,
        steps: [
          scene(
            'Between two doors',
            'Seven o’clock, thirty-two degrees. Mr Yamada waters his plants.',
            [
              says(
                'Passerby',
                'おはよう ございます。 {今日|きょう} も {暑|あつ}い です ね。',
                'Good morning. Hot again today, isn’t it?',
                {
                  real: 'おはよう。 いや、 {暑|あつ}い ねえ。',
                  realMeaning: 'Morning. Phew, it’s hot.',
                },
              ),
              says(
                'Sam',
                'おはよう ございます。 {本当|ほんとう} に {暑|あつ}い です ね。',
                'Good morning. It really is.',
              ),
              says(
                'Passerby',
                '{昨日|きのう} は {雨|あめ} でした ね。',
                'It rained yesterday, didn’t it.',
              ),
              says(
                'Sam',
                'はい、 {昨日|きのう} は {涼|すず}しかった です。',
                'Yes, it was cool yesterday.',
              ),
              says(
                'Passerby',
                '{明日|あした} も {晴|は}れ です よ。',
                'It’ll be sunny again tomorrow.',
              ),
              says(
                'Sam',
                'いい {天気|てんき} です ね。 いってきます！',
                'Lovely weather. See you later!',
              ),
            ],
            'Nobody wants information here. Agree, repeat the word, add 「ね」: perfect small talk.',
          ),
          teach(
            'Weather',
            ['{暑|あつ}い です ね。', 'Hot, isn’t it?'],
            ['{寒|さむ}い', 'cold (weather)'],
            ['{涼|すず}しい', 'pleasantly cool'],
            ['いい {天気|てんき} です ね。', 'Lovely weather, isn’t it?'],
            ['{雨|あめ}', 'rain'],
            ['{晴|は}れ', 'sunny'],
            ['{雪|ゆき}', 'snow'],
          ),
          rule(
            'It was hot',
            'The 「い」 becomes 「かった」: 「{暑|あつ}い」, 「{暑|あつ}かった」. You know it from 「{楽|たの}しかった」. For 「な」 words and nouns it is 「でした」: 「{雨|あめ} でした」.',
            {
              table: [
                ['{寒|さむ}い', '{寒|さむ}かった です'],
                ['いい', 'よかった です'],
                ['{雨|あめ}', '{雨|あめ} でした'],
              ],
            },
          ),
          choose(
            'Your neighbour says 「{寒|さむ}い です ね」. The natural answer?',
            [
              '{寒|さむ}い です ね。',
              '{大丈夫|だいじょうぶ} です。',
              'はい、 {寒|さむ}い です か。',
            ],
            'Give it back with 「ね」. Agreement is the whole point.',
          ),
          type(
            'It was cold yesterday. Say so.',
            [
              '{昨日|きのう} は {寒|さむ}かった です。',
              '{昨日|きのう} {寒|さむ}かった です。',
              '{寒|さむ}かった です。',
              '{昨日|きのう} は {寒|さむ}かった です ね。',
              '{昨日|きのう} は とても {寒|さむ}かった です。',
              'すごく {寒|さむ}かった です。',
              'とても {寒|さむ}かった です。',
            ],
            'kinou wa samu-…',
            '「{昨日|きのう} は {寒|さむ}かった です」.',
          ),
          build(
            'Say: “Lovely weather today, isn’t it?”',
            '{今日|きょう} は いい {天気|てんき} です ね。',
            'today, pointer, good weather, isn’t it.',
            { extra: ['でした', '{雨|あめ}'] },
          ),
          choose(
            'Listen. How was the weather on Sunday?',
            ['rainy', 'sunny', 'snowy'],
            'You heard 「{日曜日|にちようび} は {雨|あめ} でした。 {寒|さむ}かった です。」',
            { audio: '{日曜日|にちようび} は {雨|あめ} でした。 {寒|さむ}かった です。' },
          ),
          kana('Read “air conditioning”', [
            'エ',
            'e',
            'An ELevator between two floors.',
            'エアコン',
            'air conditioner',
          ]),
          type(
            'The most important button in a Japanese summer. Type what you read.',
            ['エアコン'],
            'e-a-ko-…',
            '「エアコン」, short for “air conditioner”.',
            { context: 'エアコン' },
          ),
          speak(
            'Meet Mr Yamada in the morning: greet him, complain about the cold, and say how it was yesterday.',
            [
              'おはよう ございます。',
              '{寒|さむ}い です ね。',
              '{昨日|きのう} は {寒|さむ}かった です ね。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u12-review',
        session: 'Use it yourself',
        title: 'Five stars for Taisho',
        outcome: 'Tell people what a place is like, with a reason to go.',
        minutes: 6,
        steps: [
          scene('A review', 'Sam reads his review aloud. Taisho listens with crossed arms.', [
            says(
              'Sam',
              '{小|ちい}さい {店|みせ} です。 でも、 とても おいしい です。',
              'It’s a small place. But it’s very good.',
            ),
            says('Taisho', '{小|ちい}さい？', 'Small?'),
            says(
              'Sam',
              '…{大|おお}きくない です。 ラーメン は {安|やす}い です。',
              '…It isn’t big. The ramen is cheap.',
            ),
            says('Taisho', '{安|やす}い？', 'Cheap?'),
            says(
              'Sam',
              '{高|たか}くない です！ {大将|たいしょう} は… {親切|しんせつ} な {人|ひと} です。',
              'It’s not expensive! The boss is… a kind person.',
            ),
            says('Haru', 'え？', 'Huh?'),
            says('Taisho', '…よし。', '…Good.'),
          ]),
          teach(
            'How much',
            ['とても', 'very'],
            ['ちょっと', 'a little'],
            ['{店|みせ}', 'shop, restaurant'],
            ['{辛|から}い', 'spicy'],
            ['{暖|あたた}かい', 'warm'],
          ),
          rule(
            'One scale',
            '「とても」 very, 「ちょっと」 a bit, 「あまり」 plus “not”: not very.',
            {
              table: [
                ['とても {辛|から}い です。', 'It’s very spicy.'],
                ['ちょっと {辛|から}い です。', 'It’s a bit spicy.'],
                ['あまり {辛|から}くない です。', 'It’s not very spicy.'],
              ],
            },
          ),
          build(
            'Say: “It’s not very expensive.”',
            'あまり {高|たか}くない です。',
            '「あまり」 and “not” belong together.',
            { extra: ['とても', '{高|たか}い'] },
          ),
          type(
            'Warn a friend: the curry is a bit spicy.',
            [
              'カレー は ちょっと {辛|から}い です。',
              'ちょっと {辛|から}い です。',
              'カレー は ちょっと {辛|から}い です よ。',
              'ちょっと {辛|から}い です よ。',
              'この カレー は ちょっと {辛|から}い です。',
              'この カレー は ちょっと {辛|から}い です よ。',
            ],
            '… chotto kara-…',
            '「ちょっと {辛|から}い です よ」. The 「よ」 says: you should know.',
          ),
          type(
            'How was the hotel? Say it was quiet.',
            [
              '{静|しず}か でした。',
              'ホテル は {静|しず}か でした。',
              'とても {静|しず}か でした。',
              'ホテル は とても {静|しず}か でした。',
              'すごく {静|しず}か でした。',
              'この ホテル は {静|しず}か でした。',
            ],
            'A 「な」-word: shizuka de…',
            '「{静|しず}か でした」, never 「{静|しず}かかった」.',
          ),
          choose(
            'Listen. What does she think of the restaurant?',
            ['good but lively', 'bad and expensive', 'quiet and cheap'],
            'You heard 「おいしかった です。 でも、 とても にぎやか でした。」',
            { audio: 'おいしかった です。 でも、 とても にぎやか でした。' },
          ),
          kana('Read “orange”', ['オ', 'o', 'An Opera singer, one arm out.', 'オレンジ', 'orange']),
          type('A juice carton. Type what you read.', ['オレンジ'], 'o-re-n-…', '「オレンジ」.', {
            context: 'オレンジ',
          }),
          speak(
            'Recommend a restaurant you know: what it’s like, what isn’t so good, and how it was last time.',
            [
              '{小|ちい}さい {店|みせ} です。 でも、 {有名|ゆうめい} です。',
              'あまり {高|たか}くない です。',
              '{先週|せんしゅう} {行|い}きました。 とても おいしかった です。',
            ],
            {
              mission: {
                checks: [
                  'one “not”, in the form that word needs',
                  'one “but”',
                  'the past at the end',
                ],
                twist: 'Your friend doesn’t like spicy food. Answer their worry.',
              },
            },
          ),
        ],
      },
    ],
  ),
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u13',
      number: 13,
      icon: 'tshirt-crew',
      title: 'Kore ni shimasu',
      canDo: 'Find clothes in your size and colour, say what’s wrong with them, and decide.',
    },
    [
      {
        id: 'ja-a1-u13-clothes',
        session: 'Words',
        title: 'Second-hand heaven',
        outcome: 'Name clothes and colours.',
        minutes: 6,
        steps: [
          scene(
            'Koenji, Saturday',
            'Koenji has more second-hand shops than bus stops. Haru is in her element.',
            [
              says('Haru', 'この シャツ、 かわいい です ね！', 'This shirt is so cute!', {
                real: 'この シャツ、 かわいい！',
                realMeaning: 'This shirt’s so cute!',
              }),
              says('Sam', '{赤|あか}い シャツ です か。 ちょっと…', 'The red shirt? Well…'),
              says('Haru', '{青|あお}い の は？', 'And the blue one?'),
              says('Sam', '{青|あお}い の は いい です ね。', 'The blue one’s nice.'),
              says('Haru', 'じゃあ、 {帽子|ぼうし} も！', 'Then a hat as well!', {
                real: 'じゃ、 {帽子|ぼうし} も！',
                realMeaning: 'A hat too, then!',
              }),
            ],
          ),
          teach(
            'Clothes and colours',
            ['{服|ふく}', 'clothes'],
            ['シャツ', 'shirt'],
            ['ズボン', 'trousers'],
            ['{赤|あか}い', 'red'],
            ['{青|あお}い', 'blue', 'The green traffic light is 「{青|あお}」 too.'],
            ['{白|しろ}い', 'white'],
            ['{黒|くろ}い', 'black'],
            ['じゃあ', 'well then', 'Links your answer to what was just said.'],
          ),
          rule(
            'The blue one',
            'You don’t have to repeat the thing. 「{青|あお}い の」: the blue one. 「{大|おお}きい の」: the big one.',
            {
              examples: ['{白|しろ}い の を ください。', '{黒|くろ}い の は あります か。'],
            },
          ),
          match(
            'Match them.',
            ['{赤|あか}い', 'red'],
            ['{青|あお}い', 'blue'],
            ['{白|しろ}い', 'white'],
            ['{黒|くろ}い', 'black'],
          ),
          build(
            'Say: “The black hat, please.”',
            '{黒|くろ}い {帽子|ぼうし} を ください。',
            'Colour, thing, 「を」, please.',
            { extra: ['な', 'の'] },
          ),
          type(
            'You see two bags. Ask for the white one.',
            [
              '{白|しろ}い の を ください。',
              '{白|しろ}い の ください。',
              '{白|しろ}い の を お{願|ねが}いします。',
              '{白|しろ}い の お{願|ねが}いします。',
              '{白|しろ}い {袋|ふくろ} を ください。',
              '{白|しろ}い {袋|ふくろ} を お{願|ねが}いします。',
            ],
            'shiroi no …',
            '「{白|しろ}い の を ください」.',
          ),
          choose(
            'Listen. What is she looking for?',
            ['black trousers', 'a black shirt', 'blue trousers'],
            'You heard 「{黒|くろ}い ズボン は あります か。」',
            { audio: '{黒|くろ}い ズボン は あります か。' },
          ),
          kana(
            'Read “shirt”',
            ['シャ', 'sha', '「シ」 with a small 「ャ」: just like 「しゃ」.', 'シャツ', 'shirt'],
            [
              'ツ',
              'tsu',
              'A smile looking down. The strokes start at the top; in 「シ」 they start on the left.',
              'シャツ',
              'shirt',
            ],
          ),
          type(
            'A label on a drawer. Type what you read.',
            ['シャツ'],
            'sha-…',
            '「シャツ」. 「シ」 and 「ツ」 in one word: that was the hardest pair.',
            { context: 'シャツ' },
          ),
          speak(
            'Point at three things in the shop: say what you like, and ask for another colour.',
            [
              'この シャツ が {好|す}き です。',
              '{白|しろ}い の は あります か。',
              '{青|あお}い の を ください。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u13-more',
        session: 'Grammar',
        title: 'A bit bigger, please',
        outcome: 'Compare, and ask for the next size.',
        minutes: 6,
        steps: [
          scene('Too small', 'Sam is inside a jacket and cannot get out.', [
            says('Clerk', 'いかが です か。', 'How is it?'),
            says(
              'Sam',
              'ちょっと {小|ちい}さい です。 もう {少|すこ}し {大|おお}きい の は あります か。',
              'A bit small. Do you have a slightly bigger one?',
            ),
            says('Clerk', 'こちら は どう です か。', 'How about this one?', {
              real: 'こちら は いかが でしょう。',
              realMeaning: 'How about this one?',
            }),
            says(
              'Sam',
              'いい です ね！ でも、 この ジャケット は その ジャケット より {高|たか}い です ね。',
              'Nice! But this jacket is more expensive than that one.',
            ),
            says('Clerk', 'こちら は {新|あたら}しい です から。', 'That’s because it’s new.', {
              real: 'こちら は {新作|しんさく} です ので。',
              realMeaning: 'This one has only just come in.',
            }),
          ]),
          rule(
            '「より」: than',
            '「A は B より {高|たか}い です」: A is more expensive than B. The word itself does not change; Japanese has no “-er”.',
            {
              examples: [
                '{電車|でんしゃ} は バス より {速|はや}い です。',
                'ケンさん は {私|わたし} より {若|わか}い です。',
              ],
            },
          ),
          rule(
            'A little more',
            '「もう {少|すこ}し」 plus the word: 「もう {少|すこ}し {小|ちい}さい の」, a slightly smaller one.',
            {
              examples: ['もう {少|すこ}し {安|やす}い の は あります か。'],
            },
          ),
          teach(
            'Which one',
            ['もう {少|すこ}し', 'a little more'],
            ['より', 'than'],
            ['どちら が いい です か。', 'Which of the two is better?'],
            ['こちら の {方|ほう} が いい です。', 'This one is better.'],
            ['{長|なが}い', 'long'],
            ['{短|みじか}い', 'short'],
          ),
          type(
            'The trousers are too expensive. Ask for a slightly cheaper pair.',
            [
              'もう {少|すこ}し {安|やす}い の は あります か。',
              'もう {少|すこ}し {安|やす}い ズボン は あります か。',
              'もう {少|すこ}し {安|やす}い の が あります か。',
              'もう{少|すこ}し {安|やす}い の は あります か。',
              'すみません、 もう {少|すこ}し {安|やす}い の は あります か。',
              'もう {少|すこ}し {安|やす}い の を ください。',
              'もう {少|すこ}し {安|やす}い の を お{願|ねが}いします。',
              'もう {少|すこ}し {安|やす}い ズボン を ください。',
              'もう {少|すこ}し {安|やす}い ズボン を お{願|ねが}いします。',
            ],
            'mou sukoshi yasui …',
            '「もう {少|すこ}し {安|やす}い の は あります か」.',
          ),
          build(
            'Say: “The train is faster than the bus.” Fast is 「{速|はや}い」.',
            '{電車|でんしゃ} は バス より {速|はや}い です。',
            'Train 「は」, bus 「より」, fast.',
            { extra: ['もう', 'が'], also: ['{電車|でんしゃ} が バス より {速|はや}い です。'] },
          ),
          choose(
            '「{猫|ねこ} は {犬|いぬ} より {静|しず}か です。」 Who is quieter? (「{犬|いぬ}」 is a dog.)',
            ['the cat', 'the dog', 'both the same'],
            '「より」 is “than”: 「{犬|いぬ} より」, than the dog.',
          ),
          choose(
            'Listen. What’s the problem?',
            ['It’s too long.', 'It’s too short.', 'It’s too expensive.'],
            'You heard 「ちょっと {長|なが}い です。 もう {少|すこ}し {短|みじか}い の は あります か。」',
            {
              audio:
                'ちょっと {長|なが}い です。 もう {少|すこ}し {短|みじか}い の は あります か。',
            },
          ),
          kana('Read “sale”', [
            'セ',
            'se',
            '「せ」 without its short stroke on the right: SEt it free.',
            'セール',
            'sale',
          ]),
          type(
            'Big red letters in every window in January. Type what you read.',
            ['セール'],
            'se, hold, ru.',
            'Your purse is in danger now.',
            { context: 'セール' },
          ),
          speak(
            'The shirt is too big and too expensive. Ask for others, and say which one is better.',
            [
              'ちょっと {大|おお}きい です。',
              'もう {少|すこ}し {小|ちい}さい の は あります か。',
              'こちら の {方|ほう} が いい です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u13-shop',
        session: 'Real talk',
        title: 'Can I try it on?',
        outcome: 'Get through a clothes shop with a very polite assistant.',
        minutes: 6,
        steps: [
          scene(
            'The very polite shop',
            'Not second-hand this time. The assistant bows.',
            [
              says(
                'Clerk',
                'いらっしゃいませ。 {何|なに} か お{探|さが}し です か。',
                'Welcome. Are you looking for something?',
              ),
              says('Sam', 'あ、 {見|み}て いる だけ です。', 'Oh, I’m just looking.'),
              says(
                'Sam',
                '…すみません、 これ を {試着|しちゃく} して も いい です か。',
                '…Excuse me, can I try this on?',
              ),
              says(
                'Clerk',
                'はい、 どうぞ。 {試着室|しちゃくしつ} は あちら です。',
                'Of course. The fitting room is over there.',
              ),
              says('Clerk', 'いかが です か。', 'How is it?', {
                real: 'お{客|きゃく}さま、 いかが でしょう か。',
                realMeaning: 'How is it, sir?',
              }),
              says('Sam', 'ちょうど いい です！', 'It’s just right!'),
            ],
            'Take your shoes off before the fitting room. You will see the step.',
          ),
          teach(
            'In the shop',
            ['{見|み}て いる だけ です。', 'I’m just looking.'],
            [
              '{試着|しちゃく} して も いい です か。',
              'Can I try it on?',
              'Learn it whole; the pattern comes in Unit 19.',
            ],
            [
              'いかが です か。',
              'How is it? / How about it?',
              'The polite 「どう です か」. You mostly hear it.',
            ],
            ['ちょうど いい です。', 'It’s just right.'],
            ['サイズ', 'size'],
          ),
          choose(
            'The assistant comes closer and closer. You only want to look around.',
            ['{見|み}て いる だけ です。', 'これ を ください。', 'ちょうど いい です。'],
            'Say it with a smile and they will leave you in peace.',
          ),
          type(
            'You found a jacket. Ask to try it on.',
            [
              '{試着|しちゃく} して も いい です か。',
              'これ を {試着|しちゃく} して も いい です か。',
              'これ {試着|しちゃく} して も いい です か。',
              'すみません、 {試着|しちゃく} して も いい です か。',
              'この ジャケット を {試着|しちゃく} して も いい です か。',
              'ジャケット を {試着|しちゃく} して も いい です か。',
            ],
            'shichaku shite mo …',
            '「{試着|しちゃく} して も いい です か」.',
          ),
          build(
            'Ask if they have size M.',
            'Mサイズ は あります か。',
            'Say the letters the Japanese way: 「エス」, 「エム」, 「エル」.',
            { extra: ['いくら', 'を'] },
          ),
          choose(
            'Listen. Does it fit?',
            ['Yes, perfectly.', 'No, it’s small.', 'No, it’s long.'],
            'You heard 「ちょうど いい です。」',
            { audio: 'ちょうど いい です。' },
          ),
          kana('Read “tie”', ['ネ', 'ne', 'A NEcktie on its hanger.', 'ネクタイ', 'necktie']),
          type(
            'A shelf for job interviews. Type what you read.',
            ['ネクタイ'],
            'ne-ku-ta-…',
            '「ネクタイ」.',
            { context: 'ネクタイ' },
          ),
          speak(
            'Keep the assistant away, then ask to try something on, and tell them how it fits.',
            [
              '{見|み}て いる だけ です。',
              'すみません、 これ を {試着|しちゃく} して も いい です か。',
              'ちょうど いい です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u13-decide',
        session: 'Use it yourself',
        title: 'I’ll take this one',
        outcome: 'Decide, pay, and get it wrapped.',
        minutes: 6,
        steps: [
          scene(
            'A present for Tanaka-san',
            'It’s Tanaka-san’s birthday. Three housemates, one scarf, no agreement.',
            [
              says(
                'Haru',
                '{赤|あか}い の と {青|あお}い の、 どちら が いい です か。',
                'The red one or the blue one, which is better?',
                { real: '{赤|あか} と {青|あお}、 どっち が いい？', realMeaning: 'Red or blue?' },
              ),
              says('Ken', '{赤|あか}い の は {高|たか}い です。', 'The red one’s expensive.'),
              says(
                'Sam',
                'でも、 {赤|あか}い {方|ほう} が きれい です。',
                'But the red one’s more beautiful.',
              ),
              says('Haru', 'じゃあ、 これ に します！', 'Then we’ll take this one!'),
              says('Clerk', 'プレゼント です か。', 'Is it a present?'),
              says(
                'Haru',
                'はい、 プレゼント です。 カード で お{願|ねが}いします。',
                'Yes, it is. By card, please.',
              ),
            ],
          ),
          teach(
            'Deciding and paying',
            [
              'これ に します。',
              'I’ll take this one.',
              'Also in restaurants: 「ラーメン に します」.',
            ],
            ['プレゼント', 'present'],
            ['カード で お{願|ねが}いします。', 'By card, please.'],
            ['{現金|げんきん}', 'cash'],
            ['{誕生日|たんじょうび}', 'birthday'],
          ),
          build(
            'You have decided on the black one.',
            '{黒|くろ}い の に します。',
            'The black one, 「に します」.',
            { extra: ['を', 'です。'] },
          ),
          type(
            'Pay by card.',
            [
              'カード で お{願|ねが}いします。',
              'カード で。',
              'カード で いい です か。',
              'カード で {払|はら}います。',
              'カード お{願|ねが}いします。',
              'カード です。',
            ],
            'kaado de …',
            '「カード で お{願|ねが}いします」: again 「で」, by means of.',
          ),
          choose(
            'Listen. What will he have?',
            ['the salt ramen', 'the miso ramen', 'he hasn’t decided'],
            'You heard 「じゃあ、 {塩|しお}ラーメン に します。」',
            { audio: 'じゃあ、 {塩|しお}ラーメン に します。' },
          ),
          type(
            'The till asks how you pay. Say it’s cash.',
            [
              '{現金|げんきん} で お{願|ねが}いします。',
              '{現金|げんきん} です。',
              '{現金|げんきん} で。',
              '{現金|げんきん} お{願|ねが}いします。',
              '{現金|げんきん} で {払|はら}います。',
              '{現金|げんきん}。',
            ],
            'genkin de …',
            '「{現金|げんきん} で お{願|ねが}いします」. Small places still love cash.',
          ),
          kana('Read “sauce”', [
            'ソ',
            'so',
            'A needle and thread, SEWing down. 「ン」 goes up, 「ソ」 comes down.',
            'ソース',
            'sauce',
          ]),
          type(
            'The brown bottle on every counter. Type what you read.',
            ['ソース'],
            'so, hold, su.',
            '「ソース」: for cutlets, fried noodles, and some people’s eggs.',
            { context: 'ソース' },
          ),
          speak(
            'Buy a birthday present: ask which one is better, decide, say it’s a present, and pay.',
            [
              'どちら が いい です か。',
              'じゃあ、 この {赤|あか}い の に します。',
              'プレゼント です。',
              'カード で お{願|ねが}いします。',
            ],
            {
              mission: {
                checks: [
                  '「に します」 for deciding',
                  'colour plus 「の」',
                  '「で」 for how you pay',
                ],
                twist:
                  'They don’t take cards, and you have only 1,000 yen. Ask for something cheaper.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
