import { line as l, reply as r, turn } from './build';
import type { Story } from './types';

// “Der blaue Brief”, episodes 20 to 26: from Stralsund back to platform three.

const base = { track: 'DE', level: 'A1' } as const;

export const germanA1StoryPart3: Story[] = [
  {
    ...base,
    id: 'de-a1-story-20',
    number: 20,
    title: 'Hafenstraße 3',
    setting: 'Stralsund, early evening. Wind, seagulls, and Lena with a bag full of sandwiches.',
    practises: 'Check in at a hotel, and say how you travelled',
    icon: 'bag-suitcase-outline',
    after: 'de-a1-u21-sein',
    turns: [
      turn(
        'hotel',
        [
          l(
            'Empfang',
            'Guten Abend! Haben Sie reserviert?',
            'Good evening! Do you have a booking?',
          ),
        ],
        'You booked a double room for one night.',
        r(
          'Yes, a double room for one night',
          'Ja, ein Doppelzimmer für eine Nacht.',
          'Ja, ein ___ für eine Nacht.',
          {
            also: [
              'Ein Doppelzimmer für eine Nacht',
              'Ja ich habe ein Doppelzimmer reserviert',
              'Wir haben ein Doppelzimmer reserviert',
              'Ich habe ein Zimmer reserviert',
              'Wir haben ein Zimmer reserviert',
            ],
            words: [['das Doppelzimmer', 'the double room']],
          },
          l('Empfang', 'Zimmer neun. Mit Blick aufs Meer!', 'Room nine. With a view of the sea!'),
        ),
        r(
          'Yes, under the name …',
          'Ja, auf den Namen Berg.',
          'Ja, auf den ___ …',
          {
            also: ['Auf den Namen *', 'Ja auf den Namen *', 'Mein Name ist *', 'Ich heiße *'],
            words: [['auf den Namen', 'under the name']],
          },
          l('Empfang', 'Ah ja, hier. Zimmer neun.', 'Ah yes, here. Room nine.'),
        ),
      ),
      turn(
        'trip',
        [l('Empfang', 'Sind Sie mit dem Auto gekommen?', 'Did you come by car?')],
        'It took five hours and three trains.',
        r(
          'No, we came by train',
          'Nein, wir sind mit dem Zug gekommen.',
          'Nein, wir ___ mit dem Zug ___.',
          {
            also: [
              'Wir sind mit dem Zug gekommen',
              'Nein mit dem Zug',
              'Wir sind mit dem Zug gefahren',
              'Nein wir sind mit dem Zug gefahren',
              'Ich bin mit dem Zug gekommen',
            ],
            words: [['mit dem Zug', 'by train']],
            slip: {
              said: 'Nein, wir haben mit dem Zug gekommen.',
              why: 'Kommen takes you from A to B, so it needs sein: wir sind gekommen.',
            },
          },
          l('Empfang', 'Oh je! Dann erst mal ausruhen.', 'Oh dear! Then have a rest first.'),
        ),
        r(
          'We travelled for five hours!',
          'Wir sind fünf Stunden gefahren!',
          'Wir ___ fünf Stunden gefahren!',
          {
            also: [
              'Fünf Stunden mit dem Zug',
              'Wir sind fünf Stunden mit dem Zug gefahren',
              'Ich bin fünf Stunden gefahren',
              'Nein fünf Stunden mit dem Zug',
            ],
            words: [['fünf Stunden', 'five hours']],
          },
          l('Empfang', 'Fünf? Das ist ja noch gut!', 'Five? That’s not bad at all!'),
        ),
      ),
      turn(
        'way',
        [l('Empfang', 'Brauchen Sie sonst noch etwas?', 'Do you need anything else?')],
        'You came here for one address.',
        r(
          'How do we get to Hafenstraße?',
          'Wie kommen wir zur Hafenstraße?',
          'Wie kommen wir ___ Hafenstraße?',
          {
            also: [
              'Wo ist die Hafenstraße',
              'Wie komme ich zur Hafenstraße',
              'Wir suchen die Hafenstraße',
              'Ich suche die Hafenstraße',
            ],
            words: [['zur', 'to the (zu der)']],
          },
          l('Empfang', 'Zu Fuß, immer am Wasser lang.', 'On foot, just along the water.'),
        ),
        r(
          'Do you know an Emil?',
          'Kennen Sie einen Emil?',
          '___ Sie einen Emil?',
          {
            also: [
              'Kennen Sie Emil',
              'Kennen Sie Emil aus der Hafenstraße',
              'Wir suchen Emil',
              'Ich suche Emil',
              'Wir suchen einen Emil',
            ],
            words: [['kennen', 'to know (a person)']],
          },
          l(
            'Empfang',
            'Emil? Hier heißt jeder Zweite Emil!',
            'Emil? Every other man here is called Emil!',
          ),
        ),
      ),
      turn(
        'house',
        [
          l(
            'Nachbarin',
            'Emil Brandt? Der wohnt nicht mehr hier.',
            'Emil Brandt? He doesn’t live here any more.',
          ),
        ],
        'Hafenstraße 3. A neighbour opens the window, not the door.',
        r(
          'Oh no! What happened?',
          'Oh nein! Was ist passiert?',
          'Oh nein! Was ist ___?',
          {
            also: ['Was ist passiert', 'Was ist denn passiert', 'Ist etwas passiert'],
            words: [['passiert', 'happened']],
            to: 'sea',
          },
          l(
            'Nachbarin',
            'Nichts! Er ist umgezogen. Er wollte das Meer sehen.',
            'Nothing! He’s moved. He wanted to see the sea.',
          ),
        ),
        r(
          'Where does he live now?',
          'Wo wohnt er jetzt?',
          'Wo ___ er jetzt?',
          {
            also: [
              'Wohin ist er gezogen',
              'Wo lebt er jetzt',
              'Wo wohnt er',
              'Ist er umgezogen',
              'Wohin ist er umgezogen',
            ],
            words: [['jetzt', 'now']],
            to: 'museum',
          },
          l(
            'Nachbarin',
            'Das weiß ich nicht. Aber er ist oft im Museum.',
            'I don’t know. But he’s often at the museum.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'museum',
        title: 'Oft im Museum',
        text: 'The museum closed ten minutes ago. Lena reads the sign on the door: open again tomorrow at ten.',
      },
      {
        id: 'sea',
        title: 'Er wollte das Meer sehen',
        text: 'The neighbour points along the harbour: “Fragen Sie im Museum!” You eat a sandwich, and so does a seagull.',
      },
    ],
    teaser: 'Next: a museum, a hundred ships and one rule you must not break.',
  },
  {
    ...base,
    id: 'de-a1-story-21',
    number: 21,
    title: 'Bitte nicht anfassen!',
    setting:
      'Ten o’clock. The museum is quiet, the attendant is strict, and Lena likes to touch things.',
    practises: 'Ask what you may do, and say sorry when you may not',
    icon: 'ferry',
    after: 'de-a1-u22-duerfen',
    turns: [
      turn(
        'photo',
        [l('Aufsicht', 'Guten Morgen. Zwei Karten?', 'Good morning. Two tickets?')],
        'You need a photo as proof. Ask before you take one.',
        r(
          'Yes. May I take photos here?',
          'Ja. Darf ich hier Fotos machen?',
          'Ja. ___ ich hier Fotos machen?',
          {
            also: [
              'Darf ich hier Fotos machen',
              'Darf ich Fotos machen',
              'Darf man hier Fotos machen',
              'Kann ich hier Fotos machen',
              'Dürfen wir hier Fotos machen',
            ],
            words: [['darf ich', 'may I']],
            slip: {
              said: 'Ja. Darf ich machen hier Fotos?',
              why: 'The second verb goes to the end: Darf ich hier Fotos machen?',
            },
          },
          l('Aufsicht', 'Ja. Aber nichts anfassen!', 'Yes. But don’t touch anything!'),
        ),
        r(
          'Yes. We are looking for Emil Brandt',
          'Ja. Und wir suchen Emil Brandt.',
          'Ja. Und wir ___ Emil Brandt.',
          {
            also: [
              'Wir suchen Emil Brandt',
              'Ich suche Emil Brandt',
              'Ist Emil Brandt hier',
              'Kennen Sie Emil Brandt',
              'Arbeitet Emil Brandt hier',
            ],
            words: [['suchen', 'to look for']],
          },
          l(
            'Aufsicht',
            'Herr Brandt? Der kommt immer am Donnerstag.',
            'Mr Brandt? He always comes on Thursdays.',
          ),
        ),
      ),
      turn(
        'alarm',
        [
          l('Aufsicht', 'Halt! Was machen Sie da?', 'Stop! What are you doing there?'),
          l('Lena', 'Ups.', 'Oops.'),
        ],
        'Lena has her hand on a very old ship. It is beeping.',
        r(
          'Sorry! We did not know that',
          'Entschuldigung! Das haben wir nicht gewusst.',
          'Entschuldigung! Das haben wir nicht ___.',
          {
            also: [
              'Entschuldigung',
              'Es tut uns leid',
              'Tut mir leid',
              'Das wussten wir nicht',
              'Entschuldigung das wussten wir nicht',
            ],
            words: [['gewusst', 'known']],
          },
          l('Aufsicht', 'Da steht ein Schild. Ein großes.', 'There’s a sign. A big one.'),
        ),
        r(
          'Lena, you must not touch that!',
          'Lena, das darfst du nicht anfassen!',
          'Lena, das ___ du nicht anfassen!',
          {
            also: [
              'Das darfst du nicht',
              'Lena das darfst du nicht',
              'Lena das ist verboten',
              'Das ist verboten',
              'Nicht anfassen',
            ],
            words: [['anfassen', 'to touch']],
          },
          l('Lena', 'Aber es ist so schön!', 'But it’s so beautiful!'),
        ),
      ),
      turn(
        'wall',
        [
          l(
            'Lena',
            'Du, guck mal. Das Foto da. Stralsund, neunzehnhundertvierundsiebzig.',
            'Hey, look. That photo there. Stralsund, 1974.',
          ),
        ],
        'A young postman with a bicycle. He is laughing.',
        r(
          'Is that Emil?',
          'Ist das Emil?',
          'Ist ___ Emil?',
          {
            also: ['Das ist Emil', 'Ist er das', 'Das ist er', 'Ist das Emil Brandt'],
            words: [['das', 'that']],
          },
          l(
            'Aufsicht',
            'Ja, das ist Herr Brandt! Er war unser Postbote.',
            'Yes, that’s Mr Brandt! He was our postman.',
          ),
        ),
        r(
          'May I photograph this picture?',
          'Darf ich das Bild fotografieren?',
          'Darf ich das ___ fotografieren?',
          {
            also: [
              'Darf ich ein Foto machen',
              'Darf ich hier ein Foto machen',
              'Kann ich das fotografieren',
              'Darf ich das fotografieren',
              'Darf ich ein Foto von dem Bild machen',
            ],
            words: [['das Bild', 'the picture']],
          },
          l(
            'Aufsicht',
            'Bitte. Das ist Herr Brandt, unser Postbote.',
            'Go ahead. That’s Mr Brandt, our postman.',
          ),
        ),
      ),
      turn(
        'leave',
        [
          l(
            'Aufsicht',
            'Ich darf Ihnen seine Nummer nicht geben.',
            'I’m not allowed to give you his number.',
          ),
        ],
        'Your train leaves in an hour. Today is Tuesday. What now?',
        r(
          'Can you give him my number?',
          'Können Sie ihm meine Nummer geben?',
          'Können Sie ___ meine Nummer geben?',
          {
            also: [
              'Hier ist meine Nummer',
              'Das ist meine Nummer',
              'Können Sie ihm die Nummer geben',
              'Kann ich Ihnen meine Nummer geben',
              'Geben Sie ihm bitte meine Nummer',
            ],
            words: [['ihm', '(to) him']],
            slip: {
              said: 'Können Sie ihn meine Nummer geben?',
              why: 'He gets something, so it is ihm: Können Sie ihm meine Nummer geben?',
            },
            to: 'number',
          },
          l('Aufsicht', 'Das darf ich. Gern!', 'That I may do. Gladly!'),
        ),
        r(
          'Tell him: Leni has got the letter',
          'Sagen Sie ihm bitte: Leni hat den Brief.',
          'Sagen Sie ihm bitte: Leni ___ den Brief.',
          {
            also: [
              'Leni hat den Brief',
              'Sagen Sie ihm Leni hat den Brief',
              'Leni hat jetzt den Brief',
              'Leni hat den Brief bekommen',
              'Leni hat den Brief gelesen',
            ],
            words: [['Sagen Sie ihm …', 'Tell him …']],
            to: 'message',
          },
          l('Aufsicht', 'Leni … Moment. DIE Leni?', 'Leni … Wait. THE Leni?'),
        ),
      ),
    ],
    endings: [
      {
        id: 'number',
        title: 'Eine Nummer auf Papier',
        text: 'The attendant puts the note in her pocket and closes the button. “Donnerstag”, she says, and for the first time she smiles.',
      },
      {
        id: 'message',
        title: 'Die Leni',
        text: '“He tells every school class about her”, says the attendant quietly. She writes your message down, word for word.',
      },
    ],
    teaser: 'Next: dinner at Karim’s. And on Thursday your phone rings.',
  },
  {
    ...base,
    id: 'de-a1-story-22',
    number: 22,
    title: 'Eine unbekannte Nummer',
    setting: 'Thursday, Karim’s kitchen. Six pots, three friends, and your phone next to the salt.',
    practises: 'Say what tastes good to you, and speak on the phone',
    icon: 'silverware-fork-knife',
    after: 'de-a1-u23-dativ',
    turns: [
      turn(
        'taste',
        [l('Karim', 'Und? Schmeckt’s dir?', 'So? Do you like it?')],
        'It is wonderful, and very hot.',
        r(
          'Yes, it tastes very good to me!',
          'Ja, das schmeckt mir sehr gut!',
          'Ja, das schmeckt ___ sehr gut!',
          {
            also: [
              'Das schmeckt mir sehr gut',
              'Es schmeckt mir sehr gut',
              'Ja sehr lecker',
              'Sehr lecker',
              'Es schmeckt mir',
              'Ja es schmeckt sehr gut',
            ],
            words: [['schmecken', 'to taste (good)']],
            slip: {
              said: 'Ja, das schmeckt mich sehr gut!',
              why: 'Schmecken belongs to the mir club: das schmeckt mir.',
            },
          },
          l('Karim', 'Das Rezept ist von meiner Mutter!', 'It’s my mother’s recipe!'),
        ),
        r(
          'It is good, but very spicy!',
          'Gut, aber sehr scharf!',
          'Gut, aber sehr ___!',
          {
            also: [
              'Es ist gut aber sehr scharf',
              'Das ist sehr scharf',
              'Lecker aber scharf',
              'Es ist scharf',
              'Sehr scharf',
            ],
            words: [['scharf', 'spicy']],
          },
          l(
            'Karim',
            'Scharf? Das ist die Version für Kinder!',
            'Spicy? This is the children’s version!',
          ),
        ),
      ),
      turn(
        'more',
        [l('Karim', 'Möchtest du noch etwas?', 'Would you like some more?')],
        'There are still five pots.',
        r(
          'Yes please, a little more rice',
          'Ja, gern. Noch ein bisschen Reis, bitte.',
          'Ja, gern. ___ ein bisschen Reis, bitte.',
          {
            also: [
              'Ja gern',
              'Ja bitte',
              'Noch ein bisschen Reis bitte',
              'Ja bitte noch ein bisschen Reis',
              'Ja noch etwas Reis bitte',
            ],
            words: [['noch', 'more, still']],
          },
          l('Lena', 'Pst! Dein Handy!', 'Shh! Your phone!'),
        ),
        r(
          'No thank you, I am full',
          'Nein danke, ich bin satt.',
          'Nein danke, ich bin ___.',
          {
            also: [
              'Ich bin satt',
              'Danke ich bin satt',
              'Nein ich bin satt',
              'Danke ich kann nicht mehr',
            ],
            words: [['satt', 'full (after eating)']],
          },
          l('Lena', 'Pst! Dein Handy!', 'Shh! Your phone!'),
        ),
      ),
      turn(
        'call',
        [
          l('Emil', 'Guten Abend. Hier ist Emil Brandt.', 'Good evening. This is Emil Brandt.'),
          l('Emil', 'Sie haben im Museum nach mir gefragt?', 'You asked about me at the museum?'),
        ],
        'Nobody at the table moves. Not even Karim.',
        r(
          'Yes! I live in Leni’s building',
          'Ja! Ich wohne im Haus von Leni.',
          'Ja! Ich wohne im ___ von Leni.',
          {
            also: [
              'Ich wohne im Haus von Leni',
              'Leni wohnt in meinem Haus',
              'Leni ist meine Nachbarin',
              'Ja Leni ist meine Nachbarin',
              'Ich bin der Nachbar von Leni',
            ],
            words: [['im Haus von', 'in the building of']],
          },
          l('Emil', 'Leni … Wie geht es ihr?', 'Leni … How is she?'),
        ),
        r(
          'Yes! We found your letter',
          'Ja! Wir haben Ihren Brief gefunden.',
          'Ja! Wir haben Ihren Brief ___.',
          {
            also: [
              'Wir haben Ihren Brief gefunden',
              'Ich habe Ihren Brief gefunden',
              'Ja ich habe Ihren Brief gefunden',
              'Wir haben den Brief gefunden',
            ],
            words: [['gefunden', 'found']],
          },
          l('Emil', 'Meinen Brief? Wie geht es ihr?', 'My letter? How is she?'),
        ),
      ),
      turn(
        'leni',
        [l('Emil', 'Tanzt sie noch?', 'Does she still dance?')],
        'Yesterday you heard music from the flat below.',
        r(
          'Yes, every evening in the kitchen!',
          'Ja, jeden Abend in der Küche!',
          'Ja, ___ Abend in der Küche!',
          {
            also: [
              'Jeden Abend',
              'Ja jeden Abend',
              'Ja sie tanzt in der Küche',
              'Sie tanzt jeden Abend',
              'Ja sie tanzt noch',
            ],
            words: [['jeden Abend', 'every evening']],
            to: 'dance',
          },
          l('Emil', 'Haha! Natürlich tut sie das.', 'Haha! Of course she does.'),
        ),
        r(
          'She would like to see you',
          'Sie würde Sie gern sehen.',
          'Sie ___ Sie gern sehen.',
          {
            also: [
              'Sie möchte Sie sehen',
              'Sie will Sie sehen',
              'Leni möchte Sie sehen',
              'Leni würde Sie gern sehen',
            ],
            words: [['würde gern', 'would like to']],
            to: 'photo',
          },
          l('Emil', 'Nach fünfzig Jahren? Mich?', 'After fifty years? Me?'),
        ),
      ),
    ],
    endings: [
      {
        id: 'dance',
        title: 'Sie tanzt noch',
        text: 'Emil laughs so loudly that everyone at the table hears it. Then he says: “Fragen Sie sie nach dem Foto. Sie weiß schon.”',
      },
      {
        id: 'photo',
        title: 'Nach fünfzig Jahren',
        text: 'He is silent for a long time. “Hat sie noch das Foto?”, he asks at last. “Wir zwei, im roten Mantel.” Your red coat is hanging by the door.',
      },
    ],
    teaser: 'Next: Frau Wagner does have a photo. She just can’t remember where.',
  },
  {
    ...base,
    id: 'de-a1-story-23',
    number: 23,
    title: 'Unter dem Teppich',
    setting: 'Frau Wagner’s flat. Somewhere here is a photo from 1974. Krümel is no help at all.',
    practises: 'Say where things are and where to put them',
    icon: 'image-search-outline',
    after: 'de-a1-u24-wohin',
    turns: [
      turn(
        'start',
        [
          l(
            'Frau Wagner',
            'Das Foto? Ach, das liegt irgendwo.',
            'The photo? Oh, it’s lying around somewhere.',
          ),
        ],
        'Where would you look first?',
        r(
          'Maybe it is in the cupboard?',
          'Vielleicht ist es im Schrank?',
          'Vielleicht ist es ___ Schrank?',
          {
            also: [
              'Ist es im Schrank',
              'Liegt es im Schrank',
              'Im Schrank',
              'Vielleicht im Schrank',
              'Vielleicht liegt es im Schrank',
            ],
            words: [['im', 'in the (in dem)']],
            slip: {
              said: 'Vielleicht ist es in den Schrank?',
              why: 'It is already there: Wo? Im Schrank. In den Schrank is where you put it.',
            },
          },
          l(
            'Frau Wagner',
            'Im Schrank sind nur Kuchenformen. Zwölf.',
            'There are only cake tins in the cupboard. Twelve.',
          ),
        ),
        r(
          'Is it behind the books?',
          'Ist es hinter den Büchern?',
          'Ist es ___ den Büchern?',
          {
            also: [
              'Hinter den Büchern',
              'Liegt es hinter den Büchern',
              'Vielleicht hinter den Büchern',
              'Steht es hinter den Büchern',
            ],
            words: [['hinter', 'behind']],
          },
          l(
            'Frau Wagner',
            'Hinter den Büchern ist nur Schokolade. Psst!',
            'There’s only chocolate behind the books. Shh!',
          ),
        ),
      ),
      turn(
        'lamp',
        [l('Jonas', 'Ich habe die Lampe. Wohin?', 'I’ve got the lamp. Where to?')],
        'It is heavy and Jonas is not. You need the table for the photos.',
        r(
          'Put it on the floor, please',
          'Stell sie bitte auf den Boden.',
          'Stell sie bitte auf ___ Boden.',
          {
            also: [
              'Auf den Boden bitte',
              'Auf den Boden',
              'Stell die Lampe auf den Boden',
              'Stell sie auf den Boden',
            ],
            words: [['der Boden', 'the floor']],
          },
          l('Jonas', 'Okay. Vorsicht, Krümel!', 'Okay. Watch out, Krümel!'),
        ),
        r(
          'Put it next to the sofa',
          'Stell sie neben das Sofa.',
          'Stell sie ___ das Sofa.',
          {
            also: [
              'Neben das Sofa bitte',
              'Neben das Sofa',
              'Stell die Lampe neben das Sofa',
              'Stell sie bitte neben das Sofa',
            ],
            words: [['neben', 'next to']],
            slip: {
              said: 'Stell sie neben dem Sofa.',
              why: 'You move it there: Wohin? Neben das Sofa.',
            },
          },
          l('Jonas', 'Okay. Vorsicht, Krümel!', 'Okay. Watch out, Krümel!'),
        ),
      ),
      turn(
        'cat',
        [l('Jonas', 'Was macht die Katze da?', 'What’s the cat doing there?')],
        'Krümel is scratching at one corner of the carpet. She is very serious.',
        r(
          'There is something under the carpet!',
          'Da liegt etwas unter dem Teppich!',
          'Da liegt etwas ___ dem Teppich!',
          {
            also: [
              'Unter dem Teppich ist etwas',
              'Da ist etwas unter dem Teppich',
              'Unter dem Teppich liegt etwas',
              'Etwas ist unter dem Teppich',
              'Unter dem Teppich',
            ],
            words: [['der Teppich', 'the carpet']],
          },
          l('Frau Wagner', 'Oh! Natürlich. Da liegt es ja!', 'Oh! Of course. That’s where it is!'),
        ),
        r(
          'Krümel, what have you got there?',
          'Krümel, was hast du da?',
          'Krümel, was ___ du da?',
          {
            also: [
              'Was hast du da',
              'Was hast du denn da',
              'Krümel was machst du da',
              'Was machst du da',
            ],
            words: [['da', 'there']],
          },
          l('Jonas', 'Ein Foto! Unter dem Teppich!', 'A photo! Under the carpet!'),
        ),
      ),
      turn(
        'photo',
        [
          l(
            'Frau Wagner',
            'Das bin ich. Und das ist Emil, neben mir.',
            'That’s me. And that’s Emil, next to me.',
          ),
        ],
        'Two young people on a platform. She is wearing a red coat.',
        r(
          'That is my coat!',
          'Das ist ja mein Mantel!',
          'Das ist ja mein ___!',
          {
            also: [
              'Das ist mein Mantel',
              'Mein Mantel',
              'Ist das mein Mantel',
              'Der Mantel ist jetzt bei mir',
              'Ich habe den Mantel',
            ],
            words: [['der Mantel', 'the coat']],
            to: 'coat',
          },
          l('Frau Wagner', 'Nein. Das ist MEIN Mantel!', 'No. That is MY coat!'),
        ),
        r(
          'Let’s hang it on the wall',
          'Wir hängen es an die Wand.',
          'Wir hängen es an ___ Wand.',
          {
            also: [
              'An die Wand',
              'Hängen wir es an die Wand',
              'Wir hängen das Foto an die Wand',
              'Wollen wir es an die Wand hängen',
            ],
            words: [['hängen', 'to hang']],
            to: 'wall',
          },
          l(
            'Frau Wagner',
            'Ja. Nicht wieder unter den Teppich.',
            'Yes. Not under the carpet again.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'coat',
        title: 'Zweimal rot',
        text: 'She sold it at the flea market in spring, and you bought it in autumn. She buttons it up for you. “Er steht Ihnen besser”, she says.',
      },
      {
        id: 'wall',
        title: 'An der Wand',
        text: 'It hangs straight at the third attempt. On the back somebody wrote: “Leni und ich. Gleis drei.”',
      },
    ],
    teaser: 'Next: Frau Wagner has a birthday. The guest list has one name too few.',
  },
  {
    ...base,
    id: 'de-a1-story-24',
    number: 24,
    title: 'Wie sieht er aus?',
    setting: 'Frau Wagner turns seventy-five on Saturday. She wants a small party. You want Emil.',
    practises: 'Describe people and invite someone',
    icon: 'cake-variant-outline',
    after: 'de-a1-u25-mich',
    turns: [
      turn(
        'look',
        [
          l(
            'Frau Wagner',
            'Sie haben ein neues Foto von ihm. Wie sieht er aus?',
            'You have a new photo of him. What does he look like?',
          ),
        ],
        'Emil has sent you a picture: white hair, big glasses, a big laugh.',
        r(
          'He has white hair and glasses',
          'Er hat weiße Haare und eine Brille.',
          'Er hat weiße ___ und eine ___.',
          {
            also: [
              'Er hat eine Brille',
              'Er hat weiße Haare',
              'Weiße Haare und eine Brille',
              'Er hat eine Brille und weiße Haare',
              'Er trägt eine Brille',
            ],
            words: [
              ['die Haare', 'the hair'],
              ['die Brille', 'the glasses'],
            ],
          },
          l('Frau Wagner', 'Weiß! Früher waren sie rot!', 'White! They used to be red!'),
        ),
        r(
          'He looks very nice',
          'Er sieht sehr nett aus.',
          'Er ___ sehr nett ___.',
          {
            also: [
              'Er sieht nett aus',
              'Er sieht gut aus',
              'Er sieht sehr gut aus',
              'Er sieht lustig aus',
              'Er sieht glücklich aus',
            ],
            words: [['aussehen', 'to look (like)']],
            slip: {
              said: 'Er aussieht sehr nett.',
              why: 'Aussehen splits: Er sieht sehr nett aus.',
            },
          },
          l('Frau Wagner', 'Das war schon immer das Problem.', 'That was always the problem.'),
        ),
      ),
      turn(
        'shall',
        [l('Jonas', 'Du lädst ihn ein? Weiß sie das?', 'You’re inviting him? Does she know?')],
        'You are back in your own kitchen. She does not know.',
        r(
          'No. It is a surprise!',
          'Nein! Das ist eine Überraschung.',
          'Nein! Das ist eine ___.',
          {
            also: [
              'Das ist eine Überraschung',
              'Nein eine Überraschung',
              'Es ist eine Überraschung',
              'Nein noch nicht',
            ],
            words: [['die Überraschung', 'the surprise']],
          },
          l('Jonas', 'Ich sage nichts. Versprochen!', 'I won’t say a word. Promise!'),
        ),
        r(
          'Shall I ask her?',
          'Soll ich sie fragen?',
          '___ ich sie fragen?',
          {
            also: ['Soll ich sie lieber fragen', 'Soll ich fragen', 'Muss ich sie fragen'],
            words: [['soll ich', 'shall I']],
          },
          l('Jonas', 'Nein! Ruf ihn an. Jetzt!', 'No! Call him. Now!'),
        ),
      ),
      turn(
        'invite',
        [l('Emil', 'Brandt, guten Abend?', 'Brandt, good evening?')],
        'Saturday, three o’clock, coffee and cake. Invite him.',
        r(
          'I would like to invite you on Saturday',
          'Ich möchte Sie am Samstag einladen.',
          'Ich möchte ___ am Samstag einladen.',
          {
            also: [
              'Ich lade Sie am Samstag ein',
              'Ich möchte Sie einladen',
              'Wir möchten Sie einladen',
              'Wir laden Sie am Samstag ein',
              'Ich lade Sie ein',
            ],
            words: [['einladen', 'to invite']],
          },
          l('Emil', 'Mich? Wohin denn?', 'Me? Where to?'),
          l('Emil', 'Oh … nach Leipzig?', 'Oh … to Leipzig?'),
        ),
        r(
          'Leni is celebrating her birthday',
          'Leni feiert am Samstag Geburtstag.',
          'Leni ___ am Samstag Geburtstag.',
          {
            also: [
              'Leni hat am Samstag Geburtstag',
              'Am Samstag hat Leni Geburtstag',
              'Leni hat Geburtstag',
              'Leni feiert Geburtstag',
              'Am Samstag feiert Leni Geburtstag',
            ],
            words: [['feiern', 'to celebrate']],
          },
          l(
            'Emil',
            'Der zwölfte. Ich weiß. Ich weiß es noch.',
            'The twelfth. I know. I still remember.',
          ),
        ),
      ),
      turn(
        'afraid',
        [
          l(
            'Emil',
            'Ich weiß nicht. Vielleicht kennt sie mich nicht mehr.',
            'I don’t know. Perhaps she won’t recognise me any more.',
          ),
        ],
        'He is afraid. Say the right thing.',
        r(
          'She has never forgotten you',
          'Sie hat Sie nie vergessen.',
          'Sie hat Sie nie ___.',
          {
            also: [
              'Leni hat Sie nie vergessen',
              'Sie hat Sie nicht vergessen',
              'Sie kennt Sie noch',
              'Doch sie kennt Sie',
            ],
            words: [['nie vergessen', 'never forgotten']],
            to: 'yes',
          },
          l(
            'Emil',
            '… Gut. Dann brauche ich einen Koffer.',
            '… All right. Then I need a suitcase.',
          ),
        ),
        r(
          'Without you it is not a party!',
          'Ohne Sie ist es keine Party!',
          '___ Sie ist es keine Party!',
          {
            also: [
              'Ohne Sie feiern wir nicht',
              'Kommen Sie bitte',
              'Bitte kommen Sie',
              'Ohne Sie geht es nicht',
            ],
            words: [['ohne', 'without']],
            to: 'maybe',
          },
          l('Emil', 'Ich überlege es mir. Danke.', 'I’ll think about it. Thank you.'),
        ),
      ),
    ],
    endings: [
      {
        id: 'yes',
        title: 'Ein Koffer für Emil',
        text: 'He hangs up without saying goodbye, and calls again a minute later to say it. He has not taken a train in ten years.',
      },
      {
        id: 'maybe',
        title: 'Er überlegt',
        text: 'Jonas looks at you. “Er kommt”, he says. “Oder?” You decide to send him something that will help him decide.',
      },
    ],
    teaser: 'Next: a parcel to Stralsund. The post office closes in five minutes.',
  },
  {
    ...base,
    id: 'de-a1-story-25',
    number: 25,
    title: 'Fünf vor sechs',
    setting:
      'The post office, 17:55. In your bag: a train ticket, a copy of the photo, and a chocolate cat.',
    practises: 'Send a parcel, compare prices and give a reason',
    icon: 'package-variant',
    after: 'de-a1-u26-post',
    turns: [
      turn(
        'counter',
        [
          l(
            'Schalter',
            'Wir schließen gleich. Was darf es sein?',
            'We’re about to close. What can I do for you?',
          ),
        ],
        'Be quick and friendly.',
        r(
          'A parcel to Stralsund, please',
          'Ein Paket nach Stralsund, bitte.',
          'Ein ___ nach Stralsund, bitte.',
          {
            also: [
              'Ich möchte ein Paket nach Stralsund schicken',
              'Das Paket geht nach Stralsund',
              'Ein Paket nach Stralsund',
              'Ich habe ein Paket nach Stralsund',
            ],
            words: [['das Paket', 'the parcel']],
            slip: {
              said: 'Ein Paket zu Stralsund, bitte.',
              why: 'Cities take nach: nach Stralsund.',
            },
          },
          l('Schalter', 'Normal oder Express?', 'Standard or express?'),
        ),
        r(
          'It has to arrive by Friday!',
          'Es muss bis Freitag da sein!',
          'Es ___ bis Freitag da sein!',
          {
            also: [
              'Das muss am Freitag da sein',
              'Das Paket muss am Freitag da sein',
              'Es muss am Freitag ankommen',
              'Es muss am Freitag da sein',
            ],
            words: [['da sein', 'to be there']],
          },
          l('Schalter', 'Bis Freitag? Dann vielleicht Express?', 'By Friday? Then maybe express?'),
        ),
      ),
      turn(
        'price',
        [
          l(
            'Schalter',
            'Normal sieben Euro, Express siebzehn.',
            'Standard is seven euros, express seventeen.',
          ),
        ],
        'It is Wednesday evening. Ask or decide.',
        r(
          'Which one is faster?',
          'Was ist schneller?',
          'Was ist ___?',
          {
            also: [
              'Ist Express schneller',
              'Was ist besser',
              'Wie schnell ist Express',
              'Wie schnell ist normal',
              'Wann ist es da',
            ],
            words: [['schneller', 'faster']],
          },
          l(
            'Schalter',
            'Express ist morgen da. Normal … vielleicht auch.',
            'Express gets there tomorrow. Standard … perhaps too.',
          ),
        ),
        r(
          'Express, because it is important',
          'Express, denn es ist wichtig.',
          'Express, ___ es ist wichtig.',
          {
            also: [
              'Express bitte',
              'Express bitte es ist wichtig',
              'Ich nehme Express denn es ist wichtig',
              'Dann Express bitte',
              'Ich nehme Express',
            ],
            words: [['denn', 'because']],
          },
          l('Schalter', 'Das sagen alle. Aber gut.', 'Everyone says that. But all right.'),
        ),
      ),
      turn(
        'why',
        [l('Schalter', 'Warum ist es denn so wichtig?', 'Why is it so important?')],
        'One minute to six. He really wants to know.',
        r(
          'Because a letter was fifty years late',
          'Ein Brief war fünfzig Jahre zu spät!',
          'Ein Brief ___ fünfzig Jahre zu spät!',
          {
            also: [
              'Denn ein Brief war fünfzig Jahre zu spät',
              'Der Brief war fünfzig Jahre zu spät',
              'Ein Brief kam fünfzig Jahre zu spät',
              'Der Brief war zu spät',
              'Weil ein Brief fünfzig Jahre zu spät war',
            ],
            words: [['zu spät', 'too late']],
            to: 'pay',
          },
          l('Schalter', 'Fünfzig? Das war nicht ich!', 'Fifty? That wasn’t me!'),
        ),
        r(
          'It is a love story',
          'Das ist eine Liebesgeschichte.',
          'Das ist eine ___.',
          {
            also: [
              'Es ist eine Liebesgeschichte',
              'Denn es ist eine Liebesgeschichte',
              'Eine Liebesgeschichte',
              'Es geht um Liebe',
            ],
            words: [['die Liebesgeschichte', 'the love story']],
            to: 'pay',
          },
          l(
            'Schalter',
            'Bei der Post? Das glaube ich nicht.',
            'At the post office? I don’t believe it.',
          ),
        ),
      ),
      turn(
        'pay',
        [
          l(
            'Schalter',
            'Siebzehn Euro. Zahlen Sie mit Karte?',
            'Seventeen euros. Are you paying by card?',
          ),
        ],
        'The lights go out one by one.',
        r(
          'Yes, by card',
          'Ja, mit Karte, bitte.',
          'Ja, ___ Karte, bitte.',
          {
            also: ['Mit Karte bitte', 'Mit Karte', 'Ja mit Karte', 'Ich zahle mit Karte'],
            words: [['mit Karte', 'by card']],
            to: 'sent',
          },
          l(
            'Schalter',
            'So. Es geht heute noch raus. Versprochen.',
            'There. It goes out today. Promise.',
          ),
        ),
        r(
          'No, in cash. Is that enough?',
          'Nein, bar. Reicht das?',
          'Nein, ___. Reicht das?',
          {
            also: ['Bar bitte', 'Nein bar', 'Ich zahle bar', 'Ich habe nur Bargeld', 'Reicht das'],
            words: [['bar', 'in cash']],
            to: 'free',
          },
          l(
            'Schalter',
            'Das sind nur zwölf … Ach, für die Liebe!',
            'That’s only twelve … Oh well, for love!',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'sent',
        title: 'Heute noch',
        text: 'He puts the parcel on the very top of the van himself. “Diesmal nicht hinter den Schrank”, you say, and he laughs.',
      },
      {
        id: 'free',
        title: 'Für die Liebe',
        text: 'He pays the last five euros out of his own pocket. On the receipt he writes: “Bitte schnell!”',
      },
    ],
    teaser: 'Last episode: Saturday, quarter past two, platform three.',
  },
  {
    ...base,
    id: 'de-a1-story-26',
    number: 26,
    title: 'Gleis drei',
    setting:
      'Leipzig main station, Saturday. At Frau Wagner’s there is cake. Here there is a clock.',
    practises: 'Use everything from A1 when it matters',
    icon: 'train',
    after: 'de-a1-u20-party',
    turns: [
      turn(
        'late',
        [
          l(
            'Ansage',
            'Gleis drei: Der Zug aus Stralsund hat zehn Minuten Verspätung.',
            'Platform three: the train from Stralsund is ten minutes late.',
          ),
          l('Lena', 'Kommt er? Was denkst du?', 'Is he coming? What do you think?'),
        ],
        'Your phone is silent.',
        r(
          'Yes, I think he is coming',
          'Ja, ich glaube, er kommt.',
          'Ja, ich ___, er kommt.',
          {
            also: [
              'Ich glaube er kommt',
              'Er kommt',
              'Ja er kommt',
              'Ich denke er kommt',
              'Ja ich denke er kommt',
            ],
            words: [['ich glaube', 'I think, I believe']],
          },
          l('Lena', 'Ich auch. Willst du ein Brot?', 'Me too. Do you want a sandwich?'),
        ),
        r(
          'We just have to wait',
          'Wir müssen einfach warten.',
          'Wir ___ einfach warten.',
          {
            also: [
              'Wir müssen warten',
              'Ich weiß es nicht wir müssen warten',
              'Ich weiß es nicht',
              'Wir warten',
            ],
            words: [['einfach', 'simply, just']],
          },
          l('Lena', 'Warten. Das können die zwei gut.', 'Waiting. Those two are good at that.'),
        ),
      ),
      turn(
        'meet',
        [
          l(
            'Emil',
            'Entschuldigung. Der rote Mantel … Woher haben Sie den?',
            'Excuse me. That red coat … Where did you get it?',
          ),
        ],
        'White hair, big glasses, a very old suitcase.',
        r(
          'Mr Brandt! Welcome to Leipzig!',
          'Herr Brandt! Willkommen in Leipzig!',
          'Herr Brandt! ___ in Leipzig!',
          {
            also: [
              'Willkommen in Leipzig',
              'Herzlich willkommen in Leipzig',
              'Herr Brandt willkommen',
              'Herzlich willkommen',
              'Sind Sie Herr Brandt',
            ],
            words: [['willkommen', 'welcome']],
          },
          l(
            'Emil',
            'Sie sind das! Ihr Deutsch ist ja wunderbar!',
            'It’s you! Your German is wonderful!',
          ),
        ),
        r(
          'I bought it at the flea market',
          'Den habe ich auf dem Flohmarkt gekauft.',
          'Den habe ich auf dem Flohmarkt ___.',
          {
            also: [
              'Vom Flohmarkt',
              'Ich habe ihn auf dem Flohmarkt gekauft',
              'Der ist vom Flohmarkt',
              'Der war früher von Leni',
              'Er ist vom Flohmarkt',
            ],
            words: [['der Flohmarkt', 'the flea market']],
          },
          l('Emil', 'Haha! Das ist ihr Mantel!', 'Haha! That’s her coat!'),
        ),
      ),
      turn(
        'nervous',
        [l('Emil', 'Ich bin so nervös. Was soll ich sagen?', 'I’m so nervous. What should I say?')],
        'You are standing outside the door. You can hear music.',
        r(
          'Just say: Hello, Leni',
          'Sagen Sie einfach: Hallo, Leni.',
          'Sagen Sie ___: Hallo, Leni.',
          {
            also: [
              'Sagen Sie Hallo Leni',
              'Hallo Leni',
              'Einfach Hallo',
              'Sagen Sie einfach Hallo',
              'Sagen Sie Hallo',
            ],
            words: [['einfach', 'simply']],
            to: 'door',
          },
          l('Emil', 'Hallo, Leni. Hallo, Leni. Gut.', 'Hello, Leni. Hello, Leni. Good.'),
        ),
        r(
          'Ask her if she would like to dance',
          'Fragen Sie: Möchtest du tanzen?',
          'Fragen Sie: ___ du tanzen?',
          {
            also: [
              'Möchtest du tanzen',
              'Fragen Sie sie Möchtest du tanzen',
              'Willst du tanzen',
              'Tanzen Sie mit ihr',
              'Sie müssen tanzen',
            ],
            words: [['tanzen', 'to dance']],
            to: 'door',
          },
          l('Emil', 'Tanzen? Mit meinem Knie?', 'Dance? With my knee?'),
        ),
      ),
      turn(
        'door',
        [
          l(
            'Frau Wagner',
            'Da sind Sie ja! Der Kuchen ist … Wer ist das?',
            'There you are! The cake is … Who’s that?',
          ),
        ],
        'She has cream on her finger. She looks past you.',
        r(
          'Happy birthday! This is for you',
          'Alles Gute zum Geburtstag! Das ist für Sie.',
          'Alles Gute zum ___! Das ist für Sie.',
          {
            also: [
              'Alles Gute zum Geburtstag',
              'Herzlichen Glückwunsch zum Geburtstag',
              'Herzlichen Glückwunsch',
              'Alles Gute',
              'Überraschung',
            ],
            words: [['Alles Gute!', 'All the best!']],
            to: 'dance',
          },
          l('Emil', 'Hallo, Leni. Der Zug hatte Verspätung.', 'Hello, Leni. The train was late.'),
          l('Frau Wagner', 'Ja. Fünfzig Jahre.', 'Yes. Fifty years.'),
        ),
        r(
          'Someone has come for you',
          'Hier ist Besuch für Sie.',
          'Hier ist ___ für Sie.',
          {
            also: [
              'Sie haben Besuch',
              'Das ist Emil',
              'Das ist Herr Brandt',
              'Besuch für Sie',
              'Emil ist hier',
            ],
            words: [['der Besuch', 'the visitor, the visit']],
            to: 'cake',
          },
          l('Emil', 'Hallo, Leni.', 'Hello, Leni.'),
          l('Frau Wagner', 'Emil! … Komm rein. Es gibt Kuchen.', 'Emil! … Come in. There’s cake.'),
        ),
      ),
    ],
    endings: [
      {
        id: 'dance',
        title: 'Tanzen in der Küche',
        text: 'They dance until the neighbours come up to complain, and then the neighbours dance too. You have been speaking German all day, and only now do you notice.',
      },
      {
        id: 'cake',
        title: 'Es gibt Kuchen',
        text: 'Two chairs, one cake, fifty years. Krümel sleeps on the blue letter. You close the door quietly. You came to Leipzig without a word of German, and look what you did with it.',
      },
    ],
  },
];
