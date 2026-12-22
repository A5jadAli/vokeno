import { build, choose, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// German A1, the last unit: everything together, just before the practice exam.
// Rebuilt to the content standard in December 2026 (docs/german-a1-review.md).

const text1 =
  'Stadtmuseum\nDienstag bis Sonntag 10–18 Uhr\nMontag Ruhetag\nEintritt: 6 €, Kinder frei';

export const germanA1Unit20 = [
  ...defineUnit(
    'DE',
    'A1',
    {
      id: 'de-a1-u20',
      number: 27,
      icon: 'party-popper',
      title: 'Alles zusammen',
      canDo:
        'Use everything from A1 together at natural speed, keep a conversation going, and get ready for the exam.',
    },
    [
      {
        id: 'de-a1-u20-party',
        session: 'Natural speed',
        title: 'Maria’s birthday party',
        outcome: 'Follow a fast, real conversation that mixes everything from A1.',
        minutes: 6,
        steps: [
          scene(
            'The party',
            'It is July: Maria’s birthday party in the WG. Everyone is there.',
            [
              says(
                'Karim',
                'Maria, alles Gute zum Geburtstag! Heute darf ich ja gratulieren.',
                'Maria, happy birthday! Today I’m allowed to congratulate you.',
              ),
              says(
                'Maria',
                'Danke, Karim! Komm rein, das Essen steht in der Küche.',
                'Thanks, Karim! Come in, the food is in the kitchen.',
              ),
              says(
                'Lena',
                'Wer möchte was trinken? Es gibt Apfelschorle, Bier und Wasser.',
                'Who would like a drink? There’s apple spritzer, beer and water.',
              ),
              says(
                'Jonas',
                'Für mich ein Bier, bitte. Puh, ist das heiß heute!',
                'A beer for me, please. Phew, it’s hot today!',
              ),
              says(
                'Alex',
                'Maria, wie war dein erstes Jahr in Deutschland?',
                'Maria, how was your first year in Germany?',
              ),
              says(
                'Maria',
                'Am Anfang war es schwer. Aber jetzt habe ich Freunde, eine Wohnung und bald eine Stelle!',
                'At the beginning it was hard. But now I have friends, a flat and soon a job!',
              ),
              says('Lena', 'Prost! Auf Maria!', 'Cheers! To Maria!'),
            ],
            'Germans toast with Prost! (Zum Wohl! with wine) and look each other in the eye while clinking glasses. Looking away is said to bring seven years of bad luck.',
          ),
          teach(
            'At a party',
            ['Auf uns!', 'To us!', 'Auf + a name: Auf Maria!'],
            ['Am Anfang war es schwer.', 'At the beginning it was hard.'],
            ['schwer / leicht', 'hard / easy'],
          ),
          choose(
            'Why does Karim say: “Heute darf ich ja gratulieren”?',
            [
              'In Germany you don’t congratulate before the birthday',
              'He forgot the date',
              'He is Maria’s teacher',
            ],
            'Remember Scene 10: no birthday wishes before the day.',
          ),
          choose(
            'Listen. What does she want to drink?',
            ['An apple spritzer', 'A beer', 'Water with ice'],
            'eine Apfelschorle, ohne Eis: without ice.',
            { audio: 'Für mich eine Apfelschorle, bitte. Ohne Eis.' },
          ),
          match(
            'Match: everything comes back.',
            ['Alles Gute zum Geburtstag!', 'Happy birthday!'],
            ['Prost!', 'Cheers!'],
            ['Komm rein!', 'Come in!'],
            ['Ist das heiß!', 'It’s so hot!'],
          ),
          choose(
            'Listen. How was her first year?',
            [
              'Not easy, but now she feels at home',
              'Easy from the start',
              'Hard, and she wants to leave',
            ],
            'nicht leicht: not easy. Jetzt fühle ich mich hier zu Hause: now I feel at home here.',
            { audio: 'Das erste Jahr war nicht leicht, aber jetzt fühle ich mich hier zu Hause.' },
          ),
          build(
            'Say: “At the beginning it was hard.”',
            'Am Anfang war es schwer.',
            'Am Anfang first, then war, then es.',
            { extra: ['ist'] },
          ),
          type(
            'At the party, ask a friend: “What would you like to drink?”',
            ['Was möchtest du trinken?'],
            'Was möchtest du + trinken?',
            'From Scene 5: möchtest second, trinken at the end.',
          ),
          speak('Raise a toast and make small talk.', [
            'Alles Gute zum Geburtstag!',
            'Prost! Auf uns!',
            'Wie war dein erstes Jahr hier?',
          ]),
        ],
      },
      {
        id: 'de-a1-u20-review',
        session: 'Review',
        title: 'A1 grammar in one session',
        outcome: 'Check the key A1 grammar in one session.',
        minutes: 7,
        steps: [
          rule(
            'The A1 sentence',
            'Almost every A1 sentence follows three rules: the verb is in second place; a second verb, a separable prefix or a past participle goes to the very end; and a question starts with the verb or a W-word.',
          ),
          teach(
            'Small words that hold it together',
            ['also', 'so, well', 'Careful: also does not mean “also”. “Also” is auch.'],
            ['auch', 'also, too'],
            ['sondern', 'but (rather)', 'After nicht or kein: nicht Tee, sondern Kaffee.'],
          ),
          type(
            'Complete: Er ___ aus Ägypten. (kommen)',
            ['kommt', 'Er kommt aus Ägypten.'],
            'er / sie: -t',
            'Scene 2: er kommt.',
          ),
          match(
            'Match now and the past.',
            ['ich bin', 'ich war'],
            ['ich habe', 'ich hatte'],
            ['ich mache', 'ich habe gemacht'],
            ['ich esse', 'ich habe gegessen'],
          ),
          type(
            'Complete: Ich habe ___ Bruder. (one)',
            ['einen', 'Ich habe einen Bruder.'],
            'der Bruder is the object.',
            'Scene 5: a der word as the object takes einen.',
          ),
          choose(
            'Which sentence is correct?',
            [
              'Am Montag fange ich um acht an.',
              'Am Montag ich fange um acht an.',
              'Am Montag fange an ich um acht.',
            ],
            'Scene 8: verb second, prefix at the end.',
          ),
          build(
            'Ask a friend: “Can you help me tomorrow?”',
            'Kannst du mir morgen helfen?',
            'Scenes 12 and 14: the modal verb first in a question, helfen at the end.',
            { extra: ['hilfst'] },
          ),
          choose(
            'Complete: Ich trinke ___ Kaffee, sondern Tee.',
            ['keinen', 'nicht', 'kein'],
            'Scene 6: der Kaffee → keinen Kaffee. Then sondern for the alternative.',
          ),
          type(
            'Write: “I am not tired, but hungry.”',
            ['Ich bin nicht müde, sondern hungrig.'],
            'nicht müde, sondern hungrig.',
            'sondern after nicht: not this, but that.',
          ),
          speak('Say four sentences, one from each part of A1.', [
            'Ich komme aus Kanada und wohne in Leipzig.',
            'Morgen stehe ich um sieben auf.',
            'Heute muss ich lange arbeiten.',
            'Gestern habe ich Freunde getroffen.',
          ]),
        ],
      },
      {
        id: 'de-a1-u20-real',
        session: 'Real talk',
        title: '“Wie war das noch mal?” Keeping a conversation going',
        outcome: 'Keep a fast conversation going, even when you’re lost.',
        minutes: 7,
        steps: [
          scene(
            'Fast German',
            'At the party, Jonas’s friend Tom talks very fast with Alex.',
            [
              says(
                'Tom',
                'Und, wie lange biste schon in Leipzig? Gefällt’s dir hier?',
                'So, how long have you been in Leipzig? Do you like it here?',
              ),
              says(
                'Alex',
                'Moment, langsam bitte! Wie lange ich schon hier bin?',
                'Hang on, slowly please! How long I’ve been here?',
              ),
              says(
                'Tom',
                'Genau, sorry! Wie lange wohnst du schon hier?',
                'Exactly, sorry! How long have you lived here?',
              ),
              says(
                'Alex',
                'Seit einem Jahr. Und es gefällt mir sehr. Wie sagt man „cosy“ auf Deutsch?',
                'For a year. And I like it a lot. How do you say “cosy” in German?',
              ),
              says(
                'Tom',
                'Gemütlich! Leipzig ist echt gemütlich.',
                'Gemütlich! Leipzig really is cosy.',
              ),
              says(
                'Alex',
                'Genau, gemütlich! Und du, was machst du so?',
                'Exactly, gemütlich! And you, what do you do?',
              ),
            ],
            'Asking someone to slow down is normal, even among native speakers. Repeating the question back (Wie lange ich schon hier bin?) also buys you time to think.',
          ),
          teach(
            'Keeping it going',
            ['Moment, langsam bitte!', 'Hang on, slowly please!'],
            ['Wie sagt man das auf Deutsch?', 'How do you say that in German?'],
            ['Wie war das noch mal?', 'What was that again?'],
          ),
          choose(
            'You didn’t catch a word. What do you say?',
            ['Wie war das noch mal?', 'Wie war dein Wochenende?', 'Was kostet das?'],
            'Wie war das noch mal? What was that again?',
          ),
          choose(
            'Listen. What does she want to know?',
            ['How to say a word in English', 'Where the butterfly is', 'What time it is'],
            'Wie sagt man … auf Englisch? asks for a translation. (Schmetterling: butterfly.)',
            { audio: 'Sag mal, wie sagt man eigentlich Schmetterling auf Englisch?' },
          ),
          scene(
            'Changing the topic',
            'Later, Maria wants to talk about something else.',
            [
              says(
                'Maria',
                'Übrigens, Lena, wann fahren wir an die Ostsee?',
                'By the way, Lena, when are we going to the Baltic Sea?',
              ),
              says(
                'Lena',
                'Im August, oder? Mit dem Zug sind das etwa drei Stunden.',
                'In August, right? By train it’s about three hours.',
              ),
              says(
                'Maria',
                'Super. Ich war noch nie am Meer in Deutschland!',
                'Great. I’ve never been to the sea in Germany!',
              ),
              says(
                'Lena',
                'Dann wird es Zeit! Aber das Wasser ist kalt, das sage ich dir gleich.',
                'Then it’s about time! But the water is cold, I’m telling you now.',
              ),
            ],
            'Übrigens (by the way) is the easiest way to change the topic. The Baltic Sea (die Ostsee) is about three hours from Leipzig by train and a favourite summer trip.',
          ),
          teach(
            'Changing the topic',
            ['Übrigens', 'By the way'],
            ['noch nie', 'never (yet)'],
            ['die Ostsee / die Nordsee', 'the Baltic Sea / the North Sea'],
          ),
          match(
            'Match what you hear.',
            ['Moment!', 'Hang on!'],
            ['Übrigens', 'By the way'],
            ['noch nie', 'never'],
            ['Wie war das noch mal?', 'What was that again?'],
            ['gemütlich', 'cosy'],
          ),
          build(
            'Change the topic: “By the way, when are we going to the sea?”',
            'Übrigens, wann fahren wir ans Meer?',
            'After Übrigens and a comma, the question goes on as normal.',
            { extra: ['an'] },
          ),
          type(
            'Ask: “How do you say that in German?”',
            ['Wie sagt man das auf Deutsch?', 'Wie heißt das auf Deutsch?'],
            'Wie sagt man das + auf Deutsch?',
            'Wie sagt man das auf Deutsch? Or, from Scene 7: Wie heißt das auf Deutsch?',
          ),
          speak('Keep a fast conversation going.', [
            'Moment, langsam bitte!',
            'Wie war das noch mal?',
            'Übrigens, was machst du am Wochenende?',
          ]),
        ],
      },
      {
        id: 'de-a1-u20-exam',
        session: 'Exam warm-up',
        title: 'Goethe A1 warm-up: one task from each part',
        outcome: 'One short task from each part of the A1 exam.',
        minutes: 7,
        steps: [
          rule(
            'The Goethe-Zertifikat A1',
            'The exam has four parts: Hören (about 20 minutes), Lesen (25 minutes), Schreiben (20 minutes) and Sprechen (about 15 minutes, in a small group). You pass with 60 percent. This session is a short warm-up with one task from each part. The full practice exam comes right after it.',
          ),
          choose(
            'Hören: When is Lena coming?',
            ['At eight', 'At seven', 'At half past seven'],
            '“nicht um sieben, sondern erst um acht”.',
            {
              audio:
                'Hallo, hier ist Lena. Ich komme nicht um sieben, sondern erst um acht. Bis später!',
            },
          ),
          choose(
            'Lesen: Richtig oder falsch? Das Museum ist am Montag geschlossen.',
            ['Richtig', 'Falsch', 'The text does not say'],
            'Montag Ruhetag: closed on Monday.',
            { context: text1 },
          ),
          teach(
            'Exam words',
            ['der Ruhetag', 'closing day'],
            ['der Eintritt', 'admission (fee)'],
            ['die Prüfung', 'exam'],
            ['bestehen', 'to pass (an exam)'],
          ),
          type(
            'What do children pay at the museum? Write it as a number or a word.',
            ['0 €', '0', 'nichts', 'frei', '0 Euro', 'kostenlos', 'null Euro'],
            'Find “Kinder …”.',
            'Kinder frei: children go free.',
            { context: text1 },
          ),
          rule(
            'Schreiben Teil 2',
            'Three points, about 30 words, the right greeting and the right ending. You practised this in Scenes 8, 10 and 18.',
          ),
          build(
            'To a friend, point 1: “Thanks for your message!”',
            'Danke für deine Nachricht!',
            'deine for a friend; Ihre for someone you call Sie.',
            { extra: ['Ihre'] },
          ),
          type(
            'Point 2: “I’d love to come on Saturday.”',
            [
              'Ich komme gern am Samstag.',
              'Am Samstag komme ich gern.',
              'Ich komme am Samstag gern.',
            ],
            'Ich komme gern + am Samstag.',
            'gern after the verb, as in Scene 9.',
          ),
          rule(
            'Sprechen Teil 3',
            'Last, a request with a picture card. Be polite, use bitte, and answer your partner’s request too.',
          ),
          choose(
            'Your card shows a pen. Which request fits?',
            [
              'Kannst du mir bitte einen Stift geben?',
              'Stift, du, geben?',
              'Ich habe Stift bitte?',
            ],
            'Kannst du mir bitte … geben? A complete, polite request.',
          ),
          match(
            'A1 review: match the four parts of the exam.',
            ['Hören', 'listening'],
            ['Lesen', 'reading'],
            ['Schreiben', 'writing'],
            ['Sprechen', 'speaking'],
            ['bestehen', 'to pass'],
          ),
          speak('Say where you are now.', [
            'Ich lerne jetzt seit ein paar Monaten Deutsch.',
            'Bald mache ich die Prüfung.',
            'Und dann kommt A2!',
          ]),
        ],
      },
    ],
  ),
];
