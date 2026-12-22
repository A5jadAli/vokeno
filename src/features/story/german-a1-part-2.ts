import { line as l, reply as r, turn } from './build';
import type { Story } from './types';

// “Der blaue Brief”, episodes 11 to 19: from the Rosenstraße to the person the letter is for.

const base = { track: 'DE', level: 'A1' } as const;

export const germanA1StoryPart2: Story[] = [
  {
    ...base,
    id: 'de-a1-story-11',
    number: 11,
    title: 'Wo ist die Rosenstraße?',
    setting: 'You stand at the market square with a blue letter and an empty phone battery.',
    practises: 'Ask the way and follow directions',
    icon: 'sign-direction',
    after: 'de-a1-u11-imperative',
    turns: [
      turn(
        'ask',
        [l('Passantin', 'Ja, bitte?', 'Yes?')],
        'You stop a young woman. She is in a hurry.',
        r(
          'Excuse me, where is the Rosenstraße?',
          'Entschuldigung, wo ist die Rosenstraße?',
          'Entschuldigung, wo ___ die Rosenstraße?',
          {
            also: [
              'Wo ist die Rosenstraße',
              'Ich suche die Rosenstraße',
              'Entschuldigung ich suche die Rosenstraße',
              'Wie komme ich zur Rosenstraße',
            ],
            words: [['ich suche', 'I’m looking for']],
          },
          l(
            'Passantin',
            'Oh, ich bin auch nicht von hier. Sorry!',
            'Oh, I’m not from here either. Sorry!',
          ),
        ),
        r(
          'Can you help me, please?',
          'Können Sie mir bitte helfen?',
          'Können Sie ___ bitte helfen?',
          {
            also: ['Entschuldigung können Sie mir helfen', 'Können Sie mir helfen'],
            words: [['helfen', 'to help']],
            slip: {
              said: 'Können Sie mich bitte helfen?',
              why: 'Helfen goes with mir: Können Sie mir helfen?',
            },
          },
          l(
            'Passantin',
            'Ich bin auch nicht von hier. Fragen Sie den Mann da!',
            'I’m not from here either. Ask the man over there!',
          ),
        ),
      ),
      turn(
        'thanks',
        [l('Passantin', 'Tut mir leid!', 'I’m sorry!')],
        'She is already walking on. Be nice about it.',
        r(
          'Thanks anyway!',
          'Danke trotzdem!',
          'Danke ___!',
          {
            also: ['Danke', 'Kein Problem danke', 'Trotzdem danke', 'Egal danke'],
            words: [['trotzdem', 'anyway']],
          },
          l('Passantin', 'Viel Glück!', 'Good luck!'),
        ),
      ),
      turn(
        'man',
        [
          l('Passant', 'Rosenstraße? Ja, das ist einfach.', 'Rosenstraße? Yes, that’s easy.'),
          l(
            'Passant',
            'Gehen Sie geradeaus und dann die zweite Straße links.',
            'Go straight on and then take the second street on the left.',
          ),
        ],
        'Repeat it back, or ask how far it is.',
        r(
          'Straight on, then second left?',
          'Geradeaus und dann die zweite links?',
          '___ und dann die zweite ___?',
          {
            also: [
              'Geradeaus und dann links',
              'Geradeaus und die zweite Straße links',
              'Also geradeaus und dann links',
              'Die zweite Straße links',
            ],
            words: [
              ['geradeaus', 'straight on'],
              ['links', 'left'],
            ],
          },
          l('Passant', 'Genau! An der Ampel links.', 'Exactly! Left at the traffic lights.'),
        ),
        r(
          'Is that far?',
          'Ist das weit?',
          'Ist das ___?',
          {
            also: [
              'Ist es weit',
              'Ist das hier in der Nähe',
              'Kann ich zu Fuß gehen',
              'Wie weit ist das',
            ],
            words: [['weit', 'far']],
          },
          l(
            'Passant',
            'Nein, zu Fuß fünf Minuten. An der Ampel links.',
            'No, five minutes on foot. Left at the traffic lights.',
          ),
        ),
      ),
      turn(
        'red',
        [l('Passant', 'Halt! Es ist rot!', 'Stop! It’s red!')],
        'No car for miles. But a child is watching you from the other side.',
        r(
          'Oh! Sorry',
          'Oh! Entschuldigung!',
          'Oh! ___!',
          {
            also: ['Entschuldigung', 'Oh danke', 'Danke', 'Es ist rot', 'Sorry'],
            words: [['rot', 'red']],
          },
          l(
            'Passant',
            'Die Kinder, wissen Sie? Bei Rot steht man, bei Grün geht man.',
            'The children, you know? You stop on red and walk on green.',
          ),
        ),
        r(
          'But there is no car!',
          'Aber da ist kein Auto!',
          'Aber da ist ___ Auto!',
          {
            also: ['Da ist kein Auto', 'Es gibt kein Auto', 'Aber kein Auto'],
            words: [['kein Auto', 'no car']],
          },
          l('Passant', 'Egal. Wir sind in Deutschland!', 'Doesn’t matter. We’re in Germany!'),
        ),
      ),
      turn(
        'house',
        [l('Nachbarin', 'Suchen Sie jemanden?', 'Are you looking for someone?')],
        'Rosenstraße at last. A neighbour looks out of the window.',
        r(
          'I am looking for Leni',
          'Ich suche Leni.',
          'Ich ___ Leni.',
          {
            also: ['Ja ich suche Leni', 'Wohnt Leni hier', 'Kennen Sie Leni', 'Wo ist Leni'],
            words: [['ich suche', 'I’m looking for']],
            to: 'leni',
          },
          l(
            'Nachbarin',
            'Leni? Helene! Ja, früher war sie hier.',
            'Leni? Helene! Yes, she used to be here.',
          ),
          l('Nachbarin', 'Aber das war vor fünfzig Jahren!', 'But that was fifty years ago!'),
        ),
        r(
          'I have a letter for Leni',
          'Ich habe einen Brief für Leni.',
          'Ich habe ___ Brief ___ Leni.',
          {
            also: [
              'Ich habe einen Brief',
              'Einen Brief für Leni',
              'Der Brief ist für Leni',
              'Ja ich habe einen Brief für Leni',
            ],
            words: [['für', 'for']],
            slip: {
              said: 'Ich habe ein Brief für Leni.',
              why: 'Der Brief: ich habe einen Brief.',
            },
            to: 'post',
          },
          l('Nachbarin', 'Einen Brief? Zeigen Sie mal!', 'A letter? Let me see!'),
          l(
            'Nachbarin',
            'Emil! Das war der Junge aus Dresden!',
            'Emil! That was the boy from Dresden!',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'leni',
        title: 'Leni heißt Helene',
        text: 'Leni is short for Helene. And an old lady knows somebody in Dresden who may know more.',
      },
      {
        id: 'post',
        title: 'Der Junge aus Dresden',
        text: 'Emil had a brother in Dresden, with a shop near the station. You look at the timetable.',
      },
    ],
    teaser: 'Next: the train to Dresden. It leaves on time. Probably.',
  },
  {
    ...base,
    id: 'de-a1-story-12',
    number: 12,
    title: 'Einmal nach Dresden',
    setting:
      'Leipzig main station, 9:40. Lena is coming with you. She has brought eleven sandwiches.',
    practises: 'Buy a ticket and say what you can and can’t do',
    icon: 'train',
    after: 'de-a1-u12-koennen',
    turns: [
      turn(
        'ticket',
        [
          l(
            'Mitarbeiterin',
            'Guten Morgen! Wohin möchten Sie?',
            'Good morning! Where would you like to go?',
          ),
        ],
        'The machine is broken, so you are at the counter. Two people, Dresden.',
        r(
          'Two to Dresden, there and back',
          'Zweimal nach Dresden, bitte. Hin und zurück.',
          'Zweimal ___ Dresden, bitte. Hin und ___.',
          {
            also: [
              'Zweimal nach Dresden bitte',
              'Zweimal nach Dresden hin und zurück',
              'Zwei Fahrkarten nach Dresden bitte',
              'Nach Dresden bitte',
            ],
            words: [['hin und zurück', 'return']],
            slip: {
              said: 'Zweimal in Dresden, bitte.',
              why: 'Going to a city is nach: nach Dresden.',
            },
          },
          l(
            'Mitarbeiterin',
            'Gern. Der Zug fährt um zehn von Gleis neun.',
            'Sure. The train leaves at ten from platform nine.',
          ),
        ),
        r(
          'When does the next train go?',
          'Wann fährt der nächste Zug nach Dresden?',
          'Wann ___ der nächste Zug nach Dresden?',
          {
            also: [
              'Wann fährt der Zug',
              'Wann fährt der Zug nach Dresden',
              'Wann fährt der nächste Zug',
            ],
            words: [['fahren', 'to go (by vehicle)']],
          },
          l(
            'Mitarbeiterin',
            'Um zehn, Gleis neun. Zweimal hin und zurück?',
            'At ten, platform nine. Two returns?',
          ),
        ),
      ),
      turn(
        'delay',
        [
          l(
            'Ansage',
            'Der Zug nach Dresden hat heute dreißig Minuten Verspätung.',
            'The train to Dresden is running thirty minutes late today.',
          ),
          l('Lena', 'Oh nein! Was hat er gesagt?', 'Oh no! What did he say?'),
        ],
        'Lena had a sandwich in her ear. Tell her.',
        r(
          'The train is thirty minutes late',
          'Der Zug hat dreißig Minuten Verspätung.',
          'Der Zug hat dreißig Minuten ___.',
          {
            also: [
              'Dreißig Minuten Verspätung',
              'Verspätung',
              'Der Zug hat Verspätung',
              'Der Zug kommt später',
            ],
            words: [['die Verspätung', 'the delay']],
          },
          l('Lena', 'Typisch! Brot?', 'Typical! Sandwich?'),
        ),
        r(
          'We have time. Coffee?',
          'Wir haben Zeit. Möchtest du einen Kaffee?',
          'Wir haben ___. Möchtest du einen ___?',
          {
            also: [
              'Wir haben Zeit',
              'Kaffee',
              'Möchtest du einen Kaffee',
              'Wir können Kaffee trinken',
            ],
            words: [['die Zeit', 'the time']],
          },
          l('Lena', 'Ja! Was? Verspätung? Typisch!', 'Yes! What? A delay? Typical!'),
        ),
      ),
      turn(
        'seat',
        [
          l(
            'Lena',
            'So voll! Da sind zwei Plätze. Frag mal!',
            'So full! There are two seats. Go and ask!',
          ),
        ],
        'A man has put his bag on one of them.',
        r(
          'Is this seat free?',
          'Entschuldigung, ist hier noch frei?',
          'Entschuldigung, ist hier noch ___?',
          {
            also: [
              'Ist hier noch frei',
              'Ist hier frei',
              'Ist der Platz noch frei',
              'Entschuldigung ist hier frei',
            ],
            words: [['frei', 'free']],
          },
          l('Passant', 'Ja, klar! Moment, meine Tasche.', 'Yes, sure! One moment, my bag.'),
        ),
        r(
          'Can we sit here?',
          'Können wir hier sitzen?',
          'Können wir hier ___?',
          {
            also: [
              'Kann ich hier sitzen',
              'Entschuldigung können wir hier sitzen',
              'Können wir hier bitte sitzen',
            ],
            words: [['sitzen', 'to sit']],
            slip: {
              said: 'Können wir sitzen hier?',
              why: 'With können, the other verb goes to the end: … hier sitzen?',
            },
          },
          l('Passant', 'Natürlich! Bitte schön.', 'Of course! Here you go.'),
        ),
      ),
      turn(
        'check',
        [
          l('Kontrolleurin', 'Guten Tag, die Fahrkarten, bitte!', 'Good morning, tickets please!'),
          l('Lena', 'Oh. Wo ist meine Fahrkarte?', 'Oh. Where’s my ticket?'),
        ],
        'It is under a sandwich. Win some time.',
        r(
          'One moment, please',
          'Einen Moment, bitte!',
          'Einen ___, bitte!',
          {
            also: ['Moment bitte', 'Einen Moment', 'Moment', 'Entschuldigung einen Moment bitte'],
            words: [['der Moment', 'the moment']],
          },
          l(
            'Kontrolleurin',
            'Kein Problem. Wir haben Zeit. Wir haben ja Verspätung.',
            'No problem. We have time. We’re late, after all.',
          ),
        ),
        r(
          'Here is the ticket!',
          'Hier ist die Fahrkarte!',
          'Hier ist die ___!',
          {
            also: ['Hier bitte', 'Hier sind die Fahrkarten', 'Bitte schön', 'Hier ist sie'],
            words: [['die Fahrkarte', 'the ticket']],
          },
          l(
            'Kontrolleurin',
            'Hm. Da ist Käse dran. Danke!',
            'Hm. There’s cheese on it. Thank you!',
          ),
        ),
      ),
      turn(
        'shop',
        [
          l(
            'Verkäufer',
            'Emil? Mein Bruder? Er wohnt nicht hier.',
            'Emil? My brother? He doesn’t live here.',
          ),
          l('Verkäufer', 'Er ist am Meer. Immer am Meer!', 'He’s by the sea. Always by the sea!'),
        ],
        'A tiny shop near the station. Your heart beats faster.',
        r(
          'Can you give me his number?',
          'Können Sie mir seine Nummer geben?',
          'Können Sie mir seine ___ geben?',
          {
            also: [
              'Haben Sie seine Nummer',
              'Seine Nummer bitte',
              'Kann ich seine Nummer haben',
              'Können Sie mir bitte seine Nummer geben',
            ],
            words: [['seine Nummer', 'his number']],
            to: 'number',
          },
          l(
            'Verkäufer',
            'Er hat kein Telefon. Aber ich habe die Adresse!',
            'He has no phone. But I have the address!',
          ),
        ),
        r(
          'Where exactly does he live?',
          'Wo wohnt er genau?',
          'Wo ___ er genau?',
          {
            also: ['Wo wohnt er', 'Wo wohnt Emil', 'Wo ist er', 'Wo am Meer'],
            words: [['genau', 'exactly']],
            to: 'address',
          },
          l(
            'Verkäufer',
            'In Stralsund. Moment, ich schreibe das auf.',
            'In Stralsund. One moment, I’ll write it down.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'number',
        title: 'Kein Telefon',
        text: 'A man without a phone, in a house by the sea. Who writes letters today? Emil does.',
      },
      {
        id: 'address',
        title: 'Hafenstraße 3, Stralsund',
        text: 'An address on the back of a receipt. On the train home, Lena eats the last sandwich and says: “Schreib ihm!”',
      },
    ],
    teaser: 'Next: the flea market. You need a warm jacket, and you find something else.',
  },
  {
    ...base,
    id: 'de-a1-story-13',
    number: 13,
    title: 'Der rote Mantel',
    setting: 'Sunday flea market. Lena can find anything here. You only need something warm.',
    practises: 'Describe clothes, try things on and get a good price',
    icon: 'hanger',
    after: 'de-a1-u13-adjectives',
    turns: [
      turn(
        'look',
        [l('Verkäufer', 'Morgen! Suchen Sie etwas?', 'Morning! Are you looking for something?')],
        'It is cold. What are you looking for?',
        r(
          'I am looking for a warm jacket',
          'Ich suche eine warme Jacke.',
          'Ich suche eine ___ Jacke.',
          {
            also: [
              'Ja eine warme Jacke',
              'Eine warme Jacke',
              'Ich suche eine Jacke',
              'Ich suche eine *',
            ],
            words: [['die Jacke', 'the jacket']],
            slip: {
              said: 'Ich suche eine warm Jacke.',
              why: 'Before the noun, the adjective needs an ending: eine warme Jacke.',
            },
          },
          l(
            'Verkäufer',
            'Hier! Eine blaue oder eine schwarze?',
            'Here! A blue one or a black one?',
          ),
        ),
        r(
          'Just looking, thanks',
          'Nein, danke. Ich schaue nur.',
          'Nein, danke. Ich ___ nur.',
          {
            also: ['Ich schaue nur', 'Nein danke', 'Nur schauen danke', 'Ich gucke nur'],
            words: [['ich schaue nur', 'I’m just looking']],
          },
          l(
            'Lena',
            'Nein, nein! Wir suchen eine warme Jacke!',
            'No, no! We’re looking for a warm jacket!',
          ),
        ),
      ),
      turn(
        'colour',
        [
          l(
            'Lena',
            'Blau oder schwarz? Wie findest du die?',
            'Blue or black? What do you think of them?',
          ),
        ],
        'Pick one, or be honest.',
        r(
          'I like the blue one',
          'Die blaue gefällt mir.',
          'Die ___ gefällt mir.',
          {
            also: [
              'Die blaue Jacke gefällt mir',
              'Ich mag die blaue',
              'Blau',
              'Die blaue Jacke ist schön',
              'Die schwarze gefällt mir',
              'Schwarz',
            ],
            words: [['gefällt mir', 'I like it']],
          },
          l('Lena', 'Mir auch! Zieh mal an!', 'Me too! Try it on!'),
        ),
        r(
          'They are too big',
          'Die sind zu groß.',
          'Die sind ___ groß.',
          {
            also: ['Zu groß', 'Die Jacke ist zu groß', 'Die ist zu groß', 'Beide sind zu groß'],
            words: [['zu groß', 'too big']],
          },
          l(
            'Lena',
            'Stimmt. Aber sieh mal: der rote Mantel da!',
            'True. But look: the red coat over there!',
          ),
        ),
      ),
      turn(
        'coat',
        [
          l(
            'Verkäufer',
            'Ah, der rote Mantel! Der ist alt, aber gut.',
            'Ah, the red coat! It’s old, but good.',
          ),
          l('Lena', 'Der steht dir!', 'It suits you!'),
        ],
        'It fits perfectly. It is warm. And in the pocket there is an old button with an anchor.',
        r(
          'It fits! How much is it?',
          'Der passt! Was kostet der?',
          'Der ___! Was ___ der?',
          {
            also: ['Der passt', 'Was kostet der Mantel', 'Was kostet der', 'Wie viel kostet der'],
            words: [['passen', 'to fit']],
          },
          l('Verkäufer', 'Fünfzig Euro.', 'Fifty euros.'),
        ),
        r(
          'Where is this coat from?',
          'Woher ist der Mantel?',
          'Woher ist der ___?',
          {
            also: [
              'Woher kommt der Mantel',
              'Woher haben Sie den Mantel',
              'Von wem ist der Mantel',
            ],
            words: [['der Mantel', 'the coat']],
          },
          l(
            'Verkäufer',
            'Von einer Frau aus der Rosenstraße. Fünfzig Euro!',
            'From a woman in Rosenstraße. Fifty euros!',
          ),
        ),
      ),
      turn(
        'price',
        [l('Lena', 'Fünfzig? Auf dem Flohmarkt?', 'Fifty? At a flea market?')],
        'Lena gives you a look. Here you may haggle.',
        r(
          'That is too expensive. Thirty?',
          'Das ist zu teuer. Dreißig Euro?',
          'Das ist zu ___. ___ Euro?',
          {
            also: [
              'Dreißig Euro',
              'Zu teuer',
              'Das ist zu teuer',
              'Dreißig',
              'Ich zahle dreißig Euro',
            ],
            words: [['teuer', 'expensive']],
            to: 'deal',
          },
          l(
            'Verkäufer',
            'Dreißig? Vierzig! … Na gut. Fünfunddreißig.',
            'Thirty? Forty! … Fine. Thirty-five.',
          ),
        ),
        r(
          'Okay, I will take it',
          'Okay, den nehme ich.',
          'Okay, ___ nehme ich.',
          {
            also: ['Ich nehme ihn', 'Den nehme ich', 'Ich nehme den Mantel', 'Okay fünfzig Euro'],
            words: [['den nehme ich', 'I’ll take that one']],
            slip: {
              said: 'Okay, der nehme ich.',
              why: 'What you take is accusative: der becomes den.',
            },
            to: 'full',
          },
          l(
            'Verkäufer',
            'Sehr gut! Und der Schal ist ein Geschenk.',
            'Very good! And the scarf is a present.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'deal',
        title: 'Fünfunddreißig',
        text: 'You did it: your first haggle in German. At home, Frau Wagner sees the red coat and has to sit down.',
      },
      {
        id: 'full',
        title: 'Ein Schal dazu',
        text: 'A fair price and a free scarf. At home, Frau Wagner sees the red coat and has to sit down.',
      },
    ],
    teaser: 'Next: warm coat, cold rain. You wake up and your throat hurts.',
  },
  {
    ...base,
    id: 'de-a1-story-14',
    number: 14,
    title: 'Drei Tage Tee',
    setting:
      'Monday. Everything hurts. The cat has moved into your bed and does not plan to leave.',
    practises: 'Say what hurts and understand what you have to do',
    icon: 'thermometer',
    after: 'de-a1-u14-muessen',
    turns: [
      turn(
        'maria',
        [l('Lena', 'Guten Morgen! … Oh. Was ist los?', 'Good morning! … Oh. What’s wrong?')],
        'You sound like an old door. Tell her.',
        r(
          'My throat hurts',
          'Mein Hals tut weh.',
          'Mein Hals tut ___.',
          {
            also: [
              'Der Hals tut weh',
              'Mein * tut weh',
              'Ich habe Halsschmerzen',
              'Mein Kopf und mein Hals tun weh',
            ],
            words: [
              ['der Hals', 'the throat'],
              ['wehtun', 'to hurt'],
            ],
          },
          l('Lena', 'Oh je! Hast du Fieber?', 'Oh dear! Do you have a temperature?'),
        ),
        r(
          'I am ill',
          'Ich bin krank.',
          'Ich bin ___.',
          {
            also: ['Mir geht’s schlecht', 'Mir geht es schlecht', 'Mir geht es nicht gut', 'Krank'],
            words: [['krank', 'ill']],
            slip: {
              said: 'Ich bin schlecht.',
              why: 'Ich bin schlecht means “I’m a bad person”. Say Mir geht’s schlecht or Ich bin krank.',
            },
          },
          l('Lena', 'Ja, das sehe ich! Fieber?', 'Yes, I can see that! A temperature?'),
        ),
      ),
      turn(
        'fever',
        [
          l(
            'Lena',
            'Achtunddreißig fünf! Du musst zum Arzt.',
            'Thirty-eight five! You have to go to the doctor.',
          ),
        ],
        'Agree, or try to escape.',
        r(
          'Okay. Can you call them?',
          'Okay. Kannst du anrufen?',
          'Okay. Kannst du ___?',
          {
            also: [
              'Kannst du bitte anrufen',
              'Kannst du anrufen',
              'Okay',
              'Ich muss zum Arzt',
              'Ja okay',
            ],
            words: [['anrufen', 'to phone']],
          },
          l(
            'Lena',
            'Klar. Du hast um elf einen Termin.',
            'Sure. You have an appointment at eleven.',
          ),
        ),
        r(
          'No, I only need tea',
          'Nein, ich brauche nur Tee.',
          'Nein, ich ___ nur Tee.',
          {
            also: [
              'Ich brauche nur Tee',
              'Nein nur Tee',
              'Nein kein Arzt',
              'Ich will nur schlafen',
              'Nur Tee bitte',
            ],
            words: [['nur', 'only']],
          },
          l(
            'Lena',
            'Tee und Arzt! Um elf hast du einen Termin.',
            'Tea and a doctor! You have an appointment at eleven.',
          ),
        ),
      ),
      turn(
        'doctor',
        [l('Ärztin', 'Guten Tag! Was fehlt Ihnen denn?', 'Hello! So, what’s the matter?')],
        'Say what hurts and since when.',
        r(
          'I have a temperature and a headache',
          'Ich habe Fieber und Kopfschmerzen.',
          'Ich habe ___ und Kopf___.',
          {
            also: [
              'Ich habe Fieber',
              'Ich habe Kopfschmerzen',
              'Ich habe * und *',
              'Mein Hals tut weh und ich habe Fieber',
            ],
            words: [
              ['das Fieber', 'a temperature'],
              ['Kopfschmerzen', 'a headache'],
            ],
          },
          l('Ärztin', 'Seit wann?', 'Since when?'),
        ),
        r(
          'My throat has hurt since yesterday',
          'Mein Hals tut seit gestern weh.',
          'Mein Hals tut ___ gestern weh.',
          {
            also: [
              'Seit gestern tut mein Hals weh',
              'Mein Hals tut weh',
              'Der Hals tut seit gestern weh',
            ],
            words: [['seit gestern', 'since yesterday']],
          },
          l('Ärztin', 'Aha. Sagen Sie mal „Aaah“!', 'I see. Say “aaah”!'),
        ),
      ),
      turn(
        'say',
        [
          l('Ärztin', 'Es ist nur eine Erkältung.', 'It’s only a cold.'),
          l(
            'Ärztin',
            'Sie müssen viel trinken und drei Tage im Bett bleiben.',
            'You must drink a lot and stay in bed for three days.',
          ),
        ],
        'Three days! Check, or ask about work.',
        r(
          'Do I have to take tablets?',
          'Muss ich Tabletten nehmen?',
          '___ ich Tabletten nehmen?',
          {
            also: [
              'Muss ich auch Tabletten nehmen',
              'Brauche ich Tabletten',
              'Tabletten',
              'Brauche ich ein Rezept',
            ],
            words: [['die Tabletten', 'the tablets']],
            slip: {
              said: 'Muss ich nehmen Tabletten?',
              why: 'With müssen the other verb goes to the end: … Tabletten nehmen?',
            },
          },
          l('Ärztin', 'Nein. Tee, Bett, Ruhe!', 'No. Tea, bed, rest!'),
        ),
        r(
          'May I work?',
          'Kann ich arbeiten?',
          'Kann ich ___?',
          {
            also: [
              'Darf ich arbeiten',
              'Muss ich arbeiten',
              'Und die Arbeit',
              'Kann ich morgen arbeiten',
            ],
            words: [['arbeiten', 'to work']],
          },
          l(
            'Ärztin',
            'Nein! Ich schreibe Sie krank. Drei Tage.',
            'No! I’ll sign you off sick. Three days.',
          ),
        ),
      ),
      turn(
        'help',
        [
          l('Frau Wagner', 'Hallo? Ich habe Suppe für Sie.', 'Hello? I have some soup for you.'),
          l('Frau Wagner', 'Und … ist Krümel hier?', 'And … is Krümel here?'),
        ],
        'Something grey and warm purrs under your blanket.',
        r(
          'Thank you so much! That is kind',
          'Vielen Dank! Das ist sehr nett.',
          'Vielen Dank! Das ist sehr ___.',
          {
            also: ['Vielen Dank', 'Danke', 'Danke schön', 'Das ist nett', 'Danke das ist lieb'],
            words: [['nett', 'kind, nice']],
            to: 'soup',
          },
          l(
            'Frau Wagner',
            'Gute Besserung! Und Suppe hilft immer.',
            'Get well soon! And soup always helps.',
          ),
        ),
        r(
          'Yes, Krümel is asleep here',
          'Ja, Krümel schläft hier.',
          'Ja, Krümel ___ hier.',
          {
            also: [
              'Ja sie schläft hier',
              'Ja sie ist hier',
              'Ja',
              'Ja Krümel ist hier',
              'Sie schläft',
            ],
            words: [['sie schläft', 'she’s asleep']],
            to: 'cat',
          },
          l(
            'Frau Wagner',
            'Natürlich. Sie ist die beste Ärztin.',
            'Of course. She is the best doctor.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'soup',
        title: 'Suppe hilft',
        text: 'It does help. Frau Wagner looks at the red coat on your chair and almost says something.',
      },
      {
        id: 'cat',
        title: 'Dr. Krümel',
        text: 'Three days, eleven pots of tea, one cat. On Thursday you feel like a new person.',
      },
    ],
    teaser: 'Next: healthy again, and your first day at work.',
  },
  {
    ...base,
    id: 'de-a1-story-15',
    number: 15,
    title: 'Der erste Tag',
    setting:
      'You have a job: two afternoons a week in Lena’s café. The boss is called Tim, and he is nervous too.',
    practises: 'Talk about jobs, and say where you were before',
    icon: 'briefcase-outline',
    after: 'de-a1-u15-war',
    turns: [
      turn(
        'boss',
        [
          l(
            'Tim',
            'Hallo! Ich bin Tim. Wir duzen uns hier, ja?',
            'Hi! I’m Tim. We all say du here, okay?',
          ),
          l('Tim', 'Was hast du früher gemacht?', 'What did you do before?'),
        ],
        'Tell him what you were or did before Leipzig.',
        r(
          'I was …',
          'Ich war Verkäufer.',
          'Ich ___ Verkäufer.',
          {
            also: ['Ich war *', 'Früher war ich *', 'Ich war Verkäuferin'],
            words: [['ich war', 'I was']],
            slip: {
              said: 'Ich war ein Verkäufer.',
              why: 'Jobs take no article in German: Ich war Verkäufer.',
            },
          },
          l('Tim', 'Super, dann kannst du das schon!', 'Great, then you already know how!'),
        ),
        r(
          'I had a job in an office',
          'Ich hatte einen Job im Büro.',
          'Ich ___ einen Job im Büro.',
          {
            also: [
              'Ich hatte *',
              'Ich hatte eine Stelle *',
              'Ich war im Büro',
              'Ich hatte einen Job *',
            ],
            words: [['ich hatte', 'I had']],
          },
          l('Tim', 'Büro? Hier ist es ein bisschen lauter.', 'An office? It’s a bit louder here.'),
        ),
      ),
      turn(
        'guest',
        [
          l(
            'Tim',
            'So, da kommt ein Gast. Du schaffst das!',
            'Right, here comes a customer. You can do it!',
          ),
        ],
        'Now you are the one on the other side of the counter.',
        r(
          'Hello! What can I get you?',
          'Guten Tag! Was darf es sein?',
          'Guten Tag! Was ___ es sein?',
          {
            also: [
              'Was darf es sein',
              'Hallo was darf es sein',
              'Möchten Sie bestellen',
              'Guten Tag was möchten Sie',
              'Was möchten Sie',
            ],
            words: [['Was darf es sein?', 'What can I get you?']],
          },
          l(
            'Kundin',
            'Einen Tee und ein Stück Apfelkuchen, bitte.',
            'A tea and a piece of apple cake, please.',
          ),
        ),
        r(
          'Hello! One moment, please',
          'Hallo! Einen Moment, bitte.',
          'Hallo! Einen ___, bitte.',
          {
            also: ['Einen Moment bitte', 'Moment bitte', 'Guten Tag einen Moment bitte'],
            words: [['der Moment', 'the moment']],
          },
          l(
            'Kundin',
            'Kein Problem. Einen Tee und Apfelkuchen, bitte.',
            'No problem. A tea and apple cake, please.',
          ),
        ),
      ),
      turn(
        'serve',
        [l('Kundin', 'Ist der Kuchen von heute?', 'Is the cake from today?')],
        'It is from yesterday. You know it. The customer does not.',
        r(
          'No, from yesterday, but good',
          'Nein, von gestern. Aber er ist gut!',
          'Nein, von ___. Aber er ist gut!',
          {
            also: [
              'Nein von gestern',
              'Von gestern aber gut',
              'Er ist von gestern',
              'Nein er ist von gestern',
            ],
            words: [['gestern', 'yesterday']],
          },
          l(
            'Kundin',
            'Danke! Ehrlich ist gut. Ich nehme zwei.',
            'Thank you! Honest is good. I’ll take two.',
          ),
        ),
        r(
          'The cheesecake is fresh',
          'Der Käsekuchen ist frisch!',
          'Der Käsekuchen ist ___!',
          {
            also: [
              'Der Käsekuchen ist von heute',
              'Der Käsekuchen ist sehr gut',
              'Nehmen Sie den Käsekuchen',
            ],
            words: [['frisch', 'fresh']],
          },
          l('Kundin', 'Oh, dann nehme ich Käsekuchen!', 'Oh, then I’ll have cheesecake!'),
        ),
      ),
      turn(
        'stamp',
        [
          l(
            'Passant',
            'Entschuldigung. Der Brief da. Der ist alt, oder?',
            'Excuse me. That letter there. It’s old, isn’t it?',
          ),
          l('Passant', 'Mein Vater war bei der Post.', 'My father worked for the post office.'),
        ],
        'An older guest points at the blue letter in your bag.',
        r(
          'Yes! It was behind a wardrobe',
          'Ja! Er war hinter dem Schrank.',
          'Ja! Er ___ hinter dem Schrank.',
          {
            also: [
              'Er war hinter dem Schrank',
              'Hinter dem Schrank',
              'Ja sehr alt',
              'Ja er war hinter einem Schrank',
            ],
            words: [['hinter', 'behind']],
            to: 'post',
          },
          l(
            'Passant',
            'Interessant! Die Briefmarke ist von neunzehnhundertvierundsiebzig.',
            'Interesting! The stamp is from 1974.',
          ),
        ),
        r(
          'Where was your father?',
          'Wo war Ihr Vater? In Leipzig?',
          'Wo ___ Ihr Vater? In Leipzig?',
          {
            also: ['Wo war Ihr Vater', 'War Ihr Vater in Leipzig', 'In Leipzig'],
            words: [['Ihr Vater', 'your father (polite)']],
            slip: {
              said: 'Wo hatte Ihr Vater?',
              why: 'Where someone was is war. Hatte is “had”.',
            },
            to: 'father',
          },
          l(
            'Passant',
            'Ja, in der Rosenstraße! Da waren alle Briefe spät.',
            'Yes, in Rosenstraße! All the letters there were late.',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'post',
        title: 'Neunzehnhundertvierundsiebzig',
        text: 'Now you have the year. Fifty years behind a wardrobe. Tim says you may come back tomorrow, and that you are very good.',
      },
      {
        id: 'father',
        title: 'Alle Briefe waren spät',
        text: 'Late, but not lost. Tim gives you the rest of the cheesecake for the flat. Krümel is interested.',
      },
    ],
    teaser: 'Next: a storm warning for Leipzig. And Krümel is not at home.',
  },
  {
    ...base,
    id: 'de-a1-story-16',
    number: 16,
    title: 'Wo ist Krümel?',
    setting: 'The sky is black, the wind is loud. Frau Wagner stands at your door without a coat.',
    practises: 'Talk about the weather, and stay calm in German',
    icon: 'weather-lightning-rainy',
    after: 'de-a1-u16-es',
    turns: [
      turn(
        'door',
        [
          l(
            'Frau Wagner',
            'Entschuldigung! Ist Krümel bei Ihnen?',
            'Excuse me! Is Krümel with you?',
          ),
        ],
        'You look under the blanket. No cat.',
        r(
          'No, she is not here',
          'Nein, sie ist nicht hier.',
          'Nein, sie ist ___ hier.',
          {
            also: [
              'Nein',
              'Sie ist nicht hier',
              'Nein Krümel ist nicht hier',
              'Leider nicht',
              'Nein leider nicht',
            ],
            words: [['nicht hier', 'not here']],
          },
          l('Frau Wagner', 'Oh nein! Und es regnet!', 'Oh no! And it’s raining!'),
        ),
        r(
          'Come in! We will look for her',
          'Kommen Sie rein! Wir suchen sie.',
          'Kommen Sie ___! Wir ___ sie.',
          {
            also: [
              'Kommen Sie rein',
              'Wir suchen sie',
              'Wir suchen Krümel',
              'Ich suche sie',
              'Kein Stress wir suchen sie',
            ],
            words: [['suchen', 'to look for']],
          },
          l('Frau Wagner', 'Danke! Es regnet so stark!', 'Thank you! It’s raining so hard!'),
        ),
      ),
      turn(
        'plan',
        [l('Jonas', 'Wie ist das Wetter jetzt?', 'What’s the weather like now?')],
        'You look out of the window. Report!',
        r(
          'It is raining and very windy',
          'Es regnet, und es ist sehr windig.',
          'Es ___, und es ist sehr ___.',
          {
            also: [
              'Es regnet',
              'Es ist windig',
              'Es regnet und es ist windig',
              'Sehr windig',
              'Es regnet stark',
            ],
            words: [['windig', 'windy']],
            slip: {
              said: 'Es ist regnet.',
              why: 'Regnen is already the verb: Es regnet.',
            },
          },
          l('Jonas', 'Okay. Jacke, Lampe, los!', 'Okay. Jacket, torch, let’s go!'),
        ),
        r(
          'What awful weather!',
          'Was für ein Sauwetter!',
          'Was für ein ___!',
          {
            also: ['Sauwetter', 'So ein Sauwetter', 'Das Wetter ist schlecht', 'Schlecht'],
            words: [['das Sauwetter', 'awful weather']],
          },
          l('Jonas', 'Genau! Nimm den roten Mantel!', 'Exactly! Take the red coat!'),
        ),
      ),
      turn(
        'where',
        [
          l(
            'Lena',
            'Wo suchen wir? Im Hof oder im Park?',
            'Where do we look? In the courtyard or in the park?',
          ),
        ],
        'A small grey cat who hates water. Where would she go?',
        r(
          'In the courtyard',
          'Im Hof. Da ist es trocken.',
          'Im ___. Da ist es trocken.',
          {
            also: ['Im Hof', 'Wir suchen im Hof', 'Zuerst im Hof', 'Ich glaube im Hof'],
            words: [
              ['der Hof', 'the courtyard'],
              ['trocken', 'dry'],
            ],
            to: 'yard',
          },
          l('Lena', 'Gute Idee. Krümel! Krüümel!', 'Good idea. Krümel! Krüümel!'),
        ),
        r(
          'In the park, by the trees',
          'Im Park. Da gibt es Bäume.',
          'Im Park. Da ___ es Bäume.',
          {
            also: ['Im Park', 'Wir suchen im Park', 'Zuerst im Park', 'Ich glaube im Park'],
            words: [['die Bäume', 'the trees']],
            to: 'park',
          },
          l('Lena', 'Okay. Es wird dunkel. Schnell!', 'Okay. It’s getting dark. Quick!'),
        ),
      ),
      turn(
        'park',
        [
          l(
            'Trainer',
            'Eine Katze? Klein und grau? Ja, da!',
            'A cat? Small and grey? Yes, over there!',
          ),
          l(
            'Trainer',
            'Aber sie will nach Hause. Zu Ihrem Haus!',
            'But she wants to go home. To your building!',
          ),
        ],
        'A man with an umbrella and wet running shoes points back at your street.',
        r(
          'Thank you! Bye!',
          'Vielen Dank! Tschüss!',
          'Vielen ___! Tschüss!',
          {
            also: ['Danke', 'Vielen Dank', 'Danke schön', 'Super danke', 'Danke tschüss'],
            words: [['vielen Dank', 'thank you very much']],
            to: 'yard',
          },
          l('Trainer', 'Viel Glück!', 'Good luck!'),
        ),
      ),
      turn(
        'yard',
        [
          l(
            'Jonas',
            'Psst! Da ist etwas. Hinter den Fahrrädern!',
            'Shh! There’s something. Behind the bikes!',
          ),
        ],
        'Two green eyes in the dark. Call her, gently.',
        r(
          'Come, Krümel, come!',
          'Komm, Krümel! Komm nach Hause!',
          'Komm, Krümel! Komm nach ___!',
          {
            also: ['Komm Krümel', 'Komm', 'Krümel komm', 'Komm nach Hause', 'Komm hier'],
            words: [['nach Hause', 'home (to go)']],
            slip: {
              said: 'Komm, Krümel! Komm zu Hause!',
              why: 'Going home is nach Hause. Zu Hause means being at home.',
            },
            to: 'home',
          },
          l('Lena', 'Sie kommt! Sie ist ganz nass.', 'She’s coming! She’s all wet.'),
        ),
        r(
          'Krümel, there is fish!',
          'Krümel! Es gibt Fisch!',
          'Krümel! Es ___ Fisch!',
          {
            also: [
              'Es gibt Fisch',
              'Fisch',
              'Es gibt Käse',
              'Es gibt Essen',
              'Möchtest du Fisch',
              'Hier ist Fisch',
            ],
            words: [['es gibt', 'there is']],
            to: 'fish',
          },
          l('Jonas', 'Haha! Jetzt läuft sie!', 'Haha! Now she’s running!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'home',
        title: 'Nass, aber zu Hause',
        text: 'Frau Wagner cries a little and laughs a lot. Then she sees your wet red coat. “Das war mein Mantel”, she says. “1974.”',
      },
      {
        id: 'fish',
        title: 'Es gibt Fisch',
        text: 'There was no fish. Now you owe a cat. Frau Wagner looks at your red coat: “Das war mein Mantel. 1974.”',
      },
    ],
    teaser: 'Next: the office with the longest queue in Leipzig. Bring a form. And another form.',
  },
  {
    ...base,
    id: 'de-a1-story-17',
    number: 17,
    title: 'Nummer 84',
    setting: 'The citizens’ office. You are here to register your address. The screen says 61.',
    practises: 'Give your details and get through an office visit',
    icon: 'ticket-confirmation-outline',
    after: 'de-a1-u17-formal',
    turns: [
      turn(
        'turn',
        [
          l('Sachbearbeiterin', 'Nummer vierundachtzig, bitte!', 'Number eighty-four, please!'),
          l(
            'Sachbearbeiterin',
            'Guten Tag. Was kann ich für Sie tun?',
            'Good morning. What can I do for you?',
          ),
        ],
        'After an hour and a half, it is your turn.',
        r(
          'I would like to register',
          'Guten Tag. Ich möchte mich anmelden.',
          'Guten Tag. Ich möchte mich ___.',
          {
            also: [
              'Ich möchte mich anmelden',
              'Ich muss mich anmelden',
              'Ich will mich anmelden',
              'Die Anmeldung bitte',
            ],
            words: [['sich anmelden', 'to register']],
          },
          l(
            'Sachbearbeiterin',
            'Gern. Haben Sie das Formular?',
            'Certainly. Do you have the form?',
          ),
        ),
        r(
          'I have moved here. What do I need?',
          'Ich wohne jetzt hier. Was muss ich ausfüllen?',
          'Ich wohne jetzt hier. Was muss ich ___?',
          {
            also: [
              'Was muss ich ausfüllen',
              'Was muss ich mitbringen',
              'Ich wohne jetzt hier',
              'Ich wohne jetzt in Leipzig',
            ],
            words: [['ausfüllen', 'to fill in']],
          },
          l(
            'Sachbearbeiterin',
            'Das Formular hier, bitte. Haben Sie es schon?',
            'This form, please. Do you have it already?',
          ),
        ),
      ),
      turn(
        'form',
        [
          l(
            'Sachbearbeiterin',
            'Hier fehlt das Geburtsdatum. Wann sind Sie geboren?',
            'The date of birth is missing here. When were you born?',
          ),
        ],
        'Say your date of birth, or at least the year.',
        r(
          'Say the date',
          'Am dritten Mai neunzehnhundertachtundneunzig.',
          'Am ___ ___ neunzehnhundert___.',
          {
            also: [
              'Am *',
              'Neunzehnhundert *',
              'Zweitausend *',
              'Ich bin am * geboren',
              'Im Jahr *',
            ],
            words: [
              ['am dritten Mai', 'on the third of May'],
              ['neunzehnhundert-', 'nineteen hundred and'],
            ],
            slip: {
              said: 'In neunzehnhundertachtundneunzig.',
              why: 'German says just the year, or im Jahr. No “in” before it.',
            },
          },
          l('Sachbearbeiterin', 'Danke. Und der Geburtsort?', 'Thank you. And the place of birth?'),
        ),
      ),
      turn(
        'pass',
        [l('Sachbearbeiterin', 'So. Und Ihr Pass, bitte.', 'Right. And your passport, please.')],
        'Your passport … is in the other bag. Or is it?',
        r(
          'Here you are',
          'Hier, bitte schön.',
          'Hier, ___ schön.',
          {
            also: ['Hier bitte', 'Bitte schön', 'Hier ist mein Pass', 'Hier ist der Pass', 'Bitte'],
            words: [['bitte schön', 'here you are']],
          },
          l(
            'Sachbearbeiterin',
            'Danke. Oh, die Gartenstraße! Schönes Haus.',
            'Thank you. Oh, Gartenstraße! Lovely building.',
          ),
        ),
        r(
          'It is at home. Is a copy okay?',
          'Der ist zu Hause. Geht auch eine Kopie?',
          'Der ist zu Hause. Geht auch eine ___?',
          {
            also: [
              'Geht auch eine Kopie',
              'Der Pass ist zu Hause',
              'Ich habe nur eine Kopie',
              'Ich habe eine Kopie',
            ],
            words: [['die Kopie', 'the copy']],
          },
          l(
            'Sachbearbeiterin',
            'Hm. Heute ja. Oh, die Gartenstraße! Schönes Haus.',
            'Hm. Today, yes. Oh, Gartenstraße! Lovely building.',
          ),
        ),
      ),
      turn(
        'ask',
        [l('Sachbearbeiterin', 'Haben Sie noch eine Frage?', 'Do you have any other questions?')],
        'You have one. It is fifty years old.',
        r(
          'Do you know a Helene from Rosenstraße?',
          'Ja. Kennen Sie eine Helene aus der Rosenstraße?',
          'Ja. ___ Sie eine Helene aus der Rosenstraße?',
          {
            also: [
              'Kennen Sie eine Helene aus der Rosenstraße',
              'Kennen Sie Helene',
              'Kennen Sie eine Helene',
              'Ich suche Helene',
              'Ich suche eine Helene',
              'Ich suche eine Helene aus der Rosenstraße',
            ],
            words: [['kennen', 'to know (a person)']],
            to: 'rules',
          },
          l('Sachbearbeiterin', 'Das darf ich nicht sagen.', 'I’m not allowed to say.'),
          l(
            'Sachbearbeiterin',
            'Aber: Fragen Sie mal Ihre Nachbarin. Die mit der Katze.',
            'But: ask your neighbour. The one with the cat.',
          ),
        ),
        r(
          'No thanks, that is everything',
          'Nein, danke. Das war’s!',
          'Nein, danke. Das ___!',
          {
            also: ['Nein danke', 'Das war’s', 'Nein das war’s', 'Nein das ist alles'],
            words: [['Das war’s.', 'That’s all.']],
            to: 'stamp',
          },
          l(
            'Sachbearbeiterin',
            'Unterschrift hier, bitte. Und schöne Grüße an die Dame mit der Katze!',
            'Sign here, please. And say hello to the lady with the cat!',
          ),
        ),
      ),
    ],
    endings: [
      {
        id: 'rules',
        title: 'Die Nachbarin mit der Katze',
        text: 'Officially, she told you nothing. You walk home very fast. There is only one neighbour with a cat.',
      },
      {
        id: 'stamp',
        title: 'Angemeldet!',
        text: 'One stamp, and you officially live in Leipzig. On the stairs you suddenly stop. What was that about the lady with the cat?',
      },
    ],
    teaser: 'Next: Frau Wagner’s first name is on the doorbell. You never looked.',
  },
  {
    ...base,
    id: 'de-a1-story-18',
    number: 18,
    title: 'H. Wagner',
    setting: 'The doorbell says “H. Wagner”. H like Hund. H like Haus. H like Helene?',
    practises: 'Leave a message, formal and informal',
    icon: 'message-badge-outline',
    after: 'de-a1-u18-formal',
    turns: [
      turn(
        'wg',
        [
          l(
            'Lena',
            'Sprachnachricht! Wo bist du? Alles gut?',
            'Voice message! Where are you? Everything okay?',
          ),
        ],
        'You stand on the stairs. Send a quick voice message back.',
        r(
          'I will be right there',
          'Bin gleich da!',
          'Bin ___ da!',
          {
            also: [
              'Ich bin gleich da',
              'Gleich da',
              'Alles gut ich bin gleich da',
              'Bin gleich zu Hause',
            ],
            words: [['gleich', 'in a moment']],
          },
          l('Lena', 'Okay! Kein Stress!', 'Okay! No stress!'),
        ),
        r(
          'Frau Wagner is Leni!',
          'Frau Wagner ist Leni!',
          'Frau Wagner ___ Leni!',
          {
            also: [
              'Leni ist Frau Wagner',
              'Ich glaube Frau Wagner ist Leni',
              'Helene ist Frau Wagner',
            ],
            words: [['ich glaube', 'I think']],
          },
          l('Lena', 'WAS?! Ich komme runter!', 'WHAT?! I’m coming down!'),
        ),
      ),
      turn(
        'bell',
        [l('Jonas', 'Sie macht nicht auf. Ruf sie an!', 'She’s not opening. Call her!')],
        'You get her answering machine. Is it hallo or guten Tag?',
        r(
          'Good day, Mrs Wagner, …',
          'Guten Tag, Frau Wagner. Ich habe eine Frage.',
          'Guten Tag, Frau ___. Ich habe eine ___.',
          {
            also: [
              'Guten Tag Frau Wagner',
              'Guten Tag, Frau Wagner! Hier ist *',
              'Ich habe eine Frage',
              'Guten Abend Frau Wagner ich habe eine Frage',
            ],
            words: [['die Frage', 'the question']],
            slip: {
              said: 'Hey, Frau Wagner! Ich habe eine Frage.',
              why: 'Hey is for friends. With Frau and a surname: Guten Tag.',
            },
          },
          l('Jonas', 'Gut. Und jetzt der Brief!', 'Good. And now the letter!'),
        ),
        r(
          'Please call me back',
          'Bitte rufen Sie mich an.',
          'Bitte ___ Sie mich ___.',
          {
            also: [
              'Rufen Sie mich bitte an',
              'Rufen Sie mich an',
              'Können Sie mich anrufen',
              'Bitte rufen Sie zurück',
            ],
            words: [['anrufen', 'to call']],
          },
          l('Jonas', 'Ja, aber sag auch: der Brief!', 'Yes, but mention the letter too!'),
        ),
      ),
      turn(
        'message',
        [l('Lena', 'Sag nicht alles. Nur ein bisschen.', 'Don’t say everything. Just a little.')],
        'One sentence. How much do you tell her?',
        r(
          'We have a letter for you',
          'Wir haben einen Brief für Sie.',
          'Wir haben ___ Brief für ___.',
          {
            also: [
              'Ich habe einen Brief für Sie',
              'Der Brief ist für Sie',
              'Wir haben einen alten Brief',
              'Da ist ein Brief für Sie',
            ],
            words: [['für Sie', 'for you (polite)']],
            to: 'letter',
          },
          l('Lena', 'Perfekt. Und jetzt warten wir.', 'Perfect. And now we wait.'),
        ),
        r(
          'It is about Emil',
          'Es geht um Emil.',
          'Es ___ um Emil.',
          {
            also: ['Emil', 'Es ist von Emil', 'Der Brief ist von Emil', 'Kennen Sie Emil'],
            words: [['es geht um', 'it’s about']],
            to: 'emil',
          },
          l('Lena', 'Oh. Das ist … viel.', 'Oh. That’s … a lot.'),
        ),
      ),
      turn(
        'letter',
        [
          l(
            'Frau Wagner',
            'Guten Abend. Hier ist Helene Wagner.',
            'Good evening. This is Helene Wagner.',
          ),
          l('Frau Wagner', 'Ein Brief? Von wem?', 'A letter? Who from?'),
        ],
        'Your phone. Her voice is very quiet.',
        r(
          'From Emil',
          'Von Emil. Neunzehnhundertvierundsiebzig.',
          'Von ___.',
          {
            also: ['Von Emil', 'Der Brief ist von Emil', 'Er ist von Emil', 'Ich glaube von Emil'],
            words: [['von', 'from']],
            to: 'come',
          },
          l('Frau Wagner', '… Kommen Sie bitte. Jetzt.', '… Please come. Now.'),
        ),
        r(
          'May we come over?',
          'Können wir kommen?',
          'Können wir ___?',
          {
            also: [
              'Dürfen wir kommen',
              'Kann ich kommen',
              'Können wir jetzt kommen',
              'Wir kommen',
              'Ich komme',
            ],
            words: [['kommen', 'to come']],
            to: 'come',
          },
          l('Frau Wagner', 'Ja. Ich mache Tee.', 'Yes. I’ll make tea.'),
        ),
      ),
      turn(
        'emil',
        [l('Frau Wagner', 'Emil? Haben Sie „Emil“ gesagt?', 'Emil? Did you say “Emil”?')],
        'The door opens before you can put your phone away.',
        r(
          'Yes. This letter is for you',
          'Ja. Dieser Brief ist für Sie.',
          'Ja. Dieser Brief ist ___ Sie.',
          {
            also: [
              'Ja der Brief ist für Sie',
              'Der Brief ist für Sie',
              'Ja für Sie',
              'Ja das ist für Sie',
            ],
            words: [['dieser Brief', 'this letter']],
            slip: {
              said: 'Ja. Dieser Brief ist für dich.',
              why: 'You say Sie to Frau Wagner: für Sie.',
            },
            to: 'come',
          },
          l('Frau Wagner', 'Kommen Sie. Setzen Sie sich.', 'Come in. Sit down.'),
        ),
      ),
    ],
    endings: [
      {
        id: 'come',
        title: 'Leni',
        text: 'She holds the blue letter in both hands for a very long time. Then she says: “Ich erzähle Ihnen alles. Aber zuerst Kuchen.”',
      },
    ],
    teaser: 'Next: what happened at the station in May 1974.',
  },
  {
    ...base,
    id: 'de-a1-story-19',
    number: 19,
    title: 'Was ist passiert?',
    setting:
      'Frau Wagner’s kitchen. The old wardrobe in your room was once hers. She has a story to tell.',
    practises: 'Ask and say what happened',
    icon: 'book-heart-outline',
    after: 'de-a1-u19-perfekt',
    turns: [
      turn(
        'start',
        [
          l(
            'Frau Wagner',
            'Emil und ich haben zusammen gearbeitet. Bei der Post.',
            'Emil and I worked together. At the post office.',
          ),
        ],
        'She smiles at the table. Help her go on.',
        r(
          'And then?',
          'Und dann?',
          'Und ___?',
          {
            also: ['Und was ist dann passiert', 'Was ist dann passiert', 'Echt und dann', 'Dann'],
            words: [['dann', 'then']],
          },
          l('Frau Wagner', 'Dann haben wir viel getanzt!', 'Then we danced a lot!'),
        ),
        r(
          'Did you like him?',
          'Haben Sie ihn gern gehabt?',
          'Haben Sie ihn gern ___?',
          {
            also: [
              'Haben Sie Emil geliebt',
              'Haben Sie ihn geliebt',
              'War er nett',
              'War Emil nett',
            ],
            words: [['gern haben', 'to be fond of']],
          },
          l('Frau Wagner', 'Sehr. Er hat immer gelacht.', 'Very much. He was always laughing.'),
        ),
      ),
      turn(
        'may',
        [
          l(
            'Frau Wagner',
            'Im Mai hat er in Stralsund Arbeit gefunden.',
            'In May he found work in Stralsund.',
          ),
          l(
            'Frau Wagner',
            'Er hat gesagt: Ich schreibe dir einen Brief.',
            'He said: I’ll write you a letter.',
          ),
        ],
        'You look at the blue envelope. You already know the rest.',
        r(
          'And you did not read it',
          'Und Sie haben den Brief nicht gelesen.',
          'Und Sie haben den Brief nicht ___.',
          {
            also: [
              'Sie haben den Brief nicht gelesen',
              'Haben Sie den Brief gelesen',
              'Den Brief haben Sie nicht gelesen',
            ],
            words: [['gelesen', 'read (past)']],
            slip: {
              said: 'Und Sie haben nicht gelesen den Brief.',
              why: 'The participle goes to the very end: … nicht gelesen.',
            },
          },
          l('Frau Wagner', 'Nein. Ich habe gewartet. Und gewartet.', 'No. I waited. And waited.'),
        ),
        r(
          'Did you wait for long?',
          'Haben Sie lange gewartet?',
          'Haben Sie lange ___?',
          {
            also: ['Wie lange haben Sie gewartet', 'Haben Sie gewartet', 'Und Sie haben gewartet'],
            words: [['gewartet', 'waited']],
          },
          l(
            'Frau Wagner',
            'Ein Jahr. Dann habe ich Herrn Wagner getroffen.',
            'A year. Then I met Mr Wagner.',
          ),
        ),
      ),
      turn(
        'read',
        [
          l(
            'Frau Wagner',
            'Meine Brille … Können Sie das lesen, bitte?',
            'My glasses … Could you read it, please?',
          ),
        ],
        'She pushes the letter across the table. Read the line aloud.',
        r(
          'Read: “I am waiting at the station. Yours, Emil.”',
          'Ich warte am Bahnhof. Dein Emil.',
          'Ich ___ am Bahnhof. Dein Emil.',
          {
            also: ['Ich warte am Bahnhof', 'Er wartet am Bahnhof', 'Ich warte am Bahnhof Emil'],
            words: [['am Bahnhof', 'at the station']],
          },
          l(
            'Frau Wagner',
            'Am Bahnhof. Er hat gewartet. Er auch!',
            'At the station. He waited. He did too!',
          ),
        ),
        r(
          'I would rather you read it',
          'Lesen Sie es lieber selbst.',
          'Lesen Sie es ___ selbst.',
          {
            also: [
              'Nein der Brief ist für Sie',
              'Das ist privat',
              'Sie können das lesen',
              'Lieber Sie',
            ],
            words: [['selbst', 'yourself']],
          },
          l(
            'Frau Wagner',
            '„Ich warte am Bahnhof.“ Er hat gewartet!',
            '“I’m waiting at the station.” He waited!',
          ),
        ),
      ),
      turn(
        'news',
        [l('Frau Wagner', 'Ob er noch lebt?', 'I wonder if he’s still alive?')],
        'You have been to Dresden. You know something she does not.',
        r(
          'Yes! He lives in Stralsund',
          'Ja! Er wohnt in Stralsund.',
          'Ja! Er ___ in Stralsund.',
          {
            also: [
              'Er wohnt in Stralsund',
              'Ja er lebt',
              'Er lebt in Stralsund',
              'Ja er wohnt am Meer',
              'Ja in Stralsund',
            ],
            words: [['er wohnt', 'he lives']],
            to: 'go',
          },
          l('Frau Wagner', 'Emil. Am Meer. Natürlich.', 'Emil. By the sea. Of course.'),
          l('Frau Wagner', 'Fahren Sie hin? Für mich?', 'Would you go there? For me?'),
        ),
        r(
          'I spoke to his brother',
          'Ich habe mit seinem Bruder gesprochen!',
          'Ich habe mit seinem Bruder ___!',
          {
            also: [
              'Ich habe seinen Bruder getroffen',
              'Wir haben seinen Bruder getroffen',
              'Wir haben mit seinem Bruder gesprochen',
              'Sein Bruder wohnt in Dresden',
            ],
            words: [['gesprochen', 'spoken']],
            to: 'write',
          },
          l('Frau Wagner', 'Was? Und? Lebt er? Wo?', 'What? And? Is he alive? Where?'),
          l('Frau Wagner', 'Wir schreiben ihm. Heute!', 'We’ll write to him. Today!'),
        ),
      ),
    ],
    endings: [
      {
        id: 'go',
        title: 'Fahren Sie hin?',
        text: 'You promise. Krümel sits on the envelope, as if to say: me too.',
      },
      {
        id: 'write',
        title: 'Fünfzig Jahre später',
        text: 'It takes three hours and seven sheets of paper. In the end there is one sentence: “Lieber Emil, der Zug war zu spät.”',
      },
    ],
    teaser: 'Next: a suitcase, a small hotel and the Baltic Sea.',
  },
];
