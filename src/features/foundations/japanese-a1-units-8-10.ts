import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 8 to 10: finding the way, trains, and what happened yesterday. The small
// characters are taught in unit 8; katakana starts in unit 9 with words the learner says already.

export const japaneseA1Units8to10 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u8',
      number: 8,
      icon: 'map-marker',
      title: 'Doko desu ka?',
      canDo: 'Ask where something is and follow the answer.',
    },
    [
      {
        id: 'ja-a1-u8-places',
        session: 'Words',
        title: 'Where’s the toilet?',
        outcome: 'Ask for any place in town.',
        minutes: 6,
        steps: [
          scene(
            'Urgent',
            'Sam has had three coffees with Mia. Now it is urgent.',
            [
              says(
                'Sam',
                'すみません、 トイレ は どこ です か。',
                'Excuse me, where’s the toilet?',
              ),
              says(
                'Staff',
                'トイレ は あちら です。 {右|みぎ} です。',
                'The toilet is over there. On the right.',
                {
                  real: 'お{手洗|てあら}い は あちら、 {右|みぎ} です。',
                  realMeaning: 'The restroom is over there, on the right.',
                },
              ),
              says('Sam', '{右|みぎ}？', 'Right?'),
              says(
                'Staff',
                'はい、 {銀行|ぎんこう} の {隣|となり} です。',
                'Yes, next to the bank.',
              ),
              says('Sam', 'ありがとう ございます！', 'Thank you!'),
            ],
            '「お{手洗|てあら}い」, “the hand-wash”, is the polite word for toilet. You will see it on signs.',
          ),
          teach(
            'Places in town',
            [
              'トイレ は どこ です か。',
              'Where’s the toilet?',
              'Swap the first word and find anything.',
            ],
            ['{駅|えき}', 'station'],
            ['{銀行|ぎんこう}', 'bank'],
            ['{公園|こうえん}', 'park'],
            ['スーパー', 'supermarket'],
            ['{右|みぎ}', 'right'],
            ['{左|ひだり}', 'left'],
            ['{隣|となり}', 'next to, next door'],
          ),
          type(
            'You need the station. Ask a passer-by.',
            [
              '{駅|えき} は どこ です か。',
              'すみません、 {駅|えき} は どこ です か。',
              '{駅|えき} は どちら です か。',
              'すみません、 {駅|えき} は どちら です か。',
              '{駅|えき} は どこ に あります か。',
            ],
            'eki wa …',
            '「すみません、 {駅|えき} は どこ です か」.',
          ),
          choose(
            'Listen. Where is the bank?',
            ['on the left', 'on the right', 'next to the station'],
            'You heard 「{銀行|ぎんこう} は {左|ひだり} です。」',
            { audio: '{銀行|ぎんこう} は {左|ひだり} です。' },
          ),
          build(
            'Say: “The park is next to the supermarket.”',
            '{公園|こうえん} は スーパー の {隣|となり} です。',
            'The supermarket’s neighbour: 「スーパー の {隣|となり}」.',
            {
              extra: ['を', '{右|みぎ}'],
              also: ['スーパー は {公園|こうえん} の {隣|となり} です。'],
            },
          ),
          match(
            'Match them.',
            ['{駅|えき}', 'station'],
            ['{銀行|ぎんこう}', 'bank'],
            ['{右|みぎ}', 'right'],
            ['{左|ひだり}', 'left'],
          ),
          kana(
            'Two melt into one',
            ['しゃ', 'sha', '「し」 with a small 「ゃ」: one beat, sha.', 'しゃしん', 'photo'],
            ['しゅ', 'shu', '「し」 with a small 「ゅ」: like SHOE.', 'しゅうまつ', 'weekend'],
            [
              'しょ',
              'sho',
              '「し」 with a small 「ょ」: like SHOW, but short.',
              'しょっけん',
              'meal ticket',
            ],
          ),
          type(
            'It’s on the button of a camera app. Type what you read.',
            ['しゃしん'],
            'sha-…',
            '「しゃしん」: photo. Three beats, not four.',
            { context: 'しゃしん' },
          ),
          speak('You are lost in Koenji. Ask for the station, the toilet and a supermarket.', [
            'すみません、 {駅|えき} は どこ です か。',
            'トイレ は どこ です か。',
            'スーパー は どこ です か。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u8-exists',
        session: 'Grammar',
        title: 'Cats exist differently',
        outcome: 'Say where things and living beings are.',
        minutes: 7,
        steps: [
          scene('Where is Mochi?', 'Dinner is ready, the cat is gone.', [
            says('Tanaka-san', 'モチ は どこ に います か。', 'Where is Mochi?', {
              real: 'モチ、 どこ に いる の？',
              realMeaning: 'Mochi, where are you?',
            }),
            says('Haru', '{私|わたし} の {部屋|へや} に は いません。', 'She’s not in my room.'),
            says('Sam', '{台所|だいどころ} に います か。', 'Is she in the kitchen?'),
            says(
              'Ken',
              '{台所|だいどころ} に も いません。 でも、 {魚|さかな} も ありません。',
              'Not in the kitchen either. But the fish is gone too.',
            ),
            says(
              'Tanaka-san',
              'あ、 {椅子|いす} の {下|した} に います！',
              'Ah, she’s under the chair!',
              {
                real: 'あ、 {椅子|いす} の {下|した} に いた！',
                realMeaning: 'Ah, there she is, under the chair!',
              },
            ),
          ]),
          rule(
            '「あります」 or 「います」',
            'Things and plants 「あります」. People and animals 「います」. Mix them up and you have turned someone’s mother into furniture.',
            {
              table: [
                ['{本|ほん} が あります。', 'There’s a book.'],
                ['{猫|ねこ} が います。', 'There’s a cat.'],
              ],
              examples: [
                'コンビニ は {駅|えき} の {前|まえ} に あります。',
                'ハルさん は {部屋|へや} に います。',
              ],
            },
          ),
          rule(
            'Place + 「に」',
            'The place where something is takes 「に」. More exact: thing, 「の」, position, 「に」.',
            {
              examples: [
                '{机|つくえ} の {上|うえ} に あります。',
                '{椅子|いす} の {下|した} に います。',
              ],
            },
          ),
          teach(
            'Positions',
            ['{上|うえ}', 'on, above'],
            ['{下|した}', 'under'],
            ['{中|なか}', 'inside'],
            ['{前|まえ}', 'in front'],
            ['{後|うし}ろ', 'behind'],
            ['{机|つくえ}', 'desk'],
            ['{椅子|いす}', 'chair'],
          ),
          choose(
            'Tanaka-san is in the kitchen. Which sentence is right?',
            [
              'たなかさん は {台所|だいどころ} に います。',
              'たなかさん は {台所|だいどころ} に あります。',
              'たなかさん は {台所|だいどころ} を います。',
            ],
            'A person: 「います」.',
          ),
          build(
            'Say: “The key is on the desk.”',
            '{鍵|かぎ} は {机|つくえ} の {上|うえ} に あります。',
            'desk, 「の」, top, 「に」.',
            { extra: ['います。', '{下|した}'] },
          ),
          type(
            'Where’s Haru? Say she is in the park.',
            [
              'ハルさん は {公園|こうえん} に います。',
              '{公園|こうえん} に います。',
              'ハル は {公園|こうえん} に います。',
              '{公園|こうえん} です。',
              'ハルさん は {公園|こうえん} です。',
              'ハル は {公園|こうえん} です。',
            ],
            'kouen ni …',
            '「{公園|こうえん} に います」: a person, so 「います」.',
          ),
          choose(
            'Listen. Where is the umbrella?',
            ['behind the desk', 'in the bag', 'under the chair'],
            'You heard 「{傘|かさ} は {机|つくえ} の {後|うし}ろ に あります。」',
            { audio: '{傘|かさ} は {机|つくえ} の {後|うし}ろ に あります。' },
          ),
          kana(
            'More pairs',
            ['ちゅ', 'chu', '「ち」 with a small 「ゅ」: CHEW.', 'ちゅうもん', 'order'],
            ['ちょ', 'cho', '「ち」 with a small 「ょ」.', 'ちょっと', 'a little'],
            ['きょ', 'kyo', '「き」 with a small 「ょ」: one beat, not ki-yo.', 'きょう', 'today'],
          ),
          type(
            'A sign at the bakery with a smiling loaf. Type what you read.',
            ['きょう は やすみ'],
            'kyo-u wa …',
            '“Closed today.” Now you read it before you pull the door.',
            { context: 'きょう は やすみ' },
          ),
          speak('Look around your room. Say where three things are, and where someone is.', [
            'スマホ は {机|つくえ} の {上|うえ} に あります。',
            '{靴|くつ} は {椅子|いす} の {前|まえ} に あります。',
            'モチ は {椅子|いす} の {下|した} に います。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u8-police',
        session: 'Real talk',
        title: 'Straight on, then left',
        outcome: 'Follow directions from someone who talks fast.',
        minutes: 6,
        steps: [
          scene(
            'At the police box',
            'In Japan you ask the police for the way. They have maps, and time.',
            [
              says(
                'Sam',
                'すみません、 {郵便局|ゆうびんきょく} は どこ です か。',
                'Excuse me, where’s the post office?',
              ),
              says(
                'Officer',
                'まっすぐ {行|い}って ください。 {信号|しんごう} を {左|ひだり} です。',
                'Go straight. Left at the lights.',
                {
                  real: 'ここ まっすぐ {行|い}って、 {信号|しんごう} を {左|ひだり} です ね。',
                  realMeaning: 'Straight along here, then left at the lights.',
                },
              ),
              says(
                'Sam',
                'まっすぐ… {左|ひだり}… わかりました。 {遠|とお}い です か。',
                'Straight… left… Got it. Is it far?',
              ),
              says(
                'Officer',
                'いいえ、 {近|ちか}い です よ。 {歩|ある}いて {五分|ごふん} です。',
                'No, it’s close. Five minutes on foot.',
                {
                  real: 'いや、 すぐ です よ。 {歩|ある}いて {五分|ごふん} ぐらい。',
                  realMeaning: 'No, just there. About five minutes on foot.',
                },
              ),
              says('Sam', 'ありがとう ございました。', 'Thank you very much.'),
            ],
            '「{行|い}って ください」 is “please go”. The form gets its own unit later; here just recognise it.',
          ),
          teach(
            'What they will tell you',
            ['まっすぐ', 'straight on'],
            ['{信号|しんごう}', 'traffic lights'],
            ['{角|かど}', 'corner'],
            ['{近|ちか}い', 'near'],
            ['{遠|とお}い', 'far'],
            [
              '{歩|ある}いて {五分|ごふん}',
              'five minutes on foot',
              '「{歩|ある}いて」 is on foot; then any number of minutes.',
            ],
            ['{郵便局|ゆうびんきょく}', 'post office'],
          ),
          rule(
            'Minutes',
            'After the number comes 「ふん」 or 「ぷん」. Learn these five; people round anyway.',
            {
              table: [
                ['{一分|いっぷん}', '1'],
                ['{三分|さんぷん}', '3'],
                ['{五分|ごふん}', '5'],
                ['{十分|じゅっぷん}', '10'],
                ['{二十分|にじゅっぷん}', '20'],
              ],
            },
          ),
          choose(
            'Listen. Which way?',
            ['straight, then right', 'straight, then left', 'left at the corner'],
            'You heard 「まっすぐ {行|い}って、 {信号|しんごう} を {右|みぎ} です。」',
            { audio: 'まっすぐ {行|い}って、 {信号|しんごう} を {右|みぎ} です。' },
          ),
          type(
            'Ask if it’s far.',
            [
              '{遠|とお}い です か。',
              '{駅|えき} は {遠|とお}い です か。',
              'そこ は {遠|とお}い です か。',
            ],
            'too-i …',
            '「{遠|とお}い です か」. One long o, held for two beats: to-o-i.',
          ),
          build(
            'Tell someone: “It’s ten minutes on foot.”',
            '{歩|ある}いて {十分|じゅっぷん} です。',
            'on foot, then the minutes.',
            { extra: ['まっすぐ', '{近|ちか}い'] },
          ),
          choose(
            'You understood “left at the lights” and want to check it. What do you say?',
            [
              '{信号|しんごう} を {左|ひだり} です ね。',
              '{信号|しんごう} は {誰|だれ} です か。',
              '{左|ひだり} は {休|やす}み です か。',
            ],
            'Say it back with 「です ね」, as on the phone.',
          ),
          kana(
            'The last pairs',
            ['ひゃ', 'hya', '「ひ」 with a small 「ゃ」.', 'ひゃく', 'hundred'],
            ['りょ', 'ryo', '「り」 with a small 「ょ」. One quick beat.', 'りょうり', 'cooking'],
            ['じゅ', 'ju', '「じ」 with a small 「ゅ」: JUice.', 'じゅう', 'ten'],
          ),
          type(
            'A price tag in a shop with a sense of style. Type what you read.',
            ['ひゃく えん'],
            'hya-ku …',
            '100 yen, in letters.',
            { context: 'ひゃく えん' },
          ),
          speak(
            'Ask the officer for a bank, check what you heard (straight, right at the corner), and thank them.',
            [
              'すみません、 {銀行|ぎんこう} は どこ です か。',
              'まっすぐ、 {角|かど} を {右|みぎ} です ね。',
              'ありがとう ございました。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u8-guide',
        session: 'Use it yourself',
        title: 'You know the way now',
        outcome: 'Help someone else who is lost.',
        minutes: 6,
        steps: [
          scene('A tourist asks you', 'For the first time, someone asks Sam.', [
            says(
              'Passerby',
              'すみません、 この {近|ちか}く に コンビニ は あります か。',
              'Excuse me, is there a convenience store near here?',
              {
                real: 'すいません、 この へん に コンビニ って あります？',
                realMeaning: 'Sorry, is there a convenience store around here?',
              },
            ),
            says(
              'Sam',
              'はい、 あります。 あの {信号|しんごう} の {前|まえ} です。',
              'Yes, there is. In front of those lights.',
            ),
            says('Passerby', '{近|ちか}い です か。', 'Is it close?'),
            says(
              'Sam',
              '{近|ちか}い です。 {歩|ある}いて {三分|さんぷん} です。 {友達|ともだち} の ケンさん が います！',
              'It is. Three minutes on foot. My friend Ken is there!',
            ),
            says('Passerby', '…は、 はい。 ありがとう ございます。', '…R-right. Thank you.'),
          ]),
          teach(
            'Near here',
            ['この {近|ちか}く に', 'near here'],
            ['コンビニ', 'convenience store'],
            ['{友達|ともだち}', 'friend'],
            ['{入口|いりぐち}', 'entrance'],
            ['{出口|でぐち}', 'exit'],
          ),
          rule(
            '「が」 brings in something new',
            '「コンビニ が あります」: there is one, you didn’t know. 「コンビニ は {駅|えき} の {前|まえ} です」: that one we are talking about.',
            {
              examples: [
                '{駅|えき} の {前|まえ} に {公園|こうえん} が あります。',
                '{部屋|へや} に {猫|ねこ} が います。',
              ],
            },
          ),
          build(
            'Say: “There’s a cat in front of the station.”',
            '{駅|えき} の {前|まえ} に {猫|ねこ} が います。',
            'New in the story, so 「が」; alive, so 「います」.',
            { extra: ['あります。', 'を'] },
          ),
          type(
            'Ask if there’s a bank near here.',
            [
              'この {近|ちか}く に {銀行|ぎんこう} は あります か。',
              'この {近|ちか}く に {銀行|ぎんこう} が あります か。',
              '{近|ちか}く に {銀行|ぎんこう} は あります か。',
              '{近|ちか}く に {銀行|ぎんこう} が あります か。',
              'すみません、 この {近|ちか}く に {銀行|ぎんこう} は あります か。',
              'すみません、 この {近|ちか}く に {銀行|ぎんこう} が あります か。',
            ],
            'kono chikaku ni …',
            '「この {近|ちか}く に {銀行|ぎんこう} は あります か」.',
          ),
          choose(
            'Listen. What’s near the park?',
            ['a post office', 'a supermarket', 'a station'],
            'You heard 「{公園|こうえん} の {後|うし}ろ に {郵便局|ゆうびんきょく} が あります。」',
            { audio: '{公園|こうえん} の {後|うし}ろ に {郵便局|ゆうびんきょく} が あります。' },
          ),
          type(
            'Read the note on the fridge, and type it.',
            ['ぎょうざ は なか に あります'],
            'gyo-u-za wa …',
            'Dumplings inside. You read a full Japanese sentence.',
            { context: 'ぎょうざ は なか に あります' },
          ),
          choose(
            'A lost tourist asks for the exit. Which word do they use?',
            ['{出口|でぐち}', '{入口|いりぐち}', '{信号|しんごう}'],
            '「{出口|でぐち}」 out, 「{入口|いりぐち}」 in. Both end in “mouth”.',
          ),
          speak(
            'A tourist looks for a supermarket. Say there is one, where it is, and how far.',
            [
              'はい、 あります。',
              'まっすぐ {行|い}って、 {左|ひだり} です。',
              '{公園|こうえん} の {隣|となり} に あります。',
              '{歩|ある}いて {五分|ごふん} です。',
            ],
            {
              mission: {
                checks: ['「あります」 for places', 'position before 「に」', 'how long on foot'],
                twist:
                  'They want the station too, and it is far. Tell them, and add how many minutes.',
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
      id: 'ja-a1-u9',
      number: 9,
      icon: 'train',
      title: 'Densha',
      canDo: 'Say where you’re going, how and with whom, and take the right train.',
    },
    [
      {
        id: 'ja-a1-u9-go',
        session: 'Words',
        title: 'Going, coming, going home',
        outcome: 'Say where you are going.',
        minutes: 6,
        steps: [
          scene('Everyone is leaving', 'Eight thirty, the hall is full of shoes.', [
            says('Tanaka-san', 'どこ へ {行|い}きます か。', 'Where are you going?', {
              real: 'あら、 どこ {行|い}く の？',
              realMeaning: 'Oh, where are you off to?',
            }),
            says('Haru', '{大学|だいがく} へ {行|い}きます。', 'To university.', {
              real: '{大学|だいがく}！',
              realMeaning: 'Uni!',
            }),
            says(
              'Sam',
              '{私|わたし} は {新宿|しんじゅく} へ {行|い}きます。',
              'I’m going to Shinjuku.',
            ),
            says(
              'Tanaka-san',
              '{何時|なんじ} に {帰|かえ}ります か。',
              'What time will you be home?',
            ),
            says(
              'Sam',
              '{六時|ろくじ} に {帰|かえ}ります。 いってきます！',
              'At six. See you later!',
            ),
            says('Tanaka-san', 'いってらっしゃい。', 'Have a good day.'),
          ]),
          rule(
            'Towards: 「へ」',
            'The place you go to takes 「へ」, said e. 「に」 works too, and is just as common: 「{駅|えき} へ {行|い}きます」, 「{駅|えき} に {行|い}きます」.',
            {
              table: [
                ['{行|い}きます', 'go'],
                ['{来|き}ます', 'come'],
                ['{帰|かえ}ります', 'go back home'],
              ],
            },
          ),
          teach(
            'On the move',
            ['{行|い}きます', 'go'],
            ['{来|き}ます', 'come'],
            [
              '{帰|かえ}ります',
              'go home, return',
              'Only to where you belong. To anywhere else you go: 「{行|い}きます」.',
            ],
            ['{大学|だいがく}', 'university'],
            ['{会社|かいしゃ}', 'company, office'],
            ['どこ へ {行|い}きます か。', 'Where are you going?'],
          ),
          build(
            'Say: “I’m going to the station.”',
            '{駅|えき} へ {行|い}きます。',
            'Place, 「へ」, verb.',
            { extra: ['を', '{帰|かえ}ります。'] },
          ),
          type(
            'Ask Ken where he is going.',
            [
              'どこ へ {行|い}きます か。',
              'どこ に {行|い}きます か。',
              'ケンさん、 どこ へ {行|い}きます か。',
              'ケンさん、 どこ に {行|い}きます か。',
              'ケンさん は どこ へ {行|い}きます か。',
              'ケンさん は どこ に {行|い}きます か。',
            ],
            'doko e …',
            '「どこ へ {行|い}きます か」.',
          ),
          choose(
            'Work is over. You go to your own flat. Which verb?',
            ['{帰|かえ}ります', '{行|い}きます', '{来|き}ます'],
            'Back to where you belong: 「{帰|かえ}ります」.',
          ),
          choose(
            'Listen. Where is she going tomorrow?',
            ['to the office', 'to university', 'home'],
            'You heard 「{明日|あした} {会社|かいしゃ} へ {行|い}きます。」',
            { audio: '{明日|あした} {会社|かいしゃ} へ {行|い}きます。' },
          ),
          kana(
            'Katakana: the letters for foreign words',
            ['ス', 'su', 'A SUit on a coat hanger.', 'バス', 'bus'],
            [
              'ハ',
              'ha',
              'A roof split in two: HA! With two lines it is 「バ」, ba.',
              'バス',
              'bus',
            ],
          ),
          type(
            'It’s on the sign at the stop. Type what you read.',
            ['バス'],
            'ba-…',
            'A quick English word with a Japanese ending: ba-su.',
            { context: 'バス' },
          ),
          speak('It’s Monday. Tell Tanaka-san where you are going and when you’ll be back.', [
            '{会社|かいしゃ} へ {行|い}きます。',
            '{七時|しちじ} に {帰|かえ}ります。',
            'いってきます！',
          ]),
        ],
      },
      {
        id: 'ja-a1-u9-how',
        session: 'Grammar',
        title: 'By train, with friends',
        outcome: 'Say how you get there and who comes along.',
        minutes: 6,
        steps: [
          scene('How do we get to Asakusa?', 'Sunday. Mia, Haru and Sam have a plan, nearly.', [
            says(
              'Mia',
              '{浅草|あさくさ} へ {何|なに} で {行|い}きます か。',
              'How are we getting to Asakusa?',
              {
                real: '{浅草|あさくさ}、 {何|なに} で {行|い}く？',
                realMeaning: 'How do we get to Asakusa?',
              },
            ),
            says('Haru', '{電車|でんしゃ} で {行|い}きます。', 'By train.'),
            says('Sam', '{自転車|じてんしゃ} で {行|い}きません か。', 'Why don’t we go by bike?'),
            says('Mia', '{遠|とお}い です よ！ {一時間|いちじかん} です！', 'It’s far! An hour!'),
            says('Haru', 'ケンさん と {行|い}きます か。', 'Are we going with Ken?'),
            says('Mia', 'ケンさん は {今|いま} から {寝|ね}ます。', 'Ken is off to bed now.'),
          ]),
          rule(
            '「で」: with what',
            'The means takes 「で」: 「{電車|でんしゃ} で」, by train; 「お{箸|はし} で」, with chopsticks. On foot has its own word: 「{歩|ある}いて」, without 「で」.',
            {
              examples: [
                'バス で {行|い}きます。',
                'お{箸|はし} で {食|た}べます。',
                '{歩|ある}いて {帰|かえ}ります。',
              ],
            },
          ),
          rule(
            '「と」: with whom',
            '「{友達|ともだち} と {行|い}きます」: I’m going with friends. It is the same 「と」 as in coffee and tea. Alone is 「{一人|ひとり} で」.',
          ),
          teach(
            'How',
            ['{電車|でんしゃ}', 'train'],
            ['バス', 'bus'],
            ['{自転車|じてんしゃ}', 'bicycle'],
            ['{歩|ある}いて', 'on foot'],
            ['{友達|ともだち} と', 'with a friend'],
            ['{一人|ひとり} で', 'alone'],
          ),
          build(
            'Say: “I go to university by bicycle.”',
            '{自転車|じてんしゃ} で {大学|だいがく} へ {行|い}きます。',
            'How, where, verb. 「{大学|だいがく} へ {自転車|じてんしゃ} で {行|い}きます」 is fine too.',
            {
              extra: ['と', 'を'],
              also: ['{大学|だいがく} へ {自転車|じてんしゃ} で {行|い}きます。'],
            },
          ),
          choose(
            'Complete: 「ハルさん ___ {映画|えいが} を {見|み}ます。」 (together with Haru)',
            ['と', 'で', 'へ'],
            'With a person: 「と」.',
          ),
          type(
            'Say you go home by train.',
            [
              '{電車|でんしゃ} で {帰|かえ}ります。',
              '{電車|でんしゃ} で {家|いえ} に {帰|かえ}ります。',
              '{電車|でんしゃ} で {家|いえ} へ {帰|かえ}ります。',
              '{私|わたし} は {電車|でんしゃ} で {帰|かえ}ります。',
              '{家|いえ} に {電車|でんしゃ} で {帰|かえ}ります。',
            ],
            'densha de …',
            '「{電車|でんしゃ} で {帰|かえ}ります」.',
          ),
          choose(
            'Listen. How does he get to work?',
            ['on foot', 'by bus', 'by bicycle'],
            'You heard 「{歩|ある}いて {会社|かいしゃ} へ {行|い}きます。」',
            { audio: '{歩|ある}いて {会社|かいしゃ} へ {行|い}きます。' },
          ),
          kana(
            'Read “taxi”',
            ['タ', 'ta', 'A kite with a TAil.', 'タクシー', 'taxi'],
            ['ク', 'ku', 'A COOk’s hat, seen from the side.', 'タクシー', 'taxi'],
            [
              'シ',
              'shi',
              'A smiling face lying down: SHE smiles. The strokes start on the left.',
              'タクシー',
              'taxi',
            ],
            [
              'ー',
              '(long)',
              'A line that holds the sound before it for one more beat.',
              'タクシー',
              'taxi',
            ],
          ),
          type(
            'It’s on the roof of a car. Type what you read.',
            ['タクシー'],
            'ta-ku-shi- and hold.',
            'ta-ku-shii. The door opens by itself: don’t touch it.',
            { context: 'タクシー' },
          ),
          speak('Say how you get to work, how you get home, and with whom you eat dinner.', [
            'バス で {会社|かいしゃ} へ {行|い}きます。',
            '{歩|ある}いて {帰|かえ}ります。',
            '{友達|ともだち} と {晩|ばん}ご{飯|はん} を {食|た}べます。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u9-station',
        session: 'Real talk',
        title: 'Does this train go to Shinjuku?',
        outcome: 'Find the right platform and the right train.',
        minutes: 6,
        steps: [
          scene(
            'Platform chaos',
            'Two trains, one minute, no idea.',
            [
              says(
                'Sam',
                'すみません、 この {電車|でんしゃ} は {新宿|しんじゅく} に {行|い}きます か。',
                'Excuse me, does this train go to Shinjuku?',
              ),
              says(
                'Staff',
                'いいえ、 {行|い}きません。 {二番線|にばんせん} です。',
                'No, it doesn’t. Platform two.',
                {
                  real: 'これ は {行|い}かない です ね。 {二番線|にばんせん} です。',
                  realMeaning: 'This one doesn’t. Platform two.',
                },
              ),
              says(
                'Sam',
                '{二番線|にばんせん} です ね。 {乗|の}り{換|か}え は あります か。',
                'Platform two. Do I have to change?',
              ),
              says(
                'Staff',
                'ありません。 {次|つぎ} の {電車|でんしゃ} です。',
                'No. It’s the next train.',
              ),
              says(
                'Announcement',
                '{次|つぎ} は、 {新宿|しんじゅく}、 {新宿|しんじゅく}。',
                'The next stop is Shinjuku, Shinjuku.',
              ),
              says(
                'Sam',
                '{降|お}ります！ すみません、 {降|お}ります！',
                'I’m getting off! Excuse me, getting off!',
              ),
            ],
            '「{降|お}ります」, said once and clearly, opens a path through the fullest train.',
          ),
          teach(
            'On the platform',
            [
              'この {電車|でんしゃ} は {新宿|しんじゅく} に {行|い}きます か。',
              'Does this train go to Shinjuku?',
            ],
            [
              '{何番線|なんばんせん} です か。',
              'Which platform?',
              'Number plus 「ばんせん」: 「{二番線|にばんせん}」 is platform two.',
            ],
            ['{乗|の}り{換|か}え', 'change of trains'],
            ['{次|つぎ}', 'next', '「{次|つぎ} は」: the next stop is.'],
            ['{降|お}ります', 'get off', 'Also: “Excuse me, I’m getting off!”'],
            ['{切符|きっぷ}', 'ticket'],
          ),
          choose(
            'Listen. Which platform?',
            ['three', 'two', 'four'],
            'You heard 「{三番線|さんばんせん} です。」',
            { audio: '{三番線|さんばんせん} です。' },
          ),
          type(
            'Ask if this train goes to Kyoto.',
            [
              'この {電車|でんしゃ} は {京都|きょうと} に {行|い}きます か。',
              'この {電車|でんしゃ} は {京都|きょうと} へ {行|い}きます か。',
              'すみません、 この {電車|でんしゃ} は {京都|きょうと} に {行|い}きます か。',
              'すみません、 この {電車|でんしゃ} は {京都|きょうと} へ {行|い}きます か。',
              '{京都|きょうと} に {行|い}きます か。',
              'これ は {京都|きょうと} に {行|い}きます か。',
            ],
            'kono densha wa Kyouto ni …',
            '「この {電車|でんしゃ} は {京都|きょうと} に {行|い}きます か」.',
          ),
          build(
            'Ask which platform it is for Shibuya.',
            '{渋谷|しぶや} は {何番線|なんばんせん} です か。',
            'Shibuya, pointer, which platform.',
            { extra: ['{何時|なんじ}', 'で'] },
          ),
          choose(
            'The train is packed and this is your stop. What do you call out?',
            ['{降|お}ります！', '{次|つぎ}！', '{切符|きっぷ}！'],
            'One word, and people step aside.',
          ),
          kana(
            'Read “coffee”',
            ['コ', 'ko', 'Two sides of a box, seen from the COrner.', 'コーヒー', 'coffee'],
            ['ヒ', 'hi', 'Someone sitting with their HEEls up.', 'コーヒー', 'coffee'],
          ),
          type(
            'The machine on platform two. Type what you read.',
            ['コーヒー'],
            'ko, hold, hi, hold.',
            'koohii: two long vowels. You read katakana.',
            { context: 'コーヒー' },
          ),
          speak(
            'You want to go to Asakusa. Ask about this train, ask for the platform, and check for changes.',
            [
              'すみません、 この {電車|でんしゃ} は {浅草|あさくさ} に {行|い}きます か。',
              '{何番線|なんばんせん} です か。',
              '{乗|の}り{換|か}え は あります か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u9-trip',
        session: 'Use it yourself',
        title: 'A day in Kamakura',
        outcome: 'Plan a whole day out, and explain it.',
        minutes: 6,
        steps: [
          scene('Sunday plan', 'Yuki has never been to Kamakura. Sam has, once.', [
            says(
              'Yuki',
              '{日曜日|にちようび}、 どこ へ {行|い}きます か。',
              'Where are we going on Sunday?',
            ),
            says(
              'Sam',
              'かまくら へ {行|い}きます。 {九時|くじ} に {新宿駅|しんじゅくえき} で いい です か。',
              'To Kamakura. Is Shinjuku station at nine OK?',
              {
                real: 'かまくら！ {九時|くじ} に {新宿|しんじゅく} で いい？',
                realMeaning: 'Kamakura! Nine in Shinjuku OK?',
              },
            ),
            says(
              'Yuki',
              '{九時|くじ} です ね。 {何|なに} で {行|い}きます か。',
              'Nine. How do we get there?',
            ),
            says(
              'Sam',
              '{電車|でんしゃ} で {一時間|いちじかん} です。 それから {海|うみ} へ {行|い}きます。',
              'One hour by train. Then we go to the sea.',
            ),
            says('Yuki', '{海|うみ}！ いい です ね！', 'The sea! Lovely!'),
          ]),
          teach(
            'Out of town',
            ['{海|うみ}', 'sea'],
            ['{山|やま}', 'mountain'],
            ['お{寺|てら}', 'temple'],
            [
              '{一時間|いちじかん}',
              'one hour (long)',
              '「{一時|いちじ}」 is one o’clock; 「{一時間|いちじかん}」 lasts an hour.',
            ],
            ['どのぐらい です か。', 'How long does it take?'],
          ),
          match(
            'Match them.',
            ['{海|うみ}', 'sea'],
            ['{山|やま}', 'mountain'],
            ['お{寺|てら}', 'temple'],
            ['{一時間|いちじかん}', 'one hour'],
          ),
          build(
            'Say: “It’s two hours by bus.”',
            'バス で {二時間|にじかん} です。',
            'The means, then how long.',
            { extra: ['{二時|にじ}', 'と'] },
          ),
          type(
            'Ask how long it takes.',
            [
              'どのぐらい です か。',
              'どのくらい です か。',
              '{何時間|なんじかん} です か。',
              'どのぐらい かかります か。',
              'どのくらい かかります か。',
            ],
            'dono …',
            '「どのぐらい です か」 asks about time and distance.',
          ),
          choose(
            'Listen. What is the plan?',
            ['to the mountains by bus', 'to the sea by train', 'to the mountains by car'],
            'You heard 「{土曜日|どようび} に バス で {山|やま} へ {行|い}きます。」',
            { audio: '{土曜日|どようび} に バス で {山|やま} へ {行|い}きます。' },
          ),
          kana(
            'Read “toilet”',
            ['ト', 'to', 'A TOtem pole with one arm.', 'トイレ', 'toilet'],
            ['イ', 'i', 'An EAsel standing up.', 'トイレ', 'toilet'],
            ['レ', 're', 'A RAy of light bouncing off the floor.', 'トイレ', 'toilet'],
          ),
          type(
            'An important sign at the station. Type what you read.',
            ['トイレ'],
            'to-i-…',
            'Now you can find it by yourself.',
            { context: 'トイレ' },
          ),
          speak(
            'Tell a friend about Sunday: where to, when, how, with whom, and what then.',
            [
              '{日曜日|にちようび} に {海|うみ} へ {行|い}きます。',
              '{友達|ともだち} と {電車|でんしゃ} で {行|い}きます。',
              '{一時間|いちじかん} です。',
              'それから お{寺|てら} へ {行|い}きます。',
            ],
            {
              mission: {
                checks: [
                  '「で」 for how, 「と」 for with whom',
                  '「へ」 or 「に」 for where',
                  'the verb last',
                ],
                twist: 'The trains are not running. Change the plan.',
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
      id: 'ja-a1-u10',
      number: 10,
      icon: 'calendar-check',
      title: 'Kinō',
      canDo: 'Talk about what you did yesterday and at the weekend.',
    },
    [
      {
        id: 'ja-a1-u10-did',
        session: 'Words',
        title: 'What did you do yesterday?',
        outcome: 'Say what you did.',
        minutes: 6,
        steps: [
          scene('Monday face', 'Sam looks tired. Haru wants to know everything.', [
            says('Haru', '{昨日|きのう} {何|なに} を しました か。', 'What did you do yesterday?', {
              real: '{昨日|きのう} {何|なに} した の？',
              realMeaning: 'What did you do yesterday?',
            }),
            says(
              'Sam',
              'かまくら へ {行|い}きました。 {海|うみ} を {見|み}ました。',
              'I went to Kamakura. I saw the sea.',
            ),
            says(
              'Haru',
              'いい です ね！ {誰|だれ} と {行|い}きました か。',
              'Nice! Who did you go with?',
              { real: 'いい な！ {誰|だれ} と？', realMeaning: 'Lucky you! Who with?' },
            ),
            says('Sam', 'ゆきさん と {行|い}きました。', 'With Yuki.'),
            says('Haru', 'へえー…', 'Oh, reaaally…'),
          ]),
          rule(
            '「ました」: it happened',
            '「ます」 becomes 「ました」. One change, every verb, no exceptions.',
            {
              table: [
                ['{行|い}きます', '{行|い}きました'],
                ['{食|た}べます', '{食|た}べました'],
                ['{見|み}ます', '{見|み}ました'],
                ['します', 'しました'],
              ],
            },
          ),
          teach(
            'When it was',
            ['{昨日|きのう}', 'yesterday'],
            ['{先週|せんしゅう}', 'last week'],
            ['{今朝|けさ}', 'this morning'],
            ['{何|なに} を しました か。', 'What did you do?'],
            ['{誰|だれ} と {行|い}きました か。', 'Who did you go with?'],
            ['{買|か}い{物|もの}', 'shopping'],
          ),
          build(
            'Say: “Yesterday I watched a film.”',
            '{昨日|きのう} {映画|えいが} を {見|み}ました。',
            'Same sentence as always; only the ending moves to the past.',
            { extra: ['{見|み}ます。', 'へ'] },
          ),
          type(
            'Say you ate ramen yesterday.',
            [
              '{昨日|きのう} ラーメン を {食|た}べました。',
              '{私|わたし} は {昨日|きのう} ラーメン を {食|た}べました。',
              '{昨日|きのう} は ラーメン を {食|た}べました。',
              '{昨日|きのう} ラーメン {食|た}べました。',
            ],
            'kinou raamen o …',
            '「{昨日|きのう} ラーメン を {食|た}べました」.',
          ),
          choose(
            'Listen. When did he drink coffee?',
            ['this morning', 'yesterday', 'last week'],
            'You heard 「{今朝|けさ} コーヒー を {飲|の}みました。」',
            { audio: '{今朝|けさ} コーヒー を {飲|の}みました。' },
          ),
          choose(
            'Which one has already happened?',
            [
              '{京都|きょうと} へ {行|い}きました。',
              '{京都|きょうと} へ {行|い}きます。',
              '{京都|きょうと} へ {行|い}きません。',
            ],
            '「ました」: done.',
          ),
          kana(
            'Read “ramen”',
            ['ラ', 'ra', 'A bowl with a RAmen lid on top.', 'ラーメン', 'ramen'],
            ['メ', 'me', 'Two chopsticks crossed over a MEal.', 'ラーメン', 'ramen'],
            ['ン', 'n', 'One eye winking: N… no. The long stroke goes up.', 'ラーメン', 'ramen'],
          ),
          type(
            'Red lantern, white letters. Type what you read.',
            ['ラーメン'],
            'ra, hold, …',
            'You will never go hungry again.',
            { context: 'ラーメン' },
          ),
          speak('Tell Haru three things you did yesterday.', [
            '{昨日|きのう} {買|か}い{物|もの} を しました。',
            '{友達|ともだち} と {映画|えいが} を {見|み}ました。',
            '{餃子|ぎょうざ} を {食|た}べました。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u10-didnt',
        session: 'Grammar',
        title: 'I didn’t do anything',
        outcome: 'Say what you didn’t do, and what was the case.',
        minutes: 6,
        steps: [
          scene('Who ate the pudding?', 'An empty cup in the fridge. A tribunal in the kitchen.', [
            says(
              'Haru',
              '{私|わたし} の プリン を {食|た}べました か。',
              'Did you eat my pudding?',
              {
                real: '{私|わたし} の プリン {食|た}べた？',
                realMeaning: 'Did you eat my pudding?',
              },
            ),
            says(
              'Ken',
              '{食|た}べません でした。 {昨日|きのう} は {仕事|しごと} でした。',
              'I didn’t. I was at work yesterday.',
              {
                real: '{食|た}べて ない よ。 {昨日|きのう} {仕事|しごと} だった し。',
                realMeaning: 'Didn’t eat it. I was working yesterday.',
              },
            ),
            says('Sam', '{私|わたし} も {食|た}べません でした。', 'Me neither.'),
            says('Tanaka-san', '…おいしい プリン でした。', '…It was a delicious pudding.'),
            says('Haru', 'たなかさん！？', 'Tanaka-san!?'),
          ]),
          rule(
            '「ません でした」: didn’t',
            'Take 「{食|た}べません」 and add 「でした」: didn’t eat.',
            {
              table: [
                ['{行|い}きません', '{行|い}きません でした'],
                ['{飲|の}みません', '{飲|の}みません でした'],
              ],
              examples: ['{昨日|きのう} は {働|はたら}きません でした。'],
            },
          ),
          rule(
            '「でした」: was',
            'After a noun, 「です」 has a past too: 「でした」. 「{休|やす}み です」, it’s a day off. 「{休|やす}み でした」, it was one.',
            {
              examples: ['{昨日|きのう} は {休|やす}み でした。', '{先生|せんせい} でした。'],
            },
          ),
          teach(
            'Good to deny',
            ['プリン', 'custard pudding'],
            [
              '{何|なに} も しません でした。',
              'I didn’t do anything.',
              '「{何|なに} も」 with a “not” verb: nothing.',
            ],
            ['テレビ', 'television'],
            ['{全部|ぜんぶ}', 'all of it'],
          ),
          build(
            'Say: “I didn’t go to work yesterday.”',
            '{昨日|きのう} は {会社|かいしゃ} へ {行|い}きません でした。',
            'not go, then 「でした」.',
            { extra: ['{行|い}きました。', 'を'] },
          ),
          type(
            '“Did you watch television yesterday?” You didn’t. Answer.',
            [
              'いいえ、 {見|み}ません でした。',
              '{見|み}ません でした。',
              'いいえ、 テレビ を {見|み}ません でした。',
              'テレビ を {見|み}ません でした。',
              'いいえ、 テレビ は {見|み}ません でした。',
              'テレビ は {見|み}ません でした。',
              'いいえ、 {昨日|きのう} テレビ を {見|み}ません でした。',
              '{昨日|きのう} テレビ を {見|み}ません でした。',
              '{昨日|きのう} は {見|み}ません でした。',
              '{昨日|きのう} は テレビ を {見|み}ません でした。',
            ],
            'iie, mima…',
            '「{見|み}ません でした」: the same verb, not, in the past.',
          ),
          choose(
            'Yesterday was Sunday. How do you say it?',
            [
              '{昨日|きのう} は {日曜日|にちようび} でした。',
              '{昨日|きのう} は {日曜日|にちようび} です。',
              '{昨日|きのう} は {日曜日|にちようび} ました。',
            ],
            '「ました」 is for verbs. After a noun like 「{日曜日|にちようび}」, 「です」 becomes 「でした」.',
          ),
          choose(
            'Listen. What did he do on Sunday?',
            ['nothing', 'everything', 'the shopping'],
            'You heard 「{日曜日|にちようび} は {何|なに} も しません でした。」',
            { audio: '{日曜日|にちようび} は {何|なに} も しません でした。' },
          ),
          kana(
            'Read two names',
            ['サ', 'sa', 'A fence for a horse: SAddle up.', 'サム', 'Sam'],
            ['ム', 'mu', 'A cow’s nose: MOO.', 'サム', 'Sam'],
            ['ア', 'a', 'An Axe.', 'アイス', 'ice cream'],
          ),
          type(
            'Ken has written it on a cup. Type what you read.',
            ['サム の アイス'],
            'sa-mu no …',
            'Sam’s ice cream. For now.',
            { context: 'サム の アイス' },
          ),
          speak(
            'Someone ate the ice cream. Deny it, say where you were, and that yesterday was your day off.',
            [
              '{食|た}べません でした。',
              '{昨日|きのう} は {公園|こうえん} に {行|い}きました。',
              '{昨日|きのう} は {休|やす}み でした。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u10-how',
        session: 'Real talk',
        title: 'How was it?',
        outcome: 'Ask how something was, and say more than “good”.',
        minutes: 6,
        steps: [
          scene('After the concert', 'Taisho was at Haru’s concert. Nobody expected that.', [
            says('Haru', 'ライブ は どう でした か。', 'How was the concert?', {
              real: 'ライブ、 どう だった？',
              realMeaning: 'How was the concert?',
            }),
            says('Sam', '{楽|たの}しかった です！', 'It was fun!', {
              real: '{楽|たの}しかった！',
              realMeaning: 'It was fun!',
            }),
            says('Mia', 'すごく よかった です。', 'It was really good.'),
            says('Haru', 'ありがとう ございます！', 'Thank you!'),
            says('Haru', '{大将|たいしょう} は？', 'And you, boss?'),
            says('Taisho', '…うるさかった！', '…It was loud!'),
            says('Taisho', '…でも、 よかった。', '…But good.'),
          ]),
          teach(
            'It was…',
            ['どう でした か。', 'How was it?'],
            ['{楽|たの}しかった です。', 'It was fun.'],
            ['よかった です。', 'It was good. / I’m glad.'],
            ['おいしかった です。', 'It was delicious.'],
            ['すごく', 'really, very', 'Relaxed. 「とても」 is the polite twin.'],
            ['でも', 'but', 'Starts a new sentence.'],
          ),
          choose(
            'Mia asks how the food was. You loved it.',
            ['おいしかった です。', 'おいしい でした。', 'おいし です。'],
            'Words like 「おいしい」 change themselves: the last 「い」 becomes 「かった」, 「おいしかった」. 「{遠|とお}い」, 「{遠|とお}かった」. Only 「いい」 is different: 「よかった」. Add 「です」 to be polite, not 「でした」.',
          ),
          type(
            'Ask how the film was.',
            [
              '{映画|えいが} は どう でした か。',
              '{映画|えいが} どう でした か。',
              'どう でした か。',
            ],
            'eiga wa dou …',
            '「{映画|えいが} は どう でした か」.',
          ),
          build(
            'Say: “It was really fun.”',
            'すごく {楽|たの}しかった です。',
            '「すごく」 before the word it makes stronger.',
            { extra: ['でした。', 'でも'] },
          ),
          choose(
            'Listen. How was the trip?',
            ['fun, but far', 'fun and near', 'not fun'],
            'You heard 「{楽|たの}しかった です。 でも、 {遠|とお}かった です。」',
            { audio: '{楽|たの}しかった です。 でも、 {遠|とお}かった です。' },
          ),
          kana(
            'Read “café”',
            ['カ', 'ka', '「か」 without the spark: the same KArate kick.', 'カフェ', 'café'],
            ['フ', 'fu', 'A FOOl’s nose.', 'カフェ', 'café'],
            [
              'ェ',
              '(small e)',
              'A small 「エ」 turns 「フ」 into fe. Only foreign words need it.',
              'カフェ',
              'café',
            ],
          ),
          type(
            'A chalkboard on the corner. Type what you read.',
            ['カフェ'],
            'ka-fe.',
            'Two beats: ka-fe.',
            { context: 'カフェ' },
          ),
          speak(
            'You were at a concert. Say what you did, how it was, and ask your friend about their weekend.',
            [
              '{土曜日|どようび} に ライブ へ {行|い}きました。',
              'すごく {楽|たの}しかった です。',
              '{週末|しゅうまつ} は どう でした か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u10-diary',
        session: 'Use it yourself',
        title: 'My weekend, in five sentences',
        outcome: 'Tell a small story from start to finish.',
        minutes: 7,
        steps: [
          scene(
            'Taisho’s question',
            'A quiet Monday at the counter. Taisho puts down the ladle.',
            [
              says('Taisho', '{週末|しゅうまつ} は どう でした か。', 'How was your weekend?', {
                real: 'で、 {週末|しゅうまつ} は どう だった。',
                realMeaning: 'So, how was the weekend.',
              }),
              says(
                'Sam',
                'えっと、 {土曜日|どようび} は {買|か}い{物|もの} を しました。 それから、 ライブ に {行|い}きました。',
                'Um, on Saturday I did the shopping. Then I went to the concert.',
              ),
              says('Taisho', '{日曜日|にちようび} は？', 'And Sunday?'),
              says(
                'Sam',
                '{何|なに} も しません でした。 {十時|じゅうじ} まで {寝|ね}ました。',
                'I didn’t do anything. I slept until ten.',
              ),
              says('Taisho', '{十時|じゅうじ}！？ …よかった です ね。', 'Ten!? …Good for you.', {
                real: '{十時|じゅうじ}！？ …いい なあ。',
                realMeaning: 'Ten!? …Lucky you.',
              }),
            ],
            'Notice who is asking. Taisho never asks anyone anything.',
          ),
          teach(
            'Telling it',
            ['{最初|さいしょ} に', 'first'],
            ['その{後|あと}', 'after that'],
            ['{疲|つか}れました。', 'I’m tired.', 'The Japanese says “I got tired”.'],
            ['{旅行|りょこう}', 'trip'],
            ['{写真|しゃしん} を {撮|と}りました。', 'I took photos.'],
          ),
          match(
            'Match them.',
            ['{最初|さいしょ} に', 'first'],
            ['その{後|あと}', 'after that'],
            ['でも', 'but'],
            ['{昨日|きのう}', 'yesterday'],
          ),
          build(
            'Say: “After that I took photos.”',
            'その{後|あと} {写真|しゃしん} を {撮|と}りました。',
            'When, what, 「を」, verb.',
            { extra: ['{最初|さいしょ} に', 'でした。'] },
          ),
          type(
            'Say you are tired after a long day.',
            [
              '{疲|つか}れました。',
              '{私|わたし} は {疲|つか}れました。',
              'すごく {疲|つか}れました。',
              'とても {疲|つか}れました。',
              '{今日|きょう} は {疲|つか}れました。',
            ],
            'tsukare-…',
            '「{疲|つか}れました」. Not the same as 「おつかれさま でした」, which thanks others for their work.',
          ),
          choose(
            'Listen. What did they do first?',
            ['They saw a temple.', 'They went to the sea.', 'They took photos.'],
            'You heard 「{最初|さいしょ} に お{寺|てら} を {見|み}ました。 その{後|あと} {海|うみ} へ {行|い}きました。」',
            {
              audio:
                '{最初|さいしょ} に お{寺|てら} を {見|み}ました。 その{後|あと} {海|うみ} へ {行|い}きました。',
            },
          ),
          kana(
            'Read the drinks page',
            ['ル', 'ru', 'Two ROUtes parting.', 'ビール', 'beer'],
            [
              'ニュ',
              'nyu',
              '「ニ」 is two lines, as in 「{二|に}」, two. With a small 「ュ」: nyu.',
              'メニュー',
              'menu',
            ],
          ),
          type(
            'First page of every izakaya folder. Type what you read.',
            ['メニュー'],
            'me-nyu-…',
            '「メニュー」. And the first thing on it is 「ビール」.',
            { context: 'メニュー' },
          ),
          speak(
            'Tell your weekend like a story: first, after that, but, and how it was.',
            [
              '{最初|さいしょ} に {買|か}い{物|もの} を しました。',
              'その{後|あと} {友達|ともだち} と {晩|ばん}ご{飯|はん} を {食|た}べました。',
              'でも、 {日曜日|にちようび} は {何|なに} も しません でした。',
              '{楽|たの}しかった です。',
            ],
            {
              mission: {
                checks: [
                  'every verb in the past: 「ました」 or 「ません でした」',
                  'first, after that',
                  'how it was',
                ],
                twist: 'It was a terrible weekend. Tell that one, and make Haru laugh.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
