import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 19 and 20: what is allowed, and being ill.

export const japaneseA1Units19to20 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u19',
      number: 19,
      icon: 'sign-caution',
      title: 'Ii desu ka?',
      canDo: 'Ask if something is allowed, and understand a polite no.',
    },
    [
      {
        id: 'ja-a1-u19-may',
        session: 'Words',
        title: 'May I?',
        outcome: 'Ask for permission.',
        minutes: 6,
        steps: [
          scene(
            'The new housemate rules',
            'Yuki visits the house for the first time.',
            [
              says('Yuki', 'おじゃまします。', 'Hello, sorry to intrude.'),
              says('Tanaka-san', 'どうぞ、 どうぞ。', 'Come in, come in.'),
              says('Yuki', 'ここ に {座|すわ}って も いい です か。', 'May I sit here?', {
                real: 'ここ、 いい です か？',
                realMeaning: 'Is this seat OK?',
              }),
              says('Haru', 'あ、 そこ は モチ の {椅子|いす} です。', 'Oh, that’s Mochi’s chair.'),
              says(
                'Yuki',
                '{写真|しゃしん} を {撮|と}って も いい です か。',
                'May I take a photo?',
              ),
              says(
                'Tanaka-san',
                'はい、 いい です よ。 モチ も {喜|よろこ}びます。',
                'Yes, go ahead. Mochi will be pleased.',
              ),
            ],
            '「おじゃまします」, “I’m in the way”, is what you say when you step into someone’s home.',
          ),
          rule(
            'て も いい です か',
            'The 「て」 form plus 「も いい です か」: is it all right even if I do? You know it from the fitting room.',
            {
              examples: ['{入|はい}って も いい です か。', '{食|た}べて も いい です か。'],
            },
          ),
          teach(
            'Asking first',
            ['おじゃまします。', '(entering someone’s home)'],
            ['{座|すわ}って も いい です か。', 'May I sit down?'],
            ['{入|はい}って も いい です か。', 'May I come in?'],
            ['{写真|しゃしん} を {撮|と}って も いい です か。', 'May I take a photo?'],
            ['{使|つか}って も いい です か。', 'May I use it?'],
            ['はい、 いい です よ。', 'Yes, of course.'],
            ['もちろん！', 'Of course!'],
          ),
          build(
            'Ask if you may open the window.',
            '{窓|まど} を {開|あ}けて も いい です か。',
            'open, in the 「て」 form, plus 「も いい です か」.',
            { extra: ['ください。', 'に'] },
          ),
          type(
            'A free seat on the train, next to a stranger. Ask if you may sit.',
            [
              '{座|すわ}って も いい です か。',
              'ここ に {座|すわ}って も いい です か。',
              'ここ {座|すわ}って も いい です か。',
              'すみません、 ここ に {座|すわ}って も いい です か。',
              'すみません、 {座|すわ}って も いい です か。',
              'ここ いい です か。',
              'ここ、 いい です か。',
              'すみません、 ここ いい です か。',
            ],
            'suwat-…',
            '「{座|すわ}って も いい です か」, or while pointing: 「ここ、 いい です か」.',
          ),
          choose(
            'Listen. What does she want to use?',
            ['the kitchen', 'the bath', 'the phone'],
            'You heard 「{台所|だいどころ} を {使|つか}って も いい です か。」',
            { audio: '{台所|だいどころ} を {使|つか}って も いい です か。' },
          ),
          choose(
            'A friend asks to eat the last dumpling. You are generous.',
            ['もちろん！', 'おじゃまします。', 'また {今度|こんど}。'],
            '「もちろん！ どうぞ！」',
          ),
          kana(
            'Above and below',
            ['上', 'ue', 'Something standing ON a line.', '{上|うえ}', 'above'],
            ['下', 'shita', 'Something hanging UNDER a line.', '{下|した}', 'below'],
          ),
          type(
            'A box with an arrow and this kanji: this side goes there. Type the word.',
            ['うえ', '{上|うえ}'],
            'It stands on the line.',
            '「{上|うえ}」: this side up.',
            { context: '{上|うえ}' },
          ),
          speak(
            'You are a guest: say the line for coming in, ask to sit, and ask to take a photo of the cat.',
            [
              'おじゃまします。',
              'ここ に {座|すわ}って も いい です か。',
              '{猫|ねこ} の {写真|しゃしん} を {撮|と}って も いい です か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u19-mustnt',
        session: 'Grammar',
        title: 'Please don’t',
        outcome: 'Say what is not allowed, and ask someone not to do something.',
        minutes: 7,
        steps: [
          scene('At the temple', 'Sam has done three things wrong in one minute.', [
            says(
              'Staff',
              'すみません、 ここ で {写真|しゃしん} を {撮|と}って は いけません。',
              'Excuse me, you mustn’t take photos here.',
              {
                real: 'すみません、 {写真|しゃしん} は ご{遠慮|えんりょ} ください。',
                realMeaning: 'Excuse me, please refrain from taking photos.',
              },
            ),
            says('Sam', 'あ、 すみません！', 'Oh, sorry!'),
            says(
              'Staff',
              '{靴|くつ} で {入|はい}らない で ください。',
              'Please don’t come in with your shoes on.',
              {
                real: '{靴|くつ} の まま {入|はい}らない で ください。',
                realMeaning: 'Please don’t come in with your shoes on.',
              },
            ),
            says('Sam', 'すみません…', 'Sorry…'),
            says('Staff', '…それ は {食|た}べない で ください！', '…Please don’t eat that!'),
            says('Sam', 'え？ お{菓子|かし} じゃ ない です か。', 'What? Isn’t it a sweet?'),
            says('Staff', 'お{線香|せんこう} です。', 'It’s incense.'),
          ]),
          rule(
            '「ないで ください」: please don’t',
            'A new “not”, for requests. Verbs like 「{食|た}べます」 just swap 「ます」 for 「ないで」. Verbs like 「{行|い}きます」 change the i before it to a: 「{行|い}かないで」. A lone 「い」 becomes 「わ」: 「{買|か}わないで」. 「します」 and 「{来|き}ます」 go their own way.',
            {
              table: [
                ['{食|た}べます', '{食|た}べない で ください'],
                ['{見|み}ます', '{見|み}ない で ください'],
                ['{行|い}きます', '{行|い}かない で ください'],
                ['{入|はい}ります', '{入|はい}らない で ください'],
                ['します', 'しない で ください'],
                ['{来|き}ます', '{来|こ}ない で ください'],
              ],
            },
          ),
          rule(
            '「は いけません」: not allowed',
            'On signs and from staff: 「〜て は いけません」, you must not. Parents and friends say 「だめ」.',
            {
              examples: [
                'ここ で {食|た}べて は いけません。',
                'ここ で {写真|しゃしん} は だめ です。',
              ],
            },
          ),
          teach(
            'Not allowed',
            ['だめ です。', 'That’s not allowed.'],
            ['{入|はい}らない で ください。', 'Please don’t go in.'],
            ['{触|さわ}らない で ください。', 'Please don’t touch.'],
            ['お{菓子|かし}', 'sweets, snacks'],
            ['{心配|しんぱい} しない で ください。', 'Please don’t worry.'],
          ),
          build(
            'Ask your neighbour on the train: “Please don’t eat here.”',
            'ここ で {食|た}べない で ください。',
            'Place 「で」, not-eat, 「で ください」.',
            { extra: ['{食|た}べて', 'に'] },
          ),
          type(
            'Mochi is walking towards the wet floor. Say “Please don’t come in!”',
            [
              '{入|はい}らない で ください！',
              '{入|はい}らない で ください。',
              '{入|はい}らない で！',
              '{来|こ}ない で ください。',
              '{来|こ}ない で！',
            ],
            'haira-…',
            '「{入|はい}らない で ください」. Cats prefer 「だめ！」',
          ),
          choose(
            'Which one says flatly “you must not eat”?',
            [
              '{食|た}べて は いけません。',
              '{食|た}べない で ください。',
              '{食|た}べて も いい です。',
            ],
            '「は いけません」: must not.',
          ),
          choose(
            'Listen. What are you asked not to do?',
            ['use the phone', 'sit down', 'take photos'],
            'You heard 「ここ で {電話|でんわ} を しない で ください。」',
            { audio: 'ここ で {電話|でんわ} を しない で ください。' },
          ),
          kana(
            'Left and right',
            [
              '{左|ひだり}',
              'hidari',
              'A hand holding a ruler, like the letter I: the hand on the left.',
              '{左|ひだり}',
              'left',
            ],
            [
              '{右|みぎ}',
              'migi',
              'A hand going to a mouth: you eat with the right.',
              '{右|みぎ}',
              'right',
            ],
          ),
          type(
            'People in Tokyo stand on this side of the escalator. Type the word.',
            ['ひだり', '{左|ひだり}'],
            'The ruler, not the mouth: hi…',
            '「{左|ひだり}」. In Osaka it is the other side.',
            { context: '{左|ひだり}' },
          ),
          speak('You guard a museum. Tell visitors three things not to do.', [
            '{触|さわ}らない で ください。',
            'ここ で {食|た}べない で ください。',
            'すみません、 {写真|しゃしん} は だめ です。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u19-signs',
        session: 'Real talk',
        title: 'The no that sounds like yes',
        outcome: 'Hear a refusal when nobody says no.',
        minutes: 6,
        steps: [
          scene(
            'Almost',
            'Haru would like a table by the window. It is Saturday.',
            [
              says(
                'Haru',
                'すみません、 あの {席|せき} に {座|すわ}って も いい です か。',
                'Excuse me, may we sit at that table?',
              ),
              says(
                'Staff',
                '{申|もう}し{訳|わけ} ありません、 あちら は {予約|よやく} {席|せき} です。',
                'I’m very sorry, that table is reserved.',
              ),
              says('Haru', 'じゃあ、 {外|そと} は？', 'And outside?'),
              says(
                'Staff',
                '{外|そと} は… ちょっと… {雨|あめ} です から…',
                'Outside is… a bit… since it’s raining…',
              ),
              says('Sam', '（「だめ」 です ね。）', '(That’s a “no”.)'),
              says('Haru', '（はい、 「だめ」 です。）', '(Yes, it’s a “no”.)'),
            ],
            'A breath, 「ちょっと」, and a sentence that never ends: together they are a polite no.',
          ),
          teach(
            'Polite walls',
            [
              '{申|もう}し{訳|わけ} ありません。',
              'I’m very sorry.',
              'A formal apology. Staff often say it before a no.',
            ],
            ['{席|せき}', 'seat, table'],
            ['{外|そと}', 'outside'],
            ['{中|なか}', 'inside'],
            ['{禁煙|きんえん} です。', 'No smoking.'],
            [
              'から',
              'because, since',
              'Comes after the reason: 「{雨|あめ} です から」. Softer, and just as common: 「{雨|あめ} な ので」.',
            ],
          ),
          choose(
            'You ask to pay by card. Staff: 「カード は ちょっと…」 What now?',
            ['Pay cash.', 'Wait a little.', 'Pay a little by card.'],
            'A no with an open ending. 「じゃあ、 {現金|げんきん} で」.',
          ),
          choose(
            'Listen. Why can’t you sit there?',
            ['It’s reserved.', 'It’s broken.', 'It’s raining.'],
            'You heard 「{申|もう}し{訳|わけ} ありません。 この {席|せき} は {予約|よやく} が {入|はい}って います。」',
            {
              audio:
                '{申|もう}し{訳|わけ} ありません。 この {席|せき} は {予約|よやく} が {入|はい}って います。',
            },
          ),
          build(
            'Give a reason: “It’s raining, so let’s take the bus.”',
            '{雨|あめ} です から、 バス で {行|い}きましょう。',
            'Reason first, 「から」, then what follows from it.',
            { extra: ['でも、', 'まで'] },
          ),
          type(
            'It’s cold, so you’d like the window closed. Start with 「{寒|さむ}い です から」.',
            [
              '{寒|さむ}い です から、 {窓|まど} を {閉|し}めて ください。',
              '{寒|さむ}い です から {窓|まど} を {閉|し}めて ください。',
              '{寒|さむ}い です から、 {窓|まど} を {閉|し}めて も いい です か。',
              '{寒|さむ}い です から、 {窓|まど} を {閉|し}めましょう。',
            ],
            'samui desu kara, mado o …',
            '「{寒|さむ}い です から、 {窓|まど} を {閉|し}めて ください」.',
          ),
          kana(
            'Inside and outside',
            [
              '{中|なか}',
              'naka',
              'A line through the MIDDLE of a box. Also China: 「{中国|ちゅうごく}」.',
              '{中|なか}',
              'inside',
            ],
            [
              '{外|そと}',
              'soto',
              'A moon and a walking stick: out for the night.',
              '{外|そと}',
              'outside',
            ],
          ),
          type(
            'Two arrows at a restaurant door. You’d like to sit in the fresh air. Type that word.',
            ['そと', '{外|そと}'],
            'so-…',
            '「{外|そと}」: outside.',
            { context: '{中|なか}  {外|そと}' },
          ),
          speak(
            'You are the waiter. Refuse kindly: the table is reserved, outside is wet, but there is a table inside.',
            [
              '{申|もう}し{訳|わけ} ありません。 {予約|よやく} {席|せき} です。',
              '{外|そと} は {雨|あめ} です から、 ちょっと…',
              '{中|なか} の {席|せき} は どう です か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u19-house',
        session: 'Use it yourself',
        title: 'House rules, by Haru',
        outcome: 'Agree on rules everyone can live with.',
        minutes: 6,
        steps: [
          scene(
            'The meeting',
            'Tanaka-san has called everyone to the table. There is cake, so it’s serious.',
            [
              says(
                'Tanaka-san',
                '{夜|よる} {十時|じゅうじ} から、 ギター を {弾|ひ}いて は いけません。',
                'From ten at night, no guitar.',
              ),
              says(
                'Haru',
                'えー！ {小|ちい}さい {音|おと} は いい です か。',
                'Whaaat! Is a quiet sound OK?',
              ),
              says(
                'Tanaka-san',
                '…{小|ちい}さい {音|おと} は いい です。',
                '…A quiet sound is OK.',
              ),
              says(
                'Mia',
                '{人|ひと} の プリン を {食|た}べて は いけません。',
                'No eating other people’s pudding.',
              ),
              says('Tanaka-san', '…はい。', '…Yes.'),
              says(
                'Ken',
                '{朝|あさ} は {静|しず}か に して ください。 {寝|ね}て います から。',
                'Please be quiet in the morning. I’m asleep.',
              ),
            ],
          ),
          teach(
            'Around the rules',
            ['{音|おと}', 'sound, noise'],
            ['{友達|ともだち} を {呼|よ}んで も いい です か。', 'May I invite friends?'],
            ['タバコ', 'cigarettes'],
            ['{吸|す}って は いけません。', 'You mustn’t smoke.'],
            ['{何時|なんじ} まで いい です か。', 'Until what time is it OK?'],
          ),
          type(
            'Ask if you may invite friends on Saturday.',
            [
              '{土曜日|どようび} に {友達|ともだち} を {呼|よ}んで も いい です か。',
              '{土曜日|どようび} {友達|ともだち} を {呼|よ}んで も いい です か。',
              '{土曜日|どようび} に {友達|ともだち} が {来|き}て も いい です か。',
            ],
            '… tomodachi o yonde mo …',
            '「{土曜日|どようび} に {友達|ともだち} を {呼|よ}んで も いい です か」.',
          ),
          build(
            'Write the rule: “No smoking in the room.”',
            '{部屋|へや} で タバコ を {吸|す}って は いけません。',
            'Where 「で」, what 「を」, must not.',
            { extra: ['も いい', 'に'] },
          ),
          match(
            'Allowed or not?',
            ['いい です よ。', 'Yes, that’s fine.'],
            ['だめ です。', 'No, not allowed.'],
            ['ちょっと…', 'a polite no'],
            ['もちろん！', 'Of course!'],
          ),
          choose(
            'Listen. Until when may he play the guitar?',
            ['until nine', 'until ten', 'all night'],
            'You heard 「ギター は {九時|くじ} まで いい です よ。」',
            { audio: 'ギター は {九時|くじ} まで いい です よ。' },
          ),
          kana(
            'East, west, south, north',
            [
              '{東|ひがし}',
              'higashi',
              'The sun 「{日|ひ}」 rising behind a tree 「{木|き}」.',
              '{東口|ひがしぐち}',
              'east exit',
            ],
            [
              '{西|にし}',
              'nishi',
              'A bird sitting down on its nest as the sun sets.',
              '{西口|にしぐち}',
              'west exit',
            ],
            [
              '{南|みなみ}',
              'minami',
              'A warm hut with a plant on the roof.',
              '{南口|みなみぐち}',
              'south exit',
            ],
            ['北', 'kita', 'Two people back to back in the cold.', '{北口|きたぐち}', 'north exit'],
          ),
          type(
            'Yuki waits at this exit. Type what you read.',
            ['ひがしぐち', '{東口|ひがしぐち}'],
            'The sun behind the tree, plus mouth.',
            '「{東口|ひがしぐち}」, the east exit. Shinjuku has more than two hundred exits, so ask which one.',
            { context: '{東口|ひがしぐち}' },
          ),
          speak(
            'A new housemate moves in. Explain the rules: what’s allowed, what isn’t, and until when.',
            [
              '{友達|ともだち} を {呼|よ}んで も いい です。',
              '{部屋|へや} で タバコ を {吸|す}って は いけません。',
              '{寝|ね}て います から、 {夜|よる} は {静|しず}か に して ください。',
              '{台所|だいどころ} は {十二時|じゅうにじ} まで {使|つか}って も いい です。',
            ],
            {
              mission: {
                checks: [
                  'one “may”, one “must not”',
                  'one “please don’t” or “please do”',
                  'a reason with 「から」',
                ],
                twist: 'They want to bring a dog. Mochi lives here. Say no, the Japanese way.',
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
      id: 'ja-a1-u20',
      number: 20,
      icon: 'thermometer',
      title: 'Atama ga itai',
      canDo: 'Say what’s wrong with you, buy medicine and understand simple advice.',
    },
    [
      {
        id: 'ja-a1-u20-hurts',
        session: 'Words',
        title: 'My head hurts',
        outcome: 'Say where it hurts.',
        minutes: 6,
        steps: [
          scene('After the party', 'Sunday, noon. The kitchen is very quiet.', [
            says(
              'Tanaka-san',
              'おはよう ございます。 {大丈夫|だいじょうぶ} です か。',
              'Good morning. Are you all right?',
            ),
            says('Sam', '{頭|あたま} が {痛|いた}い です…', 'My head hurts…', {
              real: '{頭|あたま} {痛|いた}い…',
              realMeaning: 'My head…',
            }),
            says('Haru', '{私|わたし} は {喉|のど} が {痛|いた}い です。', 'My throat hurts.'),
            says(
              'Tanaka-san',
              '{歌|うた}いました から ね。 {五時間|ごじかん}。',
              'Because you sang. For five hours.',
            ),
            says('Ken', '{私|わたし} は {足|あし} が {痛|いた}い です。', 'My feet hurt.'),
            says(
              'Tanaka-san',
              'ケンさん は {踊|おど}りました から ね。 {三時間|さんじかん}。',
              'Because you danced, Ken. For three hours.',
            ),
          ]),
          teach(
            'The body',
            ['{頭|あたま}', 'head'],
            ['お{腹|なか}', 'stomach, belly'],
            ['{喉|のど}', 'throat'],
            ['{足|あし}', 'foot, leg', 'One word for both.'],
            ['{手|て}', 'hand'],
            ['{歯|は}', 'tooth'],
            [
              '{大丈夫|だいじょうぶ} です か。',
              'Are you all right?',
              'Yes, the same word that means “no, thanks”.',
            ],
          ),
          rule(
            'が {痛|いた}い です',
            'What hurts takes 「が」, as with 「{好|す}き」: 「{頭|あたま} が {痛|いた}い です」. No “my”: everybody knows whose head it is.',
            {
              examples: ['お{腹|なか} が {痛|いた}い です。', '{歯|は} が {痛|いた}い です。'],
            },
          ),
          type(
            'Tell the doctor your stomach hurts.',
            [
              'お{腹|なか} が {痛|いた}い です。',
              'お{腹|なか} {痛|いた}い です。',
              '{私|わたし} は お{腹|なか} が {痛|いた}い です。',
              'お{腹|なか} が {痛|いた}い。',
            ],
            'onaka ga …',
            '「お{腹|なか} が {痛|いた}い です」.',
          ),
          build(
            'Say: “My throat has hurt since yesterday.”',
            '{昨日|きのう} から {喉|のど} が {痛|いた}い です。',
            'since: yesterday plus 「から」.',
            { extra: ['まで', 'を'] },
          ),
          choose(
            'Someone sits on the ground and looks pale. What do you ask?',
            ['{大丈夫|だいじょうぶ} です か。', 'いくら です か。', '{楽|たの}しい です か。'],
            '「{大丈夫|だいじょうぶ} です か」. Then help or call someone.',
          ),
          choose(
            'Listen. What hurts?',
            ['a tooth', 'the head', 'a hand'],
            'You heard 「{歯|は} が {痛|いた}い です。」',
            { audio: '{歯|は} が {痛|いた}い です。' },
          ),
          kana(
            'Face kanji',
            ['目', 'me', 'An eye, turned upright.', '{目|め}', 'eye'],
            ['耳', 'mimi', 'An ear, with its folds.', '{耳|みみ}', 'ear'],
            ['手', 'te', 'A palm with its fingers.', '{手|て}', 'hand'],
          ),
          type(
            'Drops in a tiny bottle, for this. Type the word.',
            ['め', '{目|め}'],
            'Turned upright.',
            '「{目|め}」 is the eye: these are eye drops. Some Japanese ones are so cool and minty that you wake up properly.',
            { context: '{目|め}' },
          ),
          speak('You have been hiking for two days. Tell Tanaka-san three things that hurt.', [
            '{足|あし} が {痛|いた}い です。',
            '{昨日|きのう} から {頭|あたま} が {痛|いた}い です。',
            '{手|て} も {痛|いた}い です。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u20-doctor',
        session: 'Grammar',
        title: 'What’s the matter?',
        outcome: 'Answer a doctor’s questions.',
        minutes: 6,
        steps: [
          scene('At the clinic', 'Two days later, Sam sits on a small round chair.', [
            says('Doctor', 'どう しました か。', 'What’s the matter?', {
              real: '{今日|きょう} は どう されました か。',
              realMeaning: 'What brings you here today?',
            }),
            says(
              'Sam',
              '{熱|ねつ} が あります。 {頭|あたま} も {痛|いた}い です。',
              'I have a fever. My head hurts too.',
            ),
            says('Doctor', 'いつ から です か。', 'Since when?'),
            says('Sam', 'おととい から です。', 'Since the day before yesterday.'),
            says(
              'Doctor',
              '{口|くち} を {開|あ}けて ください。 …{風邪|かぜ} です ね。',
              'Open your mouth, please. …It’s a cold.',
            ),
            says('Sam', '{仕事|しごと} に {行|い}って も いい です か。', 'May I go to work?'),
            says('Doctor', 'いいえ、 {休|やす}んで ください。', 'No, please rest.'),
          ]),
          teach(
            'At the doctor’s',
            ['どう しました か。', 'What’s the matter?'],
            ['{熱|ねつ} が あります。', 'I have a fever.'],
            ['{風邪|かぜ}', 'a cold'],
            ['{風邪|かぜ} を ひきました。', 'I’ve caught a cold.'],
            ['{咳|せき} が {出|で}ます。', 'I have a cough.'],
            ['いつ から です か。', 'Since when?'],
            ['{休|やす}んで ください。', 'Please rest.'],
          ),
          rule(
            'What the doctor says',
            'Doctors speak in forms you know: 「て ください」, please do; 「ないで ください」, please don’t; 「て も いい です」, you may.',
            {
              table: [
                ['{水|みず} を たくさん {飲|の}んで ください。', 'Drink a lot of water.'],
                ['お{酒|さけ} を {飲|の}まない で ください。', 'Don’t drink alcohol.'],
                ['お{風呂|ふろ} に {入|はい}って も いい です。', 'You may take a bath.'],
              ],
            },
          ),
          type(
            'The doctor asks 「どう しました か」. You have a fever.',
            [
              '{熱|ねつ} が あります。',
              '{私|わたし} は {熱|ねつ} が あります。',
              '{熱|ねつ} です。',
              '{熱|ねつ} が あります。 {頭|あたま} も {痛|いた}い です。',
            ],
            'netsu ga …',
            '「{熱|ねつ} が あります」.',
          ),
          build(
            'Say: “I’ve had a cough since Monday.”',
            '{月曜日|げつようび} から {咳|せき} が {出|で}ます。',
            'Since Monday, then the cough comes out.',
            { extra: ['を', 'です。'] },
          ),
          choose(
            'Listen. What does the doctor allow?',
            ['taking a bath', 'going to work', 'drinking alcohol'],
            'You heard 「お{風呂|ふろ} に {入|はい}って も いい です。 でも、 {仕事|しごと} は {休|やす}んで ください。」',
            {
              audio:
                'お{風呂|ふろ} に {入|はい}って も いい です。 でも、 {仕事|しごと} は {休|やす}んで ください。',
            },
          ),
          choose(
            '「いつ から です か。」 Which answer fits?',
            [
              '{昨日|きのう} から です。',
              '{三時|さんじ} まで です。',
              '{東京|とうきょう} から です。',
            ],
            '「いつ から」 asks since when: 「{昨日|きのう} から」, since yesterday. 「{三時|さんじ} まで」 is until three.',
          ),
          kana(
            'Big and small',
            [
              '{大|だい}',
              'dai',
              'A person 「{人|ひと}」 with arms wide open: THIS big.',
              '{大|おお}きい',
              'big',
            ],
            ['小', 'shou', 'Someone making themselves small, arms down.', '{小|ちい}さい', 'small'],
          ),
          type(
            'A button on the toilet: a lot of water, or a little. You want the little one. Type that word: “small”.',
            ['ちいさい', '{小|ちい}さい'],
            'chii…',
            '「{小|しょう}」 on a button is read shō, in 「{小|ちい}さい」 it is chii. You only need to recognise it.',
            { context: '{大|おお}きい  {小|ちい}さい' },
          ),
          speak('See the doctor: what’s the matter, since when, and ask if you may work.', [
            '{風邪|かぜ} を ひきました。 {熱|ねつ} が あります。',
            '{日曜日|にちようび} から です。',
            '{仕事|しごと} に {行|い}って も いい です か。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u20-pharmacy',
        session: 'Real talk',
        title: 'Three times a day',
        outcome: 'Buy medicine and understand how to take it.',
        minutes: 6,
        steps: [
          scene(
            'Green sign, white letters',
            'You can read this shop’s name since Unit 6.',
            [
              says(
                'Sam',
                'すみません、 {風邪|かぜ} の {薬|くすり} は あります か。',
                'Excuse me, do you have medicine for a cold?',
              ),
              says(
                'Clerk',
                'はい、 こちら です。 {一日|いちにち} {三回|さんかい}、 ご{飯|はん} の {後|あと} に {飲|の}んで ください。',
                'Yes, here. Take it three times a day, after meals.',
                {
                  real: 'はい、 こちら {一日|いちにち} {三回|さんかい}、 {食後|しょくご} に お{飲|の}み ください。',
                  realMeaning: 'Here, three times a day after meals.',
                },
              ),
              says(
                'Sam',
                '{三回|さんかい} です ね。 {眠|ねむ}く なります か。',
                'Three times. Will it make me sleepy?',
              ),
              says('Clerk', 'はい、 ちょっと {眠|ねむ}く なります。', 'Yes, a little.'),
              says('Sam', 'わかりました。 それ を ください。', 'I see. I’ll take that.'),
              says('Clerk', 'お{大事|だいじ}に。', 'Get well soon.'),
            ],
            'In Japanese you drink medicine: 「{薬|くすり} を {飲|の}みます」, even a tablet.',
          ),
          teach(
            'Medicine',
            ['{薬|くすり}', 'medicine'],
            ['{薬|くすり} を {飲|の}みます', 'take medicine'],
            [
              '{一日|いちにち} {三回|さんかい}',
              'three times a day',
              '「{回|かい}」 counts times: 「{二回|にかい}」 twice, 「{何回|なんかい}」 how many times.',
            ],
            ['ご{飯|はん} の {後|あと} に', 'after meals'],
            ['ご{飯|はん} の {前|まえ} に', 'before meals'],
            ['お{大事|だいじ}に。', 'Get well soon.'],
            ['{眠|ねむ}い', 'sleepy'],
          ),
          choose(
            'Listen. When do you take it?',
            [
              'twice a day, before meals',
              'twice a day, after meals',
              'three times a day, after meals',
            ],
            'You heard 「{一日|いちにち} {二回|にかい}、 ご{飯|はん} の {前|まえ} に {飲|の}んで ください。」',
            {
              audio:
                '{一日|いちにち} {二回|にかい}、 ご{飯|はん} の {前|まえ} に {飲|の}んで ください。',
            },
          ),
          type(
            'Tell the pharmacist that your head hurts, and ask if they have medicine.',
            [
              '{頭|あたま} が {痛|いた}い です。 {薬|くすり} は あります か。',
              'すみません、 {頭|あたま} が {痛|いた}い です。 {薬|くすり} は あります か。',
              '{頭痛|ずつう} の {薬|くすり} は あります か。',
              '{頭|あたま} が {痛|いた}い です。 {薬|くすり} が あります か。',
            ],
            'atama ga … kusuri wa …',
            '「{頭|あたま} が {痛|いた}い です。 {薬|くすり} は あります か」. Pointing at your head helps.',
          ),
          build(
            'Say: “Take it after dinner.”',
            '{晩|ばん}ご{飯|はん} の {後|あと} に {飲|の}んで ください。',
            'dinner, 「の」, after, 「に」, take-please.',
            { extra: ['{前|まえ}', 'を'] },
          ),
          choose(
            'Your colleague goes home with a cold. What do you say?',
            ['お{大事|だいじ}に。', 'おめでとう！', 'お{久|ひさ}しぶり です。'],
            '「お{大事|だいじ}に」, for anyone who is ill. The answer is 「ありがとう ございます」.',
          ),
          kana(
            'Tall and cheap',
            [
              '高',
              'taka',
              'A tall tower with a gate. Tall, and expensive.',
              '{高|たか}い',
              'expensive; high',
            ],
            [
              '安',
              'yasu',
              'A woman 「{女|おんな}」 under a roof: at ease. And easy on the purse.',
              '{安|やす}い',
              'cheap',
            ],
          ),
          type(
            'Two shops, same medicine. This word is on the better one. Type it.',
            ['やすい', '{安|やす}い'],
            'The one with the roof: ya…',
            '「{安|やす}い」. Drugstores in Japan compete with this word in red, a metre high.',
            { context: '{安|やす}い' },
          ),
          speak(
            'Buy medicine for your throat: say what’s wrong, ask how often, and repeat the answer.',
            [
              '{喉|のど} が {痛|いた}い です。 {薬|くすり} は あります か。',
              '{一日|いちにち} {何回|なんかい} です か。',
              '{一日|いちにち} {三回|さんかい}、 ご{飯|はん} の {後|あと} です ね。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u20-sickday',
        session: 'Use it yourself',
        title: 'Calling in sick',
        outcome: 'Tell your work you are ill, and look after someone who is.',
        minutes: 6,
        steps: [
          scene(
            'Soup from Taisho',
            'Sam calls his office. Then the doorbell rings.',
            [
              says(
                'Sam',
                'おはよう ございます、 サム です。 すみません、 {熱|ねつ} が あります から、 {今日|きょう} は {休|やす}みます。',
                'Good morning, this is Sam. I’m sorry, I have a fever, so I’m taking today off.',
                {
                  real: 'おはよう ございます、 サム です。 すみません、 {熱|ねつ} が ある ので、 {今日|きょう} は {休|やす}ませて いただきます。',
                  realMeaning:
                    'Good morning, this is Sam. I’m sorry, I have a fever, so may I take today off?',
                },
              ),
              says(
                'Passerby',
                'わかりました。 お{大事|だいじ}に。 ゆっくり {休|やす}んで ください。',
                'All right. Get well soon. Have a good rest.',
              ),
              says('Taisho', 'サム！ スープ！ {熱|あつ}い よ！', 'Sam! Soup! It’s hot!'),
              says('Sam', '{大将|たいしょう}！ ありがとう ございます…', 'Boss! Thank you…'),
              says(
                'Taisho',
                '{話|はな}さない で ください。 {飲|の}んで、 {寝|ね}て ください。',
                'Don’t talk. Drink, and sleep.',
                {
                  real: '{喋|しゃべ}る な。 {飲|の}んで、 {寝|ね}ろ。',
                  realMeaning: 'Shut up. Drink. Sleep.',
                },
              ),
              says('Taisho', '…{早|はや}く {元気|げんき} に なって ください。', '…Get well soon.', {
                real: '…{早|はや}く {治|なお}せ よ。',
                realMeaning: '…Hurry up and get well.',
              }),
            ],
            'Now you know what Taisho’s shouting has meant all along.',
          ),
          teach(
            'Being ill, being kind',
            ['{今日|きょう} は {休|やす}みます。', 'I’m taking the day off today.'],
            ['ゆっくり {休|やす}んで ください。', 'Have a good rest.'],
            ['{早|はや}く {元気|げんき} に なって ください。', 'Get well soon. (warm)'],
            ['たくさん', 'a lot'],
            ['{医者|いしゃ}', 'doctor'],
          ),
          build(
            'Give the reason first: “I have a cold, so I’m taking today off.”',
            '{風邪|かぜ} です から、 {今日|きょう} は {休|やす}みます。',
            'Reason, 「から」, what you do.',
            { extra: ['でも、', '{行|い}きます。'] },
          ),
          type(
            'Haru has a cold. Write her: drink a lot of water.',
            [
              '{水|みず} を たくさん {飲|の}んで ください。',
              'たくさん {水|みず} を {飲|の}んで ください。',
              '{水|みず} を たくさん {飲|の}んで。',
              'お{水|みず} を たくさん {飲|の}んで ください。',
              'たくさん お{水|みず} を {飲|の}んで ください。',
            ],
            'mizu o takusan …',
            '「{水|みず} を たくさん {飲|の}んで ください」.',
          ),
          choose(
            'Listen. What’s she going to do?',
            [
              'stay home and go to the doctor',
              'go to work after the doctor',
              'sleep and then work',
            ],
            'You heard 「{今日|きょう} は {休|やす}みます。 {午後|ごご}、 {医者|いしゃ} に {行|い}きます。」',
            {
              audio:
                '{今日|きょう} は {休|やす}みます。 {午後|ごご}、 {医者|いしゃ} に {行|い}きます。',
            },
          ),
          match(
            'Who says it?',
            ['お{大事|だいじ}に。', 'to someone ill'],
            ['どう しました か。', 'the doctor'],
            ['{今日|きょう} は {休|やす}みます。', 'you, to your office'],
            ['{薬|くすり} は あります か。', 'you, at the pharmacy'],
          ),
          kana(
            'Rest, and teacher',
            [
              '休',
              'yasu',
              'A person leaning against a tree 「{木|き}」.',
              '{休|やす}み',
              'day off',
            ],
            [
              '先',
              'sen',
              'Someone walking ahead, feet first: before, ahead.',
              '{先生|せんせい}',
              'teacher; doctor',
            ],
            ['生', 'sei', 'A plant growing out of the ground: life.', '{学生|がくせい}', 'student'],
          ),
          type(
            'A paper on the clinic’s door. Type what you read.',
            ['やすみ', '{休|やす}み'],
            'Leaning against the tree.',
            '「{休|やす}み」. Closed. Look for the opening hours before you drag yourself there again.',
            { context: '{休|やす}み' },
          ),
          speak(
            'Call in sick: greet, say who you are, what’s wrong since when, and that you’re taking the day off.',
            [
              'おはよう ございます。 サム です。',
              '{昨日|きのう} から {熱|ねつ} が あります。',
              '{今日|きょう} は {休|やす}みます。 すみません。',
              '{午後|ごご}、 {医者|いしゃ} に {行|い}きます。',
            ],
            {
              mission: {
                checks: [
                  'what’s wrong',
                  'since when, with 「から」',
                  'that you take the day off',
                  'sorry, once',
                ],
                twist:
                  'Now you are the boss, and someone calls in sick. Answer kindly, and give two pieces of advice.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
