import { line as l, reply as r, turn } from './build';
import type { Story } from './types';

// 「{木曜日|もくようび} の プリン」, the spoken story beside Japanese A1. The learner lives in Tanaka-san's house in
// Koenji and eats at Taisho's counter. Every Thursday a pudding stands there, and nobody knows from
// whom. Tanaka-san was Taisho's teacher when he was a boy too shy to speak up. He has shouted ever
// since. Each episode uses the Japanese of its unit and earlier ones; anything newer is in the
// reply's words.

const base = { track: 'JA', level: 'A1' } as const;

export const japaneseA1Stories: Story[] = [
  {
    ...base,
    id: 'ja-a1-story-1',
    number: 1,
    title: 'The small white box',
    setting: 'Koenji, Thursday evening. You have a suitcase and a new address. The door opens.',
    practises: 'Say hello, who you are, and see someone off',
    icon: 'home-heart',
    after: 'ja-a1-u1-home',
    turns: [
      turn(
        'door',
        [l('Haru', 'こんばんは！ ハル です。', 'Good evening! I’m Haru.')],
        'You see her for the first time. What do you say?',
        r(
          'Nice to meet you, and your name',
          'はじめまして。 サム です。',
          'はじめまして。 ___ です。',
          {
            also: [
              'はじめまして * です',
              'こんばんは * です',
              'はじめまして {私|わたし} は * です',
              '* です',
            ],
            words: [['はじめまして。', 'nice to meet you']],
            slip: {
              said: 'はじめまして。 {私|わたし} は サムさん です。',
              why: 'No 「さん」 for yourself.',
            },
          },
          l('Haru', 'サムさん！ よろしく お{願|ねが}いします！', 'Sam! Nice to have you here!'),
        ),
        r(
          'Just good evening',
          'こんばんは。',
          'こん___。',
          { also: ['あ こんばんは'], words: [['こんばんは。', 'good evening']] },
          l('Haru', 'あ、 サムさん です ね？ どうぞ！', 'Ah, you’re Sam, right? Come in!'),
        ),
      ),
      turn(
        'who',
        [l('Haru', 'えっと… ケンさん です か。', 'Um… are you Ken?')],
        'She winks. She knows very well who you are.',
        r(
          'No, that’s wrong',
          'いいえ、 {違|ちが}います。',
          'いいえ、 ___。',
          {
            also: ['{違|ちが}います', 'いいえ サム です', 'いいえ * です'],
            words: [['{違|ちが}います', 'that’s wrong']],
          },
          l(
            'Haru',
            'はい、 そう です ね！ ケンさん は まだ {仕事|しごと} です。',
            'Right you are! Ken is still at work.',
          ),
        ),
        r(
          'Play along: yes, that’s right',
          'はい、 そう です。',
          'はい、 ___ です。',
          { also: ['そう です', 'はい ケン です'], words: [['そう です', 'that’s right']] },
          l('Haru', 'えっ！ ケンさん が {二人|ふたり}！', 'What! Two Kens!'),
        ),
      ),
      turn(
        'cat',
        [l('Haru', 'こちら は モチ です。', 'This is Mochi.')],
        'An orange and white cat sits in your suitcase. Say something to it.',
        r(
          'Nice to meet you, Mochi',
          'はじめまして、 モチさん。',
          '___、 モチさん。',
          {
            also: ['はじめまして', 'はじめまして モチ', 'こんばんは モチ'],
            words: [['〜さん', 'polite, even for a cat']],
          },
          l('Haru', '「さん」！ モチ、 よかった です ね。', '“Mr Mochi”! Lucky you, Mochi.'),
        ),
        r(
          'Please be good to me',
          'よろしく お{願|ねが}いします。',
          'よろしく ___。',
          {
            also: ['モチ よろしく お{願|ねが}いします', 'よろしく'],
            words: [['よろしく お{願|ねが}いします。', 'please be good to me']],
          },
          l('Haru', 'モチ は… おやすみなさい、 です。', 'Mochi says… good night.'),
        ),
      ),
      turn(
        'box',
        [
          l(
            'Tanaka-san',
            'あ、 こんばんは。 すみません、 いってきます。',
            'Oh, good evening. Excuse me, I’m off.',
          ),
        ],
        'An older lady hurries past you with a small white box. She is going out. What do you call after her?',
        r(
          'See you later',
          'いってらっしゃい。',
          'いって___。',
          {
            also: ['いってらっしゃい *', 'こんばんは いってらっしゃい'],
            words: [['いってらっしゃい。', 'go and come back']],
            slip: { said: 'いってきます。', why: 'She leaves, you stay: 「いってらっしゃい」.' },
          },
          l('Tanaka-san', 'あら、 ありがとう。', 'Oh my, thank you.'),
        ),
        r(
          'Stop her: excuse me!',
          'すみません！',
          'すみ___！',
          { also: ['あ すみません', 'すみません サム です'], words: [['すみません', 'excuse me']] },
          l('Tanaka-san', 'また あと で！', 'Later!'),
        ),
      ),
      turn(
        'night',
        [
          l(
            'Haru',
            'たなかさん です。 {木曜日|もくようび} は、 いつも…',
            'That’s Tanaka-san. On Thursdays she always…',
          ),
          l('Haru', 'あ、 もう {夜|よる} です ね。', 'Oh, it’s late already.'),
        ],
        'She stops in the middle of the sentence. What do you do?',
        r(
          'Say good night',
          'おやすみなさい。',
          'おやすみ___。',
          {
            also: ['おやすみ', 'おやすみなさい ハルさん'],
            words: [['おやすみなさい。', 'good night']],
            to: 'sleep',
          },
          l('Haru', 'おやすみなさい、 サムさん！', 'Good night, Sam!'),
        ),
        r(
          'Repeat it as a question: Thursday?',
          '{木曜日|もくようび} です か。',
          '___ です か。',
          {
            also: ['{木曜日|もくようび}', 'え {木曜日|もくようび}'],
            words: [['{木曜日|もくようび}', 'Thursday']],
            to: 'thursday',
          },
          l('Haru', 'あ… はい… おやすみなさい！', 'Oh… yes… good night!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'sleep',
        title: 'Good night, Mochi',
        text: 'Mochi sleeps in your suitcase. Late at night the front door slides. The white box does not come back.',
      },
      {
        id: 'thursday',
        title: 'Always on Thursdays',
        text: 'Haru is a bad liar. Something happens in this house on Thursdays, and it fits in a small white box.',
      },
    ],
    teaser: 'Next: the loudest ramen in Koenji, and something on the counter that nobody ordered.',
  },
  {
    ...base,
    id: 'ja-a1-story-2',
    number: 2,
    title: 'Not on the menu',
    setting: 'Thursday, seven o’clock. A tiny counter, a big voice.',
    practises: 'Order, ask what something is, and say thank you for the food',
    icon: 'noodles',
    after: 'ja-a1-u4-machine',
    turns: [
      turn(
        'people',
        [l('Taisho', 'いらっしゃい！ {何人|なんにん} だ？', 'Welcome! How many?')],
        'Taisho has a towel around his head and no time. Answer him.',
        r(
          'Just you',
          '{一人|ひとり} です。',
          '___ です。',
          {
            also: ['{一人|ひとり}', 'あ {一人|ひとり} です', 'ひとり です'],
            words: [['{一人|ひとり}', 'one person']],
            slip: {
              said: '{一|ひと}つ です。',
              why: 'People are 「{一人|ひとり}」. 「{一|ひと}つ」 is for things.',
            },
          },
          l('Taisho', '{声|こえ} が {小|ちい}さい！', 'Speak up!'),
        ),
        r(
          'Two: Ken is parking his bicycle',
          '{二人|ふたり} です。',
          '___ です。',
          { also: ['{二人|ふたり}', 'ふたり です'], words: [['{二人|ふたり}', 'two people']] },
          l('Taisho', '{一人|ひとり}… {二人|ふたり}… よし！', 'One… two… good!'),
        ),
      ),
      turn(
        'order',
        [l('Taisho', '{味噌|みそ}、 {塩|しお}、 {醤油|しょうゆ}！', 'Miso, salt, soy sauce!')],
        'He is waiting with the ladle in the air. Order.',
        r(
          'Miso ramen, please',
          '{味噌|みそ}ラーメン お{願|ねが}いします。',
          '{味噌|みそ}ラーメン ___。',
          {
            also: [
              '{味噌|みそ}ラーメン ください',
              '{味噌|みそ}ラーメン を {一|ひと}つ お{願|ねが}いします',
              '{味噌|みそ}ラーメン {一|ひと}つ ください',
            ],
            words: [
              ['{味噌|みそ}', 'miso'],
              ['お{願|ねが}いします', 'please'],
            ],
          },
          l('Taisho', '{味噌|みそ}！ {一|ひと}つ！', 'Miso! One!'),
        ),
        r(
          'Salt, and a large one',
          '{塩|しお}ラーメン、 {大盛|おおも}り で お{願|ねが}いします。',
          '{塩|しお}ラーメン、 ___ で お{願|ねが}いします。',
          {
            also: [
              '{塩|しお}ラーメン {大盛|おおも}り お{願|ねが}いします',
              '{塩|しお}ラーメン の {大盛|おおも}り ください',
            ],
            words: [['{大盛|おおも}り', 'large portion']],
          },
          l('Taisho', '{大盛|おおも}り！ いい ね！', 'Large! I like it!'),
        ),
      ),
      turn(
        'pudding',
        [l('Taisho', 'お{待|ま}たせ！', 'Here you go!')],
        'Beside your bowl, on the counter, stands a small pudding on a plate. It is not on the menu.',
        r(
          'What is this?',
          'これ は {何|なん} です か。',
          'これ は ___ です か。',
          {
            also: [
              '{何|なん} です か',
              'すみません これ は {何|なん} です か',
              'これ {何|なん} です か',
            ],
            words: [['{何|なに}', 'what']],
          },
          l(
            'Taisho',
            'プリン だ。 {木曜日|もくようび} の プリン。',
            'Pudding. The Thursday pudding.',
          ),
        ),
        r(
          'Order one too',
          'プリン、 お{願|ねが}いします。',
          'プリン、 ___。',
          {
            also: [
              'プリン {一|ひと}つ お{願|ねが}いします',
              'プリン ください',
              'すみません プリン お{願|ねが}いします',
            ],
            words: [['プリン', 'pudding']],
          },
          l('Taisho', 'だめ だ！ {一|ひと}つ だけ だ！', 'No! There’s only the one!'),
        ),
      ),
      turn(
        'whose',
        [l('Taisho', 'うーん……', 'Hmm…')],
        'Suddenly he is very quiet and polishes a clean bowl. Go on asking?',
        r(
          'Whose is it?',
          '{誰|だれ} の です か。',
          '___ の です か。',
          {
            also: ['これ は {誰|だれ} の です か', 'プリン は {誰|だれ} の です か'],
            words: [
              ['{誰|だれ}', 'who'],
              ['の', '’s'],
            ],
            to: 'silent',
          },
          l('Taisho', '…わかりません。', '…I don’t know.'),
        ),
        r(
          'Better eat: say the words first',
          'いただきます。',
          'いただ___。',
          {
            also: ['いただきます'],
            words: [['いただきます。', 'before you eat']],
            to: 'delicious',
          },
          l('Taisho', 'よし！ {熱|あつ}い ぞ！', 'Good! It’s hot!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'silent',
        title: 'He doesn’t know',
        text: 'Every Thursday a pudding stands at the door, without a name. He has never eaten one. He has never thrown one away.',
      },
      {
        id: 'delicious',
        title: 'The best ramen in town',
        text: 'When you look up from your bowl, the pudding is gone, and Taisho has something yellow at the corner of his mouth.',
      },
    ],
    teaser: 'Next: who in this town buys pudding at three in the morning?',
  },
  {
    ...base,
    id: 'ja-a1-story-3',
    number: 3,
    title: 'Three in the morning',
    setting: 'You can’t sleep. Ken’s convenience store is the only light in the street.',
    practises: 'Ask what someone does and doesn’t do, and when',
    icon: 'store-clock',
    after: 'ja-a1-u7-object',
    turns: [
      turn(
        'hello',
        [
          l('Ken', 'いらっしゃいませ… あ、 サムさん。', 'Welcome… oh, Sam.'),
          l('Ken', 'まだ {寝|ね}ません か。', 'Not in bed yet?'),
        ],
        'He looks as tired as you are.',
        r(
          'No, I don’t sleep',
          'はい、 {寝|ね}ません。',
          'はい、 ___。',
          {
            also: ['{寝|ね}ません', 'いいえ {寝|ね}ません', '{今日|きょう} は {寝|ね}ません'],
            words: [['{寝|ね}ます', 'sleep']],
          },
          l('Ken', '{私|わたし} も です。 {仕事|しごと} です から。', 'Me neither. I’m at work.'),
        ),
        r(
          'Ask what time it is',
          '{今|いま} {何時|なんじ} です か。',
          '{今|いま} ___ です か。',
          {
            also: ['{何時|なんじ} です か', 'えっと {今|いま} {何時|なんじ} です か'],
            words: [['{何時|なんじ}', 'what time']],
          },
          l('Ken', '{三時|さんじ} です。 {午前|ごぜん} {三時|さんじ}。', 'Three. In the morning.'),
        ),
      ),
      turn(
        'shelf',
        [l('Ken', 'プリン です か。 {二百|にひゃく}{円|えん} です。', 'A pudding? 200 yen.')],
        'You are standing in front of eleven kinds of pudding. Find out about Ken.',
        r(
          'Do you eat pudding, Ken?',
          'ケンさん は プリン を {食|た}べます か。',
          'ケンさん は プリン を ___ か。',
          {
            also: ['プリン を {食|た}べます か', 'プリン {食|た}べます か'],
            words: [['{食|た}べます', 'eat']],
            slip: {
              said: 'ケンさん は プリン が {食|た}べます か。',
              why: 'What you eat takes 「を」.',
            },
          },
          l(
            'Ken',
            '{毎日|まいにち} {食|た}べます。 {朝|あさ}ご{飯|はん} です。',
            'Every day. It’s my breakfast.',
          ),
        ),
        r(
          'Who buys pudding on Thursdays?',
          '{木曜日|もくようび} は {誰|だれ} が {買|か}います か。',
          '{木曜日|もくようび} は ___ が {買|か}います か。',
          {
            also: [
              '{誰|だれ} が {買|か}います か',
              '{木曜日|もくようび} の プリン は {誰|だれ} が {買|か}います か',
            ],
            words: [
              ['{誰|だれ} が', 'who'],
              ['{買|か}います', 'buy'],
            ],
          },
          l(
            'Ken',
            '{木曜日|もくようび}？ {私|わたし} です。 {毎日|まいにち}、 {私|わたし} です。',
            'Thursday? Me. Every day, me.',
          ),
        ),
      ),
      turn(
        'thursday',
        [l('Ken', 'どうして です か。', 'Why?')],
        'Now it gets interesting. What does he do on Thursday evenings?',
        r(
          'What do you do on Thursdays?',
          '{木曜日|もくようび} は {何|なに} を します か。',
          '{木曜日|もくようび} は {何|なに} を ___ か。',
          {
            also: [
              '{木曜日|もくようび} の {夜|よる} は {何|なに} を します か',
              '{木曜日|もくようび} {何|なに} を します か',
            ],
            words: [['します', 'do']],
          },
          l(
            'Ken',
            '{寝|ね}ます。 {七時|しちじ} に {起|お}きます。 {夜|よる} の {七時|しちじ}。',
            'Sleep. I get up at seven. Seven in the evening.',
          ),
        ),
        r(
          'Do you make puddings?',
          'プリン を {作|つく}ります か。',
          'プリン を ___ か。',
          {
            also: ['ケンさん は プリン を {作|つく}ります か'],
            words: [['{作|つく}ります', 'make']],
          },
          l('Ken', '{作|つく}りません。 {食|た}べます。', 'I don’t make them. I eat them.'),
        ),
      ),
      turn(
        'bye',
        [
          l(
            'Ken',
            'あ、 でも… たなかさん は {毎週|まいしゅう} {卵|たまご} を {買|か}います。',
            'Oh, but… Tanaka-san buys eggs every week.',
          ),
        ],
        'He yawns so hard that his glasses slip.',
        r(
          'Really?',
          '{本当|ほんとう} です か。',
          '___ です か。',
          {
            also: ['え {本当|ほんとう} です か', 'へえ {本当|ほんとう} です か', 'ほんと'],
            words: [['{本当|ほんとう} です か。', 'really?']],
            to: 'eggs',
          },
          l(
            'Ken',
            'はい。 {十個|じゅっこ} です。 {水曜日|すいようび} に。',
            'Yes. Ten. On Wednesdays.',
          ),
        ),
        r(
          'Good night, Ken',
          'おやすみなさい。',
          '___なさい。',
          {
            also: ['おやすみなさい ケンさん', 'おやすみ'],
            words: [['おやすみなさい。', 'good night']],
            to: 'alibi',
          },
          l('Ken', 'おはよう ございます、 です よ。', 'You mean good morning.'),
        ),
      ),
    ],
    endings: [
      {
        id: 'eggs',
        title: 'Ten eggs on a Wednesday',
        text: 'One old lady, ten eggs, every Wednesday. On Thursday morning there are none left in the fridge.',
      },
      {
        id: 'alibi',
        title: 'Ken is innocent',
        text: 'At seven on Thursdays Ken is brushing his teeth. Nobody who eats that much pudding gives one away.',
      },
    ],
    teaser: 'Next: there is a note under the pudding.',
  },
  {
    ...base,
    id: 'ja-a1-story-4',
    number: 4,
    title: 'The note under the plate',
    setting: 'Friday, in the kitchen. Haru played somewhere last night. You found a note.',
    practises: 'Ask and say what someone did yesterday, and how it was',
    icon: 'note-text-outline',
    after: 'ja-a1-u10-how',
    turns: [
      turn(
        'yesterday',
        [l('Haru', 'おはよう… あ、 {眠|ねむ}い です。', 'Morning… oh, I’m sleepy.')],
        'Haru drinks her second coffee. Ask about last night.',
        r(
          'What did you do yesterday?',
          '{昨日|きのう} {何|なに} を しました か。',
          '{昨日|きのう} {何|なに} を ___ か。',
          {
            also: ['{昨日|きのう} は {何|なに} を しました か', '{何|なに} を しました か'],
            words: [['{昨日|きのう}', 'yesterday']],
            slip: {
              said: '{昨日|きのう} {何|なに} を します か。',
              why: 'Yesterday is over: 「しました」.',
            },
          },
          l('Haru', '{新宿|しんじゅく} で ライブ を しました！', 'I played a gig in Shinjuku!'),
        ),
        r(
          'How was the concert?',
          'ライブ は どう でした か。',
          'ライブ は ___ か。',
          {
            also: ['どう でした か', '{昨日|きのう} の ライブ は どう でした か'],
            words: [['どう でした か。', 'how was it?']],
          },
          l(
            'Haru',
            'すごく {楽|たの}しかった です！ {人|ひと} は {三人|さんにん} でした。',
            'Great fun! Three people came.',
          ),
        ),
      ),
      turn(
        'alibi',
        [l('Haru', '{七時|しちじ} から {十時|じゅうじ} まで です。', 'From seven till ten.')],
        'So it wasn’t her either. Did she go to Taisho’s afterwards?',
        r(
          'Did you go to Taisho’s?',
          '{大将|たいしょう} の {店|みせ} に {行|い}きました か。',
          '{大将|たいしょう} の {店|みせ} に ___ か。',
          {
            also: [
              '{大将|たいしょう} の {店|みせ} へ {行|い}きました か',
              '{店|みせ} に {行|い}きました か',
              'ラーメン を {食|た}べました か',
            ],
            words: [
              ['{店|みせ}', 'shop'],
              ['{行|い}きました', 'went'],
            ],
          },
          l(
            'Haru',
            '{行|い}きません でした。 お{金|かね} が ありません！',
            'I didn’t. I have no money!',
          ),
        ),
        r(
          'Who did you go with?',
          '{誰|だれ} と {行|い}きました か。',
          '___ と {行|い}きました か。',
          {
            also: ['ハルさん は {誰|だれ} と {行|い}きました か'],
            words: [['{誰|だれ} と', 'with whom']],
          },
          l(
            'Haru',
            '{一人|ひとり} で {行|い}きました。 {私|わたし} と ギター。',
            'Alone. Me and the guitar.',
          ),
        ),
      ),
      turn(
        'note',
        [l('Haru', 'それ は {何|なん} です か。', 'What’s that?')],
        'You show her the note from under the plate. It says: 「{声|こえ} が {小|ちい}さい」.',
        r(
          'It was under the pudding',
          'プリン の {下|した} に ありました。',
          'プリン の ___ に ありました。',
          {
            also: ['プリン の {下|した} です', 'プリン の {下|した} に ありました'],
            words: [['{下|した}', 'under']],
          },
          l(
            'Haru',
            'え！ 「{声|こえ} が {小|ちい}さい」… {大将|たいしょう} です ね。',
            'What! “Speak up”… that’s Taisho.',
          ),
        ),
        r(
          'Just hold it out: it’s this',
          'これ です。',
          '___ です。',
          { also: ['これ', 'はい これ です'], words: [['これ', 'this']] },
          l(
            'Haru',
            '「{声|こえ} が {小|ちい}さい。」 {大将|たいしょう} の {言葉|ことば} です！',
            '“Speak up.” That’s Taisho’s line!',
          ),
        ),
      ),
      turn(
        'think',
        [
          l(
            'Haru',
            'でも、 {大将|たいしょう} の {字|じ} じゃ ない です。 とても きれい です。',
            'But it’s not Taisho’s handwriting. It’s beautiful.',
          ),
        ],
        'Mochi sits on the note. What do you say?',
        r(
          'That’s amazing, Haru',
          'すごい です ね。',
          '___ です ね。',
          {
            also: ['へえ すごい です ね', 'ハルさん すごい です ね'],
            words: [['すごい', 'amazing']],
            to: 'detective',
          },
          l('Haru', 'はい。 {私|わたし} は {探偵|たんてい} です。', 'Yes. I’m a detective.'),
        ),
        r(
          'I don’t understand',
          'わかりません。',
          '___ません。',
          {
            also: ['{私|わたし} は わかりません', 'えっと わかりません'],
            words: [['わかりません。', 'I don’t understand']],
            to: 'handwriting',
          },
          l(
            'Haru',
            '{私|わたし} も です。 でも、 {古|ふる}い {紙|かみ} です ね。',
            'Me neither. But it’s old paper, isn’t it?',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'detective',
        title: 'Detective Haru',
        text: 'Haru wears sunglasses at breakfast now. Her first suspect is the cat.',
      },
      {
        id: 'handwriting',
        title: 'Old paper, neat letters',
        text: 'The paper is yellow. Someone wrote these words long ago, the way teachers write on a school report.',
      },
    ],
    teaser: 'Next: the white boxes come from a shop, and the shop remembers everybody.',
  },
  {
    ...base,
    id: 'ja-a1-story-5',
    number: 5,
    title: 'Small, white, please',
    setting: 'A paper shop near the station. In the window: small white boxes.',
    practises: 'Describe things, compare and choose',
    icon: 'package-variant-closed',
    after: 'ja-a1-u13-shop',
    turns: [
      turn(
        'enter',
        [l('Clerk', 'いらっしゃいませ。', 'Welcome.')],
        'She comes closer, step by step, smiling. What do you say?',
        r(
          'I’m just looking',
          '{見|み}て いる だけ です。',
          '{見|み}て いる ___ です。',
          {
            also: ['すみません {見|み}て いる だけ です', '{見|み}てる だけ です'],
            words: [['だけ', 'only']],
          },
          l('Clerk', 'はい、 ごゆっくり どうぞ。', 'Of course, take your time.'),
        ),
        r(
          'Ask for a small white box',
          '{小|ちい}さい {白|しろ}い {箱|はこ} は あります か。',
          '{小|ちい}さい ___ {箱|はこ} は あります か。',
          {
            also: [
              '{白|しろ}い {箱|はこ} は あります か',
              '{小|ちい}さい {箱|はこ} は あります か',
              '{白|しろ}い {小|ちい}さい {箱|はこ} は あります か',
            ],
            words: [
              ['{箱|はこ}', 'box'],
              ['{白|しろ}い', 'white'],
            ],
          },
          l('Clerk', 'はい、 あります。 こちら です。', 'Yes, we do. Here.'),
        ),
      ),
      turn(
        'compare',
        [
          l(
            'Clerk',
            '{大|おお}きい の と {小|ちい}さい の が あります。',
            'There’s a large one and a small one.',
          ),
        ],
        'One is as big as a pudding. One is as big as Mochi.',
        r(
          'The small one is better',
          '{小|ちい}さい {方|ほう} が いい です。',
          '{小|ちい}さい ___ が いい です。',
          {
            also: [
              '{小|ちい}さい の が いい です',
              '{小|ちい}さい の に します',
              '{小|ちい}さい {方|ほう} です',
            ],
            words: [['{方|ほう}', 'the one of two']],
          },
          l('Clerk', 'プリン の {箱|はこ} です ね。', 'The pudding box, right?'),
        ),
        r(
          'A bit bigger, please',
          'もう {少|すこ}し {大|おお}きい の は あります か。',
          'もう {少|すこ}し ___ の は あります か。',
          {
            also: ['もう {少|すこ}し {大|おお}きい の を ください', '{大|おお}きい の を ください'],
            words: [['もう {少|すこ}し', 'a bit more']],
          },
          l('Clerk', '{猫|ねこ} の ベッド です か。', 'Is it a bed for a cat?'),
        ),
      ),
      turn(
        'who',
        [
          l(
            'Clerk',
            'この {箱|はこ} は {毎週|まいしゅう} {売|う}れます。 {一|ひと}つ だけ。',
            'I sell one of these every week. Just one.',
          ),
        ],
        'Your heart beats faster. What do you want to know?',
        r(
          'What kind of person?',
          'どんな {人|ひと} です か。',
          '___ {人|ひと} です か。',
          {
            also: ['{誰|だれ} です か', 'どんな {人|ひと} が {買|か}います か'],
            words: [['どんな', 'what kind of']],
          },
          l(
            'Clerk',
            '{優|やさ}しい {人|ひと} です。 {猫|ねこ} が {大好|だいす}き です。',
            'A kind person. Loves cats.',
          ),
        ),
        r(
          'How much is it?',
          'いくら です か。',
          '___ です か。',
          {
            also: ['これ は いくら です か', '{一|ひと}つ いくら です か'],
            words: [['いくら', 'how much']],
          },
          l(
            'Clerk',
            '{百|ひゃく}{円|えん} です。 {三十年|さんじゅうねん} {前|まえ} も {百|ひゃく}{円|えん} でした。',
            '100 yen. It was 100 yen thirty years ago, too.',
          ),
        ),
      ),
      turn(
        'decide',
        [l('Clerk', 'いかが です か。', 'How about it?')],
        'The box is light and smells faintly of vanilla.',
        r(
          'I’ll take this one',
          'これ に します。',
          'これ に ___。',
          {
            also: ['じゃあ これ に します', 'この {箱|はこ} に します', 'これ を ください'],
            words: [['〜 に します', 'I’ll take']],
            slip: { said: 'これ を します。', why: 'Deciding takes 「に」: 「これ に します」.' },
            to: 'box',
          },
          l(
            'Clerk',
            'ありがとう ございます。 {木曜日|もくようび} まで に、 です ね？',
            'Thank you. You need it by Thursday, right?',
          ),
        ),
        r(
          'A polite no',
          'ちょっと… また {来|き}ます。',
          'ちょっと… また ___。',
          {
            also: ['{今日|きょう} は ちょっと', 'また {来|き}ます', 'すみません ちょっと'],
            words: [['また {来|き}ます', 'I’ll come again']],
            to: 'cat',
          },
          l('Clerk', 'はい。 {猫|ねこ} に よろしく！', 'All right. Say hello to the cat!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'box',
        title: 'You have one too',
        text: 'At home you put your box on the kitchen table. Tanaka-san sees it, says nothing, and pours you tea with a shaking hand.',
      },
      {
        id: 'cat',
        title: 'Say hello to the cat',
        text: 'You never said that you have a cat. The clerk knows Mochi. So who comes here every week?',
      },
    ],
    teaser: 'Next: Wednesday night, a light in the kitchen, and the smell of caramel.',
  },
  {
    ...base,
    id: 'ja-a1-story-6',
    number: 6,
    title: 'Caught at the stove',
    setting: 'Wednesday, eleven at night. You open the kitchen door.',
    practises: 'Follow instructions, offer help, and ask for something politely',
    icon: 'pot-steam-outline',
    after: 'ja-a1-u17-recipe',
    turns: [
      turn(
        'caught',
        [l('Tanaka-san', 'あ！ サムさん…', 'Oh! Sam…')],
        'She stands there with ten eggs and a face like a child’s.',
        r(
          'Say good evening, as if nothing were strange',
          'こんばんは。 いい におい です ね。',
          'こんばんは。 いい ___ です ね。',
          { also: ['こんばんは', 'いい におい です ね'], words: [['におい', 'smell']] },
          l('Tanaka-san', 'ありがとう。 …プリン です。', 'Thank you. …It’s pudding.'),
        ),
        r(
          'Ask what she is making',
          '{何|なに} を {作|つく}って います か。',
          '{何|なに} を ___ います か。',
          {
            also: ['{何|なに} を {作|つく}ります か', '{何|なん} です か'],
            words: [['{作|つく}って', 'making']],
          },
          l('Tanaka-san', '…プリン です。 {木曜日|もくようび} の。', '…Pudding. Thursday’s.'),
        ),
      ),
      turn(
        'help',
        [l('Tanaka-san', '{卵|たまご} を {取|と}って ください。', 'Pass me the eggs, please.')],
        'So it was her, all the time. She holds out her hand.',
        r(
          'Here you are',
          'はい、 どうぞ。',
          'はい、 ___。',
          { also: ['どうぞ', 'どうぞ たなかさん'], words: [['どうぞ', 'here you are']] },
          l(
            'Tanaka-san',
            '{最初|さいしょ} に {卵|たまご}、 {次|つぎ} に {砂糖|さとう}。 {混|ま}ぜて ください。',
            'First the eggs, then the sugar. Stir, please.',
          ),
        ),
        r(
          'Shall I help?',
          '{手伝|てつだ}いましょう か。',
          '___ましょう か。',
          {
            also: ['{私|わたし} が {手伝|てつだ}います', '{手伝|てつだ}います'],
            words: [['{手伝|てつだ}います', 'help']],
          },
          l(
            'Tanaka-san',
            'ありがとう。 ここ を {混|ま}ぜて ください。',
            'Thank you. Stir here, please.',
          ),
        ),
      ),
      turn(
        'why',
        [l('Tanaka-san', 'ゆっくり、 ゆっくり…', 'Slowly, slowly…')],
        'You stir. Now you may ask.',
        r(
          'For whom is it?',
          '{誰|だれ} に あげます か。',
          '{誰|だれ} に ___ か。',
          {
            also: ['{誰|だれ} の プリン です か', '{大将|たいしょう} に あげます か'],
            words: [['あげます', 'give']],
          },
          l(
            'Tanaka-san',
            '{大将|たいしょう} です。 {昔|むかし}、 {私|わたし} の {生徒|せいと} でした。',
            'For Taisho. He was my pupil, long ago.',
          ),
        ),
        r(
          'Please tell me',
          '{話|はな}して ください。',
          '___ ください。',
          {
            also: ['すみません {話|はな}して ください', 'たなかさん {話|はな}して ください'],
            words: [['{話|はな}して', 'talk, tell']],
          },
          l(
            'Tanaka-san',
            '{私|わたし} は {先生|せんせい} で、 {大将|たいしょう} は {小|ちい}さい {子供|こども} でした。',
            'I was a teacher, and Taisho was a small child.',
          ),
        ),
      ),
      turn(
        'voice',
        [
          l(
            'Tanaka-san',
            'とても {静|しず}か な {子供|こども} でした。',
            'He was a very quiet child.',
          ),
          l(
            'Tanaka-san',
            '{毎日|まいにち} {言|い}って いました。 「{声|こえ} が {小|ちい}さい！」',
            'I told him every day: “Speak up!”',
          ),
        ],
        'Now you understand every word he shouts.',
        r(
          'Really?',
          '{本当|ほんとう} です か。',
          '___ です か。',
          {
            also: ['え {本当|ほんとう} です か', 'へえ {本当|ほんとう} です か'],
            words: [['{本当|ほんとう}', 'true']],
            to: 'secret',
          },
          l(
            'Tanaka-san',
            '{大将|たいしょう} は {知|し}りません。 {秘密|ひみつ} です よ。',
            'He doesn’t know. It’s a secret!',
          ),
        ),
        r(
          'Please go to the shop',
          '{店|みせ} に {行|い}って ください。',
          '{店|みせ} に ___ ください。',
          {
            also: [
              '{大将|たいしょう} の {店|みせ} に {行|い}って ください',
              '{行|い}って ください',
            ],
            words: [['{行|い}って ください', 'please go']],
            slip: {
              said: '{店|みせ} に {行|い}きて ください。',
              why: '「{行|い}きます」 becomes 「{行|い}って」.',
            },
            to: 'shy',
          },
          l('Tanaka-san', 'え… でも… ちょっと…', 'Oh… but… it’s a bit…'),
        ),
      ),
    ],
    endings: [
      {
        id: 'secret',
        title: 'Eleven puddings',
        text: 'Ten eggs make eleven small puddings. One is for you. Now you have a secret, and it is delicious.',
      },
      {
        id: 'shy',
        title: 'A bit…',
        text: 'You know what 「ちょっと」 means. The teacher who taught a boy to speak up is too shy to open his door.',
      },
    ],
    teaser: 'Next: it is Thursday, and there is no pudding.',
  },
  {
    ...base,
    id: 'ja-a1-story-7',
    number: 7,
    title: 'A Thursday without pudding',
    setting: 'Tanaka-san has a fever. At the counter, one plate stays empty.',
    practises: 'Talk about being ill, ask for permission and pass on a message',
    icon: 'thermometer',
    after: 'ja-a1-u20-pharmacy',
    turns: [
      turn(
        'sick',
        [l('Tanaka-san', 'サムさん… {頭|あたま} が {痛|いた}い です…', 'Sam… my head hurts…')],
        'She wants to get up. On the table stand ten eggs.',
        r(
          'Ask if she has a fever',
          '{熱|ねつ} が あります か。',
          '___ が あります か。',
          {
            also: ['たなかさん {熱|ねつ} が あります か', '{熱|ねつ} は あります か'],
            words: [['{熱|ねつ}', 'fever']],
          },
          l(
            'Tanaka-san',
            '{少|すこ}し… でも、 {今日|きょう} は {木曜日|もくようび} です。',
            'A little… but it’s Thursday.',
          ),
        ),
        r(
          'Please rest',
          '{休|やす}んで ください。',
          '___ ください。',
          {
            also: [
              'ゆっくり {休|やす}んで ください',
              '{寝|ね}て ください',
              'たなかさん {休|やす}んで ください',
            ],
            words: [['{休|やす}んで', 'rest']],
          },
          l('Tanaka-san', 'でも、 プリン が…', 'But the pudding…'),
        ),
      ),
      turn(
        'medicine',
        [l('Tanaka-san', '{薬|くすり} は どこ です か…', 'Where’s my medicine…')],
        'It is in your hand. The packet says: three times a day, after meals.',
        r(
          'Take it after eating',
          'ご{飯|はん} の {後|あと} に {飲|の}んで ください。',
          'ご{飯|はん} の ___ に {飲|の}んで ください。',
          {
            also: [
              'ご{飯|はん} の {後|あと} で {飲|の}んで ください',
              '{後|あと} で {飲|の}んで ください',
            ],
            words: [['{後|あと}', 'after']],
            slip: {
              said: 'ご{飯|はん} の {後|あと} に {食|た}べて ください。',
              why: 'Medicine is drunk: 「{飲|の}んで」.',
            },
          },
          l('Tanaka-san', 'はい、 {先生|せんせい}。', 'Yes, doctor.'),
        ),
        r(
          'Three times a day',
          '{一日|いちにち} {三回|さんかい} {飲|の}んで ください。',
          '{一日|いちにち} ___ {飲|の}んで ください。',
          {
            also: ['{一日|いちにち} {三回|さんかい} です', '{三回|さんかい} {飲|の}んで ください'],
            words: [['{三回|さんかい}', 'three times']],
          },
          l(
            'Tanaka-san',
            '{三回|さんかい}… プリン も {三回|さんかい}…',
            'Three times… pudding three times, too…',
          ),
        ),
      ),
      turn(
        'counter',
        [
          l(
            'Taisho',
            'おい。 {今日|きょう} は… プリン が ない。',
            'Hey. Today… there’s no pudding.',
          ),
        ],
        'Seven o’clock. Taisho has looked at the door eleven times. He is almost whispering.',
        r(
          'She is ill',
          'たなかさん は {風邪|かぜ} です。',
          'たなかさん は ___ です。',
          {
            also: [
              'たなかさん は {風邪|かぜ} を ひきました',
              'たなかさん は {熱|ねつ} が あります',
              '{風邪|かぜ} です',
            ],
            words: [['{風邪|かぜ}', 'a cold']],
            to: 'told',
          },
          l(
            'Taisho',
            'たなかさん？ …たなか、 {先生|せんせい}？',
            'Tanaka-san? …Mrs Tanaka, my teacher?',
          ),
        ),
        r(
          'May I take a ramen with me?',
          'ラーメン を {持|も}って {帰|かえ}って も いい です か。',
          'ラーメン を {持|も}って {帰|かえ}って も ___ か。',
          {
            also: [
              'ラーメン を {持|も}って {行|い}って も いい です か',
              '{持|も}って {帰|かえ}って も いい です か',
            ],
            words: [
              ['{持|も}って {帰|かえ}って', 'take home'],
              ['〜 も いい です か', 'may I'],
            ],
            to: 'soup',
          },
          l('Taisho', 'だめ だ！ …{誰|だれ} が {病気|びょうき} だ？', 'No! …Who’s ill?'),
        ),
      ),
      turn(
        'told',
        [
          l(
            'Taisho',
            '{先生|せんせい} の {声|こえ} は {大|おお}きかった…',
            'Her voice was so loud…',
          ),
        ],
        'He sits down. You have never seen him sit.',
        r(
          'She says: speak up!',
          '「{声|こえ} が {小|ちい}さい！」 です。',
          '「{声|こえ} が ___！」 です。',
          {
            also: ['{声|こえ} が {小|ちい}さい', '{声|こえ} が {小|ちい}さい です'],
            words: [['{声|こえ} が {小|ちい}さい', 'speak up']],
            to: 'teacher',
          },
          l('Taisho', '…はい！ {先生|せんせい}！', '…Yes, ma’am!'),
        ),
        r(
          'Ask him to say “get well soon”',
          '「お{大事|だいじ} に」 と {言|い}って ください。',
          '「お{大事|だいじ} に」 と ___ ください。',
          {
            words: [
              ['お{大事|だいじ} に', 'get well soon'],
              ['{言|い}って', 'say'],
            ],
            to: 'teacher',
          },
          l('Taisho', 'おれ が？ …う、 うん。', 'Me? …Y-yes.'),
        ),
      ),
      turn(
        'soup',
        [
          l(
            'Taisho',
            '{待|ま}って！ {塩|しお} は {少|すこ}し。 {野菜|やさい} は たくさん。',
            'Wait! Little salt. Lots of vegetables.',
          ),
        ],
        'He is already cooking, faster than ever, and asks nothing more.',
        r(
          'Thank you, Taisho',
          'ありがとう ございます。',
          'ありがとう ___。',
          {
            also: ['{大将|たいしょう} ありがとう ございます', 'ありがとう'],
            words: [['ありがとう ございます。', 'thank you']],
            to: 'bowl',
          },
          l('Taisho', '{早|はや}く {行|い}け！ {熱|あつ}い ぞ！', 'Go, quickly! It’s hot!'),
        ),
        r(
          'How much is it?',
          'いくら です か。',
          '___ です か。',
          {
            also: ['{大将|たいしょう} いくら です か'],
            words: [['いくら', 'how much']],
            to: 'bowl',
          },
          l('Taisho', 'お{金|かね} は いらない。 {早|はや}く！', 'I don’t want money. Quick!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'teacher',
        title: 'Yes, ma’am',
        text: 'He takes off his headband and bows to the empty plate. Then he looks for his school report. It is under the till.',
      },
      {
        id: 'bowl',
        title: 'A bowl for the patient',
        text: 'Tanaka-san eats everything. At the bottom of the bowl, in seaweed, somebody has written: 「{早|はや}く {元気|げんき} に なって ください」.',
      },
    ],
    teaser: 'Next: the last Thursday. Someone opens the door of the shop.',
  },
  {
    ...base,
    id: 'ja-a1-story-8',
    number: 8,
    title: 'Speak up!',
    setting: 'Thursday, seven o’clock. You are not coming alone tonight.',
    practises: 'Bring two people together: introduce, explain, say what you think',
    icon: 'party-popper',
    after: 'ja-a1-u24-story',
    turns: [
      turn(
        'door',
        [
          l(
            'Tanaka-san',
            'サムさん… やっぱり {帰|かえ}りましょう。',
            'Sam… let’s go home after all.',
          ),
        ],
        'She stands in front of the blue curtain with the white box and will not go in.',
        r(
          'It’s all right. Let’s go together',
          '{大丈夫|だいじょうぶ} です。 {一緒|いっしょ} に {行|い}きましょう。',
          '{大丈夫|だいじょうぶ} です。 ___ に {行|い}きましょう。',
          {
            also: [
              '{一緒|いっしょ} に {行|い}きましょう',
              '{大丈夫|だいじょうぶ} です {行|い}きましょう',
              '{大丈夫|だいじょうぶ} です よ',
            ],
            words: [['{一緒|いっしょ} に', 'together']],
          },
          l('Tanaka-san', '…はい。 {一緒|いっしょ} に。', '…Yes. Together.'),
        ),
        r(
          'I think he is waiting',
          '{大将|たいしょう} は {待|ま}って いる と {思|おも}います。',
          '{大将|たいしょう} は {待|ま}って いる と ___。',
          {
            also: [
              '{待|ま}って いる と {思|おも}います',
              '{大将|たいしょう} は {待|ま}って います',
            ],
            words: [['〜 と {思|おも}います', 'I think that']],
            slip: {
              said: '{大将|たいしょう} は {待|ま}って います と {思|おも}います。',
              why: 'The short form comes before 「と {思|おも}います」: 「{待|ま}って いる」.',
            },
          },
          l('Tanaka-san', '{三十年|さんじゅうねん} も… です か。', 'For thirty years…?'),
        ),
      ),
      turn(
        'inside',
        [l('Taisho', 'いらっしゃい！ {何人|なんにん}… だ…', 'Welcome! How many… are…')],
        'He sees her. The ladle stops in the air. Nobody speaks. It is up to you.',
        r(
          'Introduce her',
          'こちら は たなか {先生|せんせい} です。',
          '___ は たなか {先生|せんせい} です。',
          {
            also: ['こちら は たなかさん です', 'たなか {先生|せんせい} です'],
            words: [['こちら', 'this (person)']],
          },
          l('Taisho', '……せ、 {先生|せんせい}。', '……M-ma’am.'),
        ),
        r(
          'Two people, please',
          '{二人|ふたり} です。 お{願|ねが}いします。',
          '___ です。 お{願|ねが}いします。',
          {
            also: ['{二人|ふたり} です', '{二人|ふたり} お{願|ねが}いします'],
            words: [['{二人|ふたり}', 'two people']],
          },
          l('Taisho', 'ふ… {二人|ふたり}… どうぞ…', 'T-two… please…'),
        ),
      ),
      turn(
        'quiet',
        [
          l('Tanaka-san', '…{声|こえ} が {小|ちい}さい！', '…Speak up!'),
          l('Taisho', 'はい！ {先生|せんせい}！！', 'YES, MA’AM!!'),
        ],
        'The whole street has heard it. Tanaka-san laughs until she cries, and he does too. She holds out the box.',
        r(
          'Explain: she made it every week',
          '{先生|せんせい} が {毎週|まいしゅう} {作|つく}りました。',
          '{先生|せんせい} が {毎週|まいしゅう} ___。',
          {
            also: [
              'たなかさん が {毎週|まいしゅう} {作|つく}りました',
              '{毎週|まいしゅう} {作|つく}りました',
              'たなか {先生|せんせい} が {作|つく}りました',
            ],
            words: [['{毎週|まいしゅう}', 'every week']],
          },
          l(
            'Taisho',
            '{毎週|まいしゅう}… {知|し}りません でした。 {全部|ぜんぶ} {食|た}べました！',
            'Every week… I didn’t know. I ate them all!',
          ),
        ),
        r(
          'Ask him how they were',
          'プリン は どう でした か。',
          'プリン は ___ か。',
          {
            also: ['どう でした か', '{木曜日|もくようび} の プリン は どう でした か'],
            words: [['どう でした か。', 'how was it?']],
          },
          l('Taisho', '{日本|にほん} で… {一番|いちばん} おいしかった！', 'The best… in Japan!'),
        ),
      ),
      turn(
        'sign',
        [l('Taisho', 'サム！ お{前|まえ} は どう {思|おも}う？', 'Sam! What do you think?')],
        'He has taken down a wooden sign from the wall. On its empty back he wants to write something new for the menu.',
        r(
          'I want to eat pudding here every day',
          '{毎日|まいにち} プリン を {食|た}べたい です。',
          '{毎日|まいにち} プリン を ___ です。',
          {
            also: [
              'プリン を {食|た}べたい です',
              'ここ で プリン を {食|た}べたい です',
              '{毎日|まいにち} {食|た}べたい です',
            ],
            words: [['{食|た}べたい', 'want to eat']],
            to: 'menu',
          },
          l(
            'Taisho',
            'よし！ プリン、 {一|ひと}つ {三百|さんびゃく}{円|えん} だ！',
            'Right! Pudding, 300 yen!',
          ),
        ),
        r(
          'I think Thursday is best',
          '{木曜日|もくようび} が {一番|いちばん} いい と {思|おも}います。',
          '{木曜日|もくようび} が {一番|いちばん} ___ と {思|おも}います。',
          {
            also: [
              '{木曜日|もくようび} が いい と {思|おも}います',
              '{木曜日|もくようび} が いい です',
            ],
            words: [['{一番|いちばん} いい', 'best']],
            to: 'thursdays',
          },
          l(
            'Tanaka-san',
            'そう です ね。 {木曜日|もくようび} に {来|き}ます。',
            'You’re right. I’ll come on Thursdays.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'menu',
        title: 'Now on the menu',
        text: 'A new sign hangs on the wall: 「{先生|せんせい} の プリン、 {三百|さんびゃく}{円|えん}」. You are the only guest who never pays for it.',
      },
      {
        id: 'thursdays',
        title: 'Seat number one',
        text: 'On Thursdays the first seat is taken. An old lady eats ramen there and corrects the menu with a red pen.',
      },
    ],
  },
];
