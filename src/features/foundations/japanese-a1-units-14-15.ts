import { build, choose, kana, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// Japanese A1 units 14 and 15: family, and inviting people out. The last katakana.

export const japaneseA1Units14to15 = [
  ...defineUnit(
    'JA',
    'A1',
    {
      id: 'ja-a1-u14',
      number: 14,
      icon: 'account-group',
      title: 'Kazoku',
      canDo: 'Talk about your family, ages and birthdays, and ask politely about theirs.',
    },
    [
      {
        id: 'ja-a1-u14-family',
        session: 'Words',
        title: 'Mine and yours',
        outcome: 'Name family members, and know which word is polite.',
        minutes: 6,
        steps: [
          scene('Phone call home', 'Haru hangs up. She looks a little homesick.', [
            says(
              'Haru',
              '{母|はは} と {電話|でんわ} を しました。',
              'I was on the phone with my mum.',
              { real: 'お{母|かあ}さん と {電話|でんわ} した。', realMeaning: 'Talked to Mum.' },
            ),
            says('Sam', 'お{母|かあ}さん は お{元気|げんき} です か。', 'Is your mother well?'),
            says(
              'Haru',
              'はい、 {元気|げんき} です。 {父|ちち} も {元気|げんき} です。',
              'Yes, she’s well. So is my dad.',
            ),
            says('Haru', 'サムさん の ご{家族|かぞく} は？', 'And your family?'),
            says(
              'Sam',
              '{兄|あに} と {妹|いもうと} が います。 カナダ に います。',
              'I have an older brother and a younger sister. They’re in Canada.',
            ),
          ]),
          rule(
            'Two words for mother',
            'Talking politely, your own family gets the short, modest word and other people’s the one with 「さん」. At home and among friends, people say 「お{母|かあ}さん」 about their own mum too.',
            {
              table: [
                ['{母|はは}', 'お{母|かあ}さん'],
                ['{父|ちち}', 'お{父|とう}さん'],
                ['{兄|あに}', 'お{兄|にい}さん'],
                ['{姉|あね}', 'お{姉|ねえ}さん'],
              ],
            },
          ),
          teach(
            'My family',
            ['{家族|かぞく}', 'family'],
            ['{母|はは}', 'my mother'],
            ['{父|ちち}', 'my father'],
            ['{兄|あに}', 'my older brother'],
            ['{姉|あね}', 'my older sister'],
            ['{弟|おとうと}', 'younger brother'],
            ['{妹|いもうと}', 'younger sister'],
            [
              'お{元気|げんき} です か。',
              'Are you well?',
              'Not for everyday hellos; ask it after a while, or about someone’s family.',
            ],
          ),
          choose(
            'You ask Haru about her mother. Which word?',
            ['お{母|かあ}さん', '{母|はは}', '{妹|いもうと}'],
            'Someone else’s mother: 「お{母|かあ}さん」.',
          ),
          build(
            'Say: “I have a younger sister.”',
            '{妹|いもうと} が います。',
            'Family is alive, so 「います」.',
            { extra: ['あります。', 'を'] },
          ),
          type(
            'Tell Yuki that you have an older brother.',
            [
              '{兄|あに} が います。',
              '{私|わたし} は {兄|あに} が います。',
              '{兄|あに} が {一人|ひとり} います。',
              '{私|わたし} は {兄|あに} が {一人|ひとり} います。',
              '{私|わたし} に は {兄|あに} が います。',
            ],
            'ani ga …',
            '「{兄|あに} が います」. Yours, so 「{兄|あに}」, not 「お{兄|にい}さん」.',
          ),
          match(
            'Mine and yours.',
            ['{母|はは}', 'お{母|かあ}さん'],
            ['{父|ちち}', 'お{父|とう}さん'],
            ['{姉|あね}', 'お{姉|ねえ}さん'],
            ['{兄|あに}', 'お{兄|にい}さん'],
          ),
          kana(
            'Read the cat’s name',
            ['モ', 'mo', '「も」 without the hook: MOre lines.', 'モチ', 'Mochi'],
            ['チ', 'chi', 'A CHEErleader with arms out.', 'モチ', 'Mochi'],
          ),
          type(
            'A name tag on a very small bed. Type what you read.',
            ['モチ'],
            'mo-…',
            '「モチ」, named after the rice cake. Look at her and you see why.',
            { context: 'モチ' },
          ),
          speak(
            'Talk about your family: who you have, where they are, and ask about Haru’s mother.',
            [
              '{姉|あね} と {弟|おとうと} が います。',
              'カナダ に います。',
              'お{母|かあ}さん は お{元気|げんき} です か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u14-count',
        session: 'Grammar',
        title: 'How many are you?',
        outcome: 'Count people and say ages.',
        minutes: 6,
        steps: [
          scene('A big family', 'Mia shows a photo. It needs two screens.', [
            says(
              'Sam',
              '{何人|なんにん} {家族|かぞく} です か。',
              'How many are you in your family?',
            ),
            says('Mia', '{七人|しちにん} {家族|かぞく} です。', 'There are seven of us.'),
            says(
              'Sam',
              'えっ、 {兄弟|きょうだい} は {何人|なんにん} います か。',
              'Wow, how many brothers and sisters do you have?',
            ),
            says(
              'Mia',
              '{四人|よにん} います。 この {弟|おとうと} は {八歳|はっさい} です。',
              'Four. This little brother is eight.',
            ),
            says('Sam', 'かわいい です ね。 ミアさん は…', 'He’s cute. And you’re…'),
            says('Mia', 'それ は {秘密|ひみつ} です。', 'That’s a secret.'),
          ]),
          rule(
            'Counting people',
            'One and two are special: 「{一人|ひとり}」, 「{二人|ふたり}」. From three on it is the number plus 「にん」, with one trap: four is 「{四人|よにん}」.',
            {
              table: [
                ['{一人|ひとり}', '1'],
                ['{二人|ふたり}', '2'],
                ['{三人|さんにん}', '3'],
                ['{四人|よにん}', '4'],
                ['{五人|ごにん}', '5'],
              ],
              examples: ['{兄弟|きょうだい} が {三人|さんにん} います。'],
            },
          ),
          rule(
            'Ages',
            'The number plus 「さい」. One, eight and ten get shorter: 「{一歳|いっさい}」, 「{八歳|はっさい}」, 「{十歳|じゅっさい}」. Twenty has a name of its own: 「{二十歳|はたち}」.',
            {
              table: [
                ['{八歳|はっさい}', '8'],
                ['{十九歳|じゅうきゅうさい}', '19'],
                ['{二十歳|はたち}', '20'],
                ['{三十歳|さんじゅっさい}', '30'],
              ],
            },
          ),
          teach(
            'Counting the family',
            ['{何人|なんにん} {家族|かぞく} です か。', 'How many are in your family?'],
            ['{兄弟|きょうだい}', 'brothers and sisters'],
            ['{子供|こども}', 'child, children'],
            [
              '{何歳|なんさい} です か。',
              'How old is he, is she?',
              'Fine for children. Adults are rarely asked.',
            ],
            ['お いくつ です か。', 'How old are you? (polite)'],
          ),
          build(
            'Say: “There are four of us.”',
            '{四人|よにん} {家族|かぞく} です。',
            'four people, family, 「です」.',
            { extra: ['{四|よっ}つ', 'を'] },
          ),
          type(
            'Say you have two children.',
            [
              '{子供|こども} が {二人|ふたり} います。',
              '{私|わたし} は {子供|こども} が {二人|ふたり} います。',
              '{二人|ふたり} {子供|こども} が います。',
              '{子供|こども} は {二人|ふたり} います。',
              '{二人|ふたり} の {子供|こども} が います。',
              '{私|わたし} に は {子供|こども} が {二人|ふたり} います。',
              '{子供|こども} は {二人|ふたり} です。',
            ],
            'kodomo ga futa…',
            '「{子供|こども} が {二人|ふたり} います」: the number comes just before the verb.',
          ),
          choose(
            'Listen. How old is the sister?',
            ['19', '20', '9'],
            'You heard 「{妹|いもうと} は {十九歳|じゅうきゅうさい} です。」',
            { audio: '{妹|いもうと} は {十九歳|じゅうきゅうさい} です。' },
          ),
          type(
            'Say your older sister is thirty.',
            [
              '{姉|あね} は {三十歳|さんじゅっさい} です。',
              '{姉|あね} は {三十|さんじゅう} です。',
              '{私|わたし} の {姉|あね} は {三十歳|さんじゅっさい} です。',
              '{私|わたし} の {姉|あね} は {三十|さんじゅう} です。',
            ],
            'ane wa san-…',
            '「{姉|あね} は {三十歳|さんじゅっさい} です」.',
          ),
          choose(
            'Which question do you NOT ask a woman you just met?',
            ['お いくつ です か。', 'どこ から です か。', '{趣味|しゅみ} は {何|なん} です か。'],
            'Correct Japanese, wrong moment. As anywhere.',
          ),
          kana('Read “Mia”', ['ミ', 'mi', 'Three lines: do, re, MI.', 'ミア', 'Mia']),
          type(
            'It’s on the letterbox now. Type what you read.',
            ['ミア'],
            'mi-…',
            'She really did move in.',
            { context: 'ミア' },
          ),
          speak('Describe a family photo: how many you are, brothers and sisters, and one age.', [
            '{五人|ごにん} {家族|かぞく} です。',
            '{兄弟|きょうだい} が {二人|ふたり} います。',
            '{弟|おとうと} は {十歳|じゅっさい} です。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u14-birthday',
        session: 'Real talk',
        title: 'When’s your birthday?',
        outcome: 'Say months, and ask about birthdays.',
        minutes: 6,
        steps: [
          scene('The kitchen calendar', 'Tanaka-san writes every birthday on the calendar.', [
            says(
              'Tanaka-san',
              'サムさん、 {誕生日|たんじょうび} は いつ です か。',
              'Sam, when is your birthday?',
            ),
            says(
              'Sam',
              '{四月|しがつ} です。 {四月|しがつ} {十日|とおか} です。',
              'In April. April the tenth.',
            ),
            says('Tanaka-san', 'え、 {来週|らいしゅう} です ね！', 'Oh, that’s next week!'),
            says('Haru', 'パーティー です ね！', 'That means a party!', {
              real: 'パーティー じゃん！',
              realMeaning: 'Party time!',
            }),
            says('Sam', 'いえいえ、 {大丈夫|だいじょうぶ} です。', 'No, no, please don’t bother.'),
            says(
              'Haru',
              'ケーキ は {何|なに} が {好|す}き です か。',
              'What kind of cake do you like?',
            ),
          ]),
          teach(
            'Birthdays',
            ['いつ です か。', 'When is it?'],
            ['{誕生日|たんじょうび} は いつ です か。', 'When is your birthday?'],
            ['{来週|らいしゅう}', 'next week'],
            ['{来月|らいげつ}', 'next month'],
            ['{今年|ことし}', 'this year'],
            [
              'お{誕生日|たんじょうび} おめでとう ございます！',
              'Happy birthday!',
              'Among friends: 「おめでとう！」',
            ],
          ),
          rule(
            'Months are numbers',
            'January is month one, 「{一月|いちがつ}」. Three to watch: April, July and September.',
            {
              table: [
                ['{一月|いちがつ}', 'January'],
                ['{四月|しがつ}', 'April'],
                ['{七月|しちがつ}', 'July'],
                ['{九月|くがつ}', 'September'],
                ['{十二月|じゅうにがつ}', 'December'],
              ],
            },
          ),
          choose(
            'Listen. When is her birthday?',
            ['in July', 'in April', 'in January'],
            'You heard 「{誕生日|たんじょうび} は {七月|しちがつ} です。」',
            { audio: '{誕生日|たんじょうび} は {七月|しちがつ} です。' },
          ),
          type(
            'Ask when Ken’s birthday is.',
            [
              'ケンさん の {誕生日|たんじょうび} は いつ です か。',
              '{誕生日|たんじょうび} は いつ です か。',
              'ケンさん、 {誕生日|たんじょうび} は いつ です か。',
              'お{誕生日|たんじょうび} は いつ です か。',
              'ケンさん の お{誕生日|たんじょうび} は いつ です か。',
            ],
            '… tanjoubi wa …',
            '「{誕生日|たんじょうび} は いつ です か」.',
          ),
          build(
            'Say: “My birthday is next month.”',
            '{私|わたし} の {誕生日|たんじょうび} は {来月|らいげつ} です。',
            'my birthday, pointer, next month.',
            { extra: ['{来週|らいしゅう}', 'に'] },
          ),
          choose(
            'It’s midnight, the candles are lit. What do you call out?',
            ['おめでとう！', 'おやすみなさい。', 'おかえりなさい。'],
            '「おめでとう！」 For birthdays, exams, new flats.',
          ),
          kana('Read “banana”', [
            'ナ',
            'na',
            'A kNIfe: 「ナ」 as in 「ナイフ」.',
            'バナナ',
            'banana',
          ]),
          type(
            'It’s on the cake Haru has ordered. Type what you read.',
            ['バナナ ケーキ'],
            'ba-…',
            '「バナナ ケーキ」. Sam said he liked bananas once. Once.',
            { context: 'バナナ ケーキ' },
          ),
          speak('Ask Yuki about her birthday, tell her yours, and congratulate Sam.', [
            '{誕生日|たんじょうび} は いつ です か。',
            '{私|わたし} の {誕生日|たんじょうび} は {九月|くがつ} です。',
            'お{誕生日|たんじょうび} おめでとう ございます！',
          ]),
        ],
      },
      {
        id: 'ja-a1-u14-photo',
        session: 'Use it yourself',
        title: 'This is my family',
        outcome: 'Introduce people in a photo, with more than a name.',
        minutes: 6,
        steps: [
          scene('Video call to Canada', 'Sam’s mother meets the house.', [
            says(
              'Sam',
              'こちら は {母|はは} です。 {先生|せんせい} です。',
              'This is my mother. She’s a teacher.',
            ),
            says(
              'Tanaka-san',
              'はじめまして。 たなか です。 サムさん は とても {親切|しんせつ} です よ。',
              'Nice to meet you. I’m Tanaka. Sam is very kind.',
            ),
            says(
              'Sam',
              'こちら は {大家|おおや}さん の たなかさん です。 {六十五歳|ろくじゅうごさい} です。',
              'This is Tanaka-san, our landlady. She’s sixty-five.',
            ),
            says('Tanaka-san', 'サムさん！', 'Sam!'),
            says('Sam', '…{六十歳|ろくじゅっさい} です。', '…She’s sixty.'),
            says('Tanaka-san', 'ふふ。 いい です ね。', 'Heh. That’s better.'),
          ]),
          teach(
            'Introducing people',
            [
              'こちら は {母|はは} です。',
              'This is my mother.',
              'For people 「こちら」, not 「これ」.',
            ],
            ['{大家|おおや}さん', 'landlord, landlady'],
            ['{結婚|けっこん} して います。', 'is married'],
            [
              '{東京|とうきょう} に {住|す}んで います。',
              'lives in Tokyo',
              '「〜て います」 gets Unit 18; take these two whole.',
            ],
            ['{優|やさ}しい', 'kind, gentle'],
          ),
          type(
            'Introduce Ken to your sister: “This is Ken.”',
            [
              'こちら は ケンさん です。',
              'こちら は {友達|ともだち} の ケンさん です。',
              'こちら、 ケンさん です。',
              'こちら が ケンさん です。',
              'こちら は ケン です。',
              'こちら は {友達|ともだち} の ケン です。',
              'こちら が {友達|ともだち} の ケンさん です。',
            ],
            'kochira wa …',
            '「こちら は ケンさん です」.',
          ),
          build(
            'Say: “My brother lives in Osaka.”',
            '{兄|あに} は {大阪|おおさか} に {住|す}んで います。',
            'Who, where, 「に」, lives.',
            { extra: ['を', '{行|い}きます。'] },
          ),
          choose(
            'Listen. What do you learn about her father?',
            [
              'He lives in Kyoto and likes fish.',
              'He is a teacher in Kyoto.',
              'He is married to a teacher.',
            ],
            'You heard 「{父|ちち} は {京都|きょうと} に {住|す}んで います。 {魚|さかな} が {大好|だいす}き です。」',
            {
              audio:
                '{父|ちち} は {京都|きょうと} に {住|す}んで います。 {魚|さかな} が {大好|だいす}き です。',
            },
          ),
          match(
            'Match them.',
            ['{結婚|けっこん} して います。', 'is married'],
            ['{優|やさ}しい', 'kind, gentle'],
            ['{来月|らいげつ}', 'next month'],
            ['{子供|こども}', 'child'],
          ),
          kana(
            'Read “YouTube”',
            ['ユ', 'yu', 'A YOUth on a swing.', 'ユーチューブ', 'YouTube'],
            [
              'ュ',
              '(small yu)',
              'Joins the sound before it: 「チュ」 is chu.',
              'ユーチューブ',
              'YouTube',
            ],
          ),
          type(
            'Haru’s band has a channel here. Type what you read.',
            ['ユーチューブ'],
            'yu, hold, chu, hold, bu.',
            '「ユーチューブ」: five beats and two of them only hold.',
            { context: 'ユーチューブ' },
          ),
          speak(
            'Show a photo and introduce two people: who, where they live, what they’re like.',
            [
              'こちら は {姉|あね} です。 {三十歳|さんじゅっさい} です。',
              '{結婚|けっこん} して います。',
              '{大阪|おおさか} に {住|す}んで います。',
              'とても {優|やさ}しい です。',
            ],
            {
              mission: {
                checks: [
                  '「こちら は」 for people',
                  'your own family without 「さん」',
                  'where they live or what they’re like',
                ],
                twist: 'Your listener has a photo too. Ask three questions about the people in it.',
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
      id: 'ja-a1-u15',
      number: 15,
      icon: 'party-popper',
      title: 'Issho ni!',
      canDo: 'Invite someone, say yes or a kind no, and fix when and where to meet.',
    },
    [
      {
        id: 'ja-a1-u15-invite',
        session: 'Words',
        title: 'Want to come along?',
        outcome: 'Invite someone and say yes.',
        minutes: 6,
        steps: [
          scene('Two tickets', 'Yuki has a spare ticket for the aquarium.', [
            says('Yuki', '{日曜日|にちようび} は {暇|ひま} です か。', 'Are you free on Sunday?', {
              real: '{日曜|にちよう}、 {暇|ひま}？',
              realMeaning: 'Free on Sunday?',
            }),
            says('Sam', 'はい、 {暇|ひま} です。', 'Yes, I am.'),
            says(
              'Yuki',
              '{一緒|いっしょ} に {水族館|すいぞくかん} へ {行|い}きません か。',
              'Would you like to go to the aquarium with me?',
              {
                real: '{一緒|いっしょ} に {水族館|すいぞくかん} {行|い}かない？',
                realMeaning: 'Want to go to the aquarium together?',
              },
            ),
            says('Sam', 'いい です ね！ ぜひ！', 'Lovely! I’d love to!'),
            says('Yuki', 'よかった！ じゃあ、 {日曜日|にちようび} に。', 'Great! Sunday it is.'),
          ]),
          rule(
            '「ませんか」 invites',
            '「{行|い}きます か」 asks for information: do you go? 「{行|い}きません か」 invites: won’t you come? The “not” makes it gentle, as in English.',
            {
              examples: [
                '{一緒|いっしょ} に {食|た}べません か。',
                '{映画|えいが} を {見|み}ません か。',
              ],
            },
          ),
          teach(
            'Yes, let’s',
            ['{一緒|いっしょ} に', 'together'],
            [
              '{暇|ひま} です か。',
              'Are you free?',
              'Among friends. To a boss it sounds like “nothing to do?”',
            ],
            ['{一緒|いっしょ} に {行|い}きません か。', 'Would you like to come along?'],
            ['ぜひ！', 'I’d love to!'],
            ['{楽|たの}しみ です。', 'I’m looking forward to it.'],
          ),
          build(
            'Invite Mia to dinner: “Would you like to have dinner together?”',
            '{一緒|いっしょ} に {晩|ばん}ご{飯|はん} を {食|た}べません か。',
            'together, dinner, 「を」, won’t-you-eat.',
            { extra: ['{食|た}べます。', 'と'] },
          ),
          type(
            'Invite a friend to the cinema: “Would you like to watch a film together?”',
            [
              '{一緒|いっしょ} に {映画|えいが} を {見|み}ません か。',
              '{映画|えいが} を {見|み}ません か。',
              '{一緒|いっしょ} に {映画|えいが} を {見|み} に {行|い}きません か。',
              '{映画|えいが} を {一緒|いっしょ} に {見|み}ません か。',
              '{一緒|いっしょ} に {映画|えいが} へ {行|い}きません か。',
              '{一緒|いっしょ} に {映画|えいが} に {行|い}きません か。',
              '{映画|えいが} に {行|い}きません か。',
            ],
            'issho ni eiga o …',
            '「{一緒|いっしょ} に {映画|えいが} を {見|み}ません か」.',
          ),
          choose(
            'Yuki invites you and you are delighted. What do you say?',
            ['ぜひ！', 'ちょっと…', '{違|ちが}います。'],
            '「ぜひ！」 One word, full of joy.',
          ),
          choose(
            'Listen. What is the invitation?',
            ['to have coffee together', 'to go home together', 'to cook together'],
            'You heard 「{一緒|いっしょ} に コーヒー を {飲|の}みません か。」',
            { audio: '{一緒|いっしょ} に コーヒー を {飲|の}みません か。' },
          ),
          kana('Read “wine”', ['ワ', 'wa', 'A WIne glass, seen from the side.', 'ワイン', 'wine']),
          type(
            'A bottle with a present ribbon. Type what you read.',
            ['ワイン'],
            'wa-i-…',
            '「ワイン」. Every party needs someone who reads labels.',
            { context: 'ワイン' },
          ),
          speak(
            'Ask Yuki if she’s free on Saturday, invite her to Taisho’s, and say you’re looking forward to it.',
            [
              '{土曜日|どようび} は {暇|ひま} です か。',
              '{一緒|いっしょ} に ラーメン を {食|た}べません か。',
              '{楽|たの}しみ です。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u15-lets',
        session: 'Grammar',
        title: 'Let’s do it',
        outcome: 'Suggest things, and say where they happen.',
        minutes: 6,
        steps: [
          scene('Party committee', 'Sam’s birthday. Sam is pretending not to listen.', [
            says(
              'Haru',
              '{台所|だいどころ} で パーティー を しましょう！',
              'Let’s have the party in the kitchen!',
              {
                real: '{台所|だいどころ} で パーティー しよう！',
                realMeaning: 'Let’s party in the kitchen!',
              },
            ),
            says(
              'Ken',
              '{狭|せま}い です よ。 {庭|にわ} で しましょう。',
              'There’s no space. Let’s do it in the garden.',
            ),
            says('Mia', '{私|わたし} は ケーキ を {作|つく}ります。', 'I’ll make the cake.'),
            says('Haru', 'バナナ ケーキ を {作|つく}りましょう！', 'Let’s make a banana cake!'),
            says(
              'Tanaka-san',
              '{何時|なんじ} に {始|はじ}めましょう か。',
              'What time shall we start?',
            ),
            says('Haru', '{六時|ろくじ} に しましょう！', 'Let’s make it six!'),
          ]),
          rule(
            '「ましょう」: let’s',
            '「ます」 becomes 「ましょう」: 「{行|い}きましょう」, let’s go. With 「か」 it asks: 「{行|い}きましょう か」, shall we go?',
            {
              table: [
                ['{食|た}べます', '{食|た}べましょう'],
                ['します', 'しましょう'],
                ['{始|はじ}めます', '{始|はじ}めましょう'],
              ],
            },
          ),
          rule(
            '「で」: where it happens',
            'The place of an action takes 「で」: 「{庭|にわ} で {食|た}べます」. Being there takes 「に」: 「{庭|にわ} に います」. So does the place you go to: 「{庭|にわ} に {行|い}きます」.',
            {
              examples: ['{駅|えき} で {会|あ}いましょう。', 'カフェ で {勉強|べんきょう}します。'],
            },
          ),
          teach(
            'Planning',
            ['{庭|にわ}', 'garden'],
            ['{始|はじ}めます', 'start something'],
            ['{行|い}きましょう！', 'Let’s go!'],
            ['{会|あ}いましょう。', 'Let’s meet.'],
            ['{何時|なんじ} に しましょう か。', 'What time shall we make it?'],
          ),
          choose(
            'Complete: 「{公園|こうえん} ___ {写真|しゃしん} を {撮|と}ります。」',
            ['で', 'に', 'へ'],
            'Something happens there: 「で」.',
          ),
          build(
            'Say: “Let’s meet at the station.”',
            '{駅|えき} で {会|あ}いましょう。',
            'Meeting is something you do: 「で」.',
            { extra: ['を', 'います。'] },
          ),
          type(
            'Everyone is ready. Say “Let’s go!”',
            [
              '{行|い}きましょう！',
              '{行|い}きましょう。',
              'じゃあ、 {行|い}きましょう！',
              '{行|い}きましょう か。',
              '{行|い}こう！',
              'じゃあ、 {行|い}こう！',
              '{一緒|いっしょ} に {行|い}きましょう。',
            ],
            'iki…',
            '「{行|い}きましょう！」 Among friends: 「{行|い}こう！」',
          ),
          choose(
            'Listen. What do they want to do in the garden?',
            ['eat', 'sleep', 'study'],
            'You heard 「{庭|にわ} で {食|た}べましょう。」',
            { audio: '{庭|にわ} で {食|た}べましょう。' },
          ),
          kana('Read “whisky”', [
            'ウ',
            'u',
            '「う」 with sharp corners, in a hat: OOh.',
            'ウイスキー',
            'whisky',
          ]),
          type(
            'Taisho’s birthday present for Sam. Type what you read.',
            ['ウイスキー'],
            'u-i-su-…',
            '「ウイスキー」. Japan makes some of the best in the world, says Taisho.',
            { context: 'ウイスキー' },
          ),
          speak('Plan a picnic: suggest the park, suggest a time, and offer to make rice balls.', [
            '{公園|こうえん} で {食|た}べましょう。',
            '{十二時|じゅうにじ} に しましょう。',
            '{私|わたし} は おにぎり を {作|つく}ります。',
          ]),
        ],
      },
      {
        id: 'ja-a1-u15-no',
        session: 'Real talk',
        title: 'The art of not saying no',
        outcome: 'Turn an invitation down so that nobody is hurt.',
        minutes: 6,
        steps: [
          scene('Three invitations', 'Ken is popular this week, and tired.', [
            says(
              'Haru',
              'ケンさん、 {土曜日|どようび} に {海|うみ} へ {行|い}きません か。',
              'Ken, would you like to come to the sea on Saturday?',
              {
                real: 'ケン、 {土曜|どよう} {海|うみ} {行|い}かない？',
                realMeaning: 'Ken, sea on Saturday?',
              },
            ),
            says('Ken', 'すみません、 {土曜日|どようび} は ちょっと…', 'Sorry, Saturday’s a bit…', {
              real: 'ごめん、 {土曜|どよう} は ちょっと…',
              realMeaning: 'Sorry, Saturday’s a bit…',
            }),
            says('Haru', '{仕事|しごと} です か。', 'Work?'),
            says(
              'Ken',
              'はい。 {残念|ざんねん} です。 また {今度|こんど} お{願|ねが}いします。',
              'Yes. What a pity. Another time, please.',
            ),
            says('Haru', 'じゃあ、 {日曜日|にちようび} は？', 'Then what about Sunday?'),
            says('Ken', '{日曜日|にちようび} は… {寝|ね}ます。', 'On Sunday… I sleep.'),
          ]),
          teach(
            'A kind no',
            [
              '{土曜日|どようび} は ちょっと…',
              'Saturday’s a bit difficult…',
              'After an invitation this is a clear no. People often leave it unfinished.',
            ],
            ['{残念|ざんねん} です。', 'What a pity.'],
            ['また {今度|こんど}。', 'Another time.'],
            [
              '{約束|やくそく} が あります。',
              'I have other plans.',
              'You are expected somewhere. You need not say where.',
            ],
            ['{日曜日|にちようび} は どう です か。', 'How about Sunday?'],
          ),
          choose(
            'You ask a colleague to lunch. They say 「{今日|きょう} は ちょっと…」 What do they mean?',
            ['No, not today.', 'Yes, just a little.', 'Maybe in a minute.'],
            'It’s a no. Ask again another day; don’t ask why.',
          ),
          type(
            'Mia invites you for Friday, but you can’t. Say so the Japanese way.',
            [
              'すみません、 {金曜日|きんようび} は ちょっと…',
              '{金曜日|きんようび} は ちょっと…',
              '{金曜日|きんようび} は ちょっと。',
              'すみません、 {金曜日|きんようび} は ちょっと。',
              'すみません、 ちょっと…',
              '{金曜日|きんようび} は {仕事|しごと} です。',
              'ごめん、 {金曜日|きんようび} は ちょっと…',
              '{金曜日|きんようび} は {仕事|しごと} が あります。',
              '{金曜日|きんようび} は {約束|やくそく} が あります。',
              '{約束|やくそく} が あります。',
            ],
            'sumimasen, kin’youbi wa …',
            '「すみません、 {金曜日|きんようび} は ちょっと…」 Then look a little sad.',
          ),
          build(
            'Say you have other plans tomorrow.',
            '{明日|あした} は {約束|やくそく} が あります。',
            'tomorrow, pointer, a promise, there is.',
            { extra: ['います。', 'を'] },
          ),
          type(
            'You can’t come, but want to be asked again. Say “Another time!”',
            [
              'また {今度|こんど}。',
              'また {今度|こんど}！',
              'また {今度|こんど} お{願|ねが}いします。',
              'また {今度|こんど} {行|い}きましょう。',
              'じゃあ、 また {今度|こんど}。',
              'すみません、 また {今度|こんど}。',
              'ぜひ、 また {今度|こんど}。',
            ],
            'mata …',
            '「また {今度|こんど}」. Friendly, and it keeps the door open.',
          ),
          choose(
            'Listen. Is she coming?',
            ['No, she has plans.', 'Yes, at six.', 'Yes, but late.'],
            'You heard 「{残念|ざんねん} です。 {六時|ろくじ} から {約束|やくそく} が あります。」',
            { audio: '{残念|ざんねん} です。 {六時|ろくじ} から {約束|やくそく} が あります。' },
          ),
          kana(
            'Two rare ones',
            ['ヤ', 'ya', '「や」 with one stroke less: the YAk again.', 'タイヤ', 'tyre'],
            ['ヨ', 'yo', 'A backwards E doing YOga.', 'ヨガ', 'yoga'],
          ),
          type(
            'A poster at the community centre. Type what you read.',
            ['ヨガ'],
            'yo-…',
            '「ヨガ」, Tuesdays. Tanaka-san never misses it.',
            { context: 'ヨガ' },
          ),
          speak(
            'A colleague invites you for drinks tonight. Turn it down kindly, and suggest another day.',
            [
              'すみません、 {今日|きょう} は ちょっと…',
              '{残念|ざんねん} です。 また {今度|こんど}。',
              '{木曜日|もくようび} は どう です か。',
            ],
          ),
        ],
      },
      {
        id: 'ja-a1-u15-meet',
        session: 'Use it yourself',
        title: 'Where and when?',
        outcome: 'Fix a meeting completely, from invitation to “see you then”.',
        minutes: 7,
        steps: [
          scene(
            'The aquarium',
            'Messages between Sam and Yuki: Saturday night, then Sunday morning.',
            [
              says(
                'Yuki',
                '{明日|あした} どこ で {会|あ}いましょう か。',
                'Where shall we meet tomorrow?',
                {
                  real: '{明日|あした} どこ で {会|あ}う？',
                  realMeaning: 'Where shall we meet tomorrow?',
                },
              ),
              says(
                'Sam',
                '{駅|えき} の {前|まえ} で {会|あ}いましょう。 {何時|なんじ} が いい です か。',
                'Let’s meet in front of the station. What time suits you?',
              ),
              says(
                'Yuki',
                '{十時|じゅうじ} {半|はん} は どう です か。',
                'How about half past ten?',
              ),
              says(
                'Sam',
                '{十時|じゅうじ} {半|はん} です ね。 わかりました。',
                'Half past ten. Got it.',
              ),
              says(
                'Yuki',
                'あ、 すみません、 {十分|じゅっぷん} {遅|おく}れます！',
                'Oh, sorry, I’ll be ten minutes late!',
              ),
              says(
                'Sam',
                '{大丈夫|だいじょうぶ} です。 {待|ま}って います。',
                'No problem. I’ll be waiting.',
              ),
            ],
          ),
          teach(
            'Meeting up',
            ['どこ で {会|あ}いましょう か。', 'Where shall we meet?'],
            ['{何時|なんじ} が いい です か。', 'What time suits you?'],
            ['{遅|おく}れます。', 'I’ll be late.'],
            [
              '{待|ま}ちます',
              'wait',
              'To someone on the way: 「{待|ま}って います」, I’ll be here waiting.',
            ],
            ['じゃあ、 また {明日|あした}。', 'See you tomorrow, then.'],
          ),
          build(
            'Say: “I’ll be fifteen minutes late.”',
            'すみません、 {十五分|じゅうごふん} {遅|おく}れます。',
            'How long, then the verb. No small word between them.',
            { extra: ['に', '{待|ま}ちます。'] },
          ),
          type(
            'Ask where you should meet.',
            [
              'どこ で {会|あ}いましょう か。',
              'どこ で {会|あ}います か。',
              '{明日|あした} どこ で {会|あ}いましょう か。',
              'どこ で {会|あ}いましょう？',
              '{明日|あした} どこ で {会|あ}います か。',
            ],
            'doko de …',
            '「どこ で {会|あ}いましょう か」.',
          ),
          choose(
            'Listen. When and where?',
            [
              'Friday, seven, at the café',
              'Friday, one, at the station',
              'Tuesday, seven, at the café',
            ],
            'You heard 「{金曜日|きんようび} の {七時|しちじ} に カフェ で {会|あ}いましょう。」',
            { audio: '{金曜日|きんようび} の {七時|しちじ} に カフェ で {会|あ}いましょう。' },
          ),
          match(
            'Match them.',
            ['ぜひ！', 'I’d love to!'],
            ['また {今度|こんど}。', 'another time'],
            ['{遅|おく}れます。', 'I’ll be late'],
            ['{楽|たの}しみ です。', 'I’m looking forward to it'],
          ),
          kana(
            'The very last ones',
            ['ヌ', 'nu', 'A NOOdle and a chopstick.', 'カヌー', 'canoe'],
            ['ヘ', 'he', 'Exactly like 「へ」. A present for you.', 'ヘルメット', 'helmet'],
            [
              'ィ',
              '(small i)',
              '「テ」 with a small 「ィ」 is ti, as in party.',
              'パーティー',
              'party',
            ],
          ),
          type(
            'An envelope under your door. Type what you read.',
            ['パーティー'],
            'pa, hold, ti, hold.',
            'You can now read every hiragana and katakana there is.',
            { context: 'パーティー' },
          ),
          speak(
            'Invite a friend for the weekend and fix everything: what, when, where, and see you then.',
            [
              '{土曜日|どようび} に {一緒|いっしょ} に {晩|ばん}ご{飯|はん} を {食|た}べません か。',
              '{七時|しちじ} は どう です か。',
              '{駅|えき} の {前|まえ} で {会|あ}いましょう。',
              '{楽|たの}しみ です。 じゃあ、 また {土曜日|どようび}。',
            ],
            {
              mission: {
                checks: [
                  '「ません か」 to invite',
                  '「で」 for where you meet',
                  'say the time back',
                ],
                twist: 'Your friend can’t on Saturday. Find another day without asking why.',
              },
            },
          ),
        ],
      },
    ],
  ),
];
