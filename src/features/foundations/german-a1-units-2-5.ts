import { build, choose, form, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// German A1 units 2 to 5: where you are from, numbers and names, family, the café.
// Rebuilt to the content standard in December 2026 (docs/german-a1-review.md).

const text1 =
  'Liebe Paula,\nich bin jetzt in Leipzig! Ich wohne bei Familie Becker. Mein Deutschkurs ist super. Die Leute im Kurs kommen aus Polen, aus der Türkei und aus Ägypten. Im Kurs sprechen wir nur Deutsch. Abends lerne ich mit Karim. Er kommt aus Ägypten und spricht sehr gut Englisch.\nViele Grüße\nMaria';

const text2 =
  'Hallo Alex,\nam Samstag kommen meine Eltern nach Leipzig. Mein Vater hat Geburtstag, er wird sechzig! Meine Oma kommt auch mit. Wir gehen zusammen essen. Jonas kommt leider nicht, er ist am Wochenende in Hamburg. Kommst du mit?\nLiebe Grüße\nLena';

export const germanA1Units2to5 = [
  ...defineUnit(
    'DE',
    'A1',
    {
      id: 'de-a1-u2',
      number: 2,
      icon: 'earth',
      title: 'Woher kommst du?',
      canDo:
        'Say where you are from, where you live and which languages you speak, and ask others.',
    },
    [
      {
        id: 'de-a1-u2-countries',
        session: 'Words',
        title: 'Where from, where to live',
        outcome: 'Say where you come from and where you live, and ask back.',
        minutes: 6,
        steps: [
          scene(
            'Coffee break at the course',
            'In the break, Maria, Karim and Alex get to know each other.',
            [
              says('Maria', 'Karim, woher kommst du?', 'Karim, where are you from?', {
                real: 'Karim, wo kommst du her?',
              }),
              says(
                'Karim',
                'Ich komme aus Ägypten, aus Kairo. Und du?',
                'I am from Egypt, from Cairo. And you?',
                { real: 'Aus Ägypten, aus Kairo. Und du?' },
              ),
              says(
                'Maria',
                'Aus Brasilien. Ich wohne jetzt hier in Leipzig.',
                'From Brazil. I live here in Leipzig now.',
              ),
              says(
                'Karim',
                'Und welche Sprachen sprichst du?',
                'And which languages do you speak?',
                { real: 'Und was sprichst du so?' },
              ),
              says(
                'Maria',
                'Portugiesisch, Spanisch und ein bisschen Deutsch!',
                'Portuguese, Spanish and a little German!',
              ),
            ],
            'German uses aus for where you come from (aus Ägypten) and in for where you live (in Leipzig).',
          ),
          teach(
            'Where from, where you live',
            [
              'Woher kommst du?',
              'Where are you from?',
              'To someone you call Sie: Woher kommen Sie?',
            ],
            ['Ich komme aus Brasilien.', 'I am from Brazil.', 'aus + country or city.'],
            ['Wo wohnst du?', 'Where do you live?', 'To someone you call Sie: Wo wohnen Sie?'],
            ['Ich wohne in Leipzig.', 'I live in Leipzig.', 'in + city or country.'],
            ['jetzt', 'now'],
            ['hier', 'here'],
          ),
          choose(
            'Complete: Ich komme ___ Polen.',
            ['aus', 'in', 'bei'],
            'aus means from: Ich komme aus Polen.',
          ),
          type(
            'Complete: Ich wohne ___ Berlin.',
            ['in', 'Ich wohne in Berlin.'],
            'aus is where you come from',
            'in for where you live: Ich wohne in Berlin.',
          ),
          build(
            'Ask your new classmate: “Where do you live?”',
            'Wo wohnst du?',
            'Wo asks for a place. With du, the verb ends in -st.',
            { extra: ['wohne', 'Woher'] },
          ),
          match(
            'Match each question with an answer.',
            ['Woher kommst du?', 'Aus Polen.'],
            ['Wo wohnst du?', 'In Leipzig.'],
            ['Wie heißt du?', 'Karim.'],
            ['Wie geht’s?', 'Gut, danke.'],
          ),
          choose(
            'Listen. Where does Olga live now?',
            ['In Halle', 'In Poland', 'In Leipzig'],
            'Ich wohne jetzt in Halle. Aus Polen is where she is from.',
            { audio: 'Guten Tag! Ich bin Olga. Ich komme aus Polen und wohne jetzt in Halle.' },
          ),
          build(
            'Say: “I live in Leipzig now.”',
            'Ich wohne jetzt in Leipzig.',
            'Jetzt usually comes right after the verb. If you start with Jetzt, the verb still comes second: Jetzt wohne ich in Leipzig.',
            { extra: ['komme'], also: ['Jetzt wohne ich in Leipzig.'] },
          ),
          type(
            'Write in German: “I am from India.”',
            ['Ich komme aus Indien.', 'Ich bin aus Indien.'],
            'Ich komme + aus + Indien.',
            'Ich komme aus Indien and Ich bin aus Indien are both natural.',
          ),
          speak(
            'Meet someone in the break: say hello, your name, where you are from and where you live. Use your own details.',
            [
              'Hallo! Ich bin Alex. Freut mich!',
              'Ich komme aus Kanada.',
              'Ich wohne jetzt in Leipzig.',
            ],
            {
              tip: 'In ich and Indien, ch is soft, like a whispered “h” after “ee”. It is not k and not sh.',
            },
          ),
        ],
      },
      {
        id: 'de-a1-u2-languages',
        session: 'More words',
        title: 'Languages, and countries with der, die, den',
        outcome: 'Say which languages you speak, and name countries that need an article.',
        minutes: 6,
        steps: [
          teach(
            'Languages',
            [
              'Ich spreche Englisch.',
              'I speak English.',
              'Most language names end in -isch: Arabisch, Türkisch, Polnisch, Spanisch. They start with a capital letter.',
            ],
            [
              'Sprichst du Deutsch?',
              'Do you speak German?',
              'sprechen changes its vowel: du sprichst, er spricht.',
            ],
            [
              'ein bisschen',
              'a little',
              'Ich spreche ein bisschen Deutsch. Honest and very useful.',
            ],
            ['Welche Sprachen sprechen Sie?', 'Which languages do you speak?'],
          ),
          choose(
            'Listen. Which languages does Karim speak?',
            [
              'Arabic, English and a little German',
              'Arabic and German',
              'English and a little Arabic',
            ],
            'You heard “Arabisch, Englisch und ein bisschen Deutsch”.',
            { audio: 'Ich spreche Arabisch, Englisch und ein bisschen Deutsch.' },
          ),
          type(
            'Write: “I speak a little German.”',
            [
              'Ich spreche ein bisschen Deutsch.',
              'Ich spreche etwas Deutsch.',
              'Ich kann ein bisschen Deutsch.',
            ],
            'Ich spreche ein …',
            'Ein bisschen Deutsch: honest, and it makes people speak more slowly.',
          ),
          build(
            'Ask a friend: “Which languages do you speak?”',
            'Welche Sprachen sprichst du?',
            'With du, sprechen becomes sprichst.',
            { extra: ['sprechst'] },
          ),
          teach(
            'Countries with der, die or den',
            [
              'aus der Türkei',
              'from Turkey',
              'Most countries have no article (aus Indien, aus Polen), but a few do: die Türkei becomes aus der Türkei.',
            ],
            ['aus der Schweiz', 'from Switzerland'],
            ['aus der Ukraine', 'from Ukraine'],
            [
              'aus den USA',
              'from the USA',
              'Plural: die USA, aus den USA. And with der: aus dem Iran.',
            ],
          ),
          match(
            'Match the countries.',
            ['Deutschland', 'Germany'],
            ['Österreich', 'Austria'],
            ['die Schweiz', 'Switzerland'],
            ['Ägypten', 'Egypt'],
            ['Indien', 'India'],
          ),
          choose(
            'Which country needs “aus der …”?',
            ['die Türkei', 'Polen', 'Indien'],
            'Die Türkei has an article, so: aus der Türkei. Polen and Indien have none.',
          ),
          type(
            'Say that you are from Switzerland.',
            ['Ich komme aus der Schweiz.', 'Ich bin aus der Schweiz.'],
            'die Schweiz → aus der …',
            'Die Schweiz becomes aus der Schweiz.',
          ),
          build(
            'Say: “I am from Ukraine and I live here now.”',
            'Ich komme aus der Ukraine und wohne jetzt hier.',
            'After und you do not need ich again.',
            { extra: ['den'], also: ['Ich wohne jetzt hier und komme aus der Ukraine.'] },
          ),
          speak('Tell a new classmate about your country and your languages, then ask back.', [
            'Hallo! Ich komme aus der Türkei.',
            'Ich spreche Türkisch, Englisch und ein bisschen Deutsch.',
            'Und du? Woher kommst du?',
          ]),
        ],
      },
      {
        id: 'de-a1-u2-verbs',
        session: 'Grammar',
        title: 'Verb endings: ich wohne, du wohnst',
        outcome: 'Use the right verb ending for every person and ask yes/no questions.',
        minutes: 7,
        steps: [
          rule(
            'Present tense: the ending follows the person',
            'Take the infinitive (wohnen), drop -en, and add the ending for the person. Most German verbs work like this.',
            {
              table: [
                ['ich wohne', '-e'],
                ['du wohnst', '-st'],
                ['er / sie / es wohnt', '-t'],
                ['wir wohnen', '-en'],
                ['ihr wohnt', '-t'],
                ['sie / Sie wohnen', '-en'],
              ],
              examples: ['Wir wohnen in Leipzig.', 'Wohnt ihr auch hier?'],
            },
          ),
          type(
            'Complete: Maria ___ aus Brasilien. (kommen)',
            ['kommt', 'Maria kommt aus Brasilien.'],
            'er / sie: -t',
            'er / sie: -t. Maria kommt aus Brasilien.',
          ),
          build(
            'Say: “We are learning German.”',
            'Wir lernen Deutsch.',
            'wir: -en. Wir lernen Deutsch. One German present tense covers “we learn” and “we are learning”.',
            { extra: ['lernt', 'lernst'] },
          ),
          choose(
            'You ask two friends. Complete: Woher ___ ihr?',
            ['kommt', 'kommen', 'kommst'],
            'ihr is “you” for two or more people you call du. Its ending is -t: ihr kommt.',
          ),
          rule(
            'Two small exceptions',
            'If the stem ends in -t or -d, add an e before -st and -t so you can say it: arbeiten → du arbeitest, er arbeitet. If the stem ends in -s, -ß or -z, the du form adds only -t: heißen → du heißt.',
            {
              table: [
                ['du arbeitest', 'not: du arbeitst'],
                ['er arbeitet', 'not: er arbeitt'],
                ['du heißt', 'not: du heißst'],
              ],
            },
          ),
          type(
            'Complete: Du ___ in Leipzig, oder? (arbeiten)',
            ['arbeitest', 'Du arbeitest in Leipzig, oder?'],
            'The stem ends in t: add an e.',
            'The stem arbeit- ends in t, so you get -est: du arbeitest.',
          ),
          rule(
            'sprechen: a vowel that changes',
            'Some common verbs change their vowel with du and er / sie: sprechen → du sprichst, er spricht. For now, learn these forms as you meet them. The pattern comes in Scene 9.',
            {
              table: [
                ['ich spreche', 'I speak'],
                ['du sprichst', 'you speak'],
                ['er / sie spricht', 'he / she speaks'],
                ['wir / sie / Sie sprechen', 'we / they / you speak'],
              ],
            },
          ),
          choose(
            'Complete: Karim ___ Arabisch.',
            ['spricht', 'sprecht', 'sprechen'],
            'sprechen changes to spricht with er / sie.',
          ),
          teach(
            'Useful verbs',
            ['arbeiten', 'to work', 'Ich arbeite hier.'],
            ['lernen', 'to learn', 'Ich lerne Deutsch.'],
            [
              'studieren',
              'to study (at university)',
              'Only for university: Ich studiere Informatik. For a language course, say lernen.',
            ],
            ['machen', 'to do, to make', 'Was machst du? What are you doing? / What do you do?'],
          ),
          choose(
            'Alex goes to a language school. Which sentence is right?',
            ['Ich lerne Deutsch.', 'Ich studiere Deutsch.', 'Ich lernst Deutsch.'],
            'At a language course you lernen. Ich studiere Deutsch would mean German is your subject at university.',
          ),
          build(
            'Ask a friend: “Do you speak English?”',
            'Sprichst du Englisch?',
            'A yes/no question starts with the verb: Sprichst du Englisch?',
            { extra: ['Sprechen'] },
          ),
          type(
            'Write: “We live in Hamburg.”',
            ['Wir wohnen in Hamburg.', 'Wir leben in Hamburg.'],
            'wir + the -en form of wohnen.',
            'wir wohnen: the wir form looks like the infinitive.',
          ),
          type(
            'Ask two friends: “Where are you from?”',
            ['Woher kommt ihr?', 'Wo kommt ihr her?'],
            'Woher + kommt + ihr?',
            'ihr kommt: -t, like er kommt.',
          ),
          speak('Tell a new friend about yourself and about Jonas.', [
            'Hallo! Ich bin Alex. Freut mich!',
            'Ich wohne in Leipzig und lerne Deutsch.',
            'Jonas kommt aus Hamburg.',
            'Er spricht Englisch und ein bisschen Spanisch.',
          ]),
        ],
      },
      {
        id: 'de-a1-u2-real',
        session: 'Real talk',
        title: '“Wo kommst du her?” How people really ask',
        outcome: 'Understand the everyday versions of these questions and react naturally.',
        minutes: 6,
        steps: [
          scene(
            'Dinner in the shared flat',
            'Jonas cooks pasta and asks Alex the usual questions, the way people really talk.',
            [
              says('Jonas', 'Und woher kommst du?', 'So, where are you from?', {
                real: 'Und, wo kommst du eigentlich her?',
              }),
              says('Alex', 'Ich komme aus Kanada, aus Toronto.', 'From Canada, from Toronto.', {
                real: 'Aus Kanada, aus Toronto.',
              }),
              says(
                'Jonas',
                'Cool! Wie lange bist du schon in Leipzig?',
                'Cool! How long have you been in Leipzig?',
                { real: 'Ach, cool! Und wie lange bist du schon hier?' },
              ),
              says('Alex', 'Seit zwei Wochen.', 'For two weeks.'),
              says('Jonas', 'Und gefällt es dir hier?', 'And do you like it here?', {
                real: 'Und, gefällt’s dir?',
              }),
              says(
                'Alex',
                'Ja, sehr! Aber das Deutsch hier ist schwer.',
                'Yes, a lot! But the German here is (really) hard.',
                { real: 'Ja, total! Aber das Deutsch hier ist echt schwer.' },
              ),
              says(
                'Jonas',
                'Das ist Sächsisch. Das verstehe ich auch nicht!',
                'That’s Saxon dialect. I don’t understand it either!',
                { real: 'Ach, das ist Sächsisch. Das versteh ich auch nicht!' },
              ),
            ],
            'Wo kommst du her? is the everyday way to say Woher kommst du?: the word splits into wo … her. Eigentlich (actually) makes the question sound relaxed. And yes, people in Leipzig speak Saxon dialect, which other Germans find hard too.',
          ),
          teach(
            'Everyday versions',
            [
              'Wo kommst du her?',
              'Where are you from?',
              'The everyday spoken form of Woher kommst du?',
            ],
            ['Ich bin aus Kanada.', 'I am from Canada.', 'As common as Ich komme aus Kanada.'],
            [
              'Wie lange bist du schon hier?',
              'How long have you been here?',
              'German uses the present tense here: bist … schon.',
            ],
            [
              'seit zwei Wochen',
              'for two weeks',
              'seit + the present tense, for something that is still going on.',
            ],
            ['Gefällt’s dir?', 'Do you like it?', 'Short for Gefällt es dir? Answer: Ja, sehr!'],
          ),
          type(
            'Jonas asks: “Wo kommst du her?” You are from Canada. Answer him.',
            ['Ich bin aus Kanada.', 'Ich komme aus Kanada.', 'Aus Kanada.'],
            'aus + Kanada',
            'Wo kommst du her? is the everyday way to ask Woher kommst du?',
          ),
          choose(
            'How do you say “I have been here for two weeks”?',
            [
              'Ich bin seit zwei Wochen hier.',
              'Ich war zwei Wochen hier.',
              'Ich bin für zwei Wochen hier.',
            ],
            'German uses seit + present tense for something still going on. Ich bin für zwei Wochen hier means your whole stay is two weeks.',
          ),
          teach(
            'Reacting',
            ['Echt?', 'Really?', 'Very common in speech.'],
            ['Ach, schön!', 'Oh, nice!'],
            ['Und du so?', 'And you?', 'Very casual: and what about you?'],
          ),
          match(
            'Match the reactions.',
            ['Echt?', 'Really?'],
            ['Ach, schön!', 'Oh, nice!'],
            ['Und du so?', 'And you? (casual)'],
            ['Genau.', 'Exactly.'],
          ),
          rule(
            'A question to ask with care',
            'If someone says “Ich komme aus Köln”, take that as the answer. “Und woher kommst du wirklich?” (where are you really from?) can hurt people who are just as German as anyone. Ask about languages instead.',
          ),
          choose(
            'Aylin says: “Ich komme aus Köln.” What is a friendly next question?',
            [
              'Ach, cool! Wie lange bist du schon in Leipzig?',
              'Nein, woher kommst du wirklich?',
              'Sprichst du Deutsch?',
            ],
            'Take Köln as the answer and keep talking. The other questions can sound as if you do not see her as German.',
          ),
          choose(
            'Listen. How long has Jonas lived in Leipzig?',
            ['For two years', 'For two weeks', 'He lives in Hamburg'],
            'You heard “seit zwei Jahren”: for two years. Wochen would be weeks.',
            { audio: 'Ich bin aus Hamburg, aber ich wohne seit zwei Jahren in Leipzig.' },
          ),
          build(
            'Ask casually: “Where are you from?”',
            'Wo kommst du her?',
            'Wo at the start, her at the end: Wo kommst du her?',
            { extra: ['bist'] },
          ),
          type(
            'Answer Jonas: “For two weeks.”',
            ['Seit zwei Wochen.'],
            'seit + zwei Wochen',
            'Seit zwei Wochen: for two weeks, and you are still here.',
          ),
          speak(
            'Have the dinner conversation: say where you are from and how long you have been here, then react to Jonas. Use your own details.',
            ['Ich bin aus Kanada.', 'Seit zwei Wochen.', 'Echt? Cool!'],
            {
              tip: 'In echt and ich, ch is the soft sound at the front of the mouth. In ach and auch, it comes from the back.',
            },
          ),
        ],
      },
      {
        id: 'de-a1-u2-exam',
        session: 'Exam task',
        title: 'Goethe A1 practice: read a message, introduce yourself',
        outcome: 'Exam practice: a short message and where you live.',
        minutes: 6,
        steps: [
          rule(
            'The exam: Lesen Teil 1',
            'In Goethe-Zertifikat A1 Lesen Teil 1, you read two short texts, such as an email or a message, and decide whether five sentences are richtig (true) or falsch (false). Read the sentences first, then find the place in the text.',
          ),
          teach(
            'Words in emails and exams',
            ['richtig', 'true, correct'],
            ['falsch', 'false, wrong'],
            [
              'Liebe Paula, …',
              'Dear Paula, …',
              'Lieber for a man: Lieber Jonas. In casual messages, people write Hallo Paula or Hi Paula.',
            ],
            ['Viele Grüße', 'Best wishes', 'The usual way to end an email.'],
          ),
          choose(
            'Maria wohnt in Leipzig.',
            ['Richtig', 'Falsch', 'The text does not say'],
            '“Ich bin jetzt in Leipzig! Ich wohne bei Familie Becker.”',
            { context: text1 },
          ),
          type(
            'Which language do they speak in the course? Write it.',
            ['Deutsch', 'nur Deutsch'],
            'Find “Im Kurs sprechen wir …”.',
            '“Im Kurs sprechen wir nur Deutsch.” Karim speaks good English, but not in class.',
            { context: text1 },
          ),
          type(
            'Woher kommt Karim? Write the country.',
            ['Ägypten', 'aus Ägypten'],
            'Find “Er kommt aus …” in the email.',
            '“Er kommt aus Ägypten.” Die Türkei and Polen are where other people in the course come from: exam texts often name the wrong answers too.',
            { context: text1 },
          ),
          rule(
            'Sprechen Teil 1: Land, Wohnort, Sprachen',
            'For each card, say one clear sentence. Short and correct is better than long and risky.',
            {
              table: [
                ['Land', 'Ich komme aus …'],
                ['Wohnort', 'Ich wohne in …'],
                ['Sprachen', 'Ich spreche …'],
              ],
            },
          ),
          choose(
            'The card says “Wohnort”. What do you say?',
            ['Ich wohne in Leipzig.', 'Ich komme aus Kanada.', 'Ich spreche Englisch.'],
            'Wohnort is where you live.',
          ),
          type(
            'The card says “Land”. You are from Canada. Write your sentence.',
            ['Ich komme aus Kanada.', 'Ich bin aus Kanada.'],
            'Ich komme …',
            'Land means country: say where you come from.',
          ),
          match(
            'Scene 2 review: match the pairs.',
            ['Woher kommst du?', 'Where are you from?'],
            ['Wo wohnst du?', 'Where do you live?'],
            ['ein bisschen', 'a little'],
            ['seit zwei Wochen', 'for two weeks'],
            ['Ich lerne Deutsch.', 'I am learning German.'],
          ),
          speak(
            'Answer the cards Name, Land, Wohnort and Sprachen about yourself, one sentence each.',
            [
              'Ich heiße Alex.',
              'Ich komme aus Kanada.',
              'Ich wohne in Leipzig.',
              'Ich spreche Englisch und ein bisschen Deutsch.',
            ],
          ),
        ],
      },
    ],
  ),
  ...defineUnit(
    'DE',
    'A1',
    {
      id: 'de-a1-u3',
      number: 3,
      icon: 'numeric',
      title: 'Zahlen, Alter, Namen',
      canDo:
        'Understand and say numbers, ages, prices and phone numbers, and spell your name the German way.',
    },
    [
      {
        id: 'de-a1-u3-numbers',
        session: 'Words',
        title: 'Numbers from 0 to 20',
        outcome: 'Count to twenty and catch numbers when people say them quickly.',
        minutes: 6,
        steps: [
          scene(
            'At the gym',
            'Alex joins a gym. The trainer gives out a locker key.',
            [
              says(
                'Trainer',
                'Hallo! Du bist neu, oder? Hier ist dein Schlüssel: Nummer zwölf.',
                'Hi! You are new, right? Here is your key: number twelve.',
                { real: 'Hi! Bist neu, oder? Hier, dein Schlüssel. Die Zwölf.' },
              ),
              says('Alex', 'Zwölf? Danke!', 'Twelve? Thanks!'),
              says('Trainer', 'Und der Kurs ist in Raum drei.', 'And the class is in room three.'),
              says('Alex', 'Raum drei. Okay!', 'Room three. OK!'),
              says('Trainer', 'Viel Spaß!', 'Have fun!'),
            ],
            'Gyms usually use du, even with new people. And numbers used as names are feminine: die Zwölf (locker 12), die Elf (tram number 11).',
          ),
          teach(
            'Numbers from 0 to 10',
            [
              'null, eins, zwei, drei',
              '0, 1, 2, 3',
              'Eins when you count; before a noun it is ein or eine.',
            ],
            ['vier, fünf, sechs', '4, 5, 6', 'In sechs, chs sounds like ks.'],
            ['sieben, acht, neun, zehn', '7, 8, 9, 10', 'The z in zehn sounds like ts.'],
          ),
          match(
            'Match the numbers.',
            ['drei', '3'],
            ['acht', '8'],
            ['fünf', '5'],
            ['zehn', '10'],
            ['sechs', '6'],
          ),
          choose(
            'Listen. Which room?',
            ['Room 9', 'Room 5', 'Room 10'],
            'You heard “Raum neun”: room nine.',
            { audio: 'Der Kurs ist in Raum neun.' },
          ),
          teach(
            'Numbers from 11 to 20',
            ['elf, zwölf', '11, 12', 'Special words, like eleven and twelve.'],
            ['dreizehn, vierzehn, fünfzehn', '13, 14, 15', 'Number + zehn, like English -teen.'],
            [
              'sechzehn, siebzehn',
              '16, 17',
              'Careful: sechzehn drops the s of sechs, and siebzehn drops the -en of sieben.',
            ],
            ['achtzehn, neunzehn, zwanzig', '18, 19, 20'],
            [
              'zwo',
              'two',
              'On the phone and in announcements, people often say zwo, so it is not confused with drei.',
            ],
          ),
          type(
            'Write 17 as a word.',
            ['siebzehn'],
            'sieben + zehn, but shorter',
            'siebzehn: sieben loses -en. Siebzig is 70.',
          ),
          choose(
            'Listen. Which locker number?',
            ['16', '6', '60'],
            'You heard “sechzehn”: 16. Sechs is 6 and sechzig is 60.',
            { audio: 'Ihr Schrank ist die Nummer sechzehn.' },
          ),
          build(
            'You did not catch the room number. Ask: “Sorry? Room thirteen or thirty?”',
            'Wie bitte? Raum dreizehn oder dreißig?',
            'Asking back with both numbers is what people do on the phone, too.',
            { extra: ['zehn'] },
          ),
          build(
            'Say: “The class is in room twelve.”',
            'Der Kurs ist in Raum zwölf.',
            'in Raum zwölf: in room twelve. No article before a room number.',
            { extra: ['zwanzig'] },
          ),
          type(
            'Write 13 as a word.',
            ['dreizehn'],
            'drei + zehn',
            'dreizehn: three + ten, like thirteen.',
          ),
          speak(
            'Count from zero to twenty, then greet the trainer and say your locker number.',
            [
              'null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn',
              'elf, zwölf, dreizehn, vierzehn, fünfzehn',
              'Hallo! Ich bin Alex. Freut mich!',
              'Wie bitte? Noch mal, bitte.',
              'Ach so! Meine Nummer ist zwölf.',
            ],
            { tip: 'In zwölf, ö is the e of “her” said with rounded lips, and z is ts: tsvölf.' },
          ),
        ],
      },
      {
        id: 'de-a1-u3-age-prices',
        session: 'Grammar',
        title: 'From 21 to 100: age and prices',
        outcome: 'Say big numbers the German way, give your age and understand prices.',
        minutes: 6,
        steps: [
          rule(
            'Units first, then tens',
            'From 21, German says the units first, then und, then the tens, all in one word: 21 is einundzwanzig, “one-and-twenty”. When you hear a number, write the second digit first.',
            {
              table: [
                ['21', 'einundzwanzig'],
                ['34', 'vierunddreißig'],
                ['47', 'siebenundvierzig'],
                ['58', 'achtundfünfzig'],
                ['99', 'neunundneunzig'],
                ['100', 'hundert'],
              ],
            },
          ),
          teach(
            'The tens',
            ['zwanzig, dreißig, vierzig', '20, 30, 40', 'Dreißig ends in -ßig, not -zig.'],
            [
              'fünfzig, sechzig, siebzig',
              '50, 60, 70',
              'Sechzig and siebzig are shortened, like sechzehn and siebzehn.',
            ],
            ['achtzig, neunzig, hundert', '80, 90, 100'],
          ),
          type(
            'Write 63 as a word.',
            ['dreiundsechzig'],
            'Units first: drei + und + …',
            'Units first: drei-und-sechzig, three and sixty.',
          ),
          choose(
            'Listen and choose the number.',
            ['48', '84', '40'],
            'acht-und-vierzig: eight and forty, 48.',
            { audio: 'achtundvierzig' },
          ),
          rule(
            'Prices',
            'Prices are written with a comma: 3,50 €. People say the euros, then the cents, without “and”: drei Euro fünfzig. Euro does not change after a number: zehn Euro.',
            {
              examples: [
                'Das kostet drei Euro fünfzig.',
                'Was kostet das?',
                'Das macht zwölf Euro.',
              ],
            },
          ),
          type(
            'Listen. How much do you pay? Write it like 4,50.',
            ['23,50', '23.50', '23,50 €', '23,50 Euro'],
            'Write the second digit first.',
            'drei-und-zwanzig Euro fünfzig: 23,50 €.',
            { audio: 'Das macht dreiundzwanzig Euro fünfzig.' },
          ),
          teach(
            'Age and prices',
            ['Wie alt bist du?', 'How old are you?', 'Sie: Wie alt sind Sie?'],
            [
              'Ich bin dreißig.',
              'I am thirty.',
              'You can add Jahre alt: Ich bin dreißig Jahre alt.',
            ],
            ['Was kostet das?', 'How much is it?'],
            ['Das macht …', 'That comes to …', 'What you hear at the till.'],
          ),
          type(
            'Lena is 27. Write what she says.',
            [
              'Ich bin siebenundzwanzig.',
              'Ich bin siebenundzwanzig Jahre alt.',
              'Ich bin 27.',
              'Ich bin 27 Jahre alt.',
            ],
            'Ich bin … (one long word)',
            'German uses sein for age, like English: Ich bin siebenundzwanzig.',
          ),
          build('Ask a friend: “How old are you?”', 'Wie alt bist du?', 'Wie alt + verb + du?', {
            extra: ['sind'],
          }),
          choose(
            'Look at the menu. What does the cake cost?',
            ['drei Euro neunzig', 'neun Euro dreißig', 'drei Euro neunzehn'],
            'Kuchen (cake) costs 3,90 €: drei Euro neunzig.',
            { context: 'Kaffee 2,80 €\nTee 2,50 €\nKuchen 3,90 €' },
          ),
          type(
            'Write 45 as a word.',
            ['fünfundvierzig'],
            'Units first: fünf + und + vierzig.',
            'fünfundvierzig: five and forty.',
          ),
          speak('Say your age. Then ask for a price, ask to hear it again, and repeat it.', [
            'Hallo! Ich bin dreißig. Und du?',
            'Entschuldigung! Was kostet das?',
            'Wie bitte? Langsamer, bitte.',
            'Ach so! Zwei Euro achtzig. Danke!',
          ]),
        ],
      },
      {
        id: 'de-a1-u3-spelling',
        session: 'Real talk',
        title: 'Spell your name',
        outcome: 'Spell your name and write down a name you hear.',
        minutes: 6,
        steps: [
          scene(
            'A call to the gym',
            'Alex calls a gym to book a trial session. The receptionist needs a name and a number.',
            [
              says(
                'Rezeption',
                'Fitnessstudio Süd, guten Tag! Was kann ich für Sie tun?',
                'Fitness Studio Süd, hello! What can I do for you?',
              ),
              says(
                'Alex',
                'Guten Tag! Ich möchte ein Probetraining machen.',
                'Hello! I would like to do a trial session.',
              ),
              says(
                'Rezeption',
                'Gern. Wie ist Ihr Name, bitte?',
                'Sure. What is your name, please?',
              ),
              says('Alex', 'Novak.', 'Novak.'),
              says('Rezeption', 'Wie schreibt man das?', 'How do you spell that?'),
              says('Alex', 'N, O, V wie Viktor, A, K.', 'N, O, V as in Viktor, A, K.'),
              says('Rezeption', 'Danke. Und Ihre Handynummer?', 'Thanks. And your mobile number?'),
              says(
                'Alex',
                'Null eins sieben sechs, zwei drei, vier vier, eins acht.',
                '0176 23 44 18.',
                { real: 'Null eins sieben sechs, zwo drei, vierundvierzig, achtzehn.' },
              ),
              says('Rezeption', 'Super, danke. Bis dann!', 'Great, thanks. See you!'),
            ],
            'Germans often say phone numbers in pairs (vierundvierzig, achtzehn) and use zwo for 2. Mobile numbers start with 015, 016 or 017. Mobile phone is das Handy.',
          ),
          teach(
            'Letters that sound different',
            [
              'A, E, I',
              'a, e, i',
              'A is “ah”, E is “eh”, I is “ee”. English speakers often mix up E and I.',
            ],
            ['J, V, W', 'j, v, w', 'J is “yot”, V is “fow”, W is “veh”.'],
            ['Y, Z', 'y, z', 'Y is “üpsilon”, Z is “tset”.'],
            [
              'Ä, Ö, Ü, ß',
              'a, o, u with umlaut; sharp s',
              'Say ä, ö, ü as their sounds, or A-Umlaut. ß is called Eszett.',
            ],
          ),
          choose(
            'Listen. Which name is spelled?',
            ['Wagner', 'Vagner', 'Wegner'],
            'W (veh), A (ah), G, N, E (eh), R: Wagner.',
            { audio: 'W, A, G, N, E, R' },
          ),
          type(
            'Listen and write the name.',
            ['Berg'],
            'Four letters. E is “eh”.',
            'B, E, R, G: Berg.',
            { audio: 'B, E, R, G', answerKind: 'text' },
          ),
          teach(
            'Spelling on the phone',
            [
              'Wie schreibt man das?',
              'How do you spell that?',
              'Literally: how does one write that? The everyday question.',
            ],
            [
              'Können Sie das buchstabieren?',
              'Can you spell that?',
              'Buchstabieren: to spell. You will hear it in the exam.',
            ],
            [
              'V wie Viktor',
              'V as in Viktor',
              'To be clear on the phone, people say a word for a letter. Many use traditional first names (A wie Anton, M wie Martha); the official standard since 2022 uses cities (L wie Leipzig). Any clear word works.',
            ],
            [
              'das Handy',
              'mobile phone',
              'A German word, even if it looks English. Handynummer: mobile number.',
            ],
          ),
          choose('Listen. Which letter?', ['J', 'Y', 'G'], 'J (yot) wie Julius.', {
            audio: 'J wie Julius',
          }),
          build(
            'Ask politely: “Can you spell that?”',
            'Können Sie das buchstabieren?',
            'A yes/no question: the verb können comes first, buchstabieren goes to the end.',
            { extra: ['heißen'] },
          ),
          type(
            'Write the everyday question “How do you spell that?”',
            ['Wie schreibt man das?'],
            'Wie + schreibt + man + das?',
            'Wie schreibt man das? is what people ask on the phone, in shops and at offices.',
          ),
          type(
            'Listen and write the first name.',
            ['Jan'],
            'The first letter is “yot”.',
            'J wie Julius, A, N: Jan.',
            { audio: 'J wie Julius, A, N', answerKind: 'text' },
          ),
          speak(
            'Say your family name and spell it, using “wie” for a letter that is easy to mishear. Use your own name.',
            ['Guten Tag! Mein Name ist Novak.', 'N, O, V wie Viktor, A, K.'],
          ),
        ],
      },
      {
        id: 'de-a1-u3-sounds',
        session: 'Sounds',
        title: 'schon or schön? Sounds that change the word',
        outcome: 'Hear and say the German sounds that English does not have.',
        minutes: 5,
        steps: [
          teach(
            'Two dots, another word',
            ['schon', 'already', 'A plain o, with round lips.'],
            ['schön', 'beautiful', 'Ö: say “ay”, keep your tongue still and round your lips.'],
            ['das Tier', 'animal', 'Ie is a long “ee”, with a smile.'],
            ['die Tür', 'door', 'Ü: say “ee”, keep your tongue still and round your lips.'],
          ),
          choose(
            'Listen. Which word?',
            ['die Tür', 'das Tier', 'der Tee'],
            'Round lips: Tür, the door. Tier, with a smile, is an animal.',
            { audio: 'Tür' },
          ),
          choose(
            'Listen. What does the word mean?',
            ['beautiful', 'already', 'animal'],
            'Schön, with round lips: beautiful. Schon is already.',
            { audio: 'schön' },
          ),
          type(
            'Listen and write the number as a word.',
            ['zwölf'],
            'It is 12. Which letter has two dots?',
            'Zwölf: z sounds like ts, and ö needs round lips.',
            { audio: 'zwölf', answerKind: 'text' },
          ),
          rule(
            'ch, ei and ie',
            'After i and e, ch is a soft hiss, like the h in “huge”. After a, o and u it is rough, at the back of the mouth. Ei sounds like “eye” and ie like “ee”: the second letter tells you.',
            {
              table: [
                ['Sprichst du Deutsch?', 'soft ch'],
                ['Gute Nacht!', 'rough ch'],
                ['eins, zwei, drei', '“eye”'],
                ['vier, sieben', '“ee”'],
              ],
              examples: ['Sprichst du Deutsch?', 'Gute Nacht!', 'eins, zwei, drei', 'vier, sieben'],
            },
          ),
          choose(
            'Which one has the rough ch, at the back of the mouth?',
            ['Gute Nacht!', 'Sprichst du Deutsch?', 'Ich bin Mia.'],
            'After a, ch is rough: Nacht. After i it is soft: sprichst, ich.',
          ),
          type(
            'Listen and write the question.',
            ['Wie heißt du?'],
            'One word has ie, the next has ei.',
            'Wie heißt du? Ie sounds like “ee”, ei like “eye”, and ß is a sharp s.',
            { audio: 'Wie heißt du?' },
          ),
          rule(
            'W, V, Z, St and Sp',
            'W sounds like English v, V usually like f, and Z like ts. At the start of a word, st is “sht” and sp is “shp”. At the end of a word, -er is a relaxed “uh”.',
            {
              table: [
                ['Wie? Wo?', 'v'],
                ['vier, vierzehn', 'f'],
                ['zwei, zehn', 'ts'],
                ['Sprichst du Spanisch?', 'shp'],
              ],
              examples: ['Wie? Wo?', 'vier, vierzehn', 'zwei, zehn', 'Sprichst du Spanisch?'],
            },
          ),
          type(
            'Listen and write the sentence.',
            ['Ich wohne in Wien.'],
            'The city is Vienna. Is it ei or ie?',
            'Ich wohne in Wien. The w sounds like v, and ie like “ee”.',
            { audio: 'Ich wohne in Wien.' },
          ),
          build(
            'Say: “Vienna is beautiful.”',
            'Wien ist schön.',
            'Schön has two dots. Schon would mean already.',
            { extra: ['schon'] },
          ),
          match(
            'Match the words.',
            ['schön', 'beautiful'],
            ['schon', 'already'],
            ['die Tür', 'door'],
            ['das Tier', 'animal'],
          ),
          speak(
            'Say each pair slowly, then faster. Only your lips move.',
            ['schon, schön', 'Tier, Tür', 'Tschüss! Schönen Tag noch!'],
            {
              tip: 'You do not need a perfect accent. These sounds matter because they change the word.',
            },
          ),
        ],
      },
      {
        id: 'de-a1-u3-contact',
        session: 'Real talk',
        title: 'Your number and your email',
        outcome: 'Give your phone number and email address, and write down someone else’s.',
        minutes: 6,
        steps: [
          teach(
            'On the phone',
            ['die Nummer', 'the number', 'Used as a name, a number is feminine: die Zwölf.'],
            [
              'Meine Nummer ist …',
              'My number is …',
              'Digit by digit or in pairs. Both are normal.',
            ],
            ['Moment, bitte.', 'One moment, please.', 'While you look for a pen.'],
            ['Stimmt.', 'That’s right.', 'Or: Genau.'],
          ),
          choose(
            'Listen. Which phone number?',
            ['0151 68 92 03', '0151 86 29 03', '0115 68 92 03'],
            'achtundsechzig is 68 and zweiundneunzig is 92: units first, so write the second digit first.',
            {
              audio:
                'Meine Nummer ist null eins fünf eins, achtundsechzig, zweiundneunzig, null drei.',
            },
          ),
          type(
            'Listen and write the number.',
            ['0163442091'],
            'Start: 0163 …',
            'Null eins sechs drei, vier vier, zwei null, neun eins.',
            {
              audio: 'Meine Nummer ist null eins sechs drei, vier vier, zwei null, neun eins.',
              answerKind: 'digits',
            },
          ),
          build(
            'Someone gives you a difficult name. Say: “One moment, please. How do you spell that?”',
            'Moment, bitte. Wie schreibt man das?',
            'Two short phrases, and you have time to write.',
            { extra: ['heißt'] },
          ),
          teach(
            'Email addresses',
            ['at', '@', 'Said as in English. Some people say Klammeraffe, “bracket monkey”.'],
            ['Punkt', 'dot (.)', 'Also a full stop.'],
            ['Bindestrich', 'hyphen (-)'],
            ['alles klein', 'all lower case', 'What people add when they spell an email address.'],
          ),
          choose(
            'Listen. Which email address?',
            ['alex.novak@web.de', 'alexnovak@web.de', 'alex.novak@web.com'],
            'alex Punkt novak at web Punkt D E: alex.novak@web.de. Germany’s domain is .de.',
            { audio: 'alex Punkt novak, at, web Punkt D E. Alles klein.' },
          ),
          type(
            'Listen and write the email address.',
            ['maria.costa@web.de'],
            'Punkt is a dot, at is @.',
            'maria Punkt costa at web Punkt D E: maria.costa@web.de.',
            { audio: 'maria Punkt costa, at, web Punkt D E', answerKind: 'email' },
          ),
          match(
            'How do you say it?',
            ['@', 'at'],
            ['.', 'Punkt'],
            ['-', 'Bindestrich'],
            ['abc, not ABC', 'alles klein'],
          ),
          speak('Give your phone number and your email address. Use your own, or invent them.', [
            'Guten Tag! Mein Name ist Novak.',
            'Meine Nummer ist null eins sieben sechs, zwo drei, vierundvierzig, achtzehn.',
            'Meine E-Mail ist alex Punkt novak, at, web Punkt D E.',
            'Genau, alles klein. Danke!',
          ]),
        ],
      },
      {
        id: 'de-a1-u3-exam',
        session: 'Exam task',
        title: 'Goethe A1 practice: numbers you hear, a form you fill',
        outcome: 'Exam practice: numbers, a form and your full introduction.',
        minutes: 7,
        steps: [
          rule(
            'The exam: listen for the final number',
            'In Goethe A1 Hören, speakers often say one number, then correct it or give another. The question asks for the final detail. Listen for words like nicht … sondern (not … but) and nein, Moment (no, wait).',
          ),
          choose(
            'Hören Teil 3: a phone message. Wo ist der Kurs morgen?',
            ['Raum 20', 'Raum 12', 'Raum 2'],
            '“Nicht in Raum zwölf, sondern in Raum zwanzig”: not 12 but 20. The first number is the trap.',
            {
              audio:
                'Hallo, hier ist Frau Schulz von der Sprachschule. Der Kurs ist morgen nicht in Raum zwölf, sondern in Raum zwanzig. Bis morgen!',
            },
          ),
          type(
            'Hören Teil 1. Wie alt ist Lena? Write the number.',
            ['27', 'siebenundzwanzig'],
            'She corrects herself after “Nein, Moment”.',
            '“Nein, Moment”: the speaker corrects himself. Lena is already (schon) 27.',
            { audio: 'Lena ist sechsundzwanzig. Nein, Moment, sie ist schon siebenundzwanzig!' },
          ),
          rule(
            'The exam: Schreiben Teil 1',
            'In Schreiben Teil 1, you read a short text about a person and fill five gaps in a form, such as Familienname, Alter, Wohnort or Telefonnummer. Copy names and numbers exactly from the text.',
          ),
          teach(
            'More words on forms',
            ['das Alter', 'age'],
            ['der Wohnort', 'place of residence', 'Where you live.'],
            [
              'die Straße',
              'street',
              'Often written Str.: Goethestr. 14. The house number comes after the street.',
            ],
            ['die Hausnummer', 'house number'],
            ['die Telefonnummer', 'phone number'],
          ),
          form(
            'Fill in the form for Karim. Copy the details exactly.',
            'Karim Haddad ist 31 Jahre alt. Er kommt aus Ägypten und wohnt jetzt in Leipzig, in der Goethestraße 14. Seine Handynummer ist 0176 5512 4407.',
            [
              { label: 'Alter', kind: 'digits', accepted: ['31'], hint: 'Find “Jahre alt”.' },
              {
                label: 'Wohnort',
                kind: 'text',
                accepted: ['Leipzig'],
                hint: 'Where does he live now?',
              },
              {
                label: 'Straße',
                kind: 'text',
                accepted: ['Goethestraße', 'Goethestr.', 'Goethestrasse'],
                hint: 'Only the street, without the number.',
              },
              {
                label: 'Hausnummer',
                kind: 'digits',
                accepted: ['14'],
                hint: 'It comes after the street name.',
              },
              {
                label: 'Telefonnummer',
                kind: 'digits',
                accepted: ['017655124407'],
                hint: 'Eleven or twelve digits.',
              },
            ],
            '31, Leipzig, Goethestraße, 14, 0176 5512 4407. He comes from Egypt, but his Wohnort is Leipzig.',
          ),
          rule(
            'Sprechen Teil 1: your whole introduction',
            'You can now answer five cards: Name, Alter, Land, Wohnort and Sprachen. The examiner may then ask you to spell your name or give a number. Beruf (job) and Hobby come in later units.',
            {
              examples: [
                'Ich heiße Alex Novak.',
                'Ich bin dreißig Jahre alt.',
                'Ich komme aus Kanada und wohne in Leipzig.',
                'Ich spreche Englisch, Französisch und ein bisschen Deutsch.',
              ],
            },
          ),
          choose(
            'The examiner asks: “Wie ist Ihre Telefonnummer?” Which answer fits?',
            [
              'Meine Nummer ist null eins sieben sechs, zwo drei, vierundvierzig, achtzehn.',
              'Ich bin dreißig.',
              'Ich wohne in Raum zwölf.',
            ],
            'Meine Nummer ist … followed by the digits, in pairs or one by one.',
          ),
          match(
            'Scene 3 review: match the numbers.',
            ['dreißig', '30'],
            ['siebzehn', '17'],
            ['sechzig', '60'],
            ['zweiundzwanzig', '22'],
            ['neunundneunzig', '99'],
          ),
          speak(
            'Give the whole introduction about yourself, then spell your family name. Use your own details.',
            [
              'Ich heiße Alex Novak. Ich bin dreißig Jahre alt.',
              'Ich komme aus Kanada und wohne in Leipzig.',
              'Ich spreche Englisch und ein bisschen Deutsch.',
              'Novak: N, O, V, A, K.',
            ],
          ),
        ],
      },
    ],
  ),
  ...defineUnit(
    'DE',
    'A1',
    {
      id: 'de-a1-u4',
      number: 4,
      icon: 'account-group',
      title: 'Meine Familie',
      canDo: 'Talk about your family and the people you live with, and ask about theirs.',
    },
    [
      {
        id: 'de-a1-u4-family',
        session: 'Words',
        title: 'Photos of your family',
        outcome: 'Say who the people in your photos are.',
        minutes: 6,
        steps: [
          scene(
            'Photos on the phone',
            'In the course break, Maria shows Alex photos on her phone.',
            [
              says('Maria', 'Schau mal, das ist meine Familie.', 'Look, this is my family.'),
              says('Alex', 'Oh, schön! Wer ist das?', 'Oh, nice! Who is that?'),
              says(
                'Maria',
                'Das ist meine Mutter, und das ist mein Vater.',
                'That is my mother, and that is my father.',
                {
                  real: 'Das ist meine Mama, und das ist mein Papa.',
                  realMeaning: 'That is my mum, and that is my dad.',
                },
              ),
              says('Alex', 'Und das? Ist das deine Schwester?', 'And that? Is that your sister?'),
              says(
                'Maria',
                'Ja, das ist Ana. Sie ist achtzehn und wohnt noch zu Hause.',
                'Yes, that is Ana. She is eighteen and still lives at home.',
              ),
              says(
                'Alex',
                'Hast du noch Geschwister?',
                'Do you have any other brothers or sisters?',
                { real: 'Und, hast du noch mehr Geschwister?' },
              ),
              says('Maria', 'Nein, nur Ana.', 'No, just Ana.', { real: 'Nee, nur Ana.' }),
            ],
            'Adults in Germany often say Mama and Papa, not only children. Mutter and Vater sound more formal.',
          ),
          teach(
            'Family',
            ['die Familie', 'family'],
            ['die Eltern', 'parents', 'Always plural.'],
            ['die Mutter / die Mama', 'mother / mum'],
            ['der Vater / der Papa', 'father / dad'],
            ['der Bruder', 'brother'],
            ['die Schwester', 'sister'],
          ),
          choose(
            'Maria says “meine Mama”. Who is she talking about?',
            ['Her mother', 'Her grandmother', 'Her sister'],
            'Mama is mum. Grown-ups use it too.',
          ),
          match(
            'Match the family words.',
            ['die Mutter', 'mother'],
            ['der Vater', 'father'],
            ['der Bruder', 'brother'],
            ['die Schwester', 'sister'],
            ['die Eltern', 'parents'],
          ),
          build(
            'Say: “This is my brother.”',
            'Das ist mein Bruder.',
            'der Bruder → mein Bruder. Die words take meine: meine Schwester.',
            { extra: ['meine'] },
          ),
          choose(
            'Listen. Who lives in Hamburg?',
            ['Her sister', 'Her parents', 'Her brother'],
            'You heard “meine Schwester wohnt in Hamburg”. Her parents live in Köln.',
            { audio: 'Meine Eltern wohnen in Köln, aber meine Schwester wohnt in Hamburg.' },
          ),
          type(
            'Show a photo and say: “That is my mother.”',
            ['Das ist meine Mutter.', 'Das ist meine Mama.'],
            'die Mutter → meine …',
            'Die Mutter, so meine Mutter. Der Bruder: mein Bruder.',
          ),
          type(
            'Write: “I have a sister.”',
            ['Ich habe eine Schwester.'],
            'Ich habe + eine + Schwester.',
            'Ich habe eine Schwester. With a brother it is einen: Ich habe einen Bruder.',
          ),
          speak('Show a photo and talk about your family. Use your own family.', [
            'Hier, das ist meine Familie.',
            'Meine Eltern wohnen in Toronto.',
            'Meine Schwester spricht ein bisschen Deutsch.',
            'Und jetzt du!',
          ]),
        ],
      },
      {
        id: 'de-a1-u4-people',
        session: 'More words',
        title: 'Children, grandparents, friends, flatmates',
        outcome:
          'Introduce the people around you, and avoid the famous “Freundin” misunderstanding.',
        minutes: 6,
        steps: [
          teach(
            'More family',
            [
              'die Geschwister',
              'brothers and sisters, siblings',
              'Germans use this word all the time: Hast du Geschwister?',
            ],
            ['das Kind, die Kinder', 'child, children'],
            ['der Sohn / die Tochter', 'son / daughter'],
            [
              'die Oma / der Opa',
              'grandma / grandpa',
              'Much more common in speech than Großmutter and Großvater.',
            ],
            ['die Großeltern', 'grandparents'],
          ),
          match(
            'Match the family words.',
            ['die Eltern', 'parents'],
            ['die Geschwister', 'siblings'],
            ['die Tochter', 'daughter'],
            ['der Opa', 'grandpa'],
            ['die Großeltern', 'grandparents'],
          ),
          type(
            'Say: “My grandma lives in Köln.”',
            [
              'Meine Oma wohnt in Köln.',
              'Meine Oma lebt in Köln.',
              'Meine Großmutter wohnt in Köln.',
              'Meine Oma wohnt in Koeln.',
            ],
            'die Oma → meine Oma',
            'Meine Oma wohnt in Köln.',
          ),
          choose(
            'Listen. How old is the daughter?',
            ['Nine', 'Six', 'Three'],
            'Meine Tochter Mia ist neun. The son is six.',
            {
              audio:
                'Das ist mein Sohn Ben. Er ist sechs. Und das ist meine Tochter Mia, sie ist neun.',
            },
          ),
          teach(
            'Friends, partners, flatmates',
            [
              'eine Freundin von mir',
              'a (female) friend of mine',
              'For a man: ein Freund von mir.',
            ],
            [
              'mein Freund / meine Freundin',
              'my boyfriend / my girlfriend',
              'Often means a partner, not just a friend. Many women do say meine Freundin for a close friend.',
            ],
            [
              'mein Mitbewohner / meine Mitbewohnerin',
              'my flatmate',
              'In a WG (Wohngemeinschaft), a shared flat.',
            ],
          ),
          choose(
            'Jonas says: “Das ist meine Freundin Sophie.” What does he most likely mean?',
            ['Sophie is his girlfriend', 'Sophie is a friend from work', 'Sophie is his sister'],
            'When a man says meine Freundin, he usually means his girlfriend. A friend would be eine Freundin von mir.',
          ),
          build(
            'Introduce Jonas: “This is Jonas, my flatmate.”',
            'Das ist Jonas, mein Mitbewohner.',
            'For a man: mein Mitbewohner. For Lena: meine Mitbewohnerin.',
            { extra: ['meine'] },
          ),
          type(
            'Introduce Lena, clearly as a friend: “This is Lena, a friend of mine.”',
            [
              'Das ist Lena, eine Freundin von mir.',
              'Das ist eine Freundin von mir, Lena.',
              'Das ist eine Freundin von mir. Sie heißt Lena.',
            ],
            'eine … von mir',
            'Eine Freundin von mir is clearly a friend. Meine Freundin can mean girlfriend.',
          ),
          speak(
            'A photo of your flat party. Say who everybody is.',
            [
              'Das ist Lena, eine Freundin von mir.',
              'Das ist mein Mitbewohner Jonas. Er kommt aus Hamburg.',
              'Und das sind meine Eltern. Sie wohnen jetzt hier in Leipzig.',
              'Und du? Wie heißt du?',
              'Freut mich!',
            ],
            { tip: 'Geschwister: stress on -schwis-, and w sounds like v: ge-SHVIS-ter.' },
          ),
        ],
      },
      {
        id: 'de-a1-u4-haben',
        session: 'Grammar',
        title: 'haben, and mein, dein, sein, ihr',
        outcome: 'Say what people have, and whose family member someone is.',
        minutes: 7,
        steps: [
          rule(
            'haben: to have',
            'Haben is irregular with du and er / sie: du hast and er hat, without the b.',
            {
              table: [
                ['ich habe', 'I have'],
                ['du hast', 'you have'],
                ['er / sie hat', 'he / she has'],
                ['wir haben', 'we have'],
                ['ihr habt', 'you have (two or more)'],
                ['sie / Sie haben', 'they have / you have (Sie)'],
              ],
              examples: ['Ich habe zwei Brüder.', 'Hast du Kinder?', 'Sie hat eine Tochter.'],
            },
          ),
          type(
            'Complete: Karim ___ zwei Schwestern. (haben)',
            ['hat', 'Karim hat zwei Schwestern.'],
            'er / sie, without the b',
            'er / sie: hat. Karim hat zwei Schwestern.',
          ),
          build(
            'Ask a friend: “Do you have siblings?”',
            'Hast du Geschwister?',
            'du hast. A yes/no question starts with the verb.',
            { extra: ['Habt'] },
          ),
          choose(
            'You ask two friends. Complete: Ihr ___ eine große Familie, oder?',
            ['habt', 'hat', 'haben'],
            'ihr habt: you (two or more people) have.',
          ),
          rule(
            'mein and dein',
            'Mein (my) and dein (your, for du) work like ein: no ending with der and das words, -e with die words and with plurals.',
            {
              table: [
                ['der Bruder', 'mein Bruder'],
                ['das Kind', 'mein Kind'],
                ['die Schwester', 'meine Schwester'],
                ['die Eltern (plural)', 'meine Eltern'],
              ],
            },
          ),
          type(
            'Complete: Das ist ___ Mutter. (my)',
            ['meine', 'Das ist meine Mutter.'],
            'die Mutter',
            'die Mutter → meine Mutter.',
          ),
          choose(
            'Complete: Ist das ___ Vater?',
            ['dein', 'deine', 'deinen'],
            'der Vater → dein Vater.',
          ),
          rule(
            'his, her, your (Sie)',
            'Sein means his. Ihr means her, and also their. Ihr with a capital I means your, for someone you call Sie. They take the same endings as mein.',
            {
              table: [
                ['sein Bruder / seine Schwester', 'his'],
                ['ihr Bruder / ihre Schwester', 'her'],
                ['Ihr Bruder / Ihre Schwester', 'your (Sie)'],
              ],
              examples: [
                'Jonas und seine Schwester',
                'Maria und ihre Eltern',
                'Wie heißt Ihr Sohn?',
              ],
            },
          ),
          teach(
            'Words for forms and small talk',
            ['verheiratet', 'married'],
            [
              'ledig',
              'single (on forms)',
              'Familienstand: ledig. In speech, people say Ich bin Single.',
            ],
            ['geschieden', 'divorced'],
            ['das Einzelkind', 'only child', 'Ich bin Einzelkind.'],
            ['mein Partner / meine Partnerin', 'my partner'],
          ),
          type(
            'Complete: Maria und ___ Schwester. (her)',
            ['ihre', 'Maria und ihre Schwester.'],
            'ihr + the ending for die Schwester',
            'Her: ihr. Die Schwester needs -e: ihre Schwester.',
          ),
          choose(
            'Complete: Jonas und ___ Eltern.',
            ['seine', 'sein', 'ihre'],
            'His: sein. Plural needs -e: seine Eltern.',
          ),
          type(
            'Ask a friend: “Is that your brother?”',
            ['Ist das dein Bruder?'],
            'Ist + das + dein + Bruder?',
            'der Bruder → dein Bruder.',
          ),
          speak('Say something about one person in your family, then ask about your friend’s.', [
            'Ich habe eine Schwester. Sie heißt Sara.',
            'Mein Vater ist sechzig.',
            'Hast du Geschwister?',
          ]),
        ],
      },
      {
        id: 'de-a1-u4-real',
        session: 'Real talk',
        title: '“Der ist zwanzig”: family talk as people say it',
        outcome: 'Understand how people really talk about family, and keep the questions friendly.',
        minutes: 6,
        steps: [
          scene(
            'Breakfast in the shared flat',
            'Sunday breakfast. Lena asks Alex about family.',
            [
              says('Lena', 'Und, hast du Geschwister?', 'So, do you have brothers or sisters?'),
              says(
                'Alex',
                'Ja, einen Bruder. Er ist zwanzig und studiert in Montreal.',
                'Yes, a brother. He is twenty and studies in Montreal.',
                { real: 'Ja, ’nen Bruder. Der ist zwanzig und studiert in Montreal.' },
              ),
              says('Lena', 'Cool! Und deine Eltern?', 'Cool! And your parents?'),
              says('Alex', 'Sie wohnen in Toronto.', 'They live in Toronto.', {
                real: 'Die wohnen in Toronto.',
              }),
              says(
                'Lena',
                'Ich bin Einzelkind. Aber meine Oma wohnt hier in Leipzig.',
                'I am an only child. But my grandma lives here in Leipzig.',
              ),
              says('Alex', 'Ach, schön! Wie alt ist sie?', 'Oh, nice! How old is she?'),
              says(
                'Lena',
                'Sie ist zweiundachtzig, aber total fit!',
                'She is eighty-two, but really fit!',
                { real: 'Die ist zweiundachtzig, aber total fit!' },
              ),
            ],
            'In speech, people often say der, die or das instead of er, sie or es, and einen shrinks to ’nen.',
          ),
          rule(
            'der, die, das for he, she, they',
            'In everyday speech, der, die and das often replace er, sie and es, especially at the start of a sentence. It is not rude; it is normal spoken German. In writing, use er, sie and es.',
            {
              table: [
                ['Er ist zwanzig.', 'Der ist zwanzig.'],
                ['Sie wohnen in Toronto.', 'Die wohnen in Toronto.'],
                ['Sie ist total fit.', 'Die ist total fit.'],
              ],
            },
          ),
          choose(
            'Lena asks about Alex’s parents. Alex says: “Die wohnen in Toronto.” What does die mean here?',
            ['they', 'the', 'she'],
            'Die stands for die Eltern: they. In writing: Sie wohnen in Toronto.',
          ),
          teach(
            'Talking about family',
            ['Wie viele Geschwister hast du?', 'How many brothers and sisters do you have?'],
            ['Ich bin Einzelkind.', 'I am an only child.'],
            ['Er ist älter. / Sie ist jünger.', 'He is older. / She is younger.'],
            [
              'Wir verstehen uns gut.',
              'We get on well.',
              'A very common phrase about family and flatmates.',
            ],
          ),
          choose(
            'Listen. How many brothers and sisters does Karim have?',
            ['Three', 'Two', 'One'],
            'Drei Geschwister: two brothers and one sister.',
            { audio: 'Ich habe drei Geschwister: zwei Brüder und eine Schwester.' },
          ),
          teach(
            'Words you hear a lot',
            ['der Kumpel', 'mate, buddy', 'Casual, mostly about men: Das ist mein Kumpel Tim.'],
            [
              'die WG',
              'shared flat',
              'Short for Wohngemeinschaft. Very common for students and young workers.',
            ],
            ['Single', 'single, not in a relationship', 'Ich bin Single.'],
          ),
          match(
            'Match what you hear.',
            ['der Kumpel', 'mate'],
            ['das Einzelkind', 'only child'],
            ['die WG', 'shared flat'],
            ['Single', 'not in a relationship'],
            ['Wir verstehen uns gut.', 'We get on well.'],
          ),
          rule(
            'Friendly questions',
            'Family is normal small talk, but questions about a partner or children can feel too personal at first. “Hast du Geschwister?” is always fine.',
          ),
          choose(
            'You have just met a colleague of Lena’s. Which question is easy small talk?',
            ['Hast du Geschwister?', 'Warum hast du keine Kinder?', 'Bist du verheiratet?'],
            'Siblings are an easy topic. Children and marriage can wait until people tell you themselves.',
          ),
          build(
            'Say casually about your parents: “They live in Toronto.”',
            'Die wohnen in Toronto.',
            'Die for they, as people say it. In writing: Sie wohnen in Toronto.',
            { extra: ['Der'] },
          ),
          type(
            'Answer Lena: “I am an only child.”',
            ['Ich bin Einzelkind.', 'Ich bin ein Einzelkind.'],
            'Ich bin + Einzelkind.',
            'Ich bin Einzelkind: usually without ein.',
          ),
          speak(
            'Answer Lena’s questions about your family, the everyday way. Use your own details.',
            [
              'Ja, ’nen Bruder. Der ist zwanzig.',
              'Die wohnen in Toronto.',
              'Wir verstehen uns gut.',
            ],
          ),
        ],
      },
      {
        id: 'de-a1-u4-exam',
        session: 'Exam task',
        title: 'Goethe A1 practice: ask and answer about family',
        outcome: 'Exam practice: word cards and a family weekend text.',
        minutes: 6,
        steps: [
          rule(
            'The exam: Sprechen Teil 2',
            'The group gets a topic, such as Familie, and you draw a word card, such as Kinder. Ask one question with your word, and answer one. Short and clear is enough.',
          ),
          teach(
            'Questions about family',
            ['Hast du Kinder? / Haben Sie Kinder?', 'Do you have children?'],
            ['Wie heißt deine Mutter?', 'What is your mother’s name?'],
            ['Wo wohnen deine Eltern?', 'Where do your parents live?'],
            ['Wie alt ist dein Bruder?', 'How old is your brother?'],
          ),
          choose(
            'Topic: Familie. Your card says “Geschwister”. Which question works?',
            ['Hast du Geschwister?', 'Geschwister ist gut.', 'Wo ist Geschwister?'],
            'Use the card word in a real question: Hast du Geschwister?',
          ),
          type(
            'Your card says “Kinder”. Write your question.',
            [
              'Haben Sie Kinder?',
              'Hast du Kinder?',
              'Haben Sie auch Kinder?',
              'Wie viele Kinder haben Sie?',
              'Wie viele Kinder hast du?',
            ],
            'The verb comes first.',
            'Haben Sie Kinder? The verb comes first in a yes/no question.',
          ),
          build(
            'Your card says “Wohnort”. Ask: “Where do your parents live?”',
            'Wo wohnen deine Eltern?',
            'Eltern is plural: deine Eltern, and the verb is wohnen.',
            { extra: ['dein', 'wohnt'] },
          ),
          choose(
            'Someone asks you: “Wie alt ist dein Vater?” Which answer fits?',
            ['Er ist dreiundsechzig.', 'Er heißt Peter.', 'Er wohnt in Bonn.'],
            'Wie alt asks the age: Er ist dreiundsechzig (63).',
          ),
          rule(
            'Lesen: a message about the weekend',
            'Read Lena’s message, then decide richtig or falsch. As in the exam, the text also names people and places that are not the answer.',
          ),
          choose(
            'Lenas Vater wird sechzig.',
            ['Richtig', 'Falsch', 'The text does not say'],
            '“Mein Vater hat Geburtstag, er wird sechzig!” Wird sechzig: turns sixty.',
            { context: text2 },
          ),
          type(
            'Who is not coming on Saturday? Write the name.',
            ['Jonas'],
            'Look for “kommt leider nicht”.',
            '“Jonas kommt leider nicht.” The grandma is coming too: Meine Oma kommt auch mit.',
            { context: text2 },
          ),
          type(
            'Wo ist Jonas am Wochenende? Write the city.',
            ['Hamburg', 'in Hamburg'],
            'Find “Jonas kommt leider nicht”.',
            '“Er ist am Wochenende in Hamburg.” Leider means unfortunately.',
            { context: text2 },
          ),
          match(
            'Scene 4 review: match the pairs.',
            ['die Eltern', 'parents'],
            ['Hast du Geschwister?', 'Do you have siblings?'],
            ['meine Schwester', 'my sister'],
            ['seine Mutter', 'his mother'],
            ['ihr Vater', 'her father'],
          ),
          speak(
            'Sprechen Teil 2: ask about family with the cards, then answer the same questions about yourself.',
            [
              'Hast du Geschwister?',
              'Ja, ich habe eine Schwester.',
              'Wo wohnen deine Eltern?',
              'Meine Eltern wohnen in Toronto.',
            ],
          ),
        ],
      },
    ],
  ),
  ...defineUnit(
    'DE',
    'A1',
    {
      id: 'de-a1-u5',
      number: 5,
      icon: 'coffee',
      title: 'Im Café',
      canDo: 'Order food and drink, change your order and pay in a café, bakery or restaurant.',
    },
    [
      {
        id: 'de-a1-u5-order',
        session: 'Words',
        title: 'Something to drink',
        outcome: 'Order a drink in a German café.',
        minutes: 6,
        steps: [
          scene(
            'After the course',
            'Maria and Alex go to a café near the language school.',
            [
              says('Kellnerin', 'Hallo! Was darf es sein?', 'Hello! What can I get you?', {
                real: 'Hallo! Was darf’s sein?',
              }),
              says(
                'Maria',
                'Ich hätte gern einen Cappuccino, bitte.',
                'I would like a cappuccino, please.',
                { real: 'Einen Cappuccino, bitte.', realMeaning: 'A cappuccino, please.' },
              ),
              says(
                'Kellnerin',
                'Gern. Mit normaler Milch oder mit Hafermilch?',
                'Sure. With regular milk or with oat milk?',
              ),
              says('Maria', 'Mit Hafermilch, bitte.', 'With oat milk, please.'),
              says('Alex', 'Und ich nehme eine Apfelschorle.', 'And I’ll have an apple spritzer.'),
              says(
                'Kellnerin',
                'Möchten Sie auch etwas essen? Der Käsekuchen ist heute sehr gut.',
                'Would you like something to eat too? The cheesecake is very good today.',
                {
                  real: 'Wollt ihr auch was essen? Der Käsekuchen ist heute super.',
                  realMeaning: 'Do you want something to eat too? The cheesecake is great today.',
                },
              ),
              says(
                'Alex',
                'Oh ja, ein Stück Käsekuchen, bitte!',
                'Oh yes, a piece of cheesecake, please!',
              ),
            ],
            'Apfelschorle, apple juice mixed with sparkling water, is one of the most popular drinks in Germany. In relaxed cafés, staff often say du or ihr to young guests.',
          ),
          teach(
            'Drinks',
            ['der Kaffee', 'coffee'],
            ['der Tee', 'tea'],
            [
              'das Wasser',
              'water',
              'You will be asked: Mit oder ohne Kohlensäure? Sparkling or still?',
            ],
            ['die Apfelschorle', 'apple juice with sparkling water'],
            ['der Saft', 'juice'],
            ['die Milch', 'milk', 'Hafermilch: oat milk.'],
          ),
          choose(
            'You order water. The waiter asks: “Mit oder ohne Kohlensäure?” What is he asking?',
            ['Sparkling or still', 'With or without ice', 'Large or small'],
            'Kohlensäure is the fizz: mit (sparkling) or ohne (still).',
          ),
          match(
            'Match the drinks.',
            ['der Tee', 'tea'],
            ['der Saft', 'juice'],
            ['das Wasser', 'water'],
            ['die Milch', 'milk'],
            ['die Apfelschorle', 'apple juice with sparkling water'],
          ),
          teach(
            'Ordering',
            ['Ich hätte gern …', 'I would like …', 'The most common polite way to order.'],
            ['Ich nehme …', 'I’ll have …', 'Just as common, a little more direct.'],
          ),
          type(
            'Order an apple spritzer with “Ich nehme …”.',
            ['Ich nehme eine Apfelschorle.', 'Ich nehme eine Apfelschorle, bitte.'],
            'die Apfelschorle → eine Apfelschorle.',
            'Ich nehme eine Apfelschorle. Adding bitte is always good.',
          ),
          choose(
            'Listen. What do they order?',
            ['Two coffees and a tea', 'A coffee and two teas', 'Two coffees and a juice'],
            'Zwei Kaffee und einen Tee.',
            { audio: 'Guten Tag! Zwei Kaffee und einen Tee, bitte. Der Tee ist für meine Mutter.' },
          ),
          build(
            'Order politely: “I would like a milk, please.”',
            'Ich hätte gern eine Milch, bitte.',
            'Ich hätte gern … works for everything on the menu.',
            { extra: ['habe'] },
          ),
          type(
            'Order a water, politely.',
            [
              'Ich hätte gern ein Wasser, bitte.',
              'Ich hätte gern ein Wasser.',
              'Ich nehme ein Wasser, bitte.',
              'Ich nehme ein Wasser.',
              'Ein Wasser, bitte.',
              'Ich möchte ein Wasser, bitte.',
              'Ich möchte ein Wasser.',
            ],
            'das Wasser → ein Wasser',
            'Ich hätte gern ein Wasser, bitte. Or just: Ein Wasser, bitte.',
          ),
          speak(
            'Get the waiter’s attention and order a drink. Choose what you really like.',
            [
              'Entschuldigung!',
              'Guten Tag! Ich hätte gern einen Kaffee, bitte.',
              'Mit Hafermilch, bitte.',
              'Genau. Danke! Und was kostet das?',
            ],
            { tip: 'In hätte, ä sounds like the e in “bed”. In Schorle, sch is “sh”.' },
          ),
        ],
      },
      {
        id: 'de-a1-u5-cake',
        session: 'More words',
        title: 'Cake, rolls and “Sonst noch etwas?”',
        outcome: 'Order something to eat and understand what the staff ask you.',
        minutes: 6,
        steps: [
          teach(
            'Food',
            ['der Kuchen', 'cake', 'Kaffee und Kuchen in the afternoon is a German tradition.'],
            ['das Stück', 'piece', 'ein Stück Kuchen: a piece of cake.'],
            ['das Brötchen', 'bread roll'],
            ['die Brezel', 'pretzel', 'In the south often Breze or Brezn.'],
            ['der Zucker', 'sugar'],
          ),
          match(
            'Match the words.',
            ['der Kuchen', 'cake'],
            ['das Brötchen', 'bread roll'],
            ['das Stück', 'piece'],
            ['der Zucker', 'sugar'],
            ['die Milch', 'milk'],
          ),
          choose(
            'Listen. What does the woman order?',
            [
              'Tea with milk and apple cake',
              'Coffee with milk and apple cake',
              'Tea and cheesecake',
            ],
            'You heard “einen Tee mit Milch und ein Stück Apfelkuchen”.',
            { audio: 'Ich hätte gern einen Tee mit Milch und ein Stück Apfelkuchen.' },
          ),
          build(
            'Order: “I would like a piece of cake.”',
            'Ich hätte gern ein Stück Kuchen.',
            'das Stück → ein Stück. No word for “of”: ein Stück Kuchen.',
            { extra: ['einen'] },
          ),
          teach(
            'Ordering',
            ['Was darf es sein?', 'What can I get you?', 'In speech: Was darf’s sein?'],
            ['Sonst noch etwas?', 'Anything else?', 'In speech: Sonst noch was?'],
            ['Das war’s.', 'That’s all.'],
          ),
          choose(
            'You hear: “Was darf es sein?” What is happening?',
            [
              'The waiter asks for your order.',
              'The waiter brings the bill.',
              'The waiter says goodbye.',
            ],
            'Was darf es sein? What can I get you?',
          ),
          type(
            'The barista asks: “Sonst noch etwas?” Say no thanks, that’s all.',
            [
              'Nein, danke. Das war’s.',
              'Nein danke, das war’s.',
              'Das war’s, danke.',
              'Das war’s.',
              'Nein, das war’s.',
              'Nein, danke.',
              'Nein, danke. Das ist alles.',
            ],
            'Nein, danke. Das …',
            'Das war’s: that’s all.',
          ),
          build(
            'Order: “I’ll have a bread roll and a juice.”',
            'Ich nehme ein Brötchen und einen Saft.',
            'Das Brötchen: ein. Der Saft: einen. You learn why in the next lesson.',
            { extra: ['eine'] },
          ),
          type(
            'Order two bread rolls.',
            [
              'Zwei Brötchen, bitte.',
              'Ich hätte gern zwei Brötchen.',
              'Ich hätte gern zwei Brötchen, bitte.',
              'Ich nehme zwei Brötchen.',
              'Ich nehme zwei Brötchen, bitte.',
              'Ich möchte zwei Brötchen.',
              'Ich möchte zwei Brötchen, bitte.',
            ],
            'zwei …',
            'Brötchen looks the same in the plural: ein Brötchen, zwei Brötchen.',
          ),
          speak('Order something to eat, add one more thing, and say that’s all.', [
            'Hallo! Ich hätte gern ein Stück Käsekuchen.',
            'Und eine Brezel, bitte.',
            'Nein, danke. Das war’s.',
          ]),
        ],
      },
      {
        id: 'de-a1-u5-einen',
        session: 'Grammar',
        title: 'möchten, and einen, eine, ein',
        outcome: 'Say what you would like, with the right article for what you order.',
        minutes: 7,
        steps: [
          rule(
            'möchten: would like',
            'Möchten is the polite “would like”. Ich and er / sie have the same form, möchte, with no -t.',
            {
              table: [
                ['ich möchte', 'I would like'],
                ['du möchtest', 'you would like'],
                ['er / sie möchte', 'he / she would like'],
                ['wir möchten', 'we would like'],
                ['ihr möchtet', 'you would like (two or more)'],
                ['sie / Sie möchten', 'they / you would like'],
              ],
              examples: [
                'Ich möchte einen Tee.',
                'Möchtest du auch etwas?',
                'Was möchten Sie trinken?',
              ],
            },
          ),
          type(
            'Complete: Maria ___ einen Cappuccino. (möchten)',
            ['möchte', 'Maria möchte einen Cappuccino.'],
            'er / sie: the same form as ich',
            'er / sie: möchte, like ich.',
          ),
          rule(
            'What you order: einen for der words',
            'What you order, have or buy is the object of the sentence (the accusative). Only der words change: ein becomes einen and der becomes den. Die and das words stay the same.',
            {
              table: [
                ['der Kaffee', 'Ich möchte einen Kaffee.'],
                ['die Cola', 'Ich möchte eine Cola.'],
                ['das Wasser', 'Ich möchte ein Wasser.'],
                ['der Kuchen', 'Ich nehme den Kuchen.'],
              ],
            },
          ),
          choose(
            'Complete: Ich hätte gern ___ Tee. (der Tee)',
            ['einen', 'ein', 'eine'],
            'der Tee is the object: einen Tee.',
          ),
          type(
            'Complete: Ich nehme ___ Apfelschorle. (die Apfelschorle)',
            ['eine', 'Ich nehme eine Apfelschorle.'],
            'Do die words change?',
            'Die words do not change: eine Apfelschorle.',
          ),
          build(
            'Order: “I would like a water.” (das Wasser)',
            'Ich möchte ein Wasser.',
            'Das words do not change: ein Wasser.',
            { extra: ['einen'] },
          ),
          rule(
            'Learn every noun with der, die or das',
            'Always learn the article with the noun: der Kaffee, die Milch. Two patterns help: words in -chen are always das (das Brötchen), and most words in -e are die (die Tasse).',
          ),
          choose(
            'Which article? ___ Brötchen',
            ['das', 'der', 'die'],
            'Words ending in -chen are always das.',
          ),
          type(
            'Complete: Ich nehme ___ Saft. (der Saft)',
            ['einen', 'Ich nehme einen Saft.'],
            'der changes',
            'der Saft → einen Saft.',
          ),
          teach(
            'Questions at the table',
            ['Was möchtest du trinken?', 'What would you like to drink?'],
            ['Möchten Sie bestellen?', 'Would you like to order?'],
            ['Ich möchte bitte zahlen.', 'I would like to pay, please.'],
          ),
          type(
            'Write with möchte: “I would like a coffee.”',
            ['Ich möchte einen Kaffee.', 'Ich möchte einen Kaffee, bitte.'],
            'der Kaffee → einen Kaffee.',
            'Ich möchte einen Kaffee.',
          ),
          speak('Order for yourself, ask your friend, and ask to pay.', [
            'Ich möchte einen Tee.',
            'Und du? Was möchtest du?',
            'Wir möchten bitte zahlen.',
          ]),
        ],
      },
      {
        id: 'de-a1-u5-pay',
        session: 'Real talk',
        title: '“Zusammen oder getrennt?” Paying like a local',
        outcome: 'Pay the German way: split the bill, tip, and cope with cash-only places.',
        minutes: 6,
        steps: [
          scene(
            'Paying the bill',
            'Maria and Alex have finished and want to pay.',
            [
              says(
                'Alex',
                'Entschuldigung, wir möchten bitte zahlen!',
                'Excuse me, we would like to pay, please!',
                { real: 'Zahlen, bitte!', realMeaning: 'The bill, please!' },
              ),
              says('Kellnerin', 'Gern. Zusammen oder getrennt?', 'Sure. Together or separately?'),
              says('Maria', 'Getrennt, bitte.', 'Separately, please.'),
              says(
                'Kellnerin',
                'Der Cappuccino mit Hafermilch macht vier Euro zwanzig.',
                'The cappuccino with oat milk is four euros twenty.',
              ),
              says(
                'Maria',
                'Fünf Euro, bitte. Stimmt so.',
                'Five euros, please. Keep the change.',
                { real: 'Mach fünf. Stimmt so.', realMeaning: 'Make it five. Keep the change.' },
              ),
              says('Kellnerin', 'Danke schön! Und Sie?', 'Thank you! And you?'),
              says('Alex', 'Kann ich mit Karte zahlen?', 'Can I pay by card?'),
              says(
                'Kellnerin',
                'Leider nein, wir nehmen nur bar.',
                'Unfortunately not, we only take cash.',
                { real: 'Nee, sorry, nur bar.', realMeaning: 'No, sorry, cash only.' },
              ),
            ],
            'Zusammen oder getrennt? is one of the most common questions in German cafés: friends often pay separately. To tip, say the total you want to pay (Fünf Euro, bitte) or Stimmt so. Around 5 to 10% is usual.',
          ),
          teach(
            'Paying',
            ['Zahlen, bitte!', 'The bill, please!', 'Also: Die Rechnung, bitte.'],
            ['Zusammen oder getrennt?', 'Together or separately?'],
            ['Stimmt so.', 'Keep the change.'],
            ['nur bar', 'cash only', 'Bar means cash. On signs: Nur Barzahlung.'],
            ['Kann ich mit Karte zahlen?', 'Can I pay by card?'],
          ),
          choose(
            'The bill is 8,60 €. You want to give about 10% tip. What do you say?',
            ['Neun fünfzig, bitte.', 'Acht sechzig, bitte.', 'Zusammen, bitte.'],
            'Say the total you want to pay: neun fünfzig (9,50 €). People often leave out Euro.',
          ),
          choose(
            'Listen. How much does Alex pay?',
            ['€7.80', '€8.70', '€17.80'],
            'sieben Euro achtzig: €7.80.',
            { audio: 'Die Apfelschorle und der Käsekuchen, das macht sieben Euro achtzig.' },
          ),
          teach(
            'At the counter',
            ['Für hier oder zum Mitnehmen?', 'For here or to take away?'],
            ['Zum Mitnehmen, bitte.', 'To take away, please.'],
            [
              'Möchten Sie den Bon?',
              'Would you like the receipt?',
              'Shops must offer a receipt, so you hear this all the time. Nein, danke is fine.',
            ],
          ),
          match(
            'Match the phrases.',
            ['Zusammen oder getrennt?', 'Together or separately?'],
            ['Stimmt so.', 'Keep the change.'],
            ['nur bar', 'cash only'],
            ['zum Mitnehmen', 'to take away'],
            ['der Bon', 'the receipt'],
          ),
          rule(
            'Café and restaurant habits',
            'In most cafés you choose your own table. When you want to pay, you ask: the bill does not come by itself. Water usually costs money.',
          ),
          choose(
            'You have finished and want to leave. The waiter has not come over. What do you do?',
            [
              'Catch their eye and say: Zahlen, bitte!',
              'Wait: the bill will come soon.',
              'Leave the money on the table and go.',
            ],
            'The bill comes when you ask for it.',
          ),
          build(
            'Say: “Together, please. Keep the change.”',
            'Zusammen, bitte. Stimmt so.',
            'One bill for everyone, and the rest is the tip.',
            { extra: ['getrennt'] },
          ),
          type(
            'Ask whether you can pay by card.',
            [
              'Kann ich mit Karte zahlen?',
              'Kann ich mit Karte bezahlen?',
              'Kann ich hier mit Karte zahlen?',
            ],
            'Kann ich + mit Karte + zahlen?',
            'Kann comes first, zahlen goes to the end.',
          ),
          speak('Ask for the bill, pay separately and leave a tip.', [
            'Zahlen, bitte!',
            'Getrennt, bitte.',
            'Fünf Euro, bitte. Stimmt so.',
          ]),
        ],
      },
      {
        id: 'de-a1-u5-exam',
        session: 'Exam task',
        title: 'Goethe A1 practice: requests and prices',
        outcome: 'Exam practice: picture cards, orders and prices.',
        minutes: 6,
        steps: [
          rule(
            'The exam: Sprechen Teil 3',
            'In Sprechen Teil 3, you get cards with pictures, for example a cup of coffee or a window. You ask someone for something, or to do something, and you react to their request. Short and polite is perfect.',
          ),
          teach(
            'Polite requests',
            [
              'Kannst du mir bitte das Wasser geben?',
              'Can you give me the water, please?',
              'To someone you call Sie: Können Sie mir bitte … geben?',
            ],
            ['Können Sie mir bitte helfen?', 'Can you help me, please?'],
            ['Ja, gern. Hier, bitte.', 'Yes, sure. Here you are.'],
            ['Leider nicht.', 'Unfortunately not.'],
          ),
          choose(
            'Picture card: a cup of coffee. Which request fits?',
            ['Einen Kaffee, bitte.', 'Ein Kaffee ist gut.', 'Kaffee, ja?'],
            'Einen Kaffee, bitte, or Ich möchte einen Kaffee. Short and polite is enough.',
          ),
          build(
            'Picture card: sugar. Ask a friend politely.',
            'Kannst du mir bitte den Zucker geben?',
            'der Zucker → den Zucker, because it is the object. Geben goes to the end.',
            { extra: ['einen'] },
          ),
          choose(
            'Your partner asks: “Kannst du mir bitte das Wasser geben?” How do you react?',
            ['Ja, gern. Hier, bitte.', 'Ich nehme ein Wasser.', 'Zusammen oder getrennt?'],
            'Ja, gern. Hier, bitte. A clear reaction is part of the task.',
          ),
          rule(
            'The exam: Hören, listen past the first number',
            'In Hören, the first thing you hear is often not the answer: the price changes (heute nur …) or someone changes their mind (Ach nein, lieber …). Lieber means “rather”.',
          ),
          type(
            'Hören. Wie viel kostet der Kaffee heute? Write it like 3,00.',
            ['2,50', '2.50', '2,50 €', '2,50 Euro', 'zwei Euro fünfzig'],
            'Listen for “heute nur”.',
            'Normally €3, but today (heute) only (nur) €2.50.',
            {
              audio: 'Ein Kaffee kostet normalerweise drei Euro, aber heute nur zwei Euro fünfzig.',
            },
          ),
          choose(
            'Hören. Was möchte der Mann?',
            ['Eine Apfelschorle', 'Ein Wasser', 'Einen Saft'],
            '“Ach nein, lieber eine Apfelschorle”: he changes his mind.',
            { audio: 'Ich hätte gern ein Wasser. Ach nein, lieber eine Apfelschorle, bitte.' },
          ),
          type(
            'You order a tea and a cheesecake. How much is it? Write it like 5,00.',
            ['6,40', '6,40 €', 'sechs Euro vierzig'],
            'Tee 2,60 € + Käsekuchen 3,80 €.',
            '2,60 € + 3,80 € = 6,40 €: sechs Euro vierzig.',
            {
              context:
                'Café am Markt\nKaffee 2,90 €\nCappuccino 3,40 €\nTee 2,60 €\nApfelschorle 3,20 €\nKäsekuchen 3,80 €',
            },
          ),
          match(
            'Scene 5 review: match the pairs.',
            ['einen Kaffee', 'a coffee (der)'],
            ['eine Cola', 'a cola (die)'],
            ['ein Wasser', 'a water (das)'],
            ['Sonst noch etwas?', 'Anything else?'],
            ['Stimmt so.', 'Keep the change.'],
          ),
          speak('Sprechen Teil 3: make a request for each picture card, then react to one.', [
            'Einen Kaffee, bitte.',
            'Kannst du mir bitte das Wasser geben?',
            'Ja, gern. Hier, bitte.',
          ]),
        ],
      },
    ],
  ),
];
