import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 16 to 18: wishes and a trip, asking for help (the て form), and what is
// going on right now. Kanji start here: numbers, days, people and signs.

export const japaneseA1Units16to18 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u16',
      number: 16,
      icon: 'bag-suitcase',
      title: 'Onsen ni ikitai',
      canDo: 'Say what you want to do, and arrange a trip and a room.',
    },
    [
      {
        id: 'ja-a1-u16-want',
        session: 'Words',
        title: 'I want to go to a hot spring',
        outcome: 'Say what you want to do.',
        minutes: 6,
        steps: [
          scene('Rain, cold, November', 'Nobody has left the kitchen since breakfast.', [
            says(
              'Mia',
              '{温泉|おんせん} に {行|い}きたい です。',
              'I want to go to a hot spring.',
              {
                real: 'あー、 {温泉|おんせん} {行|い}きたい！',
                realMeaning: 'Ahh, I want a hot spring!',
              },
            ),
            says('Haru', '{私|わたし} も {行|い}きたい です！', 'So do I!'),
            says(
              'Sam',
              '{私|わたし} は {何|なに} か {食|た}べたい です。',
              'I want to eat something.',
              { real: '{何|なに} か {食|た}べたい。', realMeaning: 'I want food.' },
            ),
            says(
              'Haru',
              '{温泉|おんせん} で {食|た}べましょう！ {魚|さかな} が おいしい です よ。',
              'Let’s eat at the hot spring! The fish is great there.',
            ),
            says('Ken', '{私|わたし} は {寝|ね}たい です…', 'I want to sleep…'),
            says('Mia', '{温泉|おんせん} で {寝|ね}ましょう！', 'Let’s sleep at the hot spring!'),
          ]),
          rule(
            '「たい」: want to',
            '「{行|い}きます」 loses its 「ます」 and gets 「たい です」: 「{行|い}きたい です」, I want to go. Use it for yourself, or in a question.',
            {
              table: [
                ['{食|た}べます', '{食|た}べたい です'],
                ['{寝|ね}ます', '{寝|ね}たい です'],
                ['します', 'したい です'],
              ],
            },
          ),
          teach(
            'Wishes',
            ['{温泉|おんせん}', 'hot spring'],
            ['{行|い}きたい です。', 'I want to go.'],
            [
              '{何|なに} か {食|た}べたい です。',
              'I want to eat something.',
              '「{何|なに} か」: something.',
            ],
            ['どこ か', 'somewhere'],
            ['お{腹|なか} が すきました。', 'I’m hungry.', 'Literally “my stomach has emptied”.'],
            ['{喉|のど} が かわきました。', 'I’m thirsty.'],
          ),
          build(
            'Say: “I want to go to the sea.”',
            '{海|うみ} に {行|い}きたい です。',
            'Where, 「に」, want-to-go.',
            { extra: ['{行|い}きます。', 'を'] },
          ),
          type(
            'You are tired. Say you want to sleep.',
            [
              '{寝|ね}たい です。',
              '{私|わたし} は {寝|ね}たい です。',
              '{寝|ね}たい。',
              'もう {寝|ね}たい です。',
            ],
            'ne-…',
            '「{寝|ね}たい です」. Ken’s favourite sentence.',
          ),
          choose(
            'Listen. What does she want?',
            ['to drink tea', 'to eat fish', 'to go to bed'],
            'You heard 「お{茶|ちゃ} を {飲|の}みたい です。」',
            { audio: 'お{茶|ちゃ} を {飲|の}みたい です。' },
          ),
          choose(
            '「どこ か {行|い}きたい です」 means…',
            ['I want to go somewhere.', 'Where do you want to go?', 'I don’t want to go.'],
            '「どこ」 where, 「どこ か」 somewhere. 「{何|なに}」 and 「{何|なに} か」 work the same way.',
          ),
          kana(
            'Your first kanji: one, two, three',
            ['一', 'ichi', 'One line. One.', '{一|いち}', 'one'],
            ['二', 'ni', 'Two lines. Two.', '{二|に}', 'two'],
            ['三', 'san', 'Three lines. If only they all were like this.', '{三|さん}', 'three'],
          ),
          type(
            'A lift button. Read the number, and type it.',
            ['さん', '{三|さん}'],
            'Count the lines.',
            '「{三|さん}」: san. You just read kanji.',
            { context: '{三|さん}' },
          ),
          speak(
            'It’s Friday evening. Say you’re hungry, what you want to eat, and what you want to do then.',
            [
              'お{腹|なか} が すきました。',
              'ラーメン を {食|た}べたい です。',
              '{早|はや}く {寝|ね}たい です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u16-dont',
        session: 'Grammar',
        title: 'What do you want?',
        outcome: 'Ask others, refuse a plan, and say what thing you want.',
        minutes: 6,
        steps: [
          scene('Plan A, plan B', 'The map is on the table. So is the cat.', [
            says('Haru', '{何|なに} を したい です か。', 'What do you want to do?', {
              real: '{何|なに} したい？',
              realMeaning: 'What do you want to do?',
            }),
            says('Sam', '{写真|しゃしん} を {撮|と}りたい です。', 'I want to take photos.'),
            says(
              'Haru',
              '{私|わたし} は {新|あたら}しい カメラ が {欲|ほ}しい です。',
              'I want a new camera.',
            ),
            says(
              'Mia',
              '{山|やま} を {歩|ある}きません か。',
              'Shall we go walking in the mountains?',
            ),
            says('Haru', '{歩|ある}きたくない です…', 'I don’t want to walk…', {
              real: 'えー、 {歩|ある}きたくない！',
              realMeaning: 'Nooo, I don’t want to walk!',
            }),
            says('Mia', 'じゃあ、 バス で {行|い}きましょう。', 'Then let’s take the bus.'),
          ]),
          rule(
            'Don’t want to',
            '「たい」 behaves like any 「い」 word: 「{行|い}きたい」, 「{行|い}きたくない です」.',
            {
              table: [
                ['{食|た}べたい です', '{食|た}べたくない です'],
                ['したい です', 'したくない です'],
              ],
            },
          ),
          rule(
            'A thing: 「が {欲|ほ}しい」',
            'To want to do something is 「たい」. To want a thing is 「{欲|ほ}しい」, with 「が」.',
            {
              examples: [
                '{新|あたら}しい {靴|くつ} が {欲|ほ}しい です。',
                '{時間|じかん} が {欲|ほ}しい です。',
              ],
            },
          ),
          teach(
            'Wanting',
            ['{何|なに} を したい です か。', 'What do you want to do?'],
            ['{欲|ほ}しい です。', 'I want (a thing).'],
            ['{行|い}きたくない です。', 'I don’t want to go.'],
            ['{時間|じかん}', 'time'],
            ['お{金|かね}', 'money'],
          ),
          type(
            'You don’t want to work today. Say it.',
            [
              '{今日|きょう} は {働|はたら}きたくない です。',
              '{働|はたら}きたくない です。',
              '{今日|きょう} {働|はたら}きたくない です。',
              '{今日|きょう} は {仕事|しごと} を したくない です。',
              '{仕事|しごと} を したくない です。',
              '{今日|きょう} は {働|はたら}きたくない。',
              '{働|はたら}きたくない。',
              '{仕事|しごと} を したくない。',
            ],
            '… hataraki-ta-ku-…',
            '「{今日|きょう} は {働|はたら}きたくない です」. Everyone on the morning train is thinking it.',
          ),
          build(
            'Say: “I want a new bicycle.”',
            '{新|あたら}しい {自転車|じてんしゃ} が {欲|ほ}しい です。',
            'A thing, so 「が {欲|ほ}しい です」.',
            { extra: ['を', 'したい'] },
          ),
          choose(
            'Complete: 「{水|みず} が ___ です。」 (I want water.)',
            ['{欲|ほ}しい', 'したい', '{飲|の}みたくない'],
            'Water is a thing: 「{欲|ほ}しい」. Or say 「{水|みず} を {飲|の}みたい です」.',
          ),
          choose(
            'Listen. What doesn’t he want to do?',
            ['go home', 'go out', 'eat'],
            'You heard 「まだ {帰|かえ}りたくない です。」',
            { audio: 'まだ {帰|かえ}りたくない です。' },
          ),
          kana(
            'Four, five, six',
            ['四', 'yon', 'A window with curtains: four corners.', '{四|よん}', 'four'],
            ['五', 'go', 'Four strokes that mean five. Don’t ask.', '{五|ご}', 'five'],
            ['六', 'roku', 'A hat on two legs.', '{六|ろく}', 'six'],
          ),
          type(
            'Your room key says this. Read it, and type it.',
            ['ろく', '{六|ろく}'],
            'The one with the hat: ro…',
            '「{六|ろく}」: roku.',
            { context: '{六|ろく}' },
          ),
          speak(
            'Plan a free day with Haru: ask what she wants to do, say what you want, and what you don’t.',
            [
              '{何|なに} を したい です か。',
              '{海|うみ} で {写真|しゃしん} を {撮|と}りたい です。',
              '{山|やま} は {歩|ある}きたくない です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u16-inn',
        session: 'Real talk',
        title: 'A room for four',
        outcome: 'Book a room and understand the rules of the bath.',
        minutes: 6,
        steps: [
          scene(
            'Calling the inn',
            'A traditional inn in Hakone. Sam makes the call, everyone listens.',
            [
              says(
                'Staff',
                'はい、 {山田|やまだ}{旅館|りょかん} で ございます。',
                'Yamada Inn, good afternoon.',
              ),
              says(
                'Sam',
                '{予約|よやく} を お{願|ねが}いします。 {四人|よにん} です。',
                'I’d like to make a reservation. For four.',
              ),
              says('Staff', 'いつ です か。', 'For when?', {
                real: 'ご{宿泊|しゅくはく} は いつ でしょう か。',
                realMeaning: 'When will you be staying?',
              }),
              says(
                'Sam',
                '{来週|らいしゅう} の {土曜日|どようび} です。 {一泊|いっぱく} お{願|ねが}いします。',
                'Next Saturday. One night, please.',
              ),
              says('Staff', '{夕食|ゆうしょく} は いかが です か。', 'Would you like dinner?'),
              says(
                'Sam',
                'はい、 お{願|ねが}いします。 {魚|さかな} が いい です。',
                'Yes, please. Fish would be good.',
              ),
            ],
            'In a hot spring you wash first, outside the pool, then get in without a swimsuit. The small towel stays out of the water.',
          ),
          teach(
            'Booking',
            ['{予約|よやく} を お{願|ねが}いします。', 'I’d like to make a reservation.'],
            ['{一泊|いっぱく}', 'one night'],
            ['{二泊|にはく}', 'two nights'],
            ['{旅館|りょかん}', 'traditional inn'],
            [
              '{朝食|ちょうしょく}',
              'breakfast (the formal word)',
              'Menus and hotels use it. At the table people say 「{朝|あさ}ご{飯|はん}」.',
            ],
            ['{夕食|ゆうしょく}', 'dinner (the formal word)'],
            ['{空|あ}いて います か。', 'Is it free?'],
          ),
          build(
            'Book for two people.',
            '{予約|よやく} を お{願|ねが}いします。 {二人|ふたり} です。',
            'What you want, then how many.',
            {
              extra: ['{二|ふた}つ', 'が'],
              also: ['{二人|ふたり} です。 {予約|よやく} を お{願|ねが}いします。'],
            },
          ),
          type(
            'Say you want to stay two nights.',
            [
              '{二泊|にはく} お{願|ねが}いします。',
              '{二泊|にはく} です。',
              '{二泊|にはく} を お{願|ねが}いします。',
              '{二泊|にはく} したい です。',
              '{二泊|にはく} に します。',
              '{二泊|にはく} で お{願|ねが}いします。',
              '{二泊|にはく} が いい です。',
            ],
            'ni-ha…',
            '「{二泊|にはく} お{願|ねが}いします」.',
          ),
          choose(
            'Listen. What are they asking you?',
            ['whether you want breakfast', 'how many people', 'how many nights'],
            'You heard 「{朝食|ちょうしょく} は いかが です か。」',
            { audio: '{朝食|ちょうしょく} は いかが です か。' },
          ),
          choose(
            'Which sentence asks whether a room is free on Saturday?',
            [
              '{土曜日|どようび} は {空|あ}いて います か。',
              '{土曜日|どようび} は {暇|ひま} です か。',
              '{土曜日|どようび} は {休|やす}み です か。',
            ],
            '「{空|あ}いて います」 for rooms and tables, 「{暇|ひま}」 for people.',
          ),
          kana(
            'Seven to ten',
            ['七', 'nana', 'A 7 upside down, with a line through it.', '{七|なな}', 'seven'],
            ['八', 'hachi', 'A volcano with an open top.', '{八|はち}', 'eight'],
            ['九', 'kyuu', 'Someone doing a push-up, nine times.', '{九|きゅう}', 'nine'],
            ['十', 'juu', 'A plus sign: ten out of ten.', '{十|じゅう}', 'ten'],
          ),
          type(
            'The bus to the inn has this number. Read it, and type it.',
            ['はち', '{八|はち}'],
            'The volcano.',
            '「{八|はち}」: hachi. A lucky number, because it opens out.',
            { context: '{八|はち}' },
          ),
          speak(
            'Phone an inn: ask for a reservation, say for how many and when, and ask for breakfast.',
            [
              '{予約|よやく} を お{願|ねが}いします。',
              '{三人|さんにん} です。 {来週|らいしゅう} の {金曜日|きんようび} です。',
              '{一泊|いっぱく} お{願|ねが}いします。 {朝食|ちょうしょく} も お{願|ねが}いします。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u16-postcard',
        session: 'Use it yourself',
        title: 'Greetings from Hakone',
        outcome: 'Tell someone about a trip while you are on it.',
        minutes: 6,
        steps: [
          scene('In the steam', 'Snow on the rocks, hot water, four heads above the surface.', [
            says('Sam', '{気持|きも}ち いい です ね…', 'This feels so good…', {
              real: '{気持|きも}ち いい…',
              realMeaning: 'Feels so good…',
            }),
            says('Ken', '{来年|らいねん} も {来|き}たい です。', 'I want to come again next year.'),
            says(
              'Mia',
              '{明日|あした} {帰|かえ}りたくない です。',
              'I don’t want to go home tomorrow.',
            ),
            says(
              'Haru',
              'あ、 お{土産|みやげ} を {買|か}いましょう！ たなかさん に。',
              'Oh, let’s buy a souvenir! For Tanaka-san.',
            ),
            says('Sam', '{大将|たいしょう} に も。', 'For Taisho too.'),
            says(
              'Ken',
              '{大将|たいしょう} は {何|なに} が {欲|ほ}しい です か。',
              'What does Taisho want?',
            ),
            says('Haru', '{静|しず}か な {店|みせ} です！', 'A quiet restaurant!'),
          ]),
          teach(
            'On a trip',
            ['{気持|きも}ち いい です。', 'It feels good.'],
            ['お{土産|みやげ}', 'souvenir', 'Bringing sweets back from a trip is nearly a duty.'],
            ['{買|か}います', 'buy'],
            ['たなかさん に', 'for Tanaka-san, to Tanaka-san'],
            ['{来年|らいねん}', 'next year'],
            ['もう {一度|いちど} {来|き}たい です。', 'I want to come again.'],
          ),
          build(
            'Say: “I’ll buy a souvenir for my mother.”',
            '{母|はは} に お{土産|みやげ} を {買|か}います。',
            'To whom takes 「に」, what takes 「を」.',
            { extra: ['が', 'で'] },
          ),
          type(
            'It was wonderful. Say you want to come again.',
            [
              'もう {一度|いちど} {来|き}たい です。',
              'また {来|き}たい です。',
              '{来年|らいねん} も {来|き}たい です。',
            ],
            'mou ichido … or mata …',
            '「もう {一度|いちど} {来|き}たい です」, or shorter: 「また {来|き}たい です」.',
          ),
          choose(
            'Listen. What’s on the postcard?',
            [
              'It’s cold, but the hot spring is great.',
              'It’s warm and sunny.',
              'The inn is too expensive.',
            ],
            'You heard 「{寒|さむ}い です。 でも、 {温泉|おんせん} は {気持|きも}ち いい です。」',
            { audio: '{寒|さむ}い です。 でも、 {温泉|おんせん} は {気持|きも}ち いい です。' },
          ),
          kana(
            'Money',
            [
              '{百|ひゃく}',
              'hyaku',
              'One 「{一|いち}」 on top of a white bag of coins.',
              '{百|ひゃく}',
              'hundred',
            ],
            [
              '{千|せん}',
              'sen',
              'Ten 「{十|じゅう}」 with a feather in its cap: much more.',
              '{千|せん}',
              'thousand',
            ],
            [
              '{円|えん}',
              'en',
              'A bank counter with its window. On every price in Japan.',
              '{円|えん}',
              'yen',
            ],
          ),
          type(
            'A price tag in the souvenir shop. Type what you read.',
            ['せん えん', '{千|せん}{円|えん}'],
            'The feather, then the bank counter.',
            '「{千|せん}{円|えん}」: 1,000 yen. You can read every price now.',
            { context: '{千|せん} {円|えん}' },
          ),
          speak(
            'Send a voice message from your trip: where you are, how it is, what you want to do, what you’re buying.',
            [
              '{今|いま} {京都|きょうと} に います。',
              'とても きれい です。 でも、 {寒|さむ}い です。',
              '{明日|あした} お{寺|てら} を {見|み}たい です。',
              '{友達|ともだち} に お{土産|みやげ} を {買|か}います。',
            ],
            {
              mission: {
                checks: [
                  '「たい」 for doing, 「{欲|ほ}しい」 for things',
                  '「に」 for the person who gets it',
                  'how it is right now',
                ],
                twist:
                  'Everything went wrong: rain, no room, no fish. Tell that version, with humour.',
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
      id: 'ja-a1-u17',
      number: 17,
      icon: 'broom',
      title: 'Tetsudatte!',
      canDo: 'Ask for help, and follow and give simple instructions.',
    },
    [
      {
        id: 'ja-a1-u17-please',
        session: 'Words',
        title: 'Could you help me?',
        outcome: 'Ask someone to do something.',
        minutes: 7,
        steps: [
          scene(
            'The big clean',
            'The last days of December. All of Japan is cleaning, and so is this house.',
            [
              says(
                'Tanaka-san',
                'みなさん、 {手伝|てつだ}って ください！',
                'Everyone, please help!',
                { real: 'みんな、 {手伝|てつだ}って！', realMeaning: 'Everyone, give me a hand!' },
              ),
              says(
                'Tanaka-san',
                'サムさん、 {窓|まど} を {開|あ}けて ください。',
                'Sam, open the window, please.',
                {
                  real: 'サムさん、 {窓|まど} {開|あ}けて。',
                  realMeaning: 'Sam, open the window.',
                },
              ),
              says('Sam', 'はい！', 'Yes!'),
              says(
                'Tanaka-san',
                'ハルさん、 ちょっと {待|ま}って ください。 それ は ゴミ じゃ ない です！',
                'Haru, wait a moment. That’s not rubbish!',
              ),
              says('Haru', 'え、 {本当|ほんとう} です か。', 'Oh, really?'),
              says('Ken', '…{私|わたし} の {朝|あさ}ご{飯|はん} です。', '…It’s my breakfast.'),
            ],
          ),
          rule(
            '「て ください」: please do',
            'You have heard this form since Unit 8: 「{行|い}って ください」. 「〜て ください」 asks for an action. Without 「ください」 it is what friends and family say.',
            {
              examples: ['{待|ま}って ください。', '{見|み}て ください。'],
            },
          ),
          teach(
            'Please…',
            ['{手伝|てつだ}って ください。', 'Please help me.'],
            ['ちょっと {待|ま}って ください。', 'Just a moment, please.'],
            [
              '{窓|まど} を {開|あ}けて ください。',
              'Please open the window.',
              '「{窓|まど}」 is the window.',
            ],
            [
              'ドア を {閉|し}めて ください。',
              'Please close the door.',
              '「{閉|し}めて」 closes, 「{開|あ}けて」 opens.',
            ],
            ['{見|み}て ください。', 'Please look.'],
            ['ゴミ', 'rubbish'],
          ),
          choose(
            'Someone is talking to you while you look for your glasses.',
            [
              'ちょっと {待|ま}って ください。',
              '{手伝|てつだ}いません。',
              'ドア を {閉|し}めて ください。',
            ],
            '「ちょっと {待|ま}って ください」, or to friends just 「ちょっと {待|ま}って！」',
          ),
          build(
            'Ask Sam to close the window.',
            '{窓|まど} を {閉|し}めて ください。',
            'Thing, 「を」, close-please.',
            { extra: ['{開|あ}けて', 'が'] },
          ),
          type(
            'Your bag is heavy. Ask for help.',
            [
              '{手伝|てつだ}って ください。',
              'すみません、 {手伝|てつだ}って ください。',
              'ちょっと {手伝|てつだ}って ください。',
              '{手伝|てつだ}って。',
              'すみません、 ちょっと {手伝|てつだ}って ください。',
            ],
            'tetsu-da-…',
            '「{手伝|てつだ}って ください」: hold the small 「っ」.',
          ),
          choose(
            'Listen. What should you do?',
            ['open the door', 'close the door', 'wait at the door'],
            'You heard 「ドア を {開|あ}けて ください。」',
            { audio: 'ドア を {開|あ}けて ください。' },
          ),
          kana(
            'Sun and moon',
            ['日', 'nichi', 'The sun with a cloud across it. Also “day”.', '{日|ひ}', 'day; sun'],
            [
              '{月|つき}',
              'getsu',
              'The moon with two stripes of cloud. Also “month”.',
              '{月|つき}',
              'moon; month',
            ],
          ),
          type(
            'A drawing for children, with one kanji under it. Type the word.',
            ['つき', '{月|つき}'],
            'It has legs, the sun has none: tsu…',
            '「{月|つき}」 alone is 「つき」, the moon.',
            { context: '{月|つき}' },
          ),
          speak(
            'You are moving house. Ask your friends for three things: help, the door, and to wait.',
            [
              'すみません、 {手伝|てつだ}って ください。',
              'ドア を {開|あ}けて ください。',
              'ちょっと {待|ま}って ください！',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u17-te',
        session: 'Grammar',
        title: 'The 「て」 form',
        outcome: 'Make the form that half of Japanese is built on.',
        minutes: 8,
        steps: [
          scene('Taisho’s lesson', 'Ken has a night off. Taisho needs hands in the kitchen.', [
            says('Taisho', '{手|て} を {洗|あら}って！', 'Wash your hands!'),
            says(
              'Taisho',
              '{水|みず} を {入|い}れて！ {塩|しお} を {取|と}って！',
              'Put water in! Pass the salt!',
            ),
            says('Sam', 'はい！ はい！', 'Yes! Yes!'),
            says('Taisho', 'スープ を {飲|の}んで！', 'Taste the soup!'),
            says('Sam', '…おいしい です！', '…It’s delicious!'),
            says('Taisho', 'もう {一度|いちど} {飲|の}んで ください。', 'Drink it again, please.', {
              real: 'もう {一回|いっかい} {飲|の}め。',
              realMeaning:
                'Drink it again! (A rough order, Taisho’s way. You say 「{飲|の}んで ください」.)',
            }),
            says('Sam', '…ちょっと {塩|しお} が {足|た}りません。', '…It needs a little salt.'),
            says('Taisho', 'よし！', 'Good!'),
          ]),
          rule(
            'Easy ones: 「ます」 becomes 「て」',
            'Many verbs simply swap: 「{食|た}べます」, 「{食|た}べて」. The two you use most, 「します」 and 「{来|き}ます」, do the same.',
            {
              table: [
                ['{食|た}べます', '{食|た}べて'],
                ['{見|み}ます', '{見|み}て'],
                ['{開|あ}けます', '{開|あ}けて'],
                ['します', 'して'],
                ['{来|き}ます', '{来|き}て'],
              ],
            },
          ),
          rule(
            'The others by their sound',
            'Look at what stands before 「ます」. Say each pair aloud three times; your ear learns this faster than your head.',
            {
              table: [
                ['{飲|の}みます', '{飲|の}んで'],
                ['{読|よ}みます', '{読|よ}んで'],
                ['{待|ま}ちます', '{待|ま}って'],
                ['{帰|かえ}ります', '{帰|かえ}って'],
                ['{書|か}きます', '{書|か}いて'],
                ['{話|はな}します', '{話|はな}して'],
                ['{行|い}きます', '{行|い}って'],
              ],
            },
          ),
          teach(
            'In the kitchen',
            [
              '{手|て} を {洗|あら}って ください。',
              'Please wash your hands.',
              '「{手|て}」 is the hand.',
            ],
            ['{水|みず} を {入|い}れて ください。', 'Please put water in.'],
            ['{塩|しお} を {取|と}って ください。', 'Please pass the salt.'],
            [
              '{書|か}いて ください。',
              'Please write it down.',
              'Your rescue when a word won’t stick.',
            ],
            ['ゆっくり {話|はな}して ください。', 'Please speak slowly.'],
          ),
          match(
            'Match the forms.',
            ['{飲|の}みます', '{飲|の}んで'],
            ['{待|ま}ちます', '{待|ま}って'],
            ['{食|た}べます', '{食|た}べて'],
            ['{書|か}きます', '{書|か}いて'],
          ),
          type(
            'Someone speaks too fast. Ask them to speak slowly.',
            [
              'ゆっくり {話|はな}して ください。',
              'すみません、 ゆっくり {話|はな}して ください。',
              'もう {少|すこ}し ゆっくり {話|はな}して ください。',
              'すみません、 もう {少|すこ}し ゆっくり {話|はな}して ください。',
              'ゆっくり お{願|ねが}いします。',
              'もう {少|すこ}し ゆっくり お{願|ねが}いします。',
            ],
            'yukkuri hana-…',
            '「ゆっくり {話|はな}して ください」: now with a real verb.',
          ),
          type(
            'Tell your friend: “Please come at six.”',
            ['{六時|ろくじ} に {来|き}て ください。', '{六時|ろくじ} に {来|き}て。'],
            'rokuji ni ki-…',
            '「{来|き}ます」 becomes 「{来|き}て」.',
          ),
          choose(
            'Which form is right? “Please read this.”',
            [
              'これ を {読|よ}んで ください。',
              'これ を {読|よ}みて ください。',
              'これ を {読|よ}って ください。',
            ],
            '「{読|よ}みます」 gives 「{読|よ}んで」, like 「{飲|の}みます」, 「{飲|の}んで」. (「{見|み}ます」 is one of the easy ones: 「{見|み}て」.)',
          ),
          choose(
            'Listen. What do they ask you to do?',
            ['write your name', 'say your name', 'read the name'],
            'You heard 「ここ に {名前|なまえ} を {書|か}いて ください。」',
            { audio: 'ここ に {名前|なまえ} を {書|か}いて ください。' },
          ),
          kana(
            'Fire, water, tree',
            ['火', 'ka', 'A campfire, two sparks flying. Tuesday.', '{火|ひ}', 'fire'],
            ['水', 'sui', 'A stream splashing both ways. Wednesday.', '{水|みず}', 'water'],
            ['木', 'moku', 'A trunk with branches. Thursday.', '{木|き}', 'tree'],
          ),
          type(
            'A tap in a park with one kanji on it. Type the word.',
            ['みず', '{水|みず}'],
            'The splashing one.',
            '「{水|みず}」: 「みず」, water.',
            { context: '{水|みず}' },
          ),
          speak('Run Taisho’s kitchen: give your helper three orders, politely.', [
            '{手|て} を {洗|あら}って ください。',
            '{水|みず} を {入|い}れて ください。',
            'スープ を {飲|の}んで ください。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u17-recipe',
        session: 'Real talk',
        title: 'First this, then that',
        outcome: 'Follow a recipe and explain a way, step by step.',
        minutes: 6,
        steps: [
          scene(
            'Curry, by phone',
            'Yuki explains her weekly curry. Sam is at the stove.',
            [
              says(
                'Yuki',
                '{野菜|やさい} を {切|き}って、 {肉|にく} を {焼|や}いて ください。',
                'Cut the vegetables, then fry the meat.',
              ),
              says('Sam', '{切|き}って、 {焼|や}いて… はい。', 'Cut, fry… OK.'),
              says(
                'Yuki',
                '{水|みず} を {入|い}れて、 {二十分|にじゅっぷん} {待|ま}って ください。',
                'Put water in and wait twenty minutes.',
              ),
              says('Sam', 'それから？', 'And then?'),
              says(
                'Yuki',
                'カレー を {入|い}れて ください。 {終|お}わり です！',
                'Put the curry in. Done!',
              ),
              says('Sam', '…「カレー」 を {忘|わす}れました。', '…I forgot the “curry”.'),
            ],
            'Japanese curry comes as a block, like chocolate. Every supermarket has a whole wall of it.',
          ),
          rule(
            '「て」 links steps',
            'The same form joins actions in their order: 「{起|お}きて、 {食|た}べて、 {行|い}きます」: I get up, eat, and go. Only the last verb shows the time.',
            {
              examples: [
                '{駅|えき} で {降|お}りて、 {右|みぎ} に {行|い}って ください。',
                '{昨日|きのう} {家|いえ} に {帰|かえ}って、 {寝|ね}ました。',
              ],
            },
          ),
          teach(
            'Cooking',
            ['{野菜|やさい}', 'vegetables'],
            ['{切|き}って ください。', 'Please cut it.'],
            ['{焼|や}いて ください。', 'Please fry it, grill it.'],
            ['{終|お}わり です。', 'That’s the end. Done.'],
            ['{次|つぎ} に', 'next, then'],
          ),
          build(
            'Say: “I go home and take a bath.”',
            '{家|いえ} に {帰|かえ}って、 お{風呂|ふろ} に {入|はい}ります。',
            'First action in the 「て」 form, the last one normal.',
            { extra: ['{帰|かえ}ります', 'を'] },
          ),
          choose(
            '「コーヒー を {飲|の}んで、 {仕事|しごと} に {行|い}きました。」 What happened first?',
            ['the coffee', 'work', 'both at once'],
            'The order of the words is the order of the day.',
          ),
          type(
            'Explain the way: “Go straight, and turn right.” Use 「まっすぐ {行|い}って」 and 「{右|みぎ} に」.',
            [
              'まっすぐ {行|い}って、 {右|みぎ} に {曲|ま}がって ください。',
              'まっすぐ {行|い}って、 {右|みぎ} に {行|い}って ください。',
              'まっすぐ {行|い}って {右|みぎ} に {曲|ま}がって ください。',
              'まっすぐ {行|い}って、 {右|みぎ} に {曲|ま}がります。',
              'まっすぐ {行|い}って、 {右|みぎ} に {行|い}きます。',
            ],
            'massugu itte, migi ni …',
            '「まっすぐ {行|い}って、 {右|みぎ} に {曲|ま}がって ください」.',
          ),
          choose(
            'Listen. What do you do after ten minutes?',
            ['put the egg in', 'take the egg out', 'cut the egg'],
            'You heard 「{十分|じゅっぷん} {待|ま}って、 {卵|たまご} を {入|い}れて ください。」',
            { audio: '{十分|じゅっぷん} {待|ま}って、 {卵|たまご} を {入|い}れて ください。' },
          ),
          kana(
            'Gold and earth',
            [
              '{金|きん}',
              'kin',
              'A roof with gold nuggets under it. Friday, and money.',
              'お{金|かね}',
              'money',
            ],
            ['土', 'do', 'A plant coming out of the ground.', '{土|ど}', 'Saturday, on a calendar'],
          ),
          type(
            'The calendar in the kitchen, one box ringed in red. Which day? Type its full name.',
            ['どようび', '{土曜日|どようび}'],
            'The plant in the ground: do…',
            '「{土|ど}」 stands for 「{土曜日|どようび}」. Calendars show only the first kanji.',
            { context: '{土|ど}' },
          ),
          speak('Explain how you make something you like, in three steps.', [
            '{野菜|やさい} を {切|き}って、 {焼|や}いて ください。',
            '{次|つぎ} に、 {水|みず} を {入|い}れて ください。',
            '{十分|じゅっぷん} {待|ま}って、 {食|た}べて ください。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u17-rules',
        session: 'Use it yourself',
        title: 'You’re the boss today',
        outcome: 'Run a house with friendly orders.',
        minutes: 6,
        steps: [
          scene('Tanaka-san is away', 'A note on the fridge, read aloud by Sam.', [
            says(
              'Sam',
              '「みなさん、 モチ に ご{飯|はん} を あげて ください。」',
              '“Everyone, please feed Mochi.”',
            ),
            says('Haru', 'はい、 あげました！', 'Yes, I did!'),
            says('Mia', '{私|わたし} も あげました。', 'So did I.'),
            says('Ken', '…{私|わたし} も。', '…Me too.'),
            says('Sam', '{私|わたし} も…', 'And me…'),
            says(
              'Haru',
              'モチ、 ちょっと {来|き}て ください。 …{大|おお}きく なりました ね。',
              'Mochi, come here a moment. …You’ve got big.',
            ),
          ]),
          teach(
            'House orders',
            ['モチ に ご{飯|はん} を あげて ください。', 'Please feed Mochi.'],
            [
              '{電気|でんき} を {消|け}して ください。',
              'Please turn off the light.',
              '「{電気|でんき}」 is the light, and electricity.',
            ],
            ['{電気|でんき} を つけて ください。', 'Please turn on the light.'],
            ['{静|しず}か に して ください。', 'Please be quiet.'],
            ['みなさん', 'everyone (polite)'],
          ),
          build(
            'It’s two in the morning and Haru is singing. Ask her kindly to be quiet.',
            'すみません、 {静|しず}か に して ください。',
            '「{静|しず}か に する」 is to be quiet; with 「して ください」 you ask for it.',
            { extra: ['な', '{電気|でんき}'] },
          ),
          type(
            'Write a note for whoever leaves last: “Please turn off the light.”',
            [
              '{電気|でんき} を {消|け}して ください。',
              '{電気|でんき} {消|け}して ください。',
              '{電気|でんき} を {消|け}して。',
            ],
            'denki o ke-…',
            '「{電気|でんき} を {消|け}して ください」. This note hangs in every Japanese office.',
          ),
          choose(
            'Listen. What should you do?',
            ['feed the cat', 'catch the cat', 'cook rice'],
            'You heard 「{猫|ねこ} に ご{飯|はん} を あげて ください。」',
            { audio: '{猫|ねこ} に ご{飯|はん} を あげて ください。' },
          ),
          match(
            'Match them.',
            ['{手伝|てつだ}って ください。', 'Please help me.'],
            ['{静|しず}か に して ください。', 'Please be quiet.'],
            ['{書|か}いて ください。', 'Please write it down.'],
            ['ちょっと {待|ま}って ください。', 'Just a moment, please.'],
          ),
          kana(
            'Clock kanji',
            ['今', 'ima', 'A roof over a clock hand: now, under this roof.', '{今|いま}', 'now'],
            [
              '{時|じ}',
              'ji',
              'The sun 「{日|ひ}」 next to a temple with its bell: the hour.',
              '{三時|さんじ}',
              'three o’clock',
            ],
            [
              '{分|ふん}',
              'fun',
              'A sword 「{刀|かたな}」 cutting time into minutes.',
              '{五|ご}{分|ふん}',
              'five minutes',
            ],
          ),
          type(
            'A clock in the station. Type what you read.',
            ['さんじ', '{三時|さんじ}'],
            'Three lines, then the bell.',
            '「{三時|さんじ}」: three o’clock.',
            { context: '{三時|さんじ}' },
          ),
          speak(
            'Leave a voice message for the house while you are away: four small orders, friendly.',
            [
              'みなさん、 おはよう ございます。',
              '{窓|まど} を {閉|し}めて、 {電気|でんき} を {消|け}して ください。',
              'モチ に ご{飯|はん} を あげて ください。',
              '{夜|よる} は {静|しず}か に して ください。',
            ],
            {
              mission: {
                checks: [
                  'every verb in its 「て」 form',
                  'two orders linked in one sentence',
                  '「ください」 at the end',
                ],
                twist:
                  'Nobody listened. Leave the message again, stricter, but still with 「ください」.',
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
      id: 'ja-a1-u18',
      number: 18,
      icon: 'phone-in-talk',
      title: 'Ima nani shiteru?',
      canDo: 'Say what’s happening right now, and what your life is like at the moment.',
    },
    [
      {
        id: 'ja-a1-u18-now',
        session: 'Words',
        title: 'What are you doing?',
        outcome: 'Say what you are doing at this moment.',
        minutes: 6,
        steps: [
          scene('Everyone is busy', 'Sam calls home from the supermarket.', [
            says(
              'Sam',
              'もしもし、 {今|いま} {何|なに} を して います か。',
              'Hello, what are you all doing?',
              {
                real: 'もしもし、 {今|いま} {何|なに} してる？',
                realMeaning: 'Hey, what are you up to?',
              },
            ),
            says(
              'Haru',
              '{私|わたし} は ギター を {弾|ひ}いて います。',
              'I’m playing the guitar.',
              { real: 'ギター {弾|ひ}いてる。', realMeaning: 'Playing guitar.' },
            ),
            says('Sam', 'ケンさん は？', 'And Ken?'),
            says('Haru', '{寝|ね}て います。', 'He’s asleep.'),
            says('Sam', 'ミアさん は？', 'Mia?'),
            says('Haru', 'ミアさん は… {電話|でんわ} を して います。', 'Mia’s… on the phone.'),
            says(
              'Sam',
              '{誰|だれ} か、 モチ を {見|み}て います か？',
              'Is anyone watching Mochi?',
            ),
            says('Haru', '…あ。', '…Oh.'),
          ]),
          rule(
            '「て います」: right now',
            'The 「て」 form plus 「います」: 「{食|た}べて います」, I’m eating. When people talk, the 「い」 drops out: 「{食|た}べてます」, and among friends 「{食|た}べてる」.',
            {
              table: [
                ['{飲|の}みます', '{飲|の}んで います'],
                ['{見|み}ます', '{見|み}て います'],
                ['します', 'して います'],
              ],
            },
          ),
          teach(
            'Doing',
            ['{今|いま} {何|なに} を して います か。', 'What are you doing right now?'],
            ['{電話|でんわ} を して います。', 'I’m on the phone.'],
            ['{勉強|べんきょう} して います。', 'I’m studying.'],
            ['{待|ま}って います。', 'I’m waiting.'],
            ['{誰|だれ} か', 'someone'],
            ['{料理|りょうり} を して います。', 'I’m cooking.'],
          ),
          build(
            'Say: “I’m watching a film.”',
            '{映画|えいが} を {見|み}て います。',
            'See, in the 「て」 form, plus 「います」.',
            { extra: ['{見|み}ます', 'あります。'] },
          ),
          type(
            'Someone calls while you’re eating. Say what you’re doing.',
            [
              '{食|た}べて います。',
              '{今|いま} {食|た}べて います。',
              'ご{飯|はん} を {食|た}べて います。',
              '{今|いま} ご{飯|はん} を {食|た}べて います。',
              '{私|わたし} は {今|いま} {食|た}べて います。',
            ],
            'tabe-te …',
            '「{食|た}べて います」. Then: 「あと で {電話|でんわ} します」, I’ll call later.',
          ),
          choose(
            'Listen. What’s Haru doing?',
            ['taking a bath', 'cooking', 'studying'],
            'You heard 「ハルさん は お{風呂|ふろ} に {入|はい}って います。」',
            { audio: 'ハルさん は お{風呂|ふろ} に {入|はい}って います。' },
          ),
          choose(
            'Ken calls: what are you doing right now? You are at the station, waiting. 「{待|ま}って います」 or 「{待|ま}ちます」?',
            ['{待|ま}って います。', '{待|ま}ちます。', '{待|ま}って ください。'],
            'It’s happening now: 「{待|ま}って います」.',
          ),
          kana(
            'People',
            ['人', 'hito', 'Two legs, walking.', '{人|ひと}', 'person'],
            [
              '{男|おとこ}',
              'otoko',
              'A rice field on top, strength below: he works the field.',
              '{男|おとこ}',
              'man',
            ],
            ['女', 'onna', 'Someone sitting with crossed legs, arms out.', '{女|おんな}', 'woman'],
          ),
          type(
            'Two curtains at the hot spring. This is on the red one. Type the word.',
            ['おんな', '{女|おんな}'],
            'The one with crossed legs.',
            '「{女|おんな}」: the women’s bath. Mixing these two up is a story you tell only once.',
            { context: '{女|おんな}' },
          ),
          speak('Your mother calls. Tell her what you, your friend and the cat are doing.', [
            '{今|いま} {料理|りょうり} を して います。',
            '{友達|ともだち} は テレビ を {見|み}て います。',
            '{猫|ねこ} は {寝|ね}て います。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u18-life',
        session: 'Grammar',
        title: 'Where do you live, what do you know?',
        outcome: 'Say what is true at the moment: living, working, married, knowing.',
        minutes: 6,
        steps: [
          scene('A date, maybe', 'After the aquarium. Two coffees, one long evening.', [
            says('Yuki', 'サムさん は どこ に {住|す}んで います か。', 'Where do you live, Sam?', {
              real: 'サムさん、 どこ {住|す}んでる の？',
              realMeaning: 'Where do you live, Sam?',
            }),
            says(
              'Sam',
              '{高円寺|こうえんじ} に {住|す}んで います。 {知|し}って います か。',
              'In Koenji. Do you know it?',
            ),
            says(
              'Yuki',
              '{知|し}って います よ。 {有名|ゆうめい} です ね。 どこ で {働|はたら}いて います か。',
              'I do. It’s famous. Where do you work?',
            ),
            says(
              'Sam',
              '{新宿|しんじゅく} の {会社|かいしゃ} で {働|はたら}いて います。',
              'At a company in Shinjuku.',
            ),
            says('Yuki', '{結婚|けっこん} して… います か？', 'Are you… married?'),
            says('Sam', 'して いません！', 'I’m not!'),
          ]),
          rule(
            'A state, not an action',
            '「{住|す}んで います」, live. 「{結婚|けっこん} して います」, be married. 「{知|し}って います」, know. English uses the simple form; with these verbs Japanese says 「て います」, because you are in that state now.',
            {
              examples: [
                '{大阪|おおさか} に {住|す}んで います。',
                '{銀行|ぎんこう} で {働|はたら}いて います。',
              ],
            },
          ),
          rule(
            'One odd pair',
            'I know: 「{知|し}って います」. I don’t know: 「{知|し}りません」, not 「{知|し}って いません」.',
            {
              table: [
                ['{知|し}って います か。', 'Do you know it?'],
                ['はい、 {知|し}って います。', 'Yes, I do.'],
                ['いいえ、 {知|し}りません。', 'No, I don’t.'],
              ],
            },
          ),
          teach(
            'My life now',
            ['どこ に {住|す}んで います か。', 'Where do you live?'],
            ['{働|はたら}いて います。', 'I work.'],
            ['{知|し}って います。', 'I know it.'],
            ['{知|し}りません。', 'I don’t know it.'],
            ['{持|も}って います。', 'I have it (with me), I own it.'],
            ['{日本語|にほんご} を {習|なら}って います。', 'I’m learning Japanese.'],
          ),
          type(
            'Say you live in Tokyo.',
            [
              '{東京|とうきょう} に {住|す}んで います。',
              '{私|わたし} は {東京|とうきょう} に {住|す}んで います。',
              '{東京|とうきょう} に {住|す}んでいます。',
            ],
            'Toukyou ni sun-…',
            '「{東京|とうきょう} に {住|す}んで います」: with 「{住|す}んで います」, the place takes 「に」.',
          ),
          build(
            'Say: “I work at a bank.”',
            '{銀行|ぎんこう} で {働|はたら}いて います。',
            'Working is an action, so the place takes 「で」.',
            { extra: ['に', '{住|す}んで'] },
          ),
          choose(
            '「この {歌|うた} を {知|し}って います か。」 You’ve never heard it.',
            [
              'いいえ、 {知|し}りません。',
              'いいえ、 {知|し}って いません。',
              'いいえ、 {持|も}って いません。',
            ],
            'The odd pair: 「{知|し}りません」.',
          ),
          choose(
            'Listen. What does he have?',
            ['a bicycle', 'a car', 'a cat'],
            'You heard 「{車|くるま} は {持|も}って いません。 でも、 {自転車|じてんしゃ} は {持|も}って います。」',
            {
              audio:
                '{車|くるま} は {持|も}って いません。 でも、 {自転車|じてんしゃ} は {持|も}って います。',
            },
          ),
          kana(
            'Way in, way out',
            ['口', 'kuchi', 'An open mouth. Also any opening.', '{口|くち}', 'mouth'],
            ['出', 'de', 'A plant growing OUT of a pot, twice.', '{出口|でぐち}', 'exit'],
            ['入', 'iri', 'Someone leaning IN through a door.', '{入口|いりぐち}', 'entrance'],
          ),
          type(
            'A yellow sign in the underground. Type what you read.',
            ['でぐち', '{出口|でぐち}'],
            'The plant grows out.',
            '「{出口|でぐち}」: exit. You will follow this sign a thousand times.',
            { context: '{出口|でぐち}' },
          ),
          speak(
            'Tell Yuki about your life: where you live, where you work, and what you are learning.',
            [
              '{高円寺|こうえんじ} に {住|す}んで います。',
              '{新宿|しんじゅく} で {働|はたら}いて います。',
              '{日本語|にほんご} を {習|なら}って います。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u18-phone',
        session: 'Real talk',
        title: 'Can you hear me?',
        outcome: 'Survive a phone call with a bad line.',
        minutes: 6,
        steps: [
          scene(
            'Lost and found',
            'Sam left a bag on the train. He calls the station.',
            [
              says('Staff', 'はい、 {新宿駅|しんじゅくえき} です。', 'Shinjuku station.'),
              says(
                'Sam',
                'すみません、 {電車|でんしゃ} に かばん を {忘|わす}れました。',
                'Hello, I left my bag on the train.',
              ),
              says('Staff', 'どんな かばん です か。', 'What kind of bag?'),
              says(
                'Sam',
                '{黒|くろ}い かばん です。 {本|ほん} が {入|はい}って います。',
                'A black one. There’s a book in it.',
              ),
              says('Staff', '{少々|しょうしょう} お{待|ま}ち ください。', 'One moment, please.'),
              says(
                'Staff',
                'お{待|ま}たせ しました。 あります よ。 {猫|ねこ} の {写真|しゃしん} が {入|はい}って います ね。',
                'Thank you for waiting. We have it. There’s a photo of a cat inside.',
              ),
              says('Sam', 'はい！ それ です！', 'Yes! That’s it!'),
            ],
            'Lost things in Japan have a good chance of coming back. The station keeps them for you.',
          ),
          teach(
            'On a bad line',
            ['もしもし、 {聞|き}こえます か。', 'Hello, can you hear me?'],
            ['{電車|でんしゃ} に {忘|わす}れました。', 'I left it on the train.'],
            ['かばん', 'bag'],
            ['{入|はい}って います。', 'is inside'],
            [
              '{少々|しょうしょう} お{待|ま}ち ください。',
              'One moment, please.',
              'The very polite 「ちょっと {待|ま}って」.',
            ],
            ['あと で {電話|でんわ} します。', 'I’ll call later.'],
          ),
          choose(
            'Listen. Where is the umbrella?',
            ['on the bus', 'on the train', 'at the office'],
            'You heard 「バス に {傘|かさ} を {忘|わす}れました。」',
            { audio: 'バス に {傘|かさ} を {忘|わす}れました。' },
          ),
          type(
            'You left your phone on the train. Tell the staff.',
            [
              '{電車|でんしゃ} に スマホ を {忘|わす}れました。',
              'すみません、 {電車|でんしゃ} に スマホ を {忘|わす}れました。',
              'スマホ を {電車|でんしゃ} に {忘|わす}れました。',
              '{電車|でんしゃ} に {電話|でんわ} を {忘|わす}れました。',
              'スマホ を {忘|わす}れました。',
            ],
            'densha ni sumaho o wasu-…',
            '「{電車|でんしゃ} に スマホ を {忘|わす}れました」.',
          ),
          build(
            'Describe it: “It’s a big blue bag.”',
            '{大|おお}きい {青|あお}い かばん です。',
            'Two describing words simply stand in a row.',
            { extra: ['な', 'の'], also: ['{青|あお}い {大|おお}きい かばん です。'] },
          ),
          choose(
            'You can’t talk now. What do you say on the phone?',
            ['あと で {電話|でんわ} します。', '{聞|き}こえます か。', 'それ です。'],
            '「あと で」: later.',
          ),
          kana(
            'Train kanji',
            [
              '電',
              'den',
              'Rain above, a bolt of lightning below: electricity.',
              '{電車|でんしゃ}',
              'train',
            ],
            ['車', 'sha', 'A cart from above: two wheels and an axle.', '{車|くるま}', 'car'],
            [
              '{駅|えき}',
              'eki',
              'On the left a horse: stations were for horses first.',
              '{駅|えき}',
              'station',
            ],
          ),
          type(
            'A signpost in the street with an arrow. Type what you read.',
            ['えき', '{駅|えき}'],
            'The horse.',
            '「{駅|えき}」: station. Two streets away, says the arrow.',
            { context: '{駅|えき}' },
          ),
          speak('Call the lost-and-found: what you lost, where, and what it looks like.', [
            'すみません、 {電車|でんしゃ} に かばん を {忘|わす}れました。',
            '{黒|くろ}い かばん です。',
            '{本|ほん} と {鍵|かぎ} が {入|はい}って います。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u18-update',
        session: 'Use it yourself',
        title: 'How’s life?',
        outcome: 'Catch up with someone you haven’t seen for a while.',
        minutes: 6,
        steps: [
          scene('A colleague from last spring', 'By chance, on the escalator.', [
            says(
              'Passerby',
              'あ、 サムさん！ お{久|ひさ}しぶり です！',
              'Oh, Sam! Long time no see!',
              {
                real: 'あ、 サムさん！ {久|ひさ}しぶり！',
                realMeaning: 'Oh, Sam! It’s been ages!',
              },
            ),
            says(
              'Sam',
              'お{久|ひさ}しぶり です！ お{元気|げんき} です か。',
              'Long time no see! How are you?',
            ),
            says(
              'Passerby',
              '{元気|げんき} です。 {最近|さいきん} どう です か。',
              'I’m well. How have things been?',
            ),
            says(
              'Sam',
              '{忙|いそが}しい です。 でも、 {楽|たの}しい です。 {毎日|まいにち} {日本語|にほんご} を {勉強|べんきょう} して います。',
              'Busy. But good. I study Japanese every day.',
            ),
            says(
              'Passerby',
              '{上手|じょうず} です ね！ もう 「まだまだ」 じゃ ない です よ。',
              'You’re good! You can stop saying “not yet”.',
            ),
            says('Sam', 'いえいえ、 まだまだ です。', 'No, no, not yet.'),
          ]),
          teach(
            'Catching up',
            ['お{久|ひさ}しぶり です。', 'Long time no see.'],
            ['{最近|さいきん} どう です か。', 'How have things been lately?'],
            ['{忙|いそが}しい', 'busy'],
            ['まあまあ です。', 'So-so.'],
            ['もう', 'already; (with “not”) no longer'],
          ),
          choose(
            'You meet an old neighbour after two years. First line?',
            ['お{久|ひさ}しぶり です！', 'はじめまして。', 'いってきます。'],
            '「はじめまして」 is only for the first meeting ever.',
          ),
          type(
            'An old friend asks 「{最近|さいきん} どう です か」. Say you’re busy, but it’s fun.',
            [
              '{忙|いそが}しい です。 でも、 {楽|たの}しい です。',
              '{忙|いそが}しい です が、 {楽|たの}しい です。',
              '{忙|いそが}しい です けど、 {楽|たの}しい です。',
              '{忙|いそが}しい です。 でも {楽|たの}しい です。',
            ],
            'isogashii desu. demo, …',
            '「{忙|いそが}しい です。 でも、 {楽|たの}しい です」.',
          ),
          build(
            'Ask: “What are you doing these days?”',
            '{最近|さいきん} {何|なに} を して います か。',
            'lately, what, 「を」, doing.',
            { extra: ['{昨日|きのう}', 'しました'] },
          ),
          choose(
            'Listen. What’s new?',
            ['She’s learning to cook.', 'She’s learning to drive.', 'She’s moved to Osaka.'],
            'You heard 「{最近|さいきん} {料理|りょうり} を {習|なら}って います。」',
            { audio: '{最近|さいきん} {料理|りょうり} を {習|なら}って います。' },
          ),
          kana(
            'Going places',
            [
              '行',
              'i',
              'A crossroads seen from above. You have to GO somewhere.',
              '{行|い}きます',
              'go',
            ],
            [
              '{来|き}',
              'ki',
              'A tree 「{木|き}」 with rice on it: harvest is COMING.',
              '{来|き}ます',
              'come',
            ],
          ),
          type(
            'A message on your lock screen. Type what you read.',
            ['いま いきます', '{今|いま} {行|い}きます'],
            'now, then the crossroads.',
            '「{今|いま} {行|い}きます」: I’m on my way.',
            { context: '{今|いま} {行|い}きます' },
          ),
          speak(
            'You run into an old friend. Greet them, say how you are, what you’re doing these days, and ask back.',
            [
              'お{久|ひさ}しぶり です！ お{元気|げんき} です か。',
              '{忙|いそが}しい です。 でも、 {元気|げんき} です。',
              '{日本語|にほんご} を {習|なら}って います。',
              '{最近|さいきん} どう です か。',
            ],
            {
              mission: {
                checks: ['「て います」 for what lasts', 'one 「でも」', 'ask back'],
                twist: 'You can’t remember their name. Keep the conversation going without it.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
