import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 23 and 24: reasons and changed plans, then one evening that needs everything.

export const japaneseA1Units23to24 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u23',
      number: 23,
      icon: 'calendar-sync',
      title: 'Sumimasen, okuremasu',
      canDo: 'Explain why, move an appointment and say sorry well.',
    },
    [
      {
        id: 'ja-a1-u23-late',
        session: 'Words',
        title: 'The train isn’t moving',
        outcome: 'Say you’ll be late, and why.',
        minutes: 6,
        steps: [
          scene(
            'Stuck',
            'Sam has an appointment at ten. It’s nine fifty, and the train stands in a tunnel.',
            [
              says(
                'Announcement',
                'お{急|いそ}ぎ の ところ、 {申|もう}し{訳|わけ} ありません。 {電車|でんしゃ} が {遅|おく}れて います。',
                'We apologise to those in a hurry. This train is delayed.',
              ),
              says(
                'Sam',
                'もしもし、 サム です。 すみません、 {二十分|にじゅっぷん} {遅|おく}れます。',
                'Hello, this is Sam. I’m sorry, I’ll be twenty minutes late.',
              ),
              says('Staff', 'どう しました か。', 'What happened?'),
              says('Sam', '{電車|でんしゃ} が {止|と}まって います。', 'The train has stopped.'),
              says(
                'Staff',
                'わかりました。 {気|き} を つけて {来|き}て ください。',
                'I see. Take care on your way.',
              ),
            ],
            'If a train is late, many railways give you a note that proves it, on paper or online. Bosses love it.',
          ),
          teach(
            'Delays',
            ['{電車|でんしゃ} が {遅|おく}れて います。', 'The train is delayed.'],
            ['{電車|でんしゃ} が {止|と}まって います。', 'The train has stopped.'],
            ['{急|いそ}いで います。', 'I’m in a hurry.'],
            ['{道|みち} が {混|こ}んで います。', 'The roads are busy.'],
            ['もう すぐ {着|つ}きます。', 'I’ll be there soon.'],
            ['{気|き} を つけて ください。', 'Take care.'],
          ),
          choose(
            'Listen. Why is she late?',
            ['The roads are busy.', 'The train has stopped.', 'She overslept.'],
            'You heard 「{道|みち} が {混|こ}んで います から、 {十分|じゅっぷん} {遅|おく}れます。」',
            { audio: '{道|みち} が {混|こ}んで います から、 {十分|じゅっぷん} {遅|おく}れます。' },
          ),
          type(
            'Tell your friend that the train is delayed.',
            [
              '{電車|でんしゃ} が {遅|おく}れて います。',
              'すみません、 {電車|でんしゃ} が {遅|おく}れて います。',
              '{電車|でんしゃ} が {遅|おく}れて いる。',
              '{電車|でんしゃ} が {遅|おく}れてる。',
              'ごめん、 {電車|でんしゃ} が {遅|おく}れてる。',
            ],
            'densha ga oku-…',
            '「{電車|でんしゃ} が {遅|おく}れて います」. To a friend: 「{電車|でんしゃ} {遅|おく}れてる」.',
          ),
          build(
            'Say: “I’ll be there soon.”',
            'もう すぐ {着|つ}きます。',
            '「もう すぐ」: any moment now.',
            { extra: ['もう {少|すこ}し', 'から'] },
          ),
          choose(
            'A friend leaves late at night on a bicycle. What do you say?',
            ['{気|き} を つけて！', 'お{大事|だいじ}に！', 'いただきます！'],
            '「{気|き} を つけて」: get home safely.',
          ),
          kana(
            'Noon and half',
            ['午', 'go', 'The hour of the horse: noon.', '{午前|ごぜん}', 'a.m.'],
            [
              '{半|はん}',
              'han',
              'A stick cut in two exact halves.',
              '{三時|さんじ} {半|はん}',
              'half past three',
            ],
          ),
          type(
            'A clinic’s opening hours start with this word. Type what you read.',
            ['ごぜん', '{午前|ごぜん}'],
            'noon, then before: go-…',
            '「{午前|ごぜん}」, before noon. And 「{午後|ごご}」 is after noon.',
            { context: '{午前|ごぜん}' },
          ),
          speak('Call ahead: say sorry, how late you’ll be, why, and that you’ll be there soon.', [
            'すみません、 {十五分|じゅうごふん} {遅|おく}れます。',
            '{電車|でんしゃ} が {遅|おく}れて います。',
            'もう すぐ {着|つ}きます。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u23-but',
        session: 'Grammar',
        title: 'Because, but, when',
        outcome: 'Join two thoughts in one sentence.',
        minutes: 7,
        steps: [
          scene('Excuses', 'Why was nobody at Haru’s rehearsal?', [
            says(
              'Mia',
              '{行|い}きたかった です けど、 {仕事|しごと} が ありました。',
              'I wanted to come, but I had work.',
              {
                real: '{行|い}きたかった けど、 {仕事|しごと} だった の。',
                realMeaning: 'I wanted to come, but I had work.',
              },
            ),
            says('Ken', '{寝|ね}て いました。', 'I was asleep.'),
            says('Haru', 'サムさん は？', 'And Sam?'),
            says(
              'Sam',
              '{行|い}きました けど、 {誰|だれ} も いません でした。',
              'I went, but nobody was there.',
            ),
            says('Haru', 'え？ どこ へ {行|い}きました か。', 'Huh? Where did you go?'),
            says('Sam', '…{渋谷|しぶや} です。', '…Shibuya.'),
            says('Haru', '{新宿|しんじゅく} です よ！', 'It was in Shinjuku!'),
          ]),
          rule(
            '「けど」: but, in one breath',
            '「{高|たか}い です。 でも、 いい です。」 becomes 「{高|たか}い です けど、 いい です。」 「けど」 hangs on the end of the first half.',
            {
              examples: [
                '{行|い}きたい です けど、 {時間|じかん} が ありません。',
                '{難|むずか}しい です けど、 {楽|たの}しい です。',
              ],
            },
          ),
          rule(
            '「とき」: when',
            'A short form plus 「とき」: 「{日本|にほん} に {行|い}く とき」, when I go to Japan; 「{寒|さむ}い とき」, when it’s cold. 「な」-words keep their 「な」, nouns take 「の」: 「{暇|ひま} な とき」, 「{子供|こども} の とき」.',
            {
              examples: [
                '{暇|ひま} な とき、 {本|ほん} を {読|よ}みます。',
                '{寒|さむ}い とき、 ラーメン を {食|た}べます。',
              ],
            },
          ),
          teach(
            'Joining',
            ['{難|むずか}しい', 'difficult'],
            ['{面白|おもしろ}い', 'interesting, funny'],
            ['{簡単|かんたん}', 'easy', 'A 「な」 word: 「{簡単|かんたん} な {漢字|かんじ}」.'],
            ['{暇|ひま} な とき', 'when I’m free'],
            ['{子供|こども} の とき', 'when I was a child'],
            ['{時間|じかん} が ありません。', 'I have no time.'],
            ['{行|い}きたかった です。', 'I wanted to go.'],
          ),
          type(
            'Say: “Japanese is difficult, but it’s fun.” Use 「けど」.',
            [
              '{日本語|にほんご} は {難|むずか}しい です けど、 {楽|たの}しい です。',
              '{日本語|にほんご} は {難|むずか}しい けど、 {楽|たの}しい です。',
              '{日本語|にほんご} は {難|むずか}しい です けど、 {面白|おもしろ}い です。',
              '{難|むずか}しい です けど、 {楽|たの}しい です。',
              '{日本語|にほんご} は {難|むずか}しい けど、 {楽|たの}しい。',
              '{日本語|にほんご} は {難|むずか}しい けど、 {面白|おもしろ}い です。',
              '{難|むずか}しい けど、 {楽|たの}しい です。',
              '{難|むずか}しい です けど、 {面白|おもしろ}い です。',
              '{難|むずか}しい けど、 {面白|おもしろ}い です。',
            ],
            'nihongo wa muzukashii desu kedo, …',
            '「{日本語|にほんご} は {難|むずか}しい です けど、 {楽|たの}しい です」. Everyone in Japan will love you for it.',
          ),
          build(
            'Say: “When I’m free I listen to music.”',
            '{暇|ひま} な とき、 {音楽|おんがく} を {聞|き}きます。',
            'free, 「な」, when, then the rest.',
            { extra: ['けど、', 'の'] },
          ),
          choose(
            '「から」 or 「けど」? 「{疲|つか}れました ___、 {寝|ね}ます。」',
            ['から', 'けど', 'とき'],
            'Tired is the reason: 「から」.',
          ),
          choose(
            'Listen. What does he say about the flat?',
            ['It’s old but cheap.', 'It’s cheap because it’s old.', 'It’s new and cheap.'],
            'You heard 「{古|ふる}い です けど、 {安|やす}い です。」',
            { audio: '{古|ふる}い です けど、 {安|やす}い です。' },
          ),
          kana(
            'Every week',
            [
              '毎',
              'mai',
              'A mother 「{母|はは}」 with a hat: she is there EVERY day.',
              '{毎日|まいにち}',
              'every day',
            ],
            [
              '{週|しゅう}',
              'shuu',
              'A road running round and round: a week.',
              '{毎週|まいしゅう}',
              'every week',
            ],
          ),
          type(
            'A flyer from the yoga class: Tuesdays, and this word. Type what you read.',
            ['まいしゅう', '{毎週|まいしゅう}'],
            'every, then the round road.',
            '「{毎週|まいしゅう}」: every week.',
            { context: '{毎週|まいしゅう}' },
          ),
          speak('Three honest sentences: one with “but”, one with “because”, one with “when”.', [
            '{行|い}きたい です けど、 {時間|じかん} が ありません。',
            '{雨|あめ} です から、 {家|いえ} に います。',
            '{暇|ひま} な とき、 {料理|りょうり} を します。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u23-move',
        session: 'Real talk',
        title: 'Could we make it Thursday?',
        outcome: 'Move an appointment on the phone.',
        minutes: 6,
        steps: [
          scene('The hairdresser', 'Haru has pink hair and a new appointment problem.', [
            says('Staff', 'はい、 {美容院|びよういん} サクラ です。', 'Sakura hair salon.'),
            says(
              'Haru',
              'すみません、 {明日|あした} {三時|さんじ} の {予約|よやく} です けど、 {時間|じかん} を {変|か}えて も いい です か。',
              'Hello, I have an appointment tomorrow at three. Could I change the time?',
              {
                real: 'すみません、 {明日|あした} の {三時|さんじ} に {予約|よやく} して いる ハル です けど、 {時間|じかん} を {変|か}えられます か。',
                realMeaning:
                  'Hello, this is Haru, I have an appointment tomorrow at three. Could I change the time?',
              },
            ),
            says('Staff', 'はい。 いつ が いい です か。', 'Yes. When would suit you?', {
              real: 'かしこまりました。 いつ が よろしい です か。',
              realMeaning: 'Certainly. When would suit you?',
            }),
            says(
              'Haru',
              '{木曜日|もくようび} の {午後|ごご} は どう です か。',
              'How about Thursday afternoon?',
            ),
            says(
              'Staff',
              '{木曜日|もくようび} は {四時|よじ} が {空|あ}いて います。',
              'On Thursday, four o’clock is free.',
            ),
            says(
              'Haru',
              'じゃあ、 {四時|よじ} で お{願|ねが}いします。',
              'Four o’clock then, please.',
            ),
          ]),
          teach(
            'Changing plans',
            ['{時間|じかん} を {変|か}えて も いい です か。', 'May I change the time?'],
            [
              '{都合|つごう} が {悪|わる}い です。',
              'It doesn’t suit me.',
              'Polite and enough: you need not say why.',
            ],
            ['{四時|よじ} で お{願|ねが}いします。', 'Four o’clock, please.'],
            ['{予定|よてい}', 'plan, schedule'],
            ['キャンセル', 'cancellation'],
            ['かしこまりました。', 'Certainly.', 'You only hear it: from staff.'],
          ),
          choose(
            'Friday doesn’t suit you. What’s the polite way?',
            [
              '{金曜日|きんようび} は {都合|つごう} が {悪|わる}い です。',
              '{金曜日|きんようび} は {嫌|きら}い です。',
              '{金曜日|きんようび} は {悪|わる}い です。',
            ],
            '「{都合|つごう}」 is what suits you; it can be good or bad.',
          ),
          type(
            'Ask if you may change the time of your appointment.',
            [
              '{時間|じかん} を {変|か}えて も いい です か。',
              '{予約|よやく} の {時間|じかん} を {変|か}えて も いい です か。',
              'すみません、 {時間|じかん} を {変|か}えて も いい です か。',
              '{予約|よやく} を {変|か}えて も いい です か。',
              'すみません、 {予約|よやく} の {時間|じかん} を {変|か}えて も いい です か。',
            ],
            'jikan o kae-…',
            '「{時間|じかん} を {変|か}えて も いい です か」.',
          ),
          build(
            'Accept: “Wednesday at eleven, please.”',
            '{水曜日|すいようび} の {十一時|じゅういちじ} で お{願|ねが}いします。',
            'Day, 「の」, time, 「で お{願|ねが}いします」.',
            { extra: ['を', 'けど'] },
          ),
          choose(
            'Listen. What’s the new appointment?',
            ['Tuesday at two', 'Tuesday at four', 'Thursday at two'],
            'You heard 「じゃあ、 {火曜日|かようび} の {二時|にじ} で お{願|ねが}いします。」',
            { audio: 'じゃあ、 {火曜日|かようび} の {二時|にじ} で お{願|ねが}いします。' },
          ),
          kana('Going home', [
            '{帰|かえ}',
            'kae',
            'A broom at the door: you are HOME again, and it needs sweeping.',
            '{帰|かえ}ります',
            'go home',
          ]),
          type(
            'Ken’s note on the table at five in the morning. Type what you read.',
            ['かえりました', '{帰|かえ}りました'],
            'The broom: kae-…',
            '「{帰|かえ}りました」: went home. Coming in, he would call 「ただいま」.',
            { context: '{帰|かえ}りました' },
          ),
          speak(
            'Move your appointment at the doctor’s: when it is, that it doesn’t suit you, and a new time.',
            [
              '{明日|あした} {二時|にじ} の {予約|よやく} です けど、 {都合|つごう} が {悪|わる}い です。',
              '{時間|じかん} を {変|か}えて も いい です か。',
              '{金曜日|きんようび} の {午前|ごぜん} は どう です か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u23-plan',
        session: 'Use it yourself',
        title: 'Everything goes wrong',
        outcome: 'Solve a small disaster by phone.',
        minutes: 6,
        steps: [
          scene(
            'The day before',
            'Taisho’s shop turns thirty tomorrow. A surprise party is planned.',
            [
              says(
                'Haru',
                '{大変|たいへん} です！ ケーキ が ありません！',
                'Trouble! There’s no cake!',
                { real: 'やばい！ ケーキ が ない！', realMeaning: 'Oh no! There’s no cake!' },
              ),
              says('Mia', 'え？ {予約|よやく} しました けど…', 'What? But I ordered it…'),
              says('Sam', 'いつ の {予約|よやく} です か。', 'For which day?'),
              says('Mia', '…{来週|らいしゅう} の {土曜日|どようび} です。', '…Next Saturday.'),
              says(
                'Tanaka-san',
                '{大丈夫|だいじょうぶ} です。 {私|わたし} が {作|つく}ります。',
                'It’s fine. I’ll make one.',
              ),
              says('Ken', '…プリン です か。', '…A pudding?'),
              says('Tanaka-san', 'プリン です。', 'A pudding.'),
            ],
          ),
          teach(
            'Solving things',
            ['{大変|たいへん} です！', 'Trouble! / That’s tough.'],
            ['どう しましょう か。', 'What shall we do?'],
            [
              '{私|わたし} が {作|つく}ります。',
              'I’ll make it.',
              '「が」 points at me: I’m the one who’ll do it.',
            ],
            ['タクシー', 'taxi'],
            ['{間|ま} に {合|あ}います。', 'We’ll make it in time.'],
            ['よかった！', 'What a relief!'],
          ),
          build(
            'Offer: “I’ll buy it.” You, nobody else.',
            '{私|わたし} が {買|か}います。',
            '「{私|わたし} が」: I’m the one.',
            { extra: ['は', 'も'] },
          ),
          type(
            'Everything has gone wrong. Ask: “What shall we do?”',
            [
              'どう しましょう か。',
              'どう しましょう？',
              'どう しましょう。',
              'どう します か。',
              '{何|なに} を しましょう か。',
              'どう しよう？',
              'どう しよう。',
            ],
            'dou shi-ma-…',
            '「どう しましょう か」. To friends: 「どう しよう？」',
          ),
          choose(
            'Listen. Will they be on time?',
            ['Yes, by taxi.', 'No, there’s no taxi.', 'Yes, on foot.'],
            'You heard 「タクシー で {行|い}きましょう。 {間|ま} に {合|あ}います。」',
            { audio: 'タクシー で {行|い}きましょう。 {間|ま} に {合|あ}います。' },
          ),
          match(
            'Match them.',
            ['{大変|たいへん} です！', 'trouble!'],
            ['よかった！', 'what a relief!'],
            ['{都合|つごう} が {悪|わる}い です。', 'it doesn’t suit me'],
            ['{気|き} を つけて ください。', 'take care'],
          ),
          kana(
            'Two you see every day',
            [
              '新',
              'shin',
              'An axe next to a standing tree: freshly cut, NEW.',
              '{新|あたら}しい',
              'new',
            ],
            ['古', 'furu', 'A cross on an old gravestone.', '{古|ふる}い', 'old'],
          ),
          type(
            'A poster on a second-hand shop in Koenji: clothes, and this word. Type what you read.',
            ['ふるい', '{古|ふる}い'],
            'The old stone: fu-…',
            '「{古|ふる}い」: old. Koenji is full of shops that sell old clothes.',
            { context: '{古|ふる}い' },
          ),
          speak(
            'The restaurant for tonight is closed. Call your friend: the problem, a new idea, and a time.',
            [
              '{大変|たいへん} です！ お{店|みせ} が {休|やす}み です。',
              'どう しましょう か。',
              '{駅|えき} の {前|まえ} の カフェ は どう です か。',
              '{七時|しちじ} に {待|ま}って います。',
            ],
            {
              mission: {
                checks: ['the problem in one sentence', 'a real suggestion', 'when and where'],
                twist:
                  'Your friend is already standing in front of the closed restaurant, hungry and annoyed. Calm them down.',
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
      id: 'ja-a1-u24',
      number: 24,
      icon: 'silverware-fork-knife',
      title: 'Taisho no mise',
      canDo: 'Hold a five-minute conversation with a Japanese person you’ve just met.',
    },
    [
      {
        id: 'ja-a1-u24-stranger',
        session: 'Words',
        title: 'The guest beside you',
        outcome: 'Start a conversation with a stranger.',
        minutes: 6,
        steps: [
          scene(
            'Seat number five',
            'The party. The only free chair is next to someone Sam has never seen.',
            [
              says(
                'Sam',
                'すみません、 ここ、 {空|あ}いて います か。',
                'Excuse me, is this seat free?',
              ),
              says(
                'Kenji',
                'はい、 どうぞ。 …お{国|くに} は どちら です か。',
                'Yes, please. …Which country are you from?',
              ),
              says(
                'Sam',
                'カナダ です。 よく ここ に {来|き}ます か。',
                'Canada. Do you often come here?',
              ),
              says(
                'Kenji',
                'はい、 {三十年|さんじゅうねん} {前|まえ} から {来|き}て います。',
                'Yes, I’ve been coming for thirty years.',
              ),
              says(
                'Sam',
                'え、 {三十年|さんじゅうねん}！ すごい です ね。',
                'What, thirty years! Amazing.',
              ),
              says(
                'Kenji',
                '{最初|さいしょ} の {客|きゃく} です から。 …{兄|あに} です。',
                'I was the first guest. …I’m his brother.',
              ),
            ],
          ),
          teach(
            'Opening lines',
            ['ここ、 {空|あ}いて います か。', 'Is this seat free?'],
            ['お{国|くに} は どちら です か。', 'Which country are you from?'],
            ['よく ここ に {来|き}ます か。', 'Do you often come here?'],
            [
              '{日本|にほん} は どう です か。',
              'How do you like Japan?',
              'You will be asked this every week.',
            ],
            ['{何|なに} が おいしい です か。', 'What’s good here?'],
            ['{食|た}べ{物|もの}', 'food'],
            ['{飲|の}み{物|もの}', 'drinks'],
            ['{乾杯|かんぱい}！', 'Cheers!'],
          ),
          type(
            'You sit down at a counter. Ask your neighbour what’s good here.',
            [
              '{何|なに} が おいしい です か。',
              'ここ は {何|なに} が おいしい です か。',
              'すみません、 {何|なに} が おいしい です か。',
              'この {店|みせ} は {何|なに} が おいしい です か。',
            ],
            'nani ga …',
            '「{何|なに} が おいしい です か」. Then order exactly that.',
          ),
          choose(
            'Listen. What does your neighbour want to know?',
            ['how you like Japan', 'where you live in Japan', 'when you came to Japan'],
            'You heard 「{日本|にほん} は どう です か。」',
            { audio: '{日本|にほん} は どう です か。' },
          ),
          build(
            'Answer: “It’s fun. The food is delicious too.”',
            '{楽|たの}しい です。 {食|た}べ{物|もの} も おいしい です。',
            'Two short sentences beat one long one.',
            { extra: ['が', 'でした。'] },
          ),
          type(
            '“Which country are you from?” Answer for Sam, who is from Canada.',
            [
              'カナダ です。',
              'カナダ から {来|き}ました。',
              'カナダ から です。',
              '{私|わたし} は カナダ から {来|き}ました。',
              '{私|わたし} は カナダ から です。',
            ],
            'kanada …',
            '「カナダ です」, or 「カナダ から {来|き}ました」.',
          ),
          choose(
            'Everyone lifts a glass. What do you call out?',
            ['{乾杯|かんぱい}！', 'お{会計|かいけい}！', 'お{大事|だいじ}に！'],
            'Wait for it: nobody drinks before the 「{乾杯|かんぱい}！」',
          ),
          speak(
            'Sit down next to a stranger: ask for the seat, what’s good, and whether they come here often.',
            [
              'すみません、 ここ、 {空|あ}いて います か。',
              '{何|なに} が おいしい です か。',
              'よく ここ に {来|き}ます か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u24-think',
        session: 'Grammar',
        title: 'I think so',
        outcome: 'Give your opinion.',
        minutes: 6,
        steps: [
          scene(
            'What is the best ramen?',
            'Thirty years, one question. Now everyone has to answer.',
            [
              says(
                'Taisho',
                '{私|わたし} の ラーメン は どう です か。',
                'What do you think of my ramen?',
                {
                  real: '{正直|しょうじき} に {言|い}え。 おれ の ラーメン は どう だ。',
                  realMeaning: 'Be honest. How’s my ramen? (Rough. Only Taisho talks like this.)',
                },
              ),
              says(
                'Mia',
                '{日本|にほん} で {一番|いちばん} おいしい と {思|おも}います！',
                'I think it’s the best in Japan!',
              ),
              says(
                'Ken',
                '…{少|すこ}し {熱|あつ}い と {思|おも}います。',
                '…I think it’s a little hot.',
              ),
              says(
                'Haru',
                '{静|しず}か な {店|みせ} だ と {思|おも}います！',
                'I think it’s a quiet place!',
              ),
              says('Taisho', 'うーん……', 'Hmm…'),
              says('Sam', 'また {来|き}たい と {思|おも}います。', 'I think I want to come again.'),
              says(
                'Taisho',
                '…よし。 {今日|きょう} は {無料|むりょう} だ！',
                '…Right. Tonight it’s free!',
                {
                  real: '…よし。 {今日|きょう} は おれ の おごり だ！',
                  realMeaning: '…Right. Tonight it’s on me!',
                },
              ),
            ],
          ),
          rule(
            'と {思|おも}います',
            'The short form plus 「と {思|おも}います」: I think that… After nouns and 「な」 words, 「だ」 comes first: 「いい {人|ひと} だ と {思|おも}います」.',
            {
              examples: [
                'おいしい と {思|おも}います。',
                '{明日|あした} は {雨|あめ} だ と {思|おも}います。',
                '{来|く}る と {思|おも}います。',
              ],
            },
          ),
          teach(
            'Opinions',
            ['おいしい と {思|おも}います。', 'I think it’s delicious.'],
            ['どう {思|おも}います か。', 'What do you think?'],
            ['そう {思|おも}います。', 'I think so.'],
            ['{世界|せかい}', 'world'],
            ['たぶん', 'probably, maybe'],
            ['{無料|むりょう}', 'free of charge'],
          ),
          build(
            'Say: “I think Japanese is interesting.”',
            '{日本語|にほんご} は {面白|おもしろ}い と {思|おも}います。',
            'The whole thought, then 「と {思|おも}います」.',
            { extra: ['を', 'だ'] },
          ),
          type(
            'Look at the sky. Say you think it will rain tomorrow.',
            [
              '{明日|あした} は {雨|あめ} だ と {思|おも}います。',
              '{明日|あした} {雨|あめ} だ と {思|おも}います。',
              'たぶん {明日|あした} は {雨|あめ} だ と {思|おも}います。',
              '{明日|あした} は たぶん {雨|あめ} だ と {思|おも}います。',
            ],
            'ashita wa ame da to …',
            '「{明日|あした} は {雨|あめ} だ と {思|おも}います」.',
          ),
          choose(
            'A friend says 「この {映画|えいが} は いい です ね」 and you agree.',
            ['そう {思|おも}います。', '{思|おも}いません。', '{無料|むりょう} です。'],
            '「そう {思|おも}います」, or simply 「そう です ね」.',
          ),
          choose(
            'Listen. Is Haru coming?',
            ['Probably.', 'No.', 'She’s already here.'],
            'You heard 「ハルさん は たぶん {来|く}る と {思|おも}います。」',
            { audio: 'ハルさん は たぶん {来|く}る と {思|おも}います。' },
          ),
          speak(
            'Give three opinions: about the food, about the weather tomorrow, and about Japanese.',
            [
              'とても おいしい と {思|おも}います。',
              '{明日|あした} は いい {天気|てんき} だ と {思|おも}います。',
              '{日本語|にほんご} は {難|むずか}しい けど、 {楽|たの}しい と {思|おも}います。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u24-story',
        session: 'Real talk',
        title: 'Tell me about yourself',
        outcome: 'Keep talking when someone is really interested.',
        minutes: 7,
        steps: [
          scene(
            'The brother asks',
            'He has put down his chopsticks. He really wants to know.',
            [
              says(
                'Kenji',
                'どうして {日本|にほん} に {来|き}ました か。',
                'Why did you come to Japan?',
                {
                  real: 'どうして {日本|にほん} に {来|き}た ん です か。',
                  realMeaning: 'What brought you to Japan?',
                },
              ),
              says(
                'Sam',
                '{子供|こども} の とき から、 {日本|にほん} の {映画|えいが} が {好|す}き でした。',
                'I liked Japanese films even as a child.',
              ),
              says(
                'Kenji',
                'へえ。 {日本|にほん} で {何|なに} が {一番|いちばん} {楽|たの}しかった です か。',
                'I see. What was the most fun for you in Japan?',
              ),
              says(
                'Sam',
                'えっと… {友達|ともだち} と {温泉|おんせん} に {行|い}きました。 すごく {楽|たの}しかった です。',
                'Um… I went to a hot spring with friends. It was great fun.',
              ),
              says(
                'Kenji',
                'これから {何|なに} を したい です か。',
                'What do you want to do from now on?',
              ),
              says(
                'Sam',
                'もっと {日本語|にほんご} を {勉強|べんきょう} したい です。 それから… {大将|たいしょう} の ラーメン を {作|つく}りたい です。',
                'I want to study more Japanese. And then… I want to make Taisho’s ramen.',
              ),
              says(
                'Taisho',
                '{百年|ひゃくねん} {早|はや}い！',
                'You’re a hundred years too early!',
              ),
            ],
            'When you get stuck: 「えっと…」, a short sentence, then ask back. That is all a conversation is.',
          ),
          teach(
            'The big questions',
            ['どうして {日本|にほん} に {来|き}ました か。', 'Why did you come to Japan?'],
            ['これから', 'from now on'],
            ['もっと', 'more'],
            ['{初|はじ}めて', 'for the first time'],
            ['まだ', 'still; not yet'],
            ['{何|なん} と {言|い}います か。', 'How do you say it? What is it called?'],
          ),
          type(
            '“What do you want to do from now on?” Say you want to study more Japanese.',
            [
              'もっと {日本語|にほんご} を {勉強|べんきょう} したい です。',
              'もっと {日本語|にほんご} が {勉強|べんきょう} したい です。',
              'これから もっと {日本語|にほんご} を {勉強|べんきょう} したい です。',
              '{日本語|にほんご} を もっと {勉強|べんきょう} したい です。',
              '{私|わたし} は もっと {日本語|にほんご} を {勉強|べんきょう} したい です。',
              'もっと {日本語|にほんご} を {習|なら}いたい です。',
              '{日本語|にほんご} の {勉強|べんきょう} を もっと したい です。',
            ],
            'motto nihongo o …',
            '「もっと {日本語|にほんご} を {勉強|べんきょう} したい です」.',
          ),
          build(
            'Say: “I ate ramen for the first time.”',
            '{初|はじ}めて ラーメン を {食|た}べました。',
            '「{初|はじ}めて」 opens the sentence.',
            { extra: ['もっと', '{食|た}べます。'] },
          ),
          choose(
            'You forgot the word for something. What do you say?',
            ['えっと… {何|なん} と {言|い}います か。', 'さようなら。', 'もう {食|た}べました。'],
            'Describe it, point at it, ask. Your neighbour will gladly play along.',
          ),
          choose(
            'Listen. What was the best thing for her?',
            ['the hot spring', 'the food', 'the sea'],
            'You heard 「{温泉|おんせん} が {一番|いちばん} {楽|たの}しかった です。」',
            { audio: '{温泉|おんせん} が {一番|いちばん} {楽|たの}しかった です。' },
          ),
          match(
            'Question and answer.',
            ['どこ に {住|す}んで います か。', '{高円寺|こうえんじ} です。'],
            ['{趣味|しゅみ} は {何|なん} です か。', '{音楽|おんがく} です。'],
            ['どうして です か。', '{好|す}き です から。'],
            ['いつ {来|き}ました か。', '{先週|せんしゅう} です。'],
          ),
          speak(
            'Answer the three big questions: why you came (or want to come), what was the most fun, and what’s next.',
            [
              '{日本|にほん} の {音楽|おんがく} が {好|す}き です から。',
              '{友達|ともだち} と {海|うみ} に {行|い}きました。 すごく {楽|たの}しかった です。',
              'もっと {日本語|にほんご} を {話|はな}したい です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u24-evening',
        session: 'Use it yourself',
        title: 'Irasshai!',
        outcome: 'Hold the whole conversation on your own.',
        minutes: 8,
        steps: [
          scene(
            'One year later',
            'The door slides open. A young man with a suitcase looks at the ticket machine, lost.',
            [
              says('Ravi', 'す… すみません…', 'Ex… excuse me…'),
              says(
                'Taisho',
                '{声|こえ} が {小|ちい}さい！ もう {一度|いちど}！',
                'Too quiet! Once more!',
              ),
              says(
                'Sam',
                '{大丈夫|だいじょうぶ} です よ。 どこ から {来|き}ました か。',
                'It’s all right. Where do you come from?',
                {
                  real: '{大丈夫|だいじょうぶ} です よ。 どこ から {来|き}た ん です か。',
                  realMeaning: 'It’s all right. Where have you come from?',
                },
              ),
              says(
                'Ravi',
                'インド です。 {今日|きょう}、 {日本|にほん} に {来|き}ました。',
                'India. I came to Japan today.',
              ),
              says(
                'Sam',
                'ようこそ！ ここ の {味噌|みそ}ラーメン は {日本|にほん} で {一番|いちばん} おいしい と {思|おも}います。',
                'Welcome! I think the miso ramen here is the best in Japan.',
              ),
              says(
                'Ravi',
                '{日本語|にほんご} が {上手|じょうず} です ね！',
                'Your Japanese is so good!',
              ),
              says('Sam', 'いえいえ、 まだまだ です。', 'No, no, still a long way to go.'),
            ],
            'Lesson one was a door. Now you are the one who opens it.',
          ),
          teach(
            'For the end',
            ['ようこそ！', 'Welcome!'],
            [
              'お{世話|せわ} に なりました。',
              'Thank you for everything you’ve done.',
              'When you leave a place that was good to you.',
            ],
            ['また {会|あ}いましょう。', 'Let’s meet again.'],
            ['{頑張|がんば}って ください！', 'Good luck! / Do your best!'],
          ),
          build(
            'Say goodbye to your new friend: “Let’s meet again.”',
            'また {会|あ}いましょう。',
            'again, plus let’s-meet.',
            { extra: ['もう', '{会|あ}います か。'] },
          ),
          type(
            'A friend has a big exam tomorrow. Wish them luck.',
            [
              '{頑張|がんば}って ください！',
              '{頑張|がんば}って ください。',
              '{頑張|がんば}って！',
              '{頑張|がんば}って ね！',
              '{頑張|がんば}って ね。',
              '{明日|あした} {頑張|がんば}って ください。',
            ],
            'gan-ba-…',
            '「{頑張|がんば}って！」 The answer: 「ありがとう！ {頑張|がんば}ります！」',
          ),
          choose(
            'Listen. What does he do after dinner?',
            ['He walks home with friends.', 'He takes the last train.', 'He orders again.'],
            'You heard 「{晩|ばん}ご{飯|はん} の {後|あと}、 {友達|ともだち} と {歩|ある}いて {帰|かえ}ります。」',
            {
              audio:
                '{晩|ばん}ご{飯|はん} の {後|あと}、 {友達|ともだち} と {歩|ある}いて {帰|かえ}ります。',
            },
          ),
          type(
            'Read Taisho’s new sign, all of it, and type it.',
            ['にほんご できます', '{日本語|にほんご} できます'],
            'Sun, origin, words; then what you can do.',
            '「{日本語|にほんご} できます」. He hung it up for you.',
            { context: '{日本語|にほんご} できます' },
          ),
          speak(
            'Five minutes with someone you’ve just met. Open, tell, ask, react, say goodbye.',
            [
              'はじめまして。 サム です。 カナダ から {来|き}ました。',
              '{高円寺|こうえんじ} に {住|す}んで います。 {日本語|にほんご} を {勉強|べんきょう} して います。',
              '{趣味|しゅみ} は {何|なん} です か。',
              'へえ、 すごい です ね！ {私|わたし} も {好|す}き です。',
              'また {会|あ}いましょう。 {頑張|がんば}って ください！',
            ],
            {
              mission: {
                checks: [
                  'at least three questions of your own',
                  'react before you answer',
                  'no English: 「えっと…」 is allowed',
                ],
                twist:
                  'Do it once more, live: call Taisho in the app. Greet him, ask two things, answer him, and say goodbye.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
