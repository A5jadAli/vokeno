import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 1 and 2 (docs/japanese-a1-curriculum-plan.md): the front door of a share
// house in Koenji, and the kitchen table. Words stand apart; `written` in japanese/text.ts joins
// them into normal writing for the voice.

export const japaneseA1Units1to2 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u1',
      number: 1,
      icon: 'home-heart',
      title: 'Hajimemashite',
      canDo: 'Greet people, say who you are, and say thank you and sorry.',
    },
    [
      {
        id: 'ja-a1-u1-door',
        session: 'Words',
        title: 'At the front door',
        outcome: 'Get someone’s attention, say hello and say your name.',
        minutes: 5,
        steps: [
          scene(
            'A new front door',
            'Sam is moving into a share house in Tokyo. An older lady opens the door.',
            [
              says('Sam', 'すみません。', 'Excuse me.'),
              says('Tanaka-san', 'はい。', 'Yes?'),
              says('Sam', 'こんにちは。 サム です。', 'Hello. I’m Sam.'),
              says('Tanaka-san', 'ああ、 サムさん！ どうぞ。', 'Ah, Sam! Come in.'),
              says('Sam', 'ありがとう ございます。', 'Thank you.'),
            ],
            'The small letters under the words are for now. They go away as you learn to read.',
          ),
          teach(
            'Five words that open doors',
            [
              'すみません。',
              'Excuse me. / Sorry.',
              'The most useful word in Japan. It does both jobs.',
            ],
            ['はい。', 'Yes.', 'Also “yes?” when someone calls you.'],
            ['こんにちは。', 'Hello.', 'From late morning until it gets dark.'],
            ['どうぞ。', 'Please, go ahead.', 'Come in, sit down, take it: all 「どうぞ」.'],
            ['ありがとう ございます。', 'Thank you.'],
          ),
          choose(
            'You need help from someone on the street. What do you say first?',
            ['すみません。', 'どうぞ。', 'はい。'],
            '「すみません」 gets attention politely, and it says sorry too.',
          ),
          choose(
            'Listen. What did she say?',
            ['Thank you.', 'Excuse me.', 'Come in.'],
            'You heard 「ありがとう ございます。」',
            { audio: 'ありがとう ございます。' },
          ),
          build(
            'Say: “I’m Sam.”',
            'サム です。',
            'Name first, then 「です」. That is a whole sentence.',
            {
              extra: ['どうぞ。'],
            },
          ),
          kana(
            'Your first two characters',
            ['は', 'ha', 'A person with a big belly: HA HA!', 'はい', 'yes'],
            ['い', 'i', 'Two EEls side by side: ee.', 'はい', 'yes'],
          ),
          type(
            'Read it, and type what you read.',
            ['はい'],
            'ha, then i.',
            '「は」 and 「い」: 「はい」, yes. You read Japanese.',
            { context: 'はい' },
          ),
          type(
            'You bump into someone. Write “sorry”.',
            ['すみません。'],
            'It starts with su…: su-mi-ma-…',
            '「すみません」 for a small bump, a question, or to call a waiter.',
          ),
          speak(
            'You are at the door. Get her attention, say hello, and say who you are.',
            ['すみません。', 'こんにちは。', 'サム です。'],
            { tip: 'Every beat has the same length: ko-n-ni-chi-wa is five even beats.' },
          ),
        ],
      },
      {
        id: 'ja-a1-u1-names',
        session: 'Grammar',
        title: 'Who is who?',
        outcome: 'Say and ask who someone is.',
        minutes: 6,
        steps: [
          scene('Shoes off', 'In the hall Sam meets a woman with a guitar.', [
            says('Haru', 'あ、 こんにちは！', 'Oh, hello!', {
              real: 'あ、 どうも！',
              realMeaning: 'Oh, hi!',
            }),
            says('Sam', 'こんにちは。 ケンさん です か。', 'Hello. Are you Ken?'),
            says(
              'Haru',
              'いいえ、 {違|ちが}います。 {私|わたし} は ハル です。',
              'No, I’m not. I’m Haru.',
              {
                real: 'ううん、 ちがう よ。 ハル です。',
                realMeaning: 'Nope. I’m Haru.',
              },
            ),
            says('Sam', 'すみません！ {私|わたし} は サム です。', 'Sorry! I’m Sam.'),
            says('Haru', 'サムさん です ね。', 'Sam, right!'),
          ]),
          rule(
            'A は B です',
            '「{私|わたし} は サム です」 is “as for me: Sam”. 「は」 points at who or what you talk about; as that pointer it is said wa. 「です」 is am, is and are, always the same.',
            { examples: ['{私|わたし} は サム です。', 'ハルさん です。'] },
          ),
          build('Say: “I am Sam.”', '{私|わたし} は サム です。', 'Me, pointer, Sam, 「です」.', {
            extra: ['か。'],
          }),
          teach(
            'Ask and answer',
            ['{私|わたし}', 'I, me', 'Often left out: 「サム です」 is enough.'],
            ['〜さん', 'Mr, Mrs, Ms', 'After other people’s names, never your own.'],
            [
              'ケンさん です か。',
              'Are you Ken?',
              '「か」 at the end makes a question. The order stays.',
            ],
            ['はい、 そう です。', 'Yes, that’s right.'],
            [
              'いいえ、 {違|ちが}います。',
              'No, that’s wrong.',
              '「いいえ」 is no. 「{違|ちが}います」: that’s not right.',
            ],
          ),
          choose(
            'How do you introduce yourself?',
            ['サム です。', 'サムさん です。', 'サム です か。'],
            'No 「さん」 for yourself. It is a politeness you give to others.',
          ),
          build(
            'Ask: “Are you Haru?”',
            'ハルさん です か。',
            'The statement plus 「か」. Nothing moves.',
            { extra: ['{私|わたし}'] },
          ),
          type(
            'Someone asks if you are Ken. You are not. Write “No, that’s wrong.”',
            [
              'いいえ、 {違|ちが}います。',
              '{違|ちが}います。',
              'ううん、 ちがう よ。',
              'ちがう よ。',
            ],
            'iie, chiga…',
            '「{違|ちが}います」 is the clear, polite way to correct someone.',
          ),
          kana(
            'Two more characters',
            ['え', 'e', 'An Energetic runner in a cape.', 'いいえ', 'no'],
            ['う', 'u', 'Someone lifting a box: OOF!', 'うえ', 'up, above'],
          ),
          choose(
            'Read it: 「いいえ」',
            ['no', 'yes', 'I'],
            'i-i-e: hold the i for two beats. That long i makes it “no”.',
          ),
          speak('Point at two people and yourself: ask who they are, then say who you are.', [
            'ハルさん です か。',
            'ケンさん です か。',
            '{私|わたし} は サム です。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u1-nice',
        session: 'Real talk',
        title: 'Nice to meet you',
        outcome: 'Do a real Japanese introduction, start to finish.',
        minutes: 6,
        steps: [
          scene(
            'Morning in the kitchen',
            'Ken comes home from his night shift. It is seven in the morning.',
            [
              says('Ken', 'おはよう ございます。', 'Good morning.', {
                real: 'おはよう。',
                realMeaning: 'Morning.',
              }),
              says(
                'Sam',
                'おはよう ございます。 はじめまして。 サム です。',
                'Good morning. Nice to meet you. I’m Sam.',
              ),
              says('Ken', 'はじめまして。 ケン です。', 'Nice to meet you. I’m Ken.', {
                real: 'あ、 ケン です。',
                realMeaning: 'Oh, I’m Ken.',
              }),
              says('Sam', 'よろしく お{願|ねが}いします。', 'I look forward to living with you.'),
              says('Ken', 'こちらこそ。 …おやすみなさい。', 'Likewise. …Good night.', {
                real: 'こちらこそ。 …おやすみ。',
                realMeaning: 'Same here. …Night.',
              }),
            ],
          ),
          teach(
            'The three-part introduction',
            ['はじめまして。', 'Nice to meet you.', 'Only the very first time.'],
            [
              'よろしく お{願|ねが}いします。',
              'Please be good to me.',
              'The usual end of an introduction. English has no such line; just say it.',
            ],
            [
              'こちらこそ。',
              'Same to you.',
              'The perfect reply to 「よろしく お{願|ねが}いします」.',
            ],
          ),
          teach(
            'Hello changes with the day',
            ['おはよう ございます。', 'Good morning.', 'To friends just 「おはよう」.'],
            ['こんばんは。', 'Good evening.', 'Once it is dark.'],
            ['おやすみなさい。', 'Good night.', 'Before sleep, or when you part late at night.'],
          ),
          match(
            'When do you say it?',
            ['おはよう ございます。', '7 in the morning'],
            ['こんにちは。', '2 in the afternoon'],
            ['こんばんは。', '8 in the evening'],
            ['おやすみなさい。', 'before bed'],
          ),
          build(
            'Your new neighbour gives her name. Finish your introduction politely.',
            'よろしく お{願|ねが}いします。',
            'Two words that most introductions end with.',
            { extra: ['こんばんは。', 'です。'] },
          ),
          choose(
            'Listen. What time of day is it?',
            ['evening', 'early morning', 'bedtime'],
            'You heard 「こんばんは。」',
            { audio: 'こんばんは。 サムさん です か。' },
          ),
          kana(
            'Characters for lunch',
            ['す', 'su', 'A SUperhero on a swing, with one curl.', 'すし', 'sushi'],
            ['し', 'shi', 'A fishing hook: SHE caught one.', 'すし', 'sushi'],
          ),
          choose(
            'A blue curtain over a shop says 「すし」. What do they sell?',
            ['sushi', 'noodles', 'tea'],
            'su-shi. You can now find dinner on your own.',
          ),
          type(
            'Meeting someone for the first time: write “Nice to meet you.”',
            ['はじめまして。'],
            'haji-me-…',
            '「はじめまして」 comes from “beginning”, so it is only for first meetings.',
          ),
          speak('Meet Ken in the kitchen. It is morning, and you have never met.', [
            'おはよう ございます。',
            'はじめまして。 サム です。',
            'よろしく お{願|ねが}いします。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u1-home',
        session: 'Use it yourself',
        title: 'I’m home!',
        outcome: 'Say the four lines every Japanese home says, every day.',
        minutes: 6,
        steps: [
          scene(
            'Out and back',
            'Haru leaves for band practice, and comes back late.',
            [
              says('Haru', 'いってきます！', 'I’m off!'),
              says('Tanaka-san', 'いってらっしゃい。', 'Have a good day.'),
              says('Haru', 'ただいま！', 'I’m home!'),
              says('Tanaka-san', 'おかえりなさい。', 'Welcome back.', {
                real: 'おかえり。',
                realMeaning: 'Welcome back.',
              }),
            ],
            'These four come in pairs. Japanese families, housemates and even offices say them daily.',
          ),
          teach(
            'Leaving and coming home',
            ['いってきます。', 'I’m off. (I’ll be back.)', 'You say it when you leave.'],
            [
              'いってらっしゃい。',
              'See you later. (Go and come back.)',
              'The one who stays says it.',
            ],
            ['ただいま。', 'I’m home.'],
            ['おかえりなさい。', 'Welcome back.'],
          ),
          match(
            'Match each line with its answer.',
            ['いってきます。', 'いってらっしゃい。'],
            ['ただいま。', 'おかえりなさい。'],
            ['はじめまして。', 'はじめまして。 ハル です。'],
            ['よろしく お{願|ねが}いします。', 'こちらこそ。'],
          ),
          choose(
            'Listen. Your housemate is at the door with a bag. What do you answer?',
            ['いってらっしゃい。', 'おかえりなさい。', 'ただいま。'],
            'He is leaving: 「いってきます」. So he gets 「いってらっしゃい」.',
            { audio: 'いってきます。' },
          ),
          type(
            'You open the door after a long day. What do you call out?',
            ['ただいま。'],
            'tada-…',
            'Someone will call back 「おかえりなさい」. That is when it starts to feel like home.',
          ),
          build(
            'Ken comes home and says 「ただいま」. Answer him.',
            'おかえりなさい。',
            'One fixed word: 「おかえりなさい」. At home the short 「おかえり」 works too.',
            { extra: ['いってきます。', 'おやすみなさい。'] },
          ),
          kana(
            'Now you can read “I”',
            ['わ', 'wa', 'A WAsp with a round back, landing on a stick.', 'わたし', 'I, me'],
            ['た', 'ta', 'It looks like the letters t and a.', 'わたし', 'I, me'],
          ),
          choose(
            'Read it: 「わたし」',
            ['I, me', 'you', 'sushi'],
            'wa-ta-shi. Look: no small letters under it. You can read these three yourself now.',
          ),
          type(
            'You are Sam for a moment. Write: “I am Sam.”',
            ['{私|わたし} は サム です。', 'サム です。'],
            'watashi wa … desu',
            '「{私|わたし} は サム です」, or simply 「サム です」.',
          ),
          speak(
            'Your first full day: greet Tanaka-san in the morning, leave the house, and come home.',
            ['おはよう ございます。', 'いってきます。', 'ただいま。'],
            {
              mission: {
                checks: ['every beat the same length', 'the long ō in ohayō', 'a clear -masu'],
                twist:
                  'Now it is evening and you meet a new neighbour. Greet, say your name, and finish politely.',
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
      id: 'ja-a1-u2',
      number: 2,
      icon: 'earth',
      title: 'Doko kara?',
      canDo: 'Say where you are from and what you do, and ask other people.',
    },
    [
      {
        id: 'ja-a1-u2-from',
        session: 'Words',
        title: 'Where are you from?',
        outcome: 'Say your country and ask for theirs.',
        minutes: 6,
        steps: [
          scene(
            'Curry night',
            'Everyone sits down together for the first time. Mia is visiting.',
            [
              says(
                'Mia',
                'こんばんは。 はじめまして。 ミア です。',
                'Good evening. Nice to meet you. I’m Mia.',
              ),
              says(
                'Sam',
                'はじめまして。 ミアさん は どこ から です か。',
                'Nice to meet you. Where are you from, Mia?',
              ),
              says('Mia', 'ブラジル から です。 サムさん は？', 'From Brazil. And you?'),
              says('Sam', 'カナダ から です。', 'From Canada.'),
              says('Haru', '{私|わたし} は {日本|にほん} から です！', 'And I’m from Japan!', {
                real: '{私|わたし}、 {日本|にほん} から！',
                realMeaning: 'Me? Japan!',
              }),
            ],
            '「サムさん は？」 is a whole question: “And Sam?” Use the name where English says “you”.',
          ),
          teach(
            'Where from',
            ['どこ', 'where'],
            [
              'どこ から です か。',
              'Where are you from?',
              '「から」 is “from”, and it comes after the place.',
            ],
            [
              'カナダ から です。',
              'I’m from Canada.',
              'The answer to that question. To introduce yourself, say 「カナダ から きました」: I came from Canada.',
            ],
            [
              '{日本|にほん}',
              'Japan',
              'Most other countries sound familiar: 「インド」, 「フランス」, 「パキスタン」.',
            ],
            ['サムさん は？', 'And you, Sam?', 'Say the name. A word for “you” can sound cold.'],
          ),
          build('Say: “I’m from Canada.”', 'カナダ から です。', 'Place first, then 「から」.', {
            extra: ['は', 'どこ'],
          }),
          choose(
            'Listen. Where is she from?',
            ['India', 'Japan', 'France'],
            'You heard 「インド から です。」',
            { audio: 'はじめまして。 インド から です。' },
          ),
          build(
            'Ask Mia where she is from.',
            'ミアさん は どこ から です か。',
            'Mia, pointer, where, from. English says it almost backwards.',
            { extra: ['{私|わたし}'] },
          ),
          kana(
            'Read “from”',
            ['か', 'ka', 'A KArate kick with a spark.', 'から', 'from'],
            ['ら', 'ra', 'A RAbbit sitting up, ears back.', 'から', 'from'],
          ),
          choose(
            'Read it: 「から」',
            ['from', 'where', 'I'],
            'ka-ra: 「カナダ から」, from Canada.',
          ),
          type(
            'Ask “Where are you from?” Use 「どこ」.',
            ['どこ から です か。', 'どこ から きました か。', 'どこ から？'],
            'doko kara …',
            '「どこ から です か」 works with everybody.',
          ),
          speak('Meet Mia: say hello for the first time, say where you are from, and ask her.', [
            'はじめまして。 サム です。',
            'カナダ から きました。 ミアさん は どこ から です か。',
            'よろしく お{願|ねが}いします。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u2-also',
        session: 'Grammar',
        title: 'Me too',
        outcome: 'Say what you do, and that you do it too.',
        minutes: 6,
        steps: [
          scene('What does everyone do?', 'Second helping of curry.', [
            says('Haru', 'サムさん は {学生|がくせい} です か。', 'Are you a student, Sam?', {
              real: 'サムさん、 {学生|がくせい}？',
              realMeaning: 'You a student, Sam?',
            }),
            says('Sam', 'はい、 {学生|がくせい} です。 ハルさん は？', 'Yes, I am. And you?'),
            says('Haru', '{私|わたし} も {学生|がくせい} です。', 'I’m a student too.'),
            says('Mia', '{私|わたし} は {会社員|かいしゃいん} です。', 'I work for a company.'),
            says(
              'Sam',
              'ケンさん も {会社員|かいしゃいん} です か。',
              'Does Ken work for a company too?',
            ),
            says(
              'Haru',
              'いいえ、 ケンさん は コンビニ です。',
              'No, Ken’s at the convenience store.',
              {
                real: 'ううん、 ケン は コンビニ。',
                realMeaning: 'Nah, with Ken it’s the convenience store.',
              },
            ),
          ]),
          teach(
            'What people do',
            ['{学生|がくせい}', 'student'],
            [
              '{先生|せんせい}',
              'teacher',
              'A title too: 「たなか {先生|せんせい}」. Never put it on your own name.',
            ],
            [
              '{会社員|かいしゃいん}',
              'company employee',
              'What most people with a job call themselves.',
            ],
            ['{仕事|しごと}', 'work, job'],
          ),
          rule(
            '「も」 means “too”',
            '「も」 takes the place of 「は」. 「{私|わたし} は {学生|がくせい} です」: I am a student. 「{私|わたし} も {学生|がくせい} です」: me too.',
            {
              examples: [
                '{私|わたし} も {学生|がくせい} です。',
                'ミアさん も ブラジル から です か。',
              ],
            },
          ),
          build(
            'Haru is a student. So are you. Say: “I’m a student too.”',
            '{私|わたし} も {学生|がくせい} です。',
            '「も」 instead of 「は」, never both.',
            { extra: ['は'] },
          ),
          choose(
            'Complete: 「ミアさん は {会社員|かいしゃいん} です。」 「ケンさん ___ {会社員|かいしゃいん} です。」 (Ken too)',
            ['も', 'は', 'から'],
            '“Too” is 「も」.',
          ),
          type(
            'Write: “I’m a student.”',
            ['{学生|がくせい} です。', '{私|わたし} は {学生|がくせい} です。'],
            'gaku-sei …',
            '「{学生|がくせい} です」 is enough; 「{私|わたし} は」 is clear from the moment.',
          ),
          kana(
            'Read “Japan”',
            ['に', 'ni', 'A NEEdle and thread.', 'にほん', 'Japan'],
            ['ほ', 'ho', '「は」 with a hat on: HO HO, Santa.', 'にほん', 'Japan'],
            ['ん', 'n', 'It looks like a handwritten n.', 'にほん', 'Japan'],
          ),
          type(
            'It stands on a children’s map of the world. Read it, and type what you read.',
            ['にほん'],
            'Three beats: ni, ho, n.',
            '「{日本|にほん}」: Japan.',
            { context: 'にほん' },
          ),
          choose(
            'Listen. What is Marco’s job?',
            ['teacher', 'student', 'company employee'],
            'You heard 「マルコさん は {先生|せんせい} です。」',
            { audio: 'マルコさん は {先生|せんせい} です。' },
          ),
          speak('Say what you do and where you are from. Then ask Haru if she is a student.', [
            '{私|わたし} は {会社員|かいしゃいん} です。',
            'カナダ から きました。',
            'ハルさん は {学生|がくせい} です か。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u2-name',
        session: 'Real talk',
        title: 'Sorry, once more?',
        outcome: 'Ask for a name, and rescue yourself when you don’t follow.',
        minutes: 6,
        steps: [
          scene(
            'Too fast',
            'A colleague of Mia’s joins the table. She talks fast.',
            [
              says(
                'Yuki',
                'はじめまして。 ゆき です。 お{名前|なまえ} は？',
                'Nice to meet you. I’m Yuki. And your name?',
              ),
              says(
                'Sam',
                'すみません、 もう {一度|いちど} お{願|ねが}いします。',
                'Sorry, once more, please.',
              ),
              says('Yuki', 'お、な、ま、え、 は？', 'Your… name?'),
              says('Sam', 'ああ！ サム です。', 'Ah! I’m Sam.'),
              says(
                'Yuki',
                '{日本語|にほんご}、 {上手|じょうず} です ね！',
                'Your Japanese is good!',
                {
                  real: '{日本語|にほんご}、 {上手|じょうず}〜！',
                  realMeaning: 'Wow, your Japanese!',
                },
              ),
              says('Sam', 'いいえ、 まだまだ です。', 'No, not yet.'),
            ],
            'People praise your Japanese after one word. 「まだまだ です」, “still a long way to go”, is the perfect answer.',
          ),
          teach(
            'Four lines that save you',
            ['もう {一度|いちど} お{願|ねが}いします。', 'Once more, please.'],
            ['ゆっくり お{願|ねが}いします。', 'Slowly, please.'],
            ['わかりました。', 'I understand. / Got it.'],
            ['わかりません。', 'I don’t understand.', '「ません」 at the end makes it “not”.'],
          ),
          teach(
            'Names and praise',
            [
              'お{名前|なまえ} は？',
              'Your name?',
              'The 「お」 is polite, for other people’s names. Yours is 「なまえ」.',
            ],
            [
              '{日本語|にほんご}',
              'the Japanese language',
              '「ご」 is language. 「フランスご」 is French; it doesn’t work for every country.',
            ],
            ['まだまだ です。', 'I still have a long way to go.'],
          ),
          choose(
            'Someone talks much too fast. Which line helps most?',
            ['ゆっくり お{願|ねが}いします。', 'まだまだ です。', 'こちらこそ。'],
            '「ゆっくり」 is slowly. Add 「お{願|ねが}いします」 and it is a polite request.',
          ),
          build(
            'You missed it. Ask for it once more.',
            'もう {一度|いちど} お{願|ねが}いします。',
            'more, one time, please.',
            { extra: ['わかりません。', 'です。'] },
          ),
          type(
            'Write: “I don’t understand.”',
            ['わかりません。', '{私|わたし} は わかりません。'],
            'waka-ri-ma-…',
            '「わかりません」. Its opposite is 「わかりました」.',
          ),
          choose(
            'Listen. Does he understand?',
            ['No, he doesn’t.', 'Yes, he does.', 'He wants it slowly.'],
            'You heard 「すみません、 わかりません。」',
            { audio: 'すみません、 わかりません。' },
          ),
          kana(
            'Read “name”',
            ['な', 'na', 'A kNOt? NAh, just a person praying by a cross.', 'なまえ', 'name'],
            ['ま', 'ma', 'A MAst with two sails.', 'なまえ', 'name'],
          ),
          type(
            'It stands on the label in a child’s school bag, and one day on yours. Read it, and type what you read.',
            ['なまえ'],
            'na, ma, e.',
            '「なまえ」: that box wants your name.',
            { context: 'なまえ' },
          ),
          speak('Yuki talks too fast. Rescue yourself, then answer her.', [
            'すみません、 ゆっくり お{願|ねが}いします。',
            'もう {一度|いちど} お{願|ねが}いします。',
            'サム です。 よろしく お{願|ねが}いします。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u2-whose',
        session: 'Use it yourself',
        title: 'My phone, Haru’s guitar',
        outcome: 'Say what belongs to whom, and tell a stranger about yourself.',
        minutes: 6,
        steps: [
          scene('Whose is this?', 'The table is full of things nobody has claimed.', [
            says('Mia', 'ハルさん の スマホ です か。', 'Is this Haru’s phone?', {
              real: 'ハルさん の スマホ？',
              realMeaning: 'Haru’s phone?',
            }),
            says(
              'Haru',
              'はい、 {私|わたし} の です。 …あ、 いいえ、 ケンさん の です。',
              'Yes, it’s mine… oh, no, it’s Ken’s.',
            ),
            says('Mia', 'ギター も ケンさん の です か。', 'Is the guitar Ken’s too?'),
            says('Haru', 'いいえ！ {私|わたし} の ギター です！', 'No! That’s my guitar!'),
          ]),
          rule(
            '「の」 joins two things',
            '「の」 works like ’s. 「ハルさん の ギター」: Haru’s guitar. 「{私|わたし} の スマホ」: my phone. The owner comes first.',
            {
              table: [
                ['{私|わたし} の', 'my, mine'],
                ['ハルさん の', 'Haru’s'],
                ['{日本|にほん} の', 'Japanese, from Japan'],
              ],
            },
          ),
          teach(
            'Small things',
            ['{私|わたし} の です。', 'It’s mine.'],
            ['スマホ', 'phone', 'Short for “smartphone”.'],
            ['なん', 'what', '「なん です か」: What is it?'],
            ['{音楽|おんがく}', 'music'],
          ),
          build('Say: “It’s Ken’s phone.”', 'ケンさん の スマホ です。', 'Owner, 「の」, thing.', {
            extra: ['も', '{私|わたし}'],
          }),
          type(
            'Write: “my guitar”. Guitar is 「ギター」, gitaa.',
            ['{私|わたし} の ギター'],
            'watashi no …',
            '「{私|わたし} の」 is my: 「{私|わたし} の ギター」.',
          ),
          choose(
            '「{日本|にほん} の {音楽|おんがく}」 is…',
            ['Japanese music', 'my music', 'a Japanese student'],
            'Japan + 「の」 + music.',
          ),
          kana(
            'Read “this”',
            ['こ', 'ko', 'Two KOi fish, one above the other.', 'これ', 'this'],
            ['れ', 're', 'Someone kneeling to tie a shoe, REady to go.', 'これ', 'this'],
          ),
          choose(
            'Read it: 「これ」',
            ['this', 'who', 'from'],
            'ko-re, “this”. In the next unit it gets you anything in a shop.',
          ),
          type(
            'Someone asks where you are from. Write “I’m from India.” India is 「インド」.',
            [
              'インド から です。',
              '{私|わたし} は インド から です。',
              'インド から きました。',
              '{私|わたし} は インド から きました。',
            ],
            'indo kara …',
            '「インド から です」 answers the question. 「インド から きました」, “I came from India”, is how you introduce yourself.',
          ),
          speak(
            'A stranger on a plane to Tokyo starts talking to you. Introduce yourself completely.',
            [
              'はじめまして。 サム です。',
              'カナダ から きました。 {学生|がくせい} です。',
              'よろしく お{願|ねが}いします。',
            ],
            {
              mission: {
                checks: [
                  'name, country, job: three short sentences',
                  'no “san” after your own name',
                  'the closing line',
                ],
                twist: 'Now they answer very fast. Ask them to say it again, slowly.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
