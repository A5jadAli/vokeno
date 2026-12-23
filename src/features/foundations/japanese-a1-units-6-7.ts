import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 6 and 7: the clock and the week, and what a day looks like. The last plain
// hiragana are taught in unit 6, the ones with two small lines in unit 7.

export const japaneseA1Units6to7 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u6',
      number: 6,
      icon: 'clock-outline',
      title: 'Nanji?',
      canDo: 'Ask and tell the time, and say when things open, close and happen.',
    },
    [
      {
        id: 'ja-a1-u6-time',
        session: 'Words',
        title: 'What time is it?',
        outcome: 'Ask the time and understand the answer.',
        minutes: 6,
        steps: [
          scene(
            'Three in the morning',
            'Haru is practising guitar. Ken wants to sleep before his shift. Sam wants to sleep at all.',
            [
              says(
                'Sam',
                'ハルさん、 {今|いま} {何時|なんじ} です か。',
                'Haru, what time is it?',
                {
                  real: 'ハルさん、 {今|いま} {何時|なんじ}？',
                  realMeaning: 'Haru, what time is it?',
                },
              ),
              says('Haru', 'えっと… {三時|さんじ} です。', 'Um… three o’clock.'),
              says('Sam', '{午後|ごご} {三時|さんじ} です か。', 'Three in the afternoon?'),
              says(
                'Haru',
                '…{午前|ごぜん} {三時|さんじ} です。 すみません。',
                '…Three in the morning. Sorry.',
                {
                  real: '…{夜|よる} の {三時|さんじ}。 ごめん。',
                  realMeaning: '…Three at night. Sorry.',
                },
              ),
              says('Sam', 'おやすみなさい。', 'Good night.'),
            ],
          ),
          teach(
            'The clock',
            ['{今|いま} {何時|なんじ} です か。', 'What time is it now?'],
            ['{三時|さんじ} です。', 'It’s three o’clock.', 'The number plus 「じ」.'],
            [
              '{七時|しちじ} {半|はん}',
              'half past seven',
              '「{半|はん}」 is half. It comes after the hour.',
            ],
            [
              '{午前|ごぜん}',
              'in the morning, a.m.',
              'Said before the time: 「{午前|ごぜん} {三時|さんじ}」.',
            ],
            ['{午後|ごご}', 'in the afternoon, p.m.'],
          ),
          rule(
            'Three hours are special',
            'Most hours are the number plus 「じ」. Learn three by heart: four is 「よじ」, seven is 「しちじ」, nine is 「くじ」.',
            {
              table: [
                ['{四時|よじ}', '4 o’clock'],
                ['{七時|しちじ}', '7 o’clock'],
                ['{九時|くじ}', '9 o’clock'],
              ],
              examples: [
                '{一時|いちじ}、 {二時|にじ}、 {三時|さんじ}、 {四時|よじ}。',
                '{五時|ごじ}、 {六時|ろくじ}、 {七時|しちじ}、 {八時|はちじ}。',
                '{九時|くじ}、 {十時|じゅうじ}、 {十一時|じゅういちじ}、 {十二時|じゅうにじ}。',
              ],
            },
          ),
          choose(
            'Listen. What time is it?',
            ['four o’clock', 'three o’clock', 'nine o’clock'],
            'You heard 「{四時|よじ} です。」',
            { audio: '{四時|よじ} です。' },
          ),
          type(
            'It is half past eight. Tell Ken.',
            [
              '{八時|はちじ} {半|はん} です。',
              '{八時|はちじ} {半|はん}',
              '{今|いま} {八時|はちじ} {半|はん} です。',
              '{今|いま} は {八時|はちじ} {半|はん} です。',
            ],
            'hachi-ji …',
            '「{八時|はちじ} {半|はん} です」.',
          ),
          build(
            'Ask someone the time.',
            'すみません、 {今|いま} {何時|なんじ} です か。',
            'now, what-hour, 「です か」.',
            { extra: ['いくら', '{半|はん}'] },
          ),
          kana(
            'Read “night”',
            ['よ', 'yo', 'A YO-yo on its string.', 'よる', 'night'],
            ['る', 'ru', 'A crazy ROUte with a loop at the end.', 'よる', 'night'],
          ),
          type(
            'It stands on a tea packet: drink it at this time. Type what you read.',
            ['よる'],
            'yo-…',
            '「よる」: evening and night.',
            { context: 'よる' },
          ),
          choose(
            'Listen. When does it start?',
            ['7:30 p.m.', '7:30 a.m.', '1:30 p.m.'],
            'You heard 「{午後|ごご} {七時|しちじ} {半|はん} です。」',
            { audio: '{午後|ごご} {七時|しちじ} {半|はん} です。' },
          ),
          speak(
            'Three clocks: it is one o’clock, half past four, and nine in the morning. Say all three.',
            [
              '{一時|いちじ} です。',
              '{四時|よじ} {半|はん} です。',
              '{午前|ごぜん} {九時|くじ} です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u6-open',
        session: 'Grammar',
        title: 'From nine to five',
        outcome: 'Say when something starts and ends, and on which day.',
        minutes: 6,
        steps: [
          scene(
            'Closed again',
            'Mia and Sam stand in front of a closed café.',
            [
              says(
                'Mia',
                'この カフェ は {何時|なんじ} から です か。',
                'When does this café open?',
                {
                  real: 'この カフェ、 {何時|なんじ} から？',
                  realMeaning: 'When does this café open?',
                },
              ),
              says(
                'Sam',
                '{九時|くじ} から {五時|ごじ} まで です。 {今|いま} は {十時|じゅうじ} です。',
                'From nine to five. It’s ten now.',
              ),
              says(
                'Mia',
                '{今日|きょう} は {何曜日|なんようび} です か。',
                'What day is it today?',
              ),
              says('Sam', '{今日|きょう} は {月曜日|げつようび} です。', 'Today’s Monday.'),
              says(
                'Mia',
                'あ。 {月曜日|げつようび} は {休|やす}み です。',
                'Oh. They’re closed on Mondays.',
              ),
              says('Sam', 'えっ、 {本当|ほんとう} です か。', 'What, really?'),
              says(
                'Mia',
                'すみません… コンビニ の コーヒー と お{茶|ちゃ} です ね。',
                'Sorry… convenience-store coffee and tea, then.',
              ),
              says('Sam', 'いい です ね。', 'Sounds good.'),
            ],
            'Museums and many small shops close on Mondays, and hairdressers on Mondays or Tuesdays.',
          ),
          rule(
            'から… まで',
            '「{九時|くじ} から」: from nine. 「{五時|ごじ} まで」: until five. You know 「から」 already, from 「カナダ から」. Both come after the word.',
            {
              examples: [
                '{十時|じゅうじ} から です。',
                '{月曜日|げつようび} から {金曜日|きんようび} まで です。',
              ],
            },
          ),
          rule(
            'The week',
            'Every day ends in 「ようび」. Sunday is the sun, Monday is the moon, as in English.',
            {
              table: [
                ['{月曜日|げつようび}', 'Monday'],
                ['{火曜日|かようび}', 'Tuesday'],
                ['{水曜日|すいようび}', 'Wednesday'],
                ['{木曜日|もくようび}', 'Thursday'],
                ['{金曜日|きんようび}', 'Friday'],
                ['{土曜日|どようび}', 'Saturday'],
                ['{日曜日|にちようび}', 'Sunday'],
              ],
            },
          ),
          teach(
            'Today or tomorrow',
            ['{今日|きょう}', 'today'],
            ['{明日|あした}', 'tomorrow'],
            ['{何曜日|なんようび} です か。', 'What day is it?'],
            ['{休|やす}み', 'day off, closed'],
            ['{何時|なんじ} まで です か。', 'Until what time?'],
          ),
          build(
            'Say: “It’s from ten to six.”',
            '{十時|じゅうじ} から {六時|ろくじ} まで です。',
            'Start, 「から」, end, 「まで」.',
            { extra: ['{半|はん}', 'の'] },
          ),
          type(
            'Ask when the shop closes. Use 「{何時|なんじ}」 and 「まで」.',
            [
              '{何時|なんじ} まで です か。',
              'お{店|みせ} は {何時|なんじ} まで です か。',
              '{今日|きょう} は {何時|なんじ} まで です か。',
              'この {店|みせ} は {何時|なんじ} まで です か。',
              '{店|みせ} は {何時|なんじ} まで です か。',
              '{何時|なんじ} まで？',
            ],
            'nanji ma…',
            '「{何時|なんじ} まで です か」.',
          ),
          choose(
            'Listen. When is it closed?',
            ['on Wednesdays', 'on Mondays', 'on Sundays'],
            'You heard 「{水曜日|すいようび} は {休|やす}み です。」',
            { audio: '{水曜日|すいようび} は {休|やす}み です。' },
          ),
          kana(
            'Read “medicine”',
            ['り', 'ri', 'Two REEds in the wind.', 'くすり', 'medicine'],
            ['ろ', 'ro', 'A crazy ROad, but with no loop at the end.', 'ふくろ', 'bag'],
          ),
          type(
            'Green sign, white letters: a shop you may need one day. Type what you read.',
            ['くすり'],
            'ku-su-…',
            '「くすり」: medicine. Shops that sell it often put it up in big letters.',
            { context: 'くすり' },
          ),
          speak(
            'Your café opens at eight and closes at half past six. It’s closed on Tuesdays. Tell a customer.',
            [
              '{八時|はちじ} から {六時|ろくじ} {半|はん} まで です。',
              '{火曜日|かようび} は {休|やす}み です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u6-phone',
        session: 'Real talk',
        title: 'Calling the shop',
        outcome: 'Get opening hours on the phone.',
        minutes: 6,
        steps: [
          scene(
            'Is he open tonight?',
            'Sam calls Taisho’s shop.',
            [
              says('Taisho', 'はい、 もしもし！', 'Yes, hello!', {
                real: 'はい もしもし！',
                realMeaning: 'Yeah, hello!',
              }),
              says(
                'Sam',
                'もしもし、 サム です。 {今日|きょう} は {何時|なんじ} まで です か。',
                'Hello, this is Sam. Until when are you open today?',
              ),
              says('Taisho', '{十一時|じゅういちじ} まで！', 'Until eleven!'),
              says(
                'Sam',
                '{十一時|じゅういちじ} です ね。 ありがとう ございます。',
                'Eleven, right. Thank you.',
              ),
              says(
                'Taisho',
                '{日曜日|にちようび} は {休|やす}み です から ね！',
                'We’re closed on Sunday, mind you!',
                {
                  real: '{日曜|にちよう} は {休|やす}み だ から な！',
                  realMeaning: 'Closed Sundays, got it?',
                },
              ),
              says('Sam', 'はい、 わかりました。 {失礼|しつれい}します。', 'Yes, got it. Goodbye.'),
            ],
            'Repeat what you heard and add 「です ね」. It checks the detail and sounds polite.',
          ),
          teach(
            'On the phone',
            ['もしもし。', 'Hello? (on the phone)', 'Never face to face.'],
            [
              '{十一時|じゅういちじ} です ね。',
              'Eleven o’clock, right?',
              'Say the detail back with 「です ね」.',
            ],
            [
              '{失礼|しつれい}します。',
              'Goodbye. (polite, on the phone)',
              'Also when you enter or leave an office.',
            ],
            ['{毎日|まいにち}', 'every day'],
          ),
          choose(
            'You heard “eight o’clock” and want to be sure. What do you say?',
            ['{八時|はちじ} です ね。', '{八時|はちじ} から です か。', '{何時|なんじ} です か。'],
            'Repeat it with 「です ね」.',
          ),
          type(
            'How do you answer a phone call from a friend?',
            ['もしもし。', 'もしもし？', 'はい、 もしもし。', 'はい。'],
            'moshi …',
            '「もしもし」: 「もし」 said twice, and always both.',
          ),
          choose(
            'Listen. How long are they open today?',
            ['until 9:30', 'until 9:00', 'from 9:30'],
            'You heard 「{今日|きょう} は {九時|くじ} {半|はん} まで です。」',
            { audio: '{今日|きょう} は {九時|くじ} {半|はん} まで です。' },
          ),
          build(
            'Ask: “Is Sunday closed too?”',
            '{日曜日|にちようび} も {休|やす}み です か。',
            '「も」 once more: Sunday too.',
            { extra: ['は', 'まで'] },
          ),
          kana(
            'Read “room”',
            ['へ', 'he', 'A mountain you can climb: HEY!', 'へや', 'room'],
            ['ぬ', 'nu', 'NOOdles with a loop at the end. 「め」 has no loop.', 'いぬ', 'dog'],
          ),
          type(
            'Two labels in Tanaka-san’s hall. Type what you read.',
            ['いぬ ねこ'],
            'i-nu …',
            'Dog and cat: the bowls are not for you.',
            { context: 'いぬ ねこ' },
          ),
          speak(
            'Call a restaurant. Say hello and your name, ask until when they are open, and repeat the answer: ten o’clock.',
            [
              'もしもし、 サム です。',
              '{今日|きょう} は {何時|なんじ} まで です か。',
              '{十時|じゅうじ} です ね。 ありがとう ございます。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u6-concert',
        session: 'Use it yourself',
        title: 'Saturday, seven o’clock',
        outcome: 'Fix a day and a time with friends.',
        minutes: 6,
        steps: [
          scene('Haru’s concert', 'Haru has news.', [
            says('Haru', '{土曜日|どようび} は ライブ です！', 'I have a gig on Saturday!', {
              real: '{土曜|どよう} ライブ だ よ！',
              realMeaning: 'Gig on Saturday!',
            }),
            says(
              'Sam',
              'すごい です ね！ {何時|なんじ} から です か。',
              'That’s amazing! From what time?',
              { real: 'すごい！ {何時|なんじ} から？', realMeaning: 'Amazing! What time?' },
            ),
            says('Haru', '{七時|しちじ} から {九時|くじ} まで です。', 'From seven to nine.'),
            says(
              'Ken',
              '{土曜日|どようび} の {夜|よる} は {仕事|しごと} です…',
              'I work Saturday nights…',
            ),
            says('Haru', '{何時|なんじ} から？', 'From when?'),
            says('Ken', '{十時|じゅうじ} から です。', 'From ten.'),
            says('Haru', '{大丈夫|だいじょうぶ} です ね！', 'Then it’s fine!', {
              real: 'じゃあ {大丈夫|だいじょうぶ} じゃん！',
              realMeaning: 'Then you’re fine!',
            }),
          ]),
          teach(
            'Making a date',
            [
              '{土曜日|どようび} の {夜|よる}',
              'Saturday night',
              '「の」 glues the day to the part of the day.',
            ],
            ['{朝|あさ}', 'morning'],
            ['{夜|よる}', 'evening, night'],
            ['{週末|しゅうまつ}', 'weekend'],
            ['ライブ', 'concert, gig'],
          ),
          match(
            'Match them.',
            ['{朝|あさ}', 'morning'],
            ['{夜|よる}', 'night'],
            ['{明日|あした}', 'tomorrow'],
            ['{週末|しゅうまつ}', 'weekend'],
          ),
          build(
            'Say: “The concert is on Friday night.”',
            'ライブ は {金曜日|きんようび} の {夜|よる} です。',
            'Friday, 「の」, night.',
            {
              extra: ['まで', '{朝|あさ}'],
              also: ['{金曜日|きんようび} の {夜|よる} は ライブ です。'],
            },
          ),
          type(
            'Ask what time the concert starts.',
            [
              'ライブ は {何時|なんじ} から です か。',
              '{何時|なんじ} から です か。',
              'ライブ {何時|なんじ} から です か。',
              '{何時|なんじ} から？',
              'ライブ は {何時|なんじ} です か。',
              '{何時|なんじ} です か。',
            ],
            '… nanji kara …',
            '「{何時|なんじ} から です か」.',
          ),
          kana(
            'The last plain ones',
            ['む', 'mu', 'A cow with its tail: MOO.', 'さむい', 'cold'],
            [
              'を',
              'o',
              'Someone stepping into cold water: OH! It only marks what you act on.',
              'すし を',
              'sushi (as the object)',
            ],
            [
              'っ',
              '(pause)',
              'A small 「つ」 is silent: it holds the next sound for one beat.',
              'まって',
              'wait',
            ],
          ),
          type(
            'A sticker on the lift door. Type what you read.',
            ['まって'],
            'ma, hold, te: double the t.',
            '「まって」: wait! You have now met every plain hiragana.',
            { context: 'まって' },
          ),
          type(
            'Ken is going to the shop. This is on his list, in Haru’s writing. Type what you read.',
            ['すし を ください'],
            'su-shi …',
            'A whole sentence, no small letters.',
            { context: 'すし を ください' },
          ),
          choose(
            'Listen. When does he work?',
            ['on Sunday morning', 'on Saturday night', 'on Sunday night'],
            'You heard 「{日曜日|にちようび} の {朝|あさ} は {仕事|しごと} です。」',
            { audio: '{日曜日|にちようび} の {朝|あさ} は {仕事|しごと} です。' },
          ),
          speak(
            'Tell your friends about your birthday party: Saturday evening, from six to eleven. Ask if that’s OK.',
            [
              'パーティー は {土曜日|どようび} の {夜|よる} です。',
              '{六時|ろくじ} から {十一時|じゅういちじ} まで です。',
              '{大丈夫|だいじょうぶ} です か。',
            ],
            {
              mission: {
                checks: [
                  'the day, then 「の」, then the evening',
                  '「から」 and 「まで」 after the times',
                  'the long sound in 「どようび」',
                ],
                twist: 'Ken works on Saturday from nine. React, and offer another day.',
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
      id: 'ja-a1-u7',
      number: 7,
      icon: 'coffee-outline',
      title: 'Mainichi',
      canDo: 'Say what you do every day, and what you don’t.',
    },
    [
      {
        id: 'ja-a1-u7-day',
        session: 'Words',
        title: 'My day, Ken’s night',
        outcome: 'Say when you get up, eat, work and sleep.',
        minutes: 6,
        steps: [
          scene('Two people, one kitchen', 'Seven in the morning. For Ken it is evening.', [
            says(
              'Sam',
              'おはよう ございます。 {今|いま} から {仕事|しごと} です か。',
              'Good morning. Off to work now?',
            ),
            says('Ken', 'いいえ、 {今|いま} から {寝|ね}ます。', 'No, I’m going to bed now.', {
              real: 'いや、 {今|いま} から {寝|ね}る。',
              realMeaning: 'Nah, going to bed now.',
            }),
            says('Sam', 'えっ。 {毎日|まいにち} です か。', 'What? Every day?'),
            says(
              'Ken',
              'はい。 {毎日|まいにち} {朝|あさ} {七時|しちじ} に {寝|ね}ます。 {四時|よじ} に {起|お}きます。',
              'Yes. Every day I go to bed at seven in the morning and get up at four.',
              {
                real: 'うん。 {毎日|まいにち} {朝|あさ} {七時|しちじ} に {寝|ね}て、 {四時|よじ} に {起|お}きる。',
                realMeaning: 'Yep. Bed at seven, up at four, every day.',
              },
            ),
            says('Sam', '{私|わたし} は {七時|しちじ} に {起|お}きます。', 'I get up at seven.'),
            says('Ken', '…おやすみなさい。', '…Good night.'),
          ]),
          teach(
            'A day in verbs',
            ['{起|お}きます', 'get up'],
            ['{寝|ね}ます', 'go to bed, sleep'],
            ['{食|た}べます', 'eat'],
            ['{飲|の}みます', 'drink'],
            ['{働|はたら}きます', 'work'],
            ['{勉強|べんきょう}します', 'study', 'Hold the long yō: 「べんきょう」.'],
          ),
          rule(
            'One form for everybody',
            '「{食|た}べます」 is I eat, you eat, she eats, they eat, and also “will eat”. Nothing changes. The verb comes last; only small words like 「か」 follow it.',
            {
              examples: [
                '{私|わたし} は {七時|しちじ} に {起|お}きます。',
                'ケンさん は {夜|よる} {働|はたら}きます。',
              ],
            },
          ),
          rule(
            'At a time: 「に」',
            'A clock time takes 「に」: 「{七時|しちじ} に」, at seven. 「{毎日|まいにち}」, 「{今日|きょう}」 and 「{明日|あした}」 stand without it.',
            {
              table: [
                ['{七時|しちじ} に {起|お}きます。', 'I get up at 7.'],
                ['{毎日|まいにち} {起|お}きます。', 'I get up every day.'],
              ],
            },
          ),
          match(
            'Match them.',
            ['{起|お}きます', 'get up'],
            ['{寝|ね}ます', 'go to bed'],
            ['{食|た}べます', 'eat'],
            ['{飲|の}みます', 'drink'],
          ),
          type(
            'Say you get up at six.',
            [
              '{六時|ろくじ} に {起|お}きます。',
              '{私|わたし} は {六時|ろくじ} に {起|お}きます。',
              '{毎日|まいにち} {六時|ろくじ} に {起|お}きます。',
            ],
            'roku-ji ni …',
            '「{六時|ろくじ} に {起|お}きます」.',
          ),
          build(
            'Say: “Every day I go to bed at eleven.”',
            '{毎日|まいにち} {十一時|じゅういちじ} に {寝|ね}ます。',
            'The verb waits until the end.',
            { extra: ['から', '{起|お}きます。'] },
          ),
          choose(
            'Listen. What does she do at eight?',
            ['She eats.', 'She works.', 'She goes to bed.'],
            'You heard 「{八時|はちじ} に {食|た}べます。」',
            { audio: '{八時|はちじ} に {食|た}べます。' },
          ),
          kana(
            'Two small lines: k becomes g',
            ['が', 'ga', '「か」 with two lines. Your throat buzzes: ga.', 'がくせい', 'student'],
            ['ぎ', 'gi', '「き」 with two lines.', 'おにぎり', 'rice ball'],
            ['ぐ', 'gu', '「く」 with two lines.', 'すぐ', 'right away'],
            ['げ', 'ge', '「け」 with two lines.', 'げんき', 'well, lively'],
            ['ご', 'go', '「こ」 with two lines.', 'ごご', 'afternoon'],
          ),
          type(
            'You have bought twenty of these by now. Type what you read.',
            ['おにぎり'],
            'o-ni-…',
            '「おにぎり」, without help.',
            { context: 'おにぎり' },
          ),
          speak(
            'Tell Haru about your day: when you get up, that you work, and when you go to bed.',
            [
              '{七時|しちじ} に {起|お}きます。',
              '{九時|くじ} から {五時|ごじ} まで {働|はたら}きます。',
              '{十一時|じゅういちじ} に {寝|ね}ます。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u7-object',
        session: 'Grammar',
        title: 'Coffee, yes. Breakfast, no.',
        outcome: 'Say what you eat and drink, and what you don’t.',
        minutes: 6,
        steps: [
          scene('Breakfast interview', 'Tanaka-san cannot believe what her tenants eat.', [
            says(
              'Tanaka-san',
              'ハルさん、 {朝|あさ}ご{飯|はん} を {食|た}べます か。',
              'Haru, do you eat breakfast?',
            ),
            says(
              'Haru',
              'いいえ、 {食|た}べません。 コーヒー を {飲|の}みます。',
              'No, I don’t. I drink coffee.',
              {
                real: 'いえ、 コーヒー だけ です。',
                realMeaning: 'No, just coffee.',
              },
            ),
            says('Tanaka-san', 'サムさん は？', 'And you, Sam?'),
            says(
              'Sam',
              '{私|わたし} は パン と {卵|たまご} を {食|た}べます。',
              'I eat bread and eggs.',
            ),
            says('Tanaka-san', 'いい です ね。 モチ は？', 'Good. And Mochi?'),
            says(
              'Haru',
              'モチ は {魚|さかな} を {食|た}べます。 …{私|わたし} の {魚|さかな} です。',
              'Mochi eats fish. …My fish.',
            ),
          ]),
          rule(
            '「を」 marks what you act on',
            'The thing you eat, drink, read or watch takes 「を」, said o: 「コーヒー を {飲|の}みます」.',
            {
              examples: ['パン を {食|た}べます。', 'お{茶|ちゃ} を {飲|の}みます。'],
            },
          ),
          rule(
            'Don’t: 「ません」',
            'Change 「ます」 to 「ません」: 「{食|た}べます」, I eat; 「{食|た}べません」, I don’t. You have used it since Unit 2, in 「わかりません」.',
            {
              table: [
                ['{飲|の}みます', '{飲|の}みません'],
                ['{起|お}きます', '{起|お}きません'],
                ['{働|はたら}きます', '{働|はたら}きません'],
              ],
            },
          ),
          teach(
            'On the table',
            ['{朝|あさ}ご{飯|はん}', 'breakfast', '「ご{飯|はん}」 is cooked rice, and any meal.'],
            ['{晩|ばん}ご{飯|はん}', 'dinner'],
            ['パン', 'bread'],
            ['{卵|たまご}', 'egg'],
            ['{魚|さかな}', 'fish'],
            ['{肉|にく}', 'meat'],
          ),
          build(
            'They offer you grilled meat. Say: “Meat? I don’t eat it.”',
            '{肉|にく} は {食|た}べません。',
            '「は」 is natural in a “not” sentence: as for meat, I don’t eat it. 「{肉|にく} を {食|た}べません」 is correct too.',
            { extra: ['{食|た}べます。', 'に'] },
          ),
          type(
            'Say you drink tea every day.',
            [
              '{毎日|まいにち} お{茶|ちゃ} を {飲|の}みます。',
              '{私|わたし} は {毎日|まいにち} お{茶|ちゃ} を {飲|の}みます。',
              'お{茶|ちゃ} を {毎日|まいにち} {飲|の}みます。',
              '{毎日|まいにち} お{茶|ちゃ} {飲|の}みます。',
            ],
            'mainichi ocha o …',
            '「{毎日|まいにち} お{茶|ちゃ} を {飲|の}みます」.',
          ),
          choose(
            '「{朝|あさ}ご{飯|はん} を {食|た}べます か。」 You never do. What do you say?',
            ['いいえ、 {食|た}べません。', 'いいえ、 {飲|の}みません。', 'はい、 {食|た}べます。'],
            'Answer with the same verb, turned into “not”.',
          ),
          kana(
            'Two small lines: s becomes z, t becomes d',
            ['ざ', 'za', '「さ」 with two lines.', 'ぎょうざ', 'dumplings'],
            ['じ', 'ji', '「し」 with two lines. Not zi: ji.', 'さんじ', 'three o’clock'],
            ['ぜ', 'ze', '「せ」 with two lines.', 'ぜんぶ', 'all, everything'],
            ['ぞ', 'zo', '「そ」 with two lines.', 'どうぞ', 'please, go ahead'],
            ['で', 'de', '「て」 with two lines.', 'です', 'is, am, are'],
            ['ど', 'do', '「と」 with two lines.', 'どこ', 'where'],
          ),
          type(
            'A question on a map. Type what you read.',
            ['どこ です か'],
            'do-ko …',
            'You read a whole question.',
            { context: 'どこ です か' },
          ),
          speak(
            'Tell Tanaka-san what you have for breakfast, what you drink, and what you don’t eat.',
            [
              'パン を {食|た}べます。',
              'コーヒー を {飲|の}みます。',
              '{魚|さかな} は {食|た}べません。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u7-smalltalk',
        session: 'Real talk',
        title: 'What do you do on weekends?',
        outcome: 'Chat about free time with someone you just met.',
        minutes: 6,
        steps: [
          scene('Language exchange', 'A café in Shimokitazawa. Yuki and Sam talk about weekends.', [
            says(
              'Yuki',
              '{週末|しゅうまつ} は {何|なに} を します か。',
              'What do you do on weekends?',
              {
                real: '{週末|しゅうまつ}、 {何|なに} してる の？',
                realMeaning: 'What do you do on weekends?',
              },
            ),
            says(
              'Sam',
              'よく {映画|えいが} を {見|み}ます。 ゆきさん は？',
              'I often watch films. And you?',
            ),
            says(
              'Yuki',
              '{私|わたし} は {時々|ときどき} {料理|りょうり} を します。',
              'I cook sometimes.',
            ),
            says(
              'Sam',
              'いい です ね。 {何|なに} を {作|つく}ります か。',
              'Nice. What do you make?',
            ),
            says(
              'Yuki',
              'カレー です。 …{毎週|まいしゅう} カレー です。',
              'Curry. …It’s curry every week.',
            ),
          ]),
          teach(
            'Free time',
            [
              '{何|なに} を します か。',
              'What do you do?',
              '「{何|なに}」 before 「を」 is said nani.',
            ],
            ['{見|み}ます', 'watch, look at'],
            ['{聞|き}きます', 'listen to; ask'],
            ['{読|よ}みます', 'read'],
            ['します', 'do, play'],
            ['よく', 'often'],
            ['{時々|ときどき}', 'sometimes'],
            ['{映画|えいが}', 'film'],
          ),
          build(
            'Say: “I often listen to music.”',
            'よく {音楽|おんがく} を {聞|き}きます。',
            'How often, then what, then the verb.',
            { extra: ['{見|み}ます。', 'に'] },
          ),
          choose(
            'Which one goes with 「{読|よ}みます」?',
            ['{本|ほん} を', '{音楽|おんがく} を', '{映画|えいが} を'],
            '「{本|ほん} を {読|よ}みます」: read a book.',
          ),
          type(
            'Ask your new friend what they do on weekends.',
            [
              '{週末|しゅうまつ} は {何|なに} を します か。',
              '{週末|しゅうまつ} {何|なに} を します か。',
              '{週末|しゅうまつ} に {何|なに} を します か。',
              '{週末|しゅうまつ} は {何|なに} します か。',
            ],
            'shuumatsu wa nani o …',
            '「{週末|しゅうまつ} は {何|なに} を します か」. The best small-talk question there is.',
          ),
          choose(
            'Listen. What does he do sometimes?',
            ['He reads.', 'He cooks.', 'He watches films.'],
            'You heard 「{時々|ときどき} {本|ほん} を {読|よ}みます。」',
            { audio: '{時々|ときどき} {本|ほん} を {読|よ}みます。' },
          ),
          kana(
            'Two small lines: h becomes b',
            ['ば', 'ba', '「は」 with two lines.', 'おばあさん', 'grandmother'],
            ['び', 'bi', '「ひ」 with two lines.', 'どようび', 'Saturday'],
            ['ぶ', 'bu', '「ふ」 with two lines.', 'ぜんぶ', 'all, everything'],
            ['べ', 'be', '「へ」 with two lines.', 'たべます', 'eat'],
            ['ぼ', 'bo', '「ほ」 with two lines.', 'ぼうし', 'hat'],
          ),
          type(
            'It’s on Haru’s calendar, with a guitar next to it. Type what you read.',
            ['どようび'],
            'do-yo-u-bi.',
            '「どようび」: Saturday, the concert.',
            { context: 'どようび' },
          ),
          speak(
            'Someone at the exchange asks what you do on weekends. Answer with two things, and ask back.',
            [
              'よく {音楽|おんがく} を {聞|き}きます。',
              '{時々|ときどき} {映画|えいが} を {見|み}ます。',
              'ゆきさん は {何|なに} を します か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u7-write',
        session: 'Use it yourself',
        title: 'A day in your life',
        outcome: 'Tell your whole day, and ask about someone else’s.',
        minutes: 7,
        steps: [
          scene('Taisho’s day', 'It’s late. The last guest asks a question.', [
            says(
              'Sam',
              '{大将|たいしょう} は {何時|なんじ} に {起|お}きます か。',
              'What time do you get up, boss?',
            ),
            says('Taisho', '{四時|よじ}！', 'Four!'),
            says('Sam', 'え、 {四時|よじ} です か！', 'What, four?'),
            says(
              'Taisho',
              '{四時|よじ} に {起|お}きます。 スープ を {作|つく}ります。 {十一時|じゅういちじ} から {働|はたら}きます。',
              'I get up at four. I make the soup. I work from eleven.',
              {
                real: '{四時|よじ} に {起|お}きて、 スープ {作|つく}って、 {十一時|じゅういちじ} から {店|みせ} だ。',
                realMeaning: 'Up at four, make the soup, shop from eleven.',
              },
            ),
            says('Sam', '{何時|なんじ} に {寝|ね}ます か。', 'What time do you go to bed?'),
            says('Taisho', '…ラーメン は {寝|ね}ません！', '…Ramen never sleeps!', {
              real: '…ラーメン は {寝|ね}ない！',
              realMeaning: '…Ramen never sleeps!',
            }),
          ]),
          teach(
            'Putting a day together',
            ['それから', 'and then', 'Starts the next sentence.'],
            [
              '{家|いえ} に {帰|かえ}ります',
              'go home',
              '「{家|いえ}」 is the house, 「{帰|かえ}ります」 return. 「に」: to.',
            ],
            ['{作|つく}ります', 'make, cook'],
            [
              'お{風呂|ふろ} に {入|はい}ります',
              'take a bath',
              '「お{風呂|ふろ}」 is the bath, 「{入|はい}ります」 go in. Evenings, and it’s hot.',
            ],
          ),
          build(
            'Say: “I go home at six.”',
            '{六時|ろくじ} に {家|いえ} に {帰|かえ}ります。',
            'Two 「に」: at a time, and to a place.',
            { extra: ['を', 'から'] },
          ),
          type(
            'Connect: “And then I eat dinner.”',
            [
              'それから {晩|ばん}ご{飯|はん} を {食|た}べます。',
              'それから、 {晩|ばん}ご{飯|はん} を {食|た}べます。',
              'それから {私|わたし} は {晩|ばん}ご{飯|はん} を {食|た}べます。',
            ],
            'sorekara ban-…',
            '「それから {晩|ばん}ご{飯|はん} を {食|た}べます」.',
          ),
          match(
            'What belongs together?',
            ['コーヒー を', '{飲|の}みます'],
            ['{映画|えいが} を', '{見|み}ます'],
            ['{晩|ばん}ご{飯|はん} を', '{作|つく}ります'],
            ['{家|いえ} に', '{帰|かえ}ります'],
          ),
          kana(
            'A small circle: h becomes p',
            ['ぱ', 'pa', '「は」 with a bubble that goes POP: pa.', 'いっぱい', 'full, a lot'],
            ['ぴ', 'pi', '「ひ」 with a bubble.', 'ぴかぴか', 'shiny'],
            ['ぷ', 'pu', '「ふ」 with a bubble.', 'てんぷら', 'tempura'],
            ['ぺ', 'pe', '「へ」 with a bubble.', 'ぺこぺこ', 'starving'],
            ['ぽ', 'po', '「ほ」 with a bubble.', 'さんぽ', 'a walk'],
          ),
          type(
            'It’s written on the lid in the fridge. Type what you read.',
            ['わたし の てんぷら'],
            'wa-ta-shi no …',
            '“My tempura.” Hands off.',
            { context: 'わたし の てんぷら' },
          ),
          choose(
            'Listen. In what order does she do things?',
            [
              'She goes home, then takes a bath.',
              'She takes a bath, then goes home.',
              'She eats, then goes home.',
            ],
            'You heard 「{七時|しちじ} に {家|いえ} に {帰|かえ}ります。 それから お{風呂|ふろ} に {入|はい}ります。」',
            {
              audio:
                '{七時|しちじ} に {家|いえ} に {帰|かえ}ります。 それから お{風呂|ふろ} に {入|はい}ります。',
            },
          ),
          speak(
            'Tell your whole day in four sentences, from getting up to going to bed.',
            [
              '{七時|しちじ} に {起|お}きます。',
              '{朝|あさ}ご{飯|はん} を {食|た}べます。 それから {働|はたら}きます。',
              '{六時|ろくじ} に {家|いえ} に {帰|かえ}ります。',
              '{十一時|じゅういちじ} に {寝|ね}ます。',
            ],
            {
              mission: {
                checks: [
                  '「に」 after every clock time',
                  'the verb at the end',
                  'one 「それから」',
                ],
                twist:
                  'Now it’s Sunday, and everything is different. Tell that day, with one thing you don’t do.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
