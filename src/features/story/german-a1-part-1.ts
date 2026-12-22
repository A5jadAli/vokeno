import { line as l, reply as r, turn } from './build';
import type { Story } from './types';

// “Der blaue Brief”, episodes 1 to 10. The learner has just moved into a shared flat in Leipzig
// with Lena and Jonas, above Frau Wagner and her cat Krümel. Each episode uses the German of its
// unit and earlier ones; anything newer is in the reply's words. In episode 7 a letter turns up,
// and the rest of the course finds out whose it is.

const base = { track: 'DE', level: 'A1' } as const;

export const germanA1StoryPart1: Story[] = [
  {
    ...base,
    id: 'de-a1-story-1',
    number: 1,
    title: 'Neu im Haus',
    setting: 'Leipzig, Saturday morning. You have a suitcase, a key and a new address.',
    practises: 'Greet people with du and Sie, and say who you are',
    icon: 'home-heart',
    after: 'de-a1-u1-ich-bin',
    turns: [
      turn(
        'stairs',
        [
          l('Frau Wagner', 'Guten Morgen!', 'Good morning!'),
          l('Frau Wagner', 'Wer sind Sie denn?', 'And who are you?'),
        ],
        'An older lady stops you on the stairs. Greet her and say who you are.',
        r(
          'Greet her and say your name',
          'Guten Morgen! Ich heiße Sam.',
          'Guten Morgen! Ich heiße ___.',
          {
            also: [
              'Guten Morgen! Ich heiße *',
              'Guten Morgen ich bin *',
              'Guten Morgen mein Name ist *',
              'Guten Tag ich heiße *',
              'Guten Tag ich bin *',
              'Hallo ich heiße *',
              'Hallo ich bin *',
              'Ich heiße *',
              'Ich bin *',
              'Mein Name ist *',
            ],
            words: [
              ['Guten Morgen!', 'Good morning!'],
              ['ich heiße', 'my name is'],
            ],
          },
          l('Frau Wagner', 'Freut mich! Ich bin Frau Wagner.', 'Nice to meet you! I’m Mrs Wagner.'),
        ),
        r(
          'Say sorry, you did not understand',
          'Entschuldigung, wie bitte?',
          'Entschuldigung, wie ___?',
          {
            also: ['Wie bitte?', 'Noch mal bitte', 'Ich verstehe das nicht', 'Entschuldigung'],
            words: [['wie bitte?', 'pardon?']],
          },
          l('Frau Wagner', 'Ach so! Wie heißen Sie?', 'Oh, I see! What’s your name?'),
          l('Frau Wagner', 'Ich bin Frau Wagner.', 'I’m Mrs Wagner.'),
        ),
      ),
      turn(
        'how',
        [l('Frau Wagner', 'Wie geht es Ihnen heute?', 'How are you today?')],
        'She waits for an answer. How are you after the journey?',
        r(
          'Fine, and ask her back',
          'Gut, danke. Und Ihnen?',
          'Gut, danke. Und ___?',
          {
            also: ['Sehr gut danke und Ihnen', 'Danke gut und Ihnen', 'Mir geht es gut und Ihnen'],
            words: [['Ihnen', 'you (polite)']],
            slip: {
              said: 'Gut, danke. Und dir?',
              why: 'With Frau Wagner it is Sie, so ask back with Ihnen. Dir is for friends.',
            },
          },
          l('Frau Wagner', 'Danke, sehr gut!', 'Very well, thank you!'),
        ),
        r(
          'So-so',
          'Es geht.',
          'Es ___.',
          { also: ['Es geht so', 'Na ja es geht'], words: [['es geht', 'so-so']] },
          l('Frau Wagner', 'Oh! Die Treppe, ja?', 'Oh! The stairs, right?'),
        ),
      ),
      turn(
        'cat',
        [
          l('Frau Wagner', 'Und das ist Krümel.', 'And this is Krümel.'),
          l('Frau Wagner', 'Sie sagt auch Hallo!', 'She says hello too!'),
        ],
        'A small grey cat looks at your suitcase. Say something to the cat.',
        r(
          'Hello, Krümel!',
          'Hallo, Krümel!',
          'Hallo, ___!',
          {
            also: ['Hallo', 'Hi Krümel', 'Guten Morgen Krümel', 'Hallo Krümel freut mich'],
            words: [['Krümel', 'the cat: “Crumb”']],
          },
          l('Frau Wagner', 'Oh, sie mag Sie!', 'Oh, she likes you!'),
        ),
        r(
          'Ask who that is',
          'Wer ist das?',
          'Wer ist ___?',
          { also: ['Entschuldigung wer ist das', 'Und wer ist das'], words: [['wer', 'who']] },
          l('Frau Wagner', 'Das ist meine Katze.', 'That’s my cat.'),
        ),
      ),
      turn(
        'bye',
        [l('Frau Wagner', 'Schönen Tag noch!', 'Have a nice day!')],
        'She goes down the stairs. Say goodbye politely.',
        r(
          'Goodbye, politely',
          'Danke! Auf Wiedersehen, Frau Wagner!',
          'Auf ___, Frau Wagner!',
          {
            also: [
              'Auf Wiedersehen',
              'Auf Wiedersehen Frau Wagner',
              'Danke gleichfalls auf Wiedersehen',
              'Schönen Tag noch',
              'Tschüss Frau Wagner',
            ],
            words: [['Auf Wiedersehen!', 'Goodbye!']],
          },
          l('Frau Wagner', 'Auf Wiedersehen!', 'Goodbye!'),
        ),
      ),
      turn(
        'door',
        [
          l('Lena', 'Hey, hallo! Komm rein!', 'Hey, hello! Come in!'),
          l('Lena', 'Ich bin Lena. Und du? Wie heißt du?', 'I’m Lena. And you? What’s your name?'),
        ],
        'Second floor. The door opens and your new flatmate smiles at you.',
        r(
          'Say your name and that you are pleased',
          'Ich bin Sam. Freut mich!',
          'Ich bin ___. Freut ___!',
          {
            also: [
              'Ich bin *. Freut mich!',
              'Ich heiße * freut mich',
              'Hallo ich bin *',
              'Hallo ich heiße *',
              'Ich bin *',
              'Ich heiße *',
              'Hi ich bin *',
            ],
            words: [['Freut mich!', 'Nice to meet you!']],
          },
          l('Lena', 'Freut mich auch!', 'Nice to meet you too!'),
        ),
        r(
          'Hi Lena! How are you?',
          'Hallo, Lena! Wie geht’s?',
          'Hallo, Lena! Wie ___?',
          {
            also: ['Hi Lena wie geht’s', 'Hallo wie geht’s dir', 'Wie geht’s', 'Wie geht es dir'],
            words: [['Wie geht’s?', 'How are you?']],
            slip: {
              said: 'Hallo, Lena! Wie geht es Ihnen?',
              why: 'Flatmates say du to each other: Wie geht’s? or Wie geht es dir?',
            },
          },
          l('Lena', 'Super, danke! Und du bist neu hier.', 'Great, thanks! And you’re new here.'),
        ),
      ),
      turn(
        'tired',
        [l('Lena', 'Kaffee? Oder bist du müde?', 'Coffee? Or are you tired?')],
        'You have travelled all night. What now?',
        r(
          'Yes please, coffee!',
          'Ja, gern! Kaffee, bitte!',
          'Ja, ___! Kaffee, ___!',
          {
            also: ['Ja bitte', 'Ja gern', 'Kaffee bitte', 'Ja Kaffee', 'Ja danke'],
            words: [
              ['gern', 'I’d love to'],
              ['bitte', 'please'],
            ],
            to: 'coffee',
          },
          l('Lena', 'Super. Jonas! Komm mal!', 'Great. Jonas! Come here!'),
        ),
        r(
          'Good night!',
          'Gute Nacht! Bis später!',
          'Gute ___! Bis ___!',
          {
            also: ['Gute Nacht', 'Ich bin müde', 'Ja ich bin müde', 'Bis später', 'Nein danke'],
            words: [['Bis später!', 'See you later!']],
            to: 'sleep',
          },
          l('Lena', 'Haha, okay! Gute Nacht!', 'Haha, okay! Good night!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'coffee',
        title: 'Kaffee mit Lena',
        text: 'You sit in the kitchen with the first friend you made in Leipzig. The coffee is very strong.',
      },
      {
        id: 'sleep',
        title: 'Gute Nacht um elf Uhr',
        text: 'You sleep until the evening. When you wake up, something warm is lying on your feet. It purrs.',
      },
    ],
    teaser: 'Next: Jonas wants to know everything about you. Everything.',
  },
  {
    ...base,
    id: 'de-a1-story-2',
    number: 2,
    title: 'Zwanzig Fragen',
    setting: 'Sunday in the kitchen. Jonas has just woken up and he has questions.',
    practises: 'Say where you are from, where you live and what you speak',
    icon: 'chat-question-outline',
    after: 'de-a1-u2-verbs',
    turns: [
      turn(
        'from',
        [
          l('Jonas', 'Moin! Ich bin Jonas.', 'Morning! I’m Jonas.'),
          l('Jonas', 'Und, wo kommst du her?', 'So, where are you from?'),
        ],
        'Tell him where you come from.',
        r(
          'Say your country or city',
          'Ich komme aus Kanada.',
          'Ich komme aus ___.',
          {
            also: ['Ich komme aus *', 'Ich bin aus *', 'Aus *'],
            words: [['aus', 'from']],
            slip: {
              said: 'Ich komme von Kanada.',
              why: 'Countries and cities take aus: Ich komme aus …',
            },
          },
          l('Jonas', 'Echt? Cool!', 'Really? Cool!'),
        ),
        r(
          'Ask him first',
          'Moin! Und du? Woher kommst du?',
          'Und du? Woher ___ du?',
          {
            also: ['Woher kommst du', 'Wo kommst du her', 'Und du', 'Und woher kommst du'],
            words: [['woher', 'where from']],
          },
          l(
            'Jonas',
            'Ich komme aus Hamburg. Da sagt man Moin!',
            'I’m from Hamburg. People say “Moin” there!',
          ),
        ),
      ),
      turn(
        'languages',
        [l('Jonas', 'Und welche Sprachen sprichst du?', 'And which languages do you speak?')],
        'Tell him what you speak. Deutsch counts!',
        r(
          'Name your languages',
          'Ich spreche Englisch und ein bisschen Deutsch.',
          'Ich spreche ___ und ein bisschen ___.',
          {
            also: [
              'Ich spreche *',
              'Ich spreche * und *',
              'Englisch und *',
              'Ein bisschen Deutsch',
            ],
            words: [['ein bisschen', 'a little']],
            slip: {
              said: 'Ich spreche ein bisschen Deutsche.',
              why: 'The language is Deutsch, with no ending.',
            },
          },
          l('Jonas', 'Ein bisschen? Du sprichst super!', 'A little? You speak really well!'),
        ),
        r(
          'Say you are learning German',
          'Ich lerne Deutsch.',
          'Ich ___ Deutsch.',
          {
            also: ['Ich lerne jetzt Deutsch', 'Ich lerne hier Deutsch', 'Ich lerne *'],
            words: [['lernen', 'to learn']],
          },
          l(
            'Jonas',
            'Sehr gut! Dann sprechen wir jetzt nur Deutsch.',
            'Very good! Then from now on we only speak German.',
          ),
        ),
      ),
      turn(
        'do',
        [
          l('Lena', 'Jonas, langsam bitte!', 'Jonas, slow down please!'),
          l(
            'Jonas',
            'Okay, okay. Und was machst du in Leipzig?',
            'Okay, okay. And what do you do in Leipzig?',
          ),
        ],
        'Work or study: which one is you?',
        r(
          'You work here',
          'Ich arbeite hier.',
          'Ich ___ hier.',
          {
            also: ['Ich arbeite', 'Ich arbeite in Leipzig', 'Ich arbeite *'],
            words: [['arbeiten', 'to work']],
          },
          l('Jonas', 'Ich auch! Im Café.', 'Me too! In a café.'),
        ),
        r(
          'You study here',
          'Ich studiere hier.',
          'Ich ___ hier.',
          {
            also: ['Ich studiere', 'Ich studiere in Leipzig', 'Ich studiere *'],
            words: [['studieren', 'to study at university']],
          },
          l('Lena', 'Ich auch! Ich studiere Musik.', 'Me too! I study music.'),
        ),
      ),
      turn(
        'like',
        [l('Lena', 'Und? Gefällt’s dir hier?', 'And? Do you like it here?')],
        'You have been here for one day. What do you say?',
        r(
          'Yes, totally!',
          'Ja, total!',
          'Ja, ___!',
          {
            also: [
              'Total',
              'Ja',
              'Ja sehr',
              'Ja es gefällt mir',
              'Ja Leipzig ist schön',
              'Ja super',
            ],
            words: [['total', 'totally']],
          },
          l('Lena', 'Ach, schön!', 'Aw, nice!'),
        ),
        r(
          'Ask how long she has been here',
          'Wie lange bist du schon hier?',
          'Wie ___ bist du schon hier?',
          {
            also: ['Und wie lange bist du hier', 'Wie lange wohnst du schon hier', 'Und dir'],
            words: [['wie lange', 'how long']],
          },
          l('Lena', 'Seit zwei Jahren! Ich liebe Leipzig.', 'For two years! I love Leipzig.'),
        ),
      ),
      turn(
        'bell',
        [
          l('Jonas', 'Psst! Was ist das?', 'Shh! What’s that?'),
          l(
            'Lena',
            'Das ist Krümel. Sie wohnt hier. Ein bisschen.',
            'That’s Krümel. She lives here. A little.',
          ),
        ],
        'The cat walks through the kitchen as if she pays the rent. React!',
        r(
          'Really?',
          'Echt? Hier?',
          'Echt? ___?',
          {
            also: ['Echt', 'Cool', 'Wirklich', 'Krümel wohnt hier'],
            words: [['echt?', 'really?']],
            to: 'cat',
          },
          l(
            'Lena',
            'Ja! Frau Wagner sagt: Krümel arbeitet hier.',
            'Yes! Mrs Wagner says Krümel works here.',
          ),
        ),
        r(
          'Speak to Krümel: do you speak German?',
          'Krümel, sprichst du Deutsch?',
          'Krümel, ___ du Deutsch?',
          {
            also: ['Sprichst du Deutsch', 'Hallo Krümel sprichst du Deutsch', 'Hallo Krümel'],
            words: [['sprichst du', 'do you speak']],
            slip: {
              said: 'Krümel, sprechst du Deutsch?',
              why: 'Sprechen changes with du: du sprichst.',
            },
            to: 'question',
          },
          l('Jonas', 'Haha! Sie versteht alles.', 'Haha! She understands everything.'),
        ),
      ),
    ],
    endings: [
      {
        id: 'cat',
        title: 'Vier in der Küche',
        text: 'Three people, one cat, one small table. So this is your kitchen now.',
      },
      {
        id: 'question',
        title: 'Krümel sagt nichts',
        text: 'The cat looks at you for a long time. Then she sits down on your bag. That seems to be a yes.',
      },
    ],
    teaser: 'Next: the doorbell rings. The parcel is for you, but nobody knows your name.',
  },
  {
    ...base,
    id: 'de-a1-story-3',
    number: 3,
    title: 'Ein Paket für Sie',
    setting: 'It rings. A courier stands at the door with a big parcel and very little time.',
    practises: 'Spell your name, give a number and check what you heard',
    icon: 'package-variant-closed',
    after: 'de-a1-u3-spelling',
    turns: [
      turn(
        'name',
        [l('Paketbote', 'Tag! Ein Paket. Wie ist Ihr Name?', 'Hello! A parcel. What’s your name?')],
        'He looks at his list. Give him your name.',
        r(
          'Give your name',
          'Mein Name ist Sam Berg.',
          'Mein Name ist ___.',
          {
            also: ['Mein Name ist *', 'Ich heiße *', 'Ich bin *', 'Guten Tag ich heiße *'],
            words: [['mein Name ist', 'my name is']],
          },
          l('Paketbote', 'Hm. Wie schreibt man das?', 'Hm. How do you spell that?'),
        ),
        r(
          'Ask him to say it again',
          'Wie bitte? Langsamer, bitte.',
          'Wie ___? Langsamer, ___.',
          {
            also: ['Wie bitte', 'Langsamer bitte', 'Noch mal bitte', 'Entschuldigung wie bitte'],
            words: [['langsamer', 'more slowly']],
          },
          l(
            'Paketbote',
            'Ihr Name, bitte! Und wie schreibt man das?',
            'Your name, please! And how do you spell it?',
          ),
        ),
      ),
      turn(
        'spell',
        [l('Paketbote', 'Können Sie das buchstabieren?', 'Can you spell that?')],
        'Spell your surname. Use the German letters.',
        r(
          'Spell it letter by letter',
          'Ja. B, E, R, G.',
          'Ja. ___, ___, ___ …',
          {
            also: ['*', 'Ja *'],
            words: [
              ['E', 'sounds like “ay”'],
              ['I', 'sounds like “ee”'],
              ['V wie Viktor', 'V as in Viktor'],
            ],
          },
          l('Paketbote', 'Ah, hier! Das ist richtig.', 'Ah, here! That’s right.'),
        ),
      ),
      turn(
        'house',
        [
          l(
            'Paketbote',
            'Und die Hausnummer? Vierzehn oder vierzig?',
            'And the house number? Fourteen or forty?',
          ),
        ],
        'You live at number 14.',
        r(
          'Fourteen',
          'Vierzehn.',
          'Vier___.',
          {
            also: [
              'Vierzehn bitte',
              'Nummer vierzehn',
              'Die Hausnummer ist vierzehn',
              'Die Nummer vierzehn',
            ],
            words: [['-zehn', '-teen']],
            slip: {
              said: 'Vierzig.',
              why: 'Listen to the end: vierzehn is 14, vierzig is 40.',
            },
          },
          l('Paketbote', 'Vierzehn, genau. Nicht vierzig!', 'Fourteen, exactly. Not forty!'),
        ),
        r(
          'Fourteen: one, four',
          'Vierzehn. Eins, vier.',
          'Vierzehn. ___, ___.',
          {
            also: ['Eins vier', 'Vierzehn eins vier'],
            words: [['eins, vier', 'one, four']],
          },
          l('Paketbote', 'Eins, vier. Perfekt, danke!', 'One, four. Perfect, thanks!'),
        ),
      ),
      turn(
        'phone',
        [l('Paketbote', 'Und Ihre Handynummer, bitte?', 'And your mobile number, please?')],
        'Give any number, in pairs or digit by digit. Or say no.',
        r(
          'Say a number',
          'Null eins sieben, fünf fünf, zwei drei.',
          'Null eins ___, ___ …',
          {
            also: ['Null *', 'Meine Nummer ist *', 'Die Nummer ist *'],
            words: [['zwo', 'two, on the phone']],
          },
          l(
            'Paketbote',
            'Zwei oder drei? Ah, zwo, drei. Danke!',
            'Two or three? Ah, two, three. Thanks!',
          ),
        ),
        r(
          'Ask why, politely',
          'Entschuldigung, wie bitte? Meine Nummer?',
          'Entschuldigung, wie ___? Meine ___?',
          {
            also: [
              'Meine Nummer',
              'Meine Handynummer',
              'Wie bitte meine Nummer',
              'Nein danke',
              'Nein',
            ],
            words: [['die Nummer', 'the number']],
          },
          l('Paketbote', 'Ach, egal. Bitte schön!', 'Oh, never mind. Here you go!'),
        ),
      ),
      turn(
        'cost',
        [l('Paketbote', 'So, das macht zwölf Euro.', 'Right, that’s twelve euros.')],
        'Twelve euros? For your own parcel?',
        r(
          'What does it cost?',
          'Wie bitte? Was kostet das?',
          'Was ___ das?',
          {
            also: ['Was kostet das', 'Wie bitte zwölf Euro', 'Was zwölf Euro'],
            words: [['kosten', 'to cost']],
            to: 'free',
          },
          l(
            'Paketbote',
            'Zwölf … oh! Nein, nein. Das ist Nummer vierzig!',
            'Twelve … oh! No, no. That’s number forty!',
          ),
          l(
            'Paketbote',
            'Sie zahlen null Euro. Schönen Tag noch!',
            'You pay nothing. Have a nice day!',
          ),
        ),
        r(
          'Here you are, twelve euros',
          'Okay. Zwölf Euro, bitte.',
          'Okay. ___ Euro, bitte.',
          {
            also: ['Zwölf Euro', 'Hier bitte', 'Zwölf Euro bitte', 'Okay'],
            words: [['zwölf', 'twelve']],
            to: 'paid',
          },
          l('Paketbote', 'Danke! Auf Wiedersehen!', 'Thanks! Goodbye!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'free',
        title: 'Null Euro',
        text: 'Asking again saved you twelve euros. In the parcel: warm socks from home.',
      },
      {
        id: 'paid',
        title: 'Zwölf Euro für Nummer vierzig',
        text: 'Jonas reads the slip. “Vierzig? Du wohnst in vierzehn!” In the parcel: somebody else’s cheese grater.',
      },
    ],
    teaser: 'Next: old photos in the hallway. One of them has a name on the back.',
  },
  {
    ...base,
    id: 'de-a1-story-4',
    number: 4,
    title: 'Das Foto',
    setting: 'Frau Wagner invites you in for a moment. Her hallway is full of family photos.',
    practises: 'Talk about family with mein, dein, sein and ihr',
    icon: 'image-frame',
    after: 'de-a1-u4-haben',
    turns: [
      turn(
        'photo',
        [l('Frau Wagner', 'Sehen Sie? Das ist meine Familie.', 'You see? This is my family.')],
        'A man and two children smile from the first photo. Ask about them.',
        r(
          'Who is that?',
          'Wer ist das?',
          'Wer ___ das?',
          {
            also: ['Und wer ist das', 'Wer ist der Mann', 'Entschuldigung wer ist das'],
            words: [['wer', 'who']],
          },
          l(
            'Frau Wagner',
            'Das ist mein Sohn. Er wohnt in Dresden.',
            'That’s my son. He lives in Dresden.',
          ),
        ),
        r(
          'Is that your son?',
          'Ist das Ihr Sohn?',
          'Ist das ___ Sohn?',
          {
            also: ['Ist das der Sohn', 'Ihr Sohn'],
            words: [['Ihr', 'your (polite)']],
            slip: {
              said: 'Ist das dein Sohn?',
              why: 'Dein goes with du. For Frau Wagner: Ihr Sohn.',
            },
          },
          l('Frau Wagner', 'Genau! Das ist mein Sohn Peter.', 'Exactly! That’s my son Peter.'),
        ),
      ),
      turn(
        'you',
        [
          l(
            'Frau Wagner',
            'Und Sie? Haben Sie Geschwister?',
            'And you? Do you have brothers and sisters?',
          ),
        ],
        'Tell her about you. True or invented, nobody checks.',
        r(
          'Yes, I have …',
          'Ja, ich habe eine Schwester.',
          'Ja, ich habe ___.',
          {
            also: ['Ich habe *', 'Ja ich habe *', 'Ja einen Bruder', 'Ja eine Schwester'],
            words: [
              ['einen Bruder', 'a brother'],
              ['eine Schwester', 'a sister'],
            ],
            slip: {
              said: 'Ja, ich habe ein Bruder.',
              why: 'After haben, der-words take einen: einen Bruder.',
            },
          },
          l('Frau Wagner', 'Wie schön!', 'How lovely!'),
        ),
        r(
          'No, I am an only child',
          'Nein, ich bin Einzelkind.',
          'Nein, ich bin ___.',
          {
            also: ['Ich bin Einzelkind', 'Nein', 'Nein ich habe keine Geschwister', 'Nein keine'],
            words: [['das Einzelkind', 'the only child']],
          },
          l('Frau Wagner', 'Ich nicht. Wir waren vier Kinder!', 'Not me. There were four of us!'),
        ),
      ),
      turn(
        'parents',
        [l('Frau Wagner', 'Und wo wohnen Ihre Eltern?', 'And where do your parents live?')],
        'Where does your family live?',
        r(
          'My parents live in …',
          'Meine Eltern wohnen in Toronto.',
          'Meine Eltern wohnen in ___.',
          {
            also: [
              'Meine Eltern wohnen *',
              'Sie wohnen *',
              'In *',
              'Meine Familie wohnt *',
              'Meine Mutter wohnt *',
            ],
            words: [['wohnen', 'to live']],
            slip: {
              said: 'Mein Eltern wohnen in Toronto.',
              why: 'Eltern is plural, so it is meine Eltern.',
            },
          },
          l('Frau Wagner', 'Oh, das ist nicht hier.', 'Oh, that’s not around here.'),
        ),
        r(
          'Not here',
          'Nicht hier. Und Ihre Familie?',
          'Nicht ___. Und Ihre ___?',
          {
            also: ['Nicht hier', 'Nicht in Leipzig', 'Und Ihre Familie'],
            words: [['Ihre Familie', 'your family (polite)']],
          },
          l('Frau Wagner', 'Meine Tochter wohnt in Hamburg.', 'My daughter lives in Hamburg.'),
        ),
      ),
      turn(
        'old',
        [
          l('Frau Wagner', 'Und das hier ist ein altes Foto.', 'And this is an old photo.'),
          l(
            'Frau Wagner',
            'Ein Mädchen und ein Junge am Bahnhof.',
            'A girl and a boy at the station.',
          ),
        ],
        'Black and white. The girl laughs. On the back someone has written “Leni”.',
        r(
          'Who is Leni?',
          'Wer ist Leni?',
          'Wer ist ___?',
          {
            also: ['Und wer ist Leni', 'Wer ist das Mädchen', 'Ist das Leni'],
            words: [['das Mädchen', 'the girl']],
            to: 'leni',
          },
          l('Frau Wagner', 'Ach … das ist alt. Sehr alt.', 'Oh … that’s old. Very old.'),
          l('Frau Wagner', 'Möchten Sie Kuchen?', 'Would you like some cake?'),
        ),
        r(
          'How old is the boy?',
          'Wie alt ist der Junge?',
          'Wie ___ ist der Junge?',
          {
            also: ['Wie alt ist er', 'Und wie alt ist der Junge', 'Wer ist der Junge'],
            words: [['der Junge', 'the boy']],
            to: 'boy',
          },
          l(
            'Frau Wagner',
            'Da? Zwanzig. Jetzt ist er siebzig.',
            'There? Twenty. Now he’s seventy.',
          ),
          l('Frau Wagner', 'Möchten Sie Kuchen?', 'Would you like some cake?'),
        ),
      ),
    ],
    endings: [
      {
        id: 'leni',
        title: 'Eine Frage zu viel',
        text: 'The cake is excellent. But Frau Wagner has turned one photo to the wall.',
      },
      {
        id: 'boy',
        title: 'Der Junge am Bahnhof',
        text: 'You eat cake and count: seventy minus twenty. Fifty years. And she still knows his age.',
      },
    ],
    teaser: 'Next: Lena takes you to her café. Ordering is your job.',
  },
  {
    ...base,
    id: 'de-a1-story-5',
    number: 5,
    title: 'Zwei Kaffee, bitte',
    setting:
      'A small café on the corner. Lena knows the menu by heart and lets you do the talking.',
    practises: 'Order, change your mind and pay',
    icon: 'coffee-outline',
    after: 'de-a1-u5-einen',
    turns: [
      turn(
        'order',
        [l('Kellnerin', 'Hallo ihr zwei! Was darf es sein?', 'Hello you two! What can I get you?')],
        'You go first. Order something to drink.',
        r(
          'A coffee, please',
          'Ich hätte gern einen Kaffee, bitte.',
          'Ich hätte gern ___ Kaffee, bitte.',
          {
            also: [
              'Ich hätte gern einen Kaffee',
              'Ich möchte einen Kaffee',
              'Ich nehme einen Kaffee',
              'Einen Kaffee bitte',
              'Ich hätte gerne einen Kaffee',
              'Zwei Kaffee bitte',
              'Ein Kaffee bitte',
            ],
            words: [['ich hätte gern', 'I’d like']],
            slip: {
              said: 'Ich hätte gern ein Kaffee.',
              why: 'Der Kaffee becomes einen Kaffee when you order it.',
            },
          },
          l('Kellnerin', 'Gern. Mit Milch und Zucker?', 'Sure. With milk and sugar?'),
        ),
        r(
          'An apple spritzer, please',
          'Ich nehme eine Apfelschorle.',
          'Ich nehme ___ Apfelschorle.',
          {
            also: [
              'Ich hätte gern eine Apfelschorle',
              'Ich möchte eine Apfelschorle',
              'Eine Apfelschorle bitte',
              'Ich hätte gern ein Wasser',
              'Ein Wasser bitte',
              'Einen Tee bitte',
              'Ich hätte gern einen Tee',
            ],
            words: [['die Apfelschorle', 'apple juice with sparkling water']],
          },
          l('Kellnerin', 'Klein oder groß?', 'Small or large?'),
        ),
      ),
      turn(
        'detail',
        [l('Lena', 'Sag einfach: ja, bitte!', 'Just say: yes, please!')],
        'The waitress is waiting for a short answer.',
        r(
          'Yes, please',
          'Ja, bitte.',
          'Ja, ___.',
          {
            also: [
              'Ja gern',
              'Groß bitte',
              'Mit Milch bitte',
              'Klein bitte',
              'Ja',
              'Mit Zucker bitte',
            ],
            words: [['groß / klein', 'large / small']],
          },
          l('Kellnerin', 'Alles klar!', 'All right!'),
        ),
        r(
          'No, thanks',
          'Nein, danke.',
          'Nein, ___.',
          {
            also: ['Nein', 'Ohne Milch bitte', 'Nur schwarz bitte'],
            words: [['nein, danke', 'no, thanks']],
            slip: {
              said: 'Danke.',
              why: 'In Germany a plain Danke here often means “no”. Say Ja, bitte or Nein, danke.',
            },
          },
          l('Kellnerin', 'Alles klar!', 'All right!'),
        ),
      ),
      turn(
        'cake',
        [
          l(
            'Lena',
            'Der Kuchen hier ist super. Was nimmst du?',
            'The cake here is great. What are you having?',
          ),
        ],
        'Apple cake, cheesecake, or be strong?',
        r(
          'A piece of cake',
          'Ich nehme ein Stück Kuchen.',
          'Ich nehme ein ___ Kuchen.',
          {
            also: [
              'Ein Stück Kuchen',
              'Ich möchte ein Stück Kuchen',
              'Ein Stück Apfelkuchen bitte',
              'Ich hätte gern ein Stück Kuchen',
              'Ich nehme einen Kuchen',
            ],
            words: [['das Stück', 'the piece']],
          },
          l('Lena', 'Ich auch! Zwei Stück, bitte!', 'Me too! Two pieces, please!'),
        ),
        r(
          'Nothing, thanks',
          'Nichts, danke. Und du?',
          'Nichts, ___. Und du?',
          {
            also: ['Nichts danke', 'Nein danke', 'Ich nehme nichts', 'Nur den Kaffee'],
            words: [['nichts', 'nothing']],
          },
          l(
            'Lena',
            'Ich nehme ein Stück. Zwei Gabeln, bitte!',
            'I’ll have a piece. Two forks, please!',
          ),
        ),
      ),
      turn(
        'wrong',
        [l('Kellnerin', 'So, einmal Tee und ein Brötchen.', 'Right, one tea and a bread roll.')],
        'That is not what you ordered at all.',
        r(
          'Excuse me, that is not mine',
          'Entschuldigung, das ist nicht richtig.',
          'Entschuldigung, das ist ___.',
          {
            also: [
              'Das ist nicht richtig',
              'Entschuldigung das ist falsch',
              'Das ist falsch',
              'Entschuldigung',
            ],
            words: [['richtig / falsch', 'right / wrong']],
          },
          l(
            'Kellnerin',
            'Oh, stimmt! Das ist für Tisch zwei. Sorry!',
            'Oh, right! That’s for table two. Sorry!',
          ),
        ),
        r(
          'Just take it with a smile',
          'Ach, egal. Danke!',
          'Ach, ___. Danke!',
          {
            also: ['Danke', 'Kein Problem', 'Okay danke', 'Egal', 'Alles gut'],
            words: [['egal', 'never mind']],
          },
          l(
            'Lena',
            'Nein, nein! Entschuldigung? Das ist nicht für uns!',
            'No, no! Excuse me? That’s not for us!',
          ),
        ),
      ),
      turn(
        'pay',
        [l('Kellnerin', 'Zusammen oder getrennt?', 'Together or separately?')],
        'The bill is €11.80. How do you want to pay?',
        r(
          'Together: it is on you',
          'Zusammen, bitte.',
          '___, bitte.',
          {
            also: ['Zusammen', 'Alles zusammen', 'Wir zahlen zusammen', 'Ich zahle zusammen'],
            words: [['zusammen', 'together']],
            to: 'together',
          },
          l('Lena', 'Oh, danke! Das ist lieb.', 'Oh, thank you! That’s sweet.'),
        ),
        r(
          'Separately, and by card',
          'Getrennt, bitte. Mit Karte.',
          '___, bitte. Mit ___.',
          {
            also: [
              'Getrennt bitte',
              'Getrennt',
              'Getrennt kann ich mit Karte zahlen',
              'Kann ich mit Karte zahlen',
            ],
            words: [['getrennt', 'separately']],
            to: 'separate',
          },
          l('Kellnerin', 'Oh, leider nur bar!', 'Oh, cash only, I’m afraid!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'together',
        title: 'Stimmt so!',
        text: 'You pay thirteen euros and say “Stimmt so”. The waitress beams. So does Lena.',
      },
      {
        id: 'separate',
        title: 'Nur bar',
        text: 'You have no cash. Lena pays, and writes something on a napkin: “4,20 € von dir. Bis Montag!”',
      },
    ],
    teaser: 'Next: the fridge is empty and Jonas has written the shopping list. Mostly crisps.',
  },
  {
    ...base,
    id: 'de-a1-story-6',
    number: 6,
    title: 'Keine Milch mehr',
    setting: 'Supermarket, Saturday, five minutes to eight. Everything is closed tomorrow.',
    practises: 'Shop for food, say how much, and use kein',
    icon: 'cart-outline',
    after: 'de-a1-u6-kein',
    turns: [
      turn(
        'list',
        [l('Jonas', 'Okay, was brauchen wir?', 'Okay, what do we need?')],
        'The fridge at home: one onion and a light. What do you need?',
        r(
          'We have no milk left',
          'Wir haben keine Milch mehr.',
          'Wir haben ___ Milch mehr.',
          {
            also: ['Wir haben keine Milch', 'Wir brauchen Milch', 'Keine Milch mehr', 'Milch'],
            words: [['keine … mehr', 'no … left']],
            slip: {
              said: 'Wir haben nicht Milch.',
              why: 'Before a noun, “no” is kein: keine Milch.',
            },
          },
          l('Jonas', 'Stimmt. Und keine Chips mehr!', 'Right. And no crisps left either!'),
        ),
        r(
          'We need bread and cheese',
          'Wir brauchen Brot und Käse.',
          'Wir ___ Brot und ___.',
          {
            also: ['Brot und Käse', 'Wir brauchen *', 'Wir kaufen Brot und Käse'],
            words: [
              ['brauchen', 'to need'],
              ['der Käse', 'the cheese'],
            ],
          },
          l('Jonas', 'Und Chips. Chips brauchen wir auch.', 'And crisps. We need crisps too.'),
        ),
      ),
      turn(
        'where',
        [l('Jonas', 'Hm. Wo sind die Eier?', 'Hm. Where are the eggs?')],
        'A shop assistant walks past. Ask her.',
        r(
          'Excuse me, where do I find the eggs?',
          'Entschuldigung, wo finde ich die Eier?',
          'Entschuldigung, wo ___ ich die Eier?',
          {
            also: ['Wo finde ich die Eier', 'Entschuldigung wo sind die Eier', 'Wo sind die Eier'],
            words: [['wo finde ich', 'where do I find']],
          },
          l('Mitarbeiterin', 'Da links, bei der Milch.', 'Over there on the left, by the milk.'),
        ),
        r(
          'Do you have any eggs left?',
          'Haben Sie noch Eier?',
          'Haben Sie ___ Eier?',
          {
            also: ['Haben Sie Eier', 'Entschuldigung haben Sie noch Eier', 'Gibt es noch Eier'],
            words: [['noch', 'still, any left']],
          },
          l(
            'Mitarbeiterin',
            'Ja, da links. Aber nur noch eine Packung!',
            'Yes, over there on the left. But only one box left!',
          ),
        ),
      ),
      turn(
        'much',
        [l('Verkäufer', 'Guten Abend! Was darf’s sein?', 'Good evening! What would you like?')],
        'At the cheese counter. Say what and how much.',
        r(
          '200 grams of cheese',
          'Zweihundert Gramm Käse, bitte.',
          '___ Gramm Käse, bitte.',
          {
            also: [
              'Ich hätte gern zweihundert Gramm Käse',
              'Zweihundert Gramm Käse',
              'Ich möchte zweihundert Gramm Käse',
              '* Gramm Käse',
            ],
            words: [['zweihundert Gramm', '200 grams']],
          },
          l('Verkäufer', 'Darf’s ein bisschen mehr sein?', 'Is a little more okay?'),
        ),
        r(
          'Ask what the cheese costs',
          'Was kostet der Käse?',
          'Was ___ der Käse?',
          {
            also: ['Wie viel kostet der Käse', 'Was kostet das', 'Ist der Käse teuer'],
            words: [['kosten', 'to cost']],
          },
          l(
            'Verkäufer',
            'Hundert Gramm zwei Euro. Heute im Angebot!',
            'Two euros for 100 grams. On offer today!',
          ),
        ),
      ),
      turn(
        'offer',
        [l('Verkäufer', 'Probieren Sie mal! Und?', 'Try some! Well?')],
        'He holds out a piece on a knife. It smells like Jonas’s shoes.',
        r(
          'Good! I will take it',
          'Gut! Den nehme ich.',
          'Gut! Den ___ ich.',
          {
            also: [
              'Gut',
              'Sehr gut',
              'Ich nehme den Käse',
              'Lecker',
              'Das ist gut',
              'Ich nehme das',
            ],
            words: [['ich nehme', 'I’ll take']],
          },
          l('Verkäufer', 'Sehr gut! Sonst noch etwas?', 'Very good! Anything else?'),
        ),
        r(
          'No thanks, not today',
          'Nein, danke. Heute nicht.',
          'Nein, danke. Heute ___.',
          {
            also: ['Nein danke', 'Heute nicht', 'Nein danke das war’s'],
            words: [['nicht', 'not']],
            slip: {
              said: 'Nein, danke. Heute kein.',
              why: 'Kein needs a noun after it. On its own: heute nicht.',
            },
          },
          l('Verkäufer', 'Kein Problem! Schönen Abend!', 'No problem! Have a nice evening!'),
        ),
      ),
      turn(
        'till',
        [
          l('Kassiererin', 'Siebzehn dreißig. Tüte?', 'Seventeen thirty. Bag?'),
          l('Jonas', 'Oh nein. Mein Geld ist zu Hause.', 'Oh no. My money is at home.'),
        ],
        'Behind you: eleven people. In your pocket: a card.',
        r(
          'By card please, no bag',
          'Mit Karte, bitte. Keine Tüte.',
          'Mit ___, bitte. ___ Tüte.',
          {
            also: [
              'Mit Karte bitte',
              'Mit Karte',
              'Kann ich mit Karte zahlen',
              'Keine Tüte mit Karte bitte',
            ],
            words: [['die Tüte', 'the bag']],
            to: 'card',
          },
          l('Kassiererin', 'Gern. Schönen Sonntag!', 'Sure. Have a nice Sunday!'),
        ),
        r(
          'Yes, a bag, and no crisps',
          'Ja, bitte. Und keine Chips!',
          'Ja, bitte. Und ___ Chips!',
          {
            also: [
              'Keine Chips',
              'Eine Tüte bitte und keine Chips',
              'Ohne Chips bitte',
              'Ja eine Tüte bitte',
            ],
            words: [['keine Chips', 'no crisps']],
            to: 'chips',
          },
          l('Jonas', 'Was? Nein! Nicht die Chips!', 'What? No! Not the crisps!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'card',
        title: 'Sonntag gerettet',
        text: 'Milk, eggs, bread, cheese and four bags of crisps. In Germany, shops stay shut on Sundays. You are ready.',
      },
      {
        id: 'chips',
        title: 'Jonas ist traurig',
        text: 'Jonas says nothing all the way home. At the door he finds one bag of crisps in your coat. You are friends again.',
      },
    ],
    teaser: 'Next: your room, an old wardrobe, and something behind it.',
  },
  {
    ...base,
    id: 'de-a1-story-7',
    number: 7,
    title: 'Hinter dem Schrank',
    setting: 'Your room at last. The bed is good, the lamp is ugly, and the wardrobe is enormous.',
    practises: 'Describe a room and say what things are like',
    icon: 'wardrobe-outline',
    after: 'de-a1-u7-adjectives',
    turns: [
      turn(
        'room',
        [l('Lena', 'Na, wie ist dein Zimmer?', 'So, how’s your room?')],
        'It is small and bright. Tell her.',
        r(
          'Small but cosy',
          'Es ist klein, aber gemütlich.',
          'Es ist ___, aber ___.',
          {
            also: [
              'Klein aber gemütlich',
              'Das Zimmer ist klein aber gemütlich',
              'Es ist *',
              'Das Zimmer ist *',
              'Mein Zimmer ist *',
            ],
            words: [['gemütlich', 'cosy']],
            slip: {
              said: 'Er ist klein, aber gemütlich.',
              why: 'Das Zimmer is es, not er.',
            },
          },
          l('Lena', 'Ja, oder? Und so hell!', 'Isn’t it? And so bright!'),
        ),
        r(
          'Nice, but the wardrobe is too big',
          'Schön! Aber der Schrank ist zu groß.',
          'Schön! Aber der Schrank ist ___.',
          {
            also: [
              'Der Schrank ist zu groß',
              'Schön aber der Schrank ist groß',
              'Der Schrank ist sehr groß',
            ],
            words: [['der Schrank', 'the wardrobe']],
          },
          l('Lena', 'Haha! Ja, der ist riesig.', 'Haha! Yes, it’s gigantic.'),
        ),
      ),
      turn(
        'move',
        [l('Jonas', 'Der Schrank ist alt. Kommt der weg?', 'That wardrobe is old. Is it going?')],
        'Keep it, or move it to the window?',
        r(
          'It is old but beautiful',
          'Nein! Er ist alt, aber schön.',
          'Nein! ___ ist alt, aber schön.',
          {
            also: [
              'Er ist alt aber schön',
              'Nein er ist schön',
              'Nein der ist schön',
              'Der Schrank ist alt aber schön',
            ],
            words: [['alt', 'old']],
            slip: {
              said: 'Nein! Es ist alt, aber schön.',
              why: 'Der Schrank is er. Things follow der, die, das too.',
            },
          },
          l(
            'Jonas',
            'Okay. Aber ein bisschen nach links, ja?',
            'Okay. But a bit to the left, yes?',
          ),
        ),
        r(
          'To the right please, to the window',
          'Nach rechts, bitte. Zum Fenster.',
          'Nach ___, bitte. Zum ___.',
          {
            also: ['Nach rechts', 'Zum Fenster', 'Nach rechts bitte', 'Rechts am Fenster'],
            words: [
              ['rechts', 'right'],
              ['das Fenster', 'the window'],
            ],
          },
          l(
            'Jonas',
            'Uff. Ist der schwer! Eins, zwei, drei …',
            'Phew. It’s heavy! One, two, three …',
          ),
        ),
      ),
      turn(
        'find',
        [l('Lena', 'Moment. Was ist das?', 'Wait. What’s that?')],
        'Something falls to the floor behind the wardrobe. It is flat and blue.',
        r(
          'A letter!',
          'Das ist ein Brief!',
          'Das ist ein ___!',
          {
            also: ['Ein Brief', 'Es ist ein Brief', 'Das ist ein alter Brief', 'Ein blauer Brief'],
            words: [['der Brief', 'the letter']],
          },
          l('Lena', 'Ein Brief? Der ist ja noch zu!', 'A letter? It’s still sealed!'),
        ),
        r(
          'I do not know',
          'Ich weiß nicht. Ist das alt?',
          'Ich ___ nicht. Ist das ___?',
          {
            also: ['Ich weiß nicht', 'Keine Ahnung', 'Ist das alt', 'Ich weiß es nicht'],
            words: [['ich weiß nicht', 'I don’t know']],
          },
          l('Lena', 'Sehr alt. Das ist ein Brief!', 'Very old. It’s a letter!'),
        ),
      ),
      turn(
        'name',
        [l('Jonas', 'Da ist ein Name. Le… Leni?', 'There’s a name. Le… Leni?')],
        'Leni. You have seen that name before: on the back of a photo.',
        r(
          'I know that name!',
          'Ich kenne den Namen!',
          'Ich ___ den Namen!',
          {
            also: [
              'Leni ich kenne den Namen',
              'Den Namen kenne ich',
              'Ich kenne Leni',
              'Ich kenne das',
            ],
            words: [
              ['kennen', 'to know (a person or thing)'],
              ['der Name', 'the name'],
            ],
          },
          l('Lena', 'Echt? Woher?', 'Really? Where from?'),
        ),
        r(
          'Who lived here before?',
          'Wer war hier früher?',
          'Wer war hier ___?',
          {
            also: [
              'Wer war früher hier',
              'Wer hat hier gewohnt',
              'Wer ist Leni',
              'Wohnt Leni hier',
            ],
            words: [['früher', 'in the past']],
          },
          l(
            'Jonas',
            'Keine Ahnung. Das Haus ist hundert Jahre alt.',
            'No idea. The building is a hundred years old.',
          ),
        ),
      ),
      turn(
        'open',
        [l('Lena', 'Und jetzt? Machen wir ihn auf?', 'What now? Do we open it?')],
        'Three heads over one blue letter. You found it, so you decide.',
        r(
          'No, that is private',
          'Nein, das ist privat.',
          'Nein, das ist ___.',
          {
            also: [
              'Nein',
              'Das ist privat',
              'Nein das ist nicht unser Brief',
              'Nein der ist für Leni',
              'Lieber nicht',
            ],
            words: [['privat', 'private']],
            to: 'closed',
          },
          l('Jonas', 'Hm. Stimmt. Dann suchen wir Leni!', 'Hm. True. Then we’ll look for Leni!'),
        ),
        r(
          'Yes, but carefully',
          'Ja, aber langsam!',
          'Ja, aber ___!',
          {
            also: ['Ja', 'Ja bitte', 'Okay aber langsam', 'Langsam bitte', 'Ja okay'],
            words: [['langsam', 'slowly']],
            to: 'peek',
          },
          l(
            'Lena',
            'Da ist nur ein Satz: „Ich warte am Bahnhof. Dein Emil.“',
            'There’s just one sentence: “I’ll wait at the station. Yours, Emil.”',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'closed',
        title: 'Der Brief bleibt zu',
        text: 'The blue letter goes on your desk. All night long you see the name in the dark: Leni.',
      },
      {
        id: 'peek',
        title: 'Dein Emil',
        text: 'One sentence. Somebody waited at a station, and somebody never knew. You put the letter back with great care.',
      },
    ],
    teaser:
      'Next: half past seven? Or half past eight? In Germany, half an hour can cost you a friend.',
  },
  {
    ...base,
    id: 'de-a1-story-8',
    number: 8,
    title: 'Halb acht',
    setting: 'Thursday. Karim cooks tonight, and his food waits for nobody.',
    practises: 'Tell the time and talk about your day',
    icon: 'clock-outline',
    after: 'de-a1-u8-routine',
    turns: [
      turn(
        'call',
        [
          l(
            'Karim',
            'Hallo! Hier ist Karim. Kommst du heute Abend?',
            'Hello! It’s Karim. Are you coming this evening?',
          ),
          l('Karim', 'Wir essen um halb acht.', 'We’re eating at half past seven.'),
        ],
        'You heard “halb acht”. Check the time or say yes.',
        r(
          'Half past seven, right?',
          'Halb acht? Also sieben Uhr dreißig?',
          'Halb acht? Also ___ Uhr dreißig?',
          {
            also: [
              'Sieben Uhr dreißig',
              'Um sieben Uhr dreißig',
              'Halb acht ist sieben Uhr dreißig',
              'Also um sieben Uhr dreißig',
            ],
            words: [['halb acht', 'half past seven']],
            slip: {
              said: 'Acht Uhr dreißig?',
              why: 'Halb acht is half an hour before eight: 7:30.',
            },
          },
          l('Karim', 'Genau. Sieben Uhr dreißig!', 'Exactly. Seven thirty!'),
        ),
        r(
          'I would love to come!',
          'Ja, ich komme gern!',
          'Ja, ich ___ gern!',
          {
            also: ['Ich komme gern', 'Ja gern', 'Ja ich komme', 'Gern', 'Danke für die Einladung'],
            words: [['gern', 'gladly']],
          },
          l(
            'Karim',
            'Super. Sieben Uhr dreißig, ja? Nicht acht Uhr dreißig!',
            'Great. Seven thirty, yes? Not eight thirty!',
          ),
        ),
      ),
      turn(
        'day',
        [l('Karim', 'Und, wie ist dein Tag?', 'And how’s your day?')],
        'Tell him one thing you do today.',
        r(
          'I work until five',
          'Ich arbeite bis fünf.',
          'Ich arbeite bis ___.',
          {
            also: [
              'Ich arbeite bis *',
              'Ich arbeite heute bis *',
              'Ich lerne bis *',
              'Ich arbeite heute',
            ],
            words: [['bis', 'until']],
          },
          l('Karim', 'Gut, dann hast du Zeit.', 'Good, then you’ve got time.'),
        ),
        r(
          'I got up at six!',
          'Ich bin müde. Ich stehe immer um sechs auf.',
          'Ich bin müde. Ich ___ immer um sechs ___.',
          {
            also: ['Ich stehe um * auf', 'Ich stehe immer um * auf', 'Ich bin müde', 'Müde'],
            words: [['aufstehen', 'to get up']],
            slip: {
              said: 'Ich aufstehe immer um sechs.',
              why: 'Aufstehen splits: ich stehe … auf.',
            },
          },
          l(
            'Karim',
            'Um sechs? Oh je! Dann gibt es Kaffee.',
            'At six? Oh dear! There’ll be coffee, then.',
          ),
        ),
      ),
      turn(
        'bring',
        [
          l(
            'Karim',
            'Kannst du etwas einkaufen? Wir haben kein Brot.',
            'Can you buy something? We have no bread.',
          ),
        ],
        'You pass the supermarket anyway.',
        r(
          'Yes, I will buy bread',
          'Ja, ich kaufe Brot ein.',
          'Ja, ich ___ Brot ___.',
          {
            also: [
              'Ich kaufe Brot',
              'Ja klar',
              'Ich kaufe Brot ein',
              'Ja ich kaufe das Brot',
              'Kein Problem',
            ],
            words: [['einkaufen', 'to shop']],
          },
          l('Karim', 'Danke! Du bist der Beste!', 'Thanks! You’re the best!'),
        ),
        r(
          'When does the shop close?',
          'Wann macht der Supermarkt zu?',
          'Wann ___ der Supermarkt zu?',
          {
            also: [
              'Bis wann ist der Supermarkt geöffnet',
              'Wann schließt der Supermarkt',
              'Ist der Supermarkt noch auf',
            ],
            words: [['zumachen', 'to close']],
          },
          l('Karim', 'Um acht. Kein Stress!', 'At eight. No stress!'),
        ),
      ),
      turn(
        'late',
        [
          l('Jonas', 'Du? Es ist zwanzig nach sieben.', 'Hey, you? It’s twenty past seven.'),
          l('Jonas', 'Wann fängt das Essen an?', 'When does dinner start?'),
        ],
        'You are on the sofa. The cat is on you. The bread is still in the shop.',
        r(
          'At half past seven!',
          'Um halb acht!',
          'Um halb ___!',
          {
            also: [
              'Halb acht',
              'Um sieben Uhr dreißig',
              'Oh nein um halb acht',
              'Es fängt um halb acht an',
              'In zehn Minuten',
            ],
            words: [['um', 'at (a time)']],
            slip: {
              said: 'Am halb acht!',
              why: 'Times take um: um halb acht. Days take am.',
            },
          },
          l('Jonas', 'In zehn Minuten? Los, los!', 'In ten minutes? Go, go!'),
        ),
        r(
          'Sorry, what time is it?',
          'Wie bitte? Wie spät ist es?',
          'Wie bitte? Wie ___ ist es?',
          {
            also: ['Wie spät ist es', 'Wie viel Uhr ist es', 'Was wie spät ist es'],
            words: [['wie spät', 'what time']],
          },
          l('Jonas', 'Sieben Uhr zwanzig! Los!', 'Seven twenty! Go!'),
        ),
      ),
      turn(
        'arrive',
        [
          l(
            'Karim',
            'Da bist du ja! Es ist zwanzig vor acht.',
            'There you are! It’s twenty to eight.',
          ),
        ],
        'Ten minutes late, no breath left. What do you say?',
        r(
          'Sorry! Here is the bread',
          'Entschuldigung! Hier ist das Brot.',
          'Entschuldigung! Hier ist ___.',
          {
            also: [
              'Entschuldigung',
              'Sorry hier ist das Brot',
              'Hier ist das Brot',
              'Entschuldigung ich bin spät',
            ],
            words: [['Entschuldigung!', 'Sorry!']],
            to: 'bread',
          },
          l('Karim', 'Und das ist noch warm! Alles gut.', 'And it’s still warm! All good.'),
        ),
        r(
          'Blame the cat',
          'Sorry! Krümel schläft auf mir.',
          'Sorry! Krümel ___ auf mir.',
          {
            also: ['Krümel', 'Die Katze schläft', 'Sorry die Katze', 'Krümel schläft'],
            words: [['schlafen', 'to sleep']],
            to: 'cat',
          },
          l(
            'Karim',
            'Haha! Eine Katze ist wichtig. Komm rein!',
            'Haha! A cat is important. Come in!',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'bread',
        title: 'Warmes Brot',
        text: 'Nobody talks about the ten minutes. At dessert you tell Karim about the letter. He goes very quiet.',
      },
      {
        id: 'cat',
        title: 'Die beste Ausrede',
        text: 'The whole table laughs. From today on, whoever is late says: “Krümel schläft auf mir.”',
      },
    ],
    teaser: 'Next: Karim has a plan for Saturday. Do you want the same thing?',
  },
  {
    ...base,
    id: 'de-a1-story-9',
    number: 9,
    title: 'Fußball oder Film?',
    setting: 'Karim calls. It is Friday evening, and Saturday is still empty.',
    practises: 'Say what you like better, and make a plan',
    icon: 'ticket-outline',
    after: 'de-a1-u9-lieber',
    turns: [
      turn(
        'ask',
        [l('Karim', 'Was machst du gern am Wochenende?', 'What do you like doing at the weekend?')],
        'Tell him what you really like doing.',
        r(
          'Say what you like doing',
          'Ich koche gern und höre Musik.',
          'Ich ___ gern und ___.',
          {
            also: [
              'Ich * gern',
              'Ich mag *',
              'Ich * gern und *',
              'Ich spiele gern *',
              'Ich höre gern *',
              'Ich gehe gern *',
            ],
            words: [['gern', 'with a verb: to like doing']],
            slip: {
              said: 'Ich gern koche und höre Musik.',
              why: 'The verb comes second, and gern comes after it: Ich koche gern.',
            },
          },
          l('Karim', 'Schön! Und Sport?', 'Nice! And sport?'),
        ),
        r(
          'Sleep!',
          'Ich schlafe gern!',
          'Ich ___ gern!',
          {
            also: ['Schlafen', 'Am liebsten schlafe ich', 'Ich schlafe am liebsten'],
            words: [['schlafen', 'to sleep']],
          },
          l('Karim', 'Haha, ich auch! Aber morgen nicht.', 'Haha, me too! But not tomorrow.'),
        ),
      ),
      turn(
        'choice',
        [
          l(
            'Karim',
            'Ich habe zwei Ideen: Fußball im Park oder Kino.',
            'I have two ideas: football in the park or the cinema.',
          ),
          l('Karim', 'Was möchtest du lieber?', 'Which would you rather do?'),
        ],
        'Your choice decides the whole Saturday.',
        r(
          'Rather football',
          'Ich spiele lieber Fußball.',
          'Ich spiele ___ Fußball.',
          {
            also: [
              'Lieber Fußball',
              'Fußball',
              'Ich möchte lieber Fußball spielen',
              'Fußball bitte',
            ],
            words: [['lieber', 'rather, prefer']],
            to: 'football',
          },
          l('Karim', 'Ja! Um drei im Park?', 'Yes! At three in the park?'),
        ),
        r(
          'Rather the cinema',
          'Ich gehe lieber ins Kino.',
          'Ich gehe ___ ins Kino.',
          {
            also: ['Lieber Kino', 'Kino', 'Ich möchte lieber ins Kino gehen', 'Ins Kino'],
            words: [['ins Kino gehen', 'to go to the cinema']],
            slip: {
              said: 'Ich gehe gern ins Kino als Fußball.',
              why: 'To choose one of two, use lieber: Ich gehe lieber ins Kino.',
            },
            to: 'cinema',
          },
          l('Karim', 'Okay! Magst du Krimis?', 'Okay! Do you like crime films?'),
        ),
      ),
      turn(
        'football',
        [l('Karim', 'Wer kommt noch mit?', 'Who else is coming?')],
        'You need more players. Who could come?',
        r(
          'Jonas plays well',
          'Jonas spielt gut. Ich frage ihn.',
          'Jonas ___ gut. Ich frage ihn.',
          {
            also: [
              'Jonas',
              'Jonas kommt mit',
              'Jonas und Lena',
              'Jonas spielt gut',
              'Ich frage Jonas',
            ],
            words: [['ich frage ihn', 'I’ll ask him']],
          },
          l('Karim', 'Super! Und Lena auch!', 'Great! And Lena too!'),
        ),
        r(
          'Nobody: just us two',
          'Nur wir zwei!',
          'Nur ___ zwei!',
          {
            also: ['Nur wir', 'Nur du und ich', 'Wir zwei', 'Keine Ahnung'],
            words: [['nur', 'only']],
          },
          l('Karim', 'Zu zweit? Dann bin ich das Tor.', 'Just two? Then I’ll be the goal.'),
        ),
      ),
      turn(
        'meet',
        [l('Karim', 'Also, bis morgen um drei?', 'So, see you tomorrow at three?')],
        'Agree, or find a better time.',
        r(
          'That works. Agreed!',
          'Das passt. Abgemacht!',
          'Das ___. Abgemacht!',
          {
            also: ['Das passt', 'Abgemacht', 'Ja bis morgen', 'Okay bis morgen', 'Bis morgen'],
            words: [['Abgemacht!', 'Deal!']],
            to: 'park',
          },
          l('Karim', 'Abgemacht! Und kein Krümel, ja?', 'Deal! And no Krümel, okay?'),
        ),
        r(
          'How about four?',
          'Wie wär’s mit vier Uhr?',
          'Wie wär’s mit ___?',
          {
            also: [
              'Um vier',
              'Lieber um vier',
              'Um vier Uhr passt es besser',
              'Wie wäre es mit vier Uhr',
              'Wie wär’s mit *',
            ],
            words: [['wie wär’s mit', 'how about']],
            to: 'park',
          },
          l('Karim', 'Vier passt auch. Bis morgen!', 'Four works too. See you tomorrow!'),
        ),
      ),
      turn(
        'cinema',
        [
          l(
            'Karim',
            'Der Film heißt „Der Brief“. Ein alter Krimi!',
            'The film is called “The Letter”. An old crime film!',
          ),
        ],
        'A film called “The Letter”. Of course it is.',
        r(
          'Yes, I like crime films',
          'Ja, ich mag Krimis!',
          'Ja, ich ___ Krimis!',
          {
            also: ['Ich mag Krimis', 'Ja', 'Ja gern', 'Klar', 'Cool'],
            words: [['ich mag', 'I like']],
          },
          l(
            'Karim',
            'Sehr gut! Der Film fängt um acht an.',
            'Very good! The film starts at eight.',
          ),
        ),
        r(
          'No horror, please',
          'Aber bitte kein Horrorfilm!',
          'Aber bitte ___ Horrorfilm!',
          {
            also: ['Kein Horrorfilm', 'Ich mag keine Horrorfilme', 'Ist das ein Horrorfilm'],
            words: [['kein Horrorfilm', 'no horror film']],
          },
          l(
            'Karim',
            'Nein, nein. Ein Brief, ein Mann, ein Bahnhof.',
            'No, no. A letter, a man, a station.',
          ),
        ),
      ),
      turn(
        'tell',
        [l('Karim', 'Warum bist du so still?', 'Why are you so quiet?')],
        'A letter, a man, a station. You think of the blue envelope.',
        r(
          'We have a letter too',
          'Wir haben auch einen Brief!',
          'Wir haben auch ___ Brief!',
          {
            also: [
              'Ich habe auch einen Brief',
              'Ich habe einen Brief',
              'Wir haben einen Brief',
              'Bei uns ist auch ein Brief',
            ],
            words: [['auch', 'also']],
            to: 'mystery',
          },
          l('Karim', 'Was? Erzähl! Alles!', 'What? Tell me! Everything!'),
        ),
        r(
          'Nothing. See you tomorrow!',
          'Ach, nichts. Bis morgen!',
          'Ach, ___. Bis morgen!',
          {
            also: ['Nichts', 'Bis morgen', 'Ich bin müde', 'Alles gut bis morgen'],
            words: [['nichts', 'nothing']],
            to: 'mystery',
          },
          l(
            'Karim',
            'Hm. Bis morgen. Ich frage noch mal!',
            'Hm. See you tomorrow. I’ll ask again!',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'park',
        title: 'Drei zu drei',
        text: 'You lose, everybody is happy, and Jonas needs ice for his knee. Karim has an idea about the letter: there must be a date on it.',
      },
      {
        id: 'mystery',
        title: 'Der Film im Kopf',
        text: 'You see the film, but you think about the letter. On the way home Karim says: “Das Datum! Was ist das Datum?”',
      },
    ],
    teaser: 'Next: there is a date on the letter. The third of May.',
  },
  {
    ...base,
    id: 'de-a1-story-10',
    number: 10,
    title: 'Der dritte Mai',
    setting: 'You look at the postmark under the lamp. A day, a month, and a town by the sea.',
    practises: 'Say dates and arrange an appointment',
    icon: 'calendar-search',
    after: 'de-a1-u10-dates',
    turns: [
      turn(
        'date',
        [
          l('Lena', 'Zeig mal! Was steht da?', 'Show me! What does it say?'),
          l('Lena', 'Der Wievielte?', 'What date?'),
        ],
        'You read: 3. Mai. Say the date.',
        r(
          'The third of May',
          'Der dritte Mai.',
          'Der ___ Mai.',
          {
            also: [
              'Dritter Mai',
              'Am dritten Mai',
              'Es ist der dritte Mai',
              'Das ist der dritte Mai',
            ],
            words: [['der dritte', 'the third']],
            slip: {
              said: 'Der drei Mai.',
              why: 'Dates use der erste, der zweite, der dritte: der dritte Mai.',
            },
          },
          l('Lena', 'Der dritte Mai! Und das Jahr?', 'The third of May! And the year?'),
        ),
        r(
          'May. The third, I think',
          'Im Mai. Ich glaube, am dritten.',
          'Im ___. Ich glaube, am ___.',
          {
            also: ['Im Mai', 'Im Mai am dritten', 'Ich glaube am dritten Mai'],
            words: [['ich glaube', 'I think']],
          },
          l('Lena', 'Am dritten Mai. Und das Jahr?', 'On the third of May. And the year?'),
        ),
      ),
      turn(
        'town',
        [
          l(
            'Lena',
            'Ich sehe es nicht. Aber hier: Stralsund!',
            'I can’t see it. But here: Stralsund!',
          ),
        ],
        'You have never heard of Stralsund.',
        r(
          'Where is that?',
          'Wo ist das?',
          'Wo ___ das?',
          {
            also: ['Wo ist Stralsund', 'Wo liegt das', 'Ist das weit', 'Stralsund wo ist das'],
            words: [['wo', 'where']],
          },
          l(
            'Lena',
            'An der Ostsee! Fünf Stunden mit dem Zug.',
            'On the Baltic Sea! Five hours by train.',
          ),
        ),
        r(
          'Can you spell it?',
          'Wie schreibt man das?',
          'Wie ___ man das?',
          {
            also: ['Kannst du das buchstabieren', 'Stralsund wie schreibt man das', 'Wie bitte'],
            words: [['schreiben', 'to write']],
          },
          l(
            'Lena',
            'S, T, R, A, L … Eine Stadt an der Ostsee.',
            'S, T, R, A, L … A town on the Baltic Sea.',
          ),
        ),
      ),
      turn(
        'expert',
        [
          l(
            'Lena',
            'Das Stadtarchiv hilft bestimmt. Ruf doch an!',
            'The city archive can surely help. Give them a call!',
          ),
          l('Rezeption', 'Stadtarchiv Leipzig, guten Tag!', 'Leipzig city archive, good morning!'),
        ],
        'Lena has already dialled. Speak!',
        r(
          'I would like an appointment',
          'Guten Tag! Ich hätte gern einen Termin.',
          'Guten Tag! Ich hätte gern ___ Termin.',
          {
            also: [
              'Ich hätte gern einen Termin',
              'Ich möchte einen Termin',
              'Ich brauche einen Termin',
              'Einen Termin bitte',
            ],
            words: [['der Termin', 'the appointment']],
            slip: {
              said: 'Ich hätte gern eine Termin.',
              why: 'Der Termin, so einen Termin.',
            },
          },
          l(
            'Rezeption',
            'Gern. Geht es am Donnerstag um zehn?',
            'Sure. Does Thursday at ten work?',
          ),
        ),
        r(
          'I have a question about an old letter',
          'Ich habe eine Frage. Es ist ein alter Brief.',
          'Ich habe eine ___. Es ist ein alter ___.',
          {
            also: [
              'Ich habe eine Frage',
              'Ich habe einen alten Brief',
              'Ich habe einen Brief',
              'Guten Tag ich habe eine Frage',
            ],
            words: [['die Frage', 'the question']],
          },
          l(
            'Rezeption',
            'Oh, spannend! Geht es am Donnerstag um zehn?',
            'Oh, exciting! Does Thursday at ten work?',
          ),
        ),
      ),
      turn(
        'when',
        [l('Rezeption', 'Donnerstag, der zwölfte?', 'Thursday the twelfth?')],
        'Thursday at ten you have your German class.',
        r(
          'Thursday does not work. Friday?',
          'Donnerstag geht leider nicht. Geht es am Freitag?',
          'Donnerstag geht ___ nicht. Geht es am ___?',
          {
            also: [
              'Geht es am Freitag',
              'Donnerstag geht nicht',
              'Leider nicht geht es am Freitag',
              'Ich kann am Donnerstag nicht',
              'Am Freitag',
            ],
            words: [['leider', 'unfortunately']],
            to: 'fri',
          },
          l(
            'Rezeption',
            'Am Freitag, dem dreizehnten? Um elf?',
            'On Friday the thirteenth? At eleven?',
          ),
        ),
        r(
          'Yes, that works',
          'Ja, das passt. Vielen Dank!',
          'Ja, das ___. Vielen Dank!',
          {
            also: ['Ja das passt', 'Das passt', 'Ja das geht', 'Ja danke', 'Okay danke'],
            words: [['das passt', 'that suits me']],
            to: 'class',
          },
          l('Rezeption', 'Schön, dann bis Donnerstag!', 'Lovely, see you on Thursday then!'),
        ),
      ),
      turn(
        'fri',
        [l('Lena', 'Freitag, der dreizehnte? Oh nein!', 'Friday the thirteenth? Oh no!')],
        'Some people stay in bed on that day. You?',
        r(
          'That suits me. Until Friday!',
          'Das passt. Bis Freitag!',
          'Das passt. Bis ___!',
          {
            also: ['Ja das passt', 'Bis Freitag', 'Egal das passt', 'Um elf passt', 'Ja gern'],
            words: [['bis Freitag', 'see you on Friday']],
            to: 'thirteen',
          },
          l(
            'Rezeption',
            'Bis Freitag! Und bringen Sie den Brief mit.',
            'See you on Friday! And bring the letter with you.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'thirteen',
        title: 'Freitag, der dreizehnte',
        text: 'The archivist finds one thing: next to the stamp there is a street name. Rosenstraße, Leipzig.',
      },
      {
        id: 'class',
        title: 'Entschuldigung, Frau Schulz',
        text: 'You miss your German class but speak German for an hour. The archivist finds a street name next to the stamp: Rosenstraße.',
      },
    ],
    teaser: 'Next: the Rosenstraße. Nobody seems to be from around here.',
  },
];
