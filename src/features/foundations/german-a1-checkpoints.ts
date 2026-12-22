import { build, choose, form, rule, speak, type } from './steps';
import { defineUnit, type LessonStep, type Skill } from './types';

// German A1 checkpoints: one after every five units, each with one new situation, every skill and
// no new words. Each marked step names its skill and the lesson to revisit if it is missed. The
// retake has the same tasks in the same order with other people and details. The practice exam at
// the end follows the parts of the Goethe-Zertifikat A1 (Start Deutsch 1).

const L = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'listening',
  revisit: `de-a1-${revisit}`,
});
const R = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'reading',
  revisit: `de-a1-${revisit}`,
});
const W = (revisit: string): { skill: Skill; revisit: string } => ({
  skill: 'writing',
  revisit: `de-a1-${revisit}`,
});

const howItWorks = 'To pass, get 4 in 5 right first time and do the speaking task aloud.';

const cp1: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'Someone new in the course',
      `Mehmet has just joined the German course. Use what you learned in Scenes 1 to 5: understand him, take down his details and take him to the café. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Mehmet want to know?',
      ['Your name', 'Your age', 'Your address'],
      'Wie heißt du? asks for your name.',
      { audio: 'Hallo! Ich bin neu hier. Ich bin Mehmet. Und wie heißt du?', ...L('u1-ich-bin') },
    ),
    choose(
      'Read his profile. Where does he live now?',
      ['In Halle', 'In Izmir', 'In Leipzig'],
      'Ich wohne in Halle. Aus Izmir is where he is from.',
      {
        context:
          'Ich heiße Mehmet Kaya und komme aus Izmir. Ich wohne in Halle und lerne in Leipzig Deutsch. Ich spreche Türkisch und Englisch.',
        ...R('u2-verbs'),
      },
    ),
    type(
      'Mehmet speaks too fast. Ask him to speak more slowly.',
      [
        'Langsamer, bitte.',
        'Bitte langsamer.',
        'Langsam, bitte.',
        'Kannst du bitte langsamer sprechen?',
      ],
      'slow → slower',
      'Langsamer, bitte. Everyone is happy to do it.',
      W('u1-du-sie'),
    ),
    type(
      'Listen and write his phone number in digits.',
      ['01573204518'],
      'Start: null, eins, fünf, sieben …',
      'Null eins fünf sieben, drei zwei null, vier fünf eins acht.',
      {
        audio: 'Meine Nummer ist null eins fünf sieben, drei zwei null, vier fünf eins acht.',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    type(
      'He spells his street. Write it.',
      ['Ahornweg'],
      'Eight letters',
      'A, H, O, R, N, W, E, G: Ahornweg.',
      { audio: 'A, H, O, R, N, W, E, G', answerKind: 'text', ...L('u3-spelling') },
    ),
    build(
      'Ask him: “Do you have children?”',
      'Hast du auch Kinder?',
      'Haben with du: hast. The verb comes first.',
      { extra: ['habe'], ...W('u4-haben') },
    ),
    choose(
      'Listen. Who is Elif?',
      ['His sister', 'His daughter', 'His mother'],
      'Meine Schwester Elif.',
      {
        audio: 'Nein, aber ich habe eine Schwester. Elif ist zwanzig und wohnt in Berlin.',
        ...L('u4-family'),
      },
    ),
    type(
      'In the café. Order: “A coffee and a water, please.”',
      [
        'Einen Kaffee und ein Wasser, bitte.',
        'Ich hätte gern einen Kaffee und ein Wasser, bitte.',
        'Ich hätte gern einen Kaffee und ein Wasser.',
        'Ich möchte einen Kaffee und ein Wasser, bitte.',
        'Ich nehme einen Kaffee und ein Wasser, bitte.',
      ],
      'der Kaffee, das Wasser',
      'Der Kaffee becomes einen Kaffee; das Wasser stays ein Wasser.',
      W('u5-einen'),
    ),
    choose(
      'Listen to the waitress. How much is it?',
      ['€6.80', '€8.60', '€6.18'],
      'Sechs Euro achtzig.',
      { audio: 'So, das macht dann zusammen sechs Euro achtzig, bitte.', ...L('u3-age-prices') },
    ),
    build(
      'Say: “This one’s on me.” Pay together.',
      'Wir zahlen heute zusammen, bitte.',
      'Zusammen: one bill for both.',
      { extra: ['getrennt'], ...W('u5-pay') },
    ),
    choose(
      'You say goodbye to the older man at the next table. Which one fits?',
      ['Auf Wiedersehen!', 'Bis später, du!', 'Gute Nacht!'],
      'To a stranger you call Sie: Auf Wiedersehen.',
      R('u1-greetings'),
    ),
    speak(
      'Introduce yourself to Mehmet’s teacher: name, country, where you live, languages, family.',
      [
        'Guten Tag! Ich heiße Sam Berg.',
        'Ich komme aus Irland und wohne in Leipzig.',
        'Ich spreche Englisch und ein bisschen Deutsch.',
      ],
      {
        mission: {
          checks: ['I said five things about myself.'],
          twist: 'Ask the teacher one question back, with Sie.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A new colleague',
      `Olena starts work today. Use what you learned in Scenes 1 to 5: understand her, take down her details and go for a coffee. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Olena want to know?',
      ['Where you are from', 'What your name is', 'Where the coffee is'],
      'Woher kommst du? asks where you are from.',
      { audio: 'Hi, ich bin Olena. Freut mich! Woher kommst du denn?', ...L('u2-countries') },
    ),
    choose(
      'Read her profile. Which languages does she speak?',
      ['Ukrainian and German', 'Polish and German', 'Only Ukrainian'],
      'Ich spreche Ukrainisch und Deutsch. Polish is what she is learning.',
      {
        context:
          'Ich heiße Olena Bondar und komme aus Kyjiw. Ich wohne seit März in Leipzig. Ich spreche Ukrainisch und Deutsch und lerne Polnisch.',
        ...R('u2-verbs'),
      },
    ),
    type(
      'You did not hear her. Ask her to say it once more.',
      [
        'Noch mal, bitte.',
        'Noch einmal, bitte.',
        'Nochmal, bitte.',
        'Wie bitte?',
        'Bitte noch mal.',
        'Kannst du das bitte noch mal sagen?',
      ],
      'once more',
      'Noch mal, bitte. Or simply: Wie bitte?',
      W('u1-du-sie'),
    ),
    type(
      'Listen and write her phone number in digits.',
      ['01629487301'],
      'Start: null, eins, sechs, zwei …',
      'Null eins sechs zwei, neun vier acht, sieben drei null eins.',
      {
        audio: 'Meine Nummer ist null eins sechs zwei, neun vier acht, sieben drei null eins.',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    type(
      'She spells her street. Write it.',
      ['Lindenhof'],
      'Nine letters',
      'L, I, N, D, E, N, H, O, F: Lindenhof.',
      { audio: 'L, I, N, D, E, N, H, O, F', answerKind: 'text', ...L('u3-spelling') },
    ),
    build(
      'Ask her: “Do you have a brother?”',
      'Hast du einen Bruder?',
      'Der Bruder, so after haben: einen Bruder.',
      { extra: ['ein'], ...W('u4-haben') },
    ),
    choose(
      'Listen. Who is Taras?',
      ['Her son', 'Her brother', 'Her father'],
      'Mein Sohn heißt Taras.',
      {
        audio: 'Nein, keinen Bruder. Aber mein Sohn heißt Taras. Er ist sieben.',
        ...L('u4-family'),
      },
    ),
    type(
      'At the counter. Order: “A tea and a piece of cake, please.”',
      [
        'Einen Tee und ein Stück Kuchen, bitte.',
        'Ich hätte gern einen Tee und ein Stück Kuchen, bitte.',
        'Ich hätte gern einen Tee und ein Stück Kuchen.',
        'Ich möchte einen Tee und ein Stück Kuchen, bitte.',
        'Ich nehme einen Tee und ein Stück Kuchen, bitte.',
      ],
      'der Tee, das Stück',
      'Der Tee becomes einen Tee; das Stück stays ein Stück.',
      W('u5-einen'),
    ),
    choose(
      'Listen to the waiter. How much is it?',
      ['€7.40', '€7.14', '€4.70'],
      'Sieben Euro vierzig.',
      { audio: 'Das sind dann genau sieben Euro vierzig, bitte.', ...L('u3-age-prices') },
    ),
    build(
      'Say you want to pay separately today.',
      'Wir zahlen heute getrennt, bitte.',
      'Getrennt: everyone pays their own.',
      { extra: ['zusammen'], ...W('u5-pay') },
    ),
    choose(
      'It is nine in the morning and your boss walks in. Which one fits?',
      ['Guten Morgen!', 'Guten Abend!', 'Tschüss!'],
      'Until about eleven: Guten Morgen.',
      R('u1-greetings'),
    ),
    speak(
      'Introduce yourself in the team meeting: name, country, where you live, languages, family.',
      [
        'Guten Morgen! Mein Name ist Kim Adler.',
        'Ich komme aus Kanada und wohne in Halle.',
        'Ich habe zwei Schwestern.',
      ],
      {
        mission: {
          checks: ['I said five things about myself.'],
          twist: 'Spell your surname at the end.',
        },
      },
    ),
  ],
};

const cp2: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'A weekend with Nora',
      `Nora has a room free and a full diary. Use Scenes 6 to 10: shop, look at the room, and find a time to meet. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Nora need from the shop?',
      ['Eggs and bread', 'Milk and bread', 'Eggs and cheese'],
      'Keine Eier und kein Brot mehr.',
      { audio: 'Kannst du einkaufen? Wir haben keine Eier und kein Brot mehr.', ...L('u6-kein') },
    ),
    type(
      'You are in the shop. Say: “I don’t have a bag.”',
      [
        'Ich habe keine Tasche.',
        'Ich hab keine Tasche.',
        'Ich habe keine Tüte.',
        'Ich habe keine Tasche dabei.',
      ],
      'die Tasche → keine',
      'Die Tasche: keine Tasche.',
      W('u6-kein'),
    ),
    choose(
      'Read the ad. What is included in the €340?',
      ['Heating and internet', 'Only the room', 'Food and internet'],
      'Warm means with heating; the ad says inklusive Internet.',
      {
        context:
          'WG-Zimmer frei! 14 qm, hell und ruhig. 340 Euro warm, inklusive Internet. Ab 1. Oktober. Nora',
        ...R('u7-flat'),
      },
    ),
    build(
      'Say what you think: “The room is small but quiet.”',
      'Das Zimmer ist klein, aber ruhig.',
      'After sein, adjectives take no ending.',
      { extra: ['kleines'], ...W('u7-adjectives') },
    ),
    choose(
      'Listen. When can you see the room?',
      ['At half past five', 'At half past six', 'At five'],
      'Halb sechs is half an hour before six: 5:30.',
      { audio: 'Du kannst am Dienstag kommen, um halb sechs. Passt das?', ...L('u8-time') },
    ),
    type(
      'Listen and write the time in digits, like 14:20.',
      ['19:45', '19.45', '7:45', '07:45'],
      'Viertel vor …',
      'Viertel vor acht: 7:45 in the evening.',
      { audio: 'Der Film fängt heute Abend um Viertel vor acht an.', ...L('u8-time') },
    ),
    build(
      'Tell Nora: “On Saturday I get up at nine.”',
      'Am Samstag stehe ich um neun auf.',
      'Aufstehen splits: stehe … auf. The verb stays in second place.',
      { extra: ['aufstehe'], ...W('u8-routine') },
    ),
    type(
      'She asks: “Tee oder Kaffee?” Say that you prefer tea.',
      [
        'Ich trinke lieber Tee.',
        'Lieber Tee.',
        'Lieber Tee, bitte.',
        'Ich mag lieber Tee.',
        'Ich nehme lieber Tee.',
        'Ich möchte lieber Tee.',
      ],
      'gern → lieber',
      'Lieber says what you like better.',
      W('u9-lieber'),
    ),
    choose(
      'Read her message. Why can’t she come on Friday?',
      ['She is working.', 'She is ill.', 'She is at the cinema.'],
      'Am Freitag arbeite ich leider.',
      {
        context:
          'Hi! Am Freitag arbeite ich leider. Gehen wir am Samstag ins Kino? Um acht? LG Nora',
        ...R('u9-plans'),
      },
    ),
    build(
      'Suggest another time: “Can you do Sunday at three?”',
      'Kannst du am Sonntag um drei?',
      'Am with days, um with clock times.',
      { extra: ['im'], also: ['Kannst du um drei am Sonntag?'], ...W('u9-plans') },
    ),
    choose(
      'Listen. When is her birthday?',
      ['On 21 June', 'On 12 June', 'On 21 July'],
      'Am einundzwanzigsten Juni.',
      {
        audio: 'Mein Geburtstag ist am einundzwanzigsten Juni. Da feiern wir im Park!',
        ...L('u10-dates'),
      },
    ),
    speak(
      'Phone Nora: say you like the room, ask one question about it, and arrange a time.',
      [
        'Das Zimmer gefällt mir sehr gut.',
        'Ist die Küche groß?',
        'Kann ich am Dienstag um sechs kommen?',
      ],
      {
        mission: {
          checks: ['I gave a day and a time.'],
          twist: 'Nora can’t on Tuesday. Suggest something else.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A weekend with Paul',
      `Paul has a flat to share and strong opinions about breakfast. Use Scenes 6 to 10: shop, look at the room, and find a time to meet. ${howItWorks}`,
    ),
    choose(
      'Listen. What does Paul need from the shop?',
      ['Milk and apples', 'Milk and bread', 'Butter and apples'],
      'Keine Milch und keine Äpfel mehr.',
      {
        audio: 'Gehst du zum Supermarkt? Wir haben keine Milch und keine Äpfel mehr.',
        ...L('u6-kein'),
      },
    ),
    type(
      'At the till. Say: “I don’t have a card.”',
      ['Ich habe keine Karte.', 'Ich hab keine Karte.', 'Ich habe keine Karte dabei.'],
      'die Karte → keine',
      'Die Karte: keine Karte.',
      W('u6-kein'),
    ),
    choose(
      'Read the ad. What does the room not have?',
      ['A balcony', 'A bed', 'A window'],
      'Leider ohne Balkon: unfortunately without a balcony.',
      {
        context:
          'Zimmer in 2er-WG: 18 qm, mit Bett und großem Fenster, leider ohne Balkon. 390 Euro warm. Ab 15. März. Paul',
        ...R('u7-flat'),
      },
    ),
    build(
      'Say what you think: “The kitchen is old but beautiful.”',
      'Die Küche ist alt, aber schön.',
      'After sein, adjectives take no ending.',
      { extra: ['alte'], ...W('u7-adjectives') },
    ),
    choose(
      'Listen. When can you see the room?',
      ['At half past seven', 'At half past eight', 'At seven'],
      'Halb acht is half an hour before eight: 7:30.',
      { audio: 'Komm doch am Mittwoch vorbei, um halb acht. Geht das?', ...L('u8-time') },
    ),
    type(
      'Listen and write the time in digits, like 14:20.',
      ['18:15', '18.15', '6:15', '06:15'],
      'Viertel nach …',
      'Viertel nach sechs: 6:15 in the evening.',
      { audio: 'Der Kurs fängt heute Abend um Viertel nach sechs an.', ...L('u8-time') },
    ),
    build(
      'Tell Paul: “In the evening I call my mother.”',
      'Am Abend rufe ich meine Mutter an.',
      'Anrufen splits: rufe … an. The verb stays in second place.',
      { extra: ['anrufe'], ...W('u8-routine') },
    ),
    type(
      'He asks: “Kino oder Park?” Say that you prefer going to the park.',
      [
        'Ich gehe lieber in den Park.',
        'Lieber in den Park.',
        'Lieber Park.',
        'Lieber der Park.',
        'Lieber in den Park, bitte.',
        'Ich möchte lieber in den Park.',
        'Ich möchte lieber in den Park gehen.',
      ],
      'gern → lieber',
      'Lieber says what you like better.',
      W('u9-lieber'),
    ),
    choose(
      'Read his message. What does Paul suggest?',
      ['Football on Sunday', 'Football on Friday', 'A film on Sunday'],
      'Spielen wir am Sonntag Fußball?',
      {
        context:
          'Hey! Freitag geht leider nicht, da lerne ich. Spielen wir am Sonntag Fußball? Um elf? VG Paul',
        ...R('u9-plans'),
      },
    ),
    build(
      'Suggest another time: “Can you do Monday at seven?”',
      'Kannst du am Montag um sieben?',
      'Am with days, um with clock times.',
      { extra: ['im'], also: ['Kannst du um sieben am Montag?'], ...W('u9-plans') },
    ),
    choose(
      'Listen. When is the party?',
      ['On 7 September', 'On 17 September', 'On 7 December'],
      'Am siebten September.',
      {
        audio: 'Die Party ist am siebten September. Ich lade alle Nachbarn ein!',
        ...L('u10-dates'),
      },
    ),
    speak(
      'Phone Paul: say what you like about the room, ask one question, and arrange a time.',
      [
        'Das Zimmer ist schön groß.',
        'Wie ist das Bad?',
        'Kann ich am Mittwoch um halb acht kommen?',
      ],
      {
        mission: {
          checks: ['I gave a day and a time.'],
          twist: 'Paul asks what you do in your free time. Answer him.',
        },
      },
    ),
  ],
};

const cp3: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'A long Tuesday in Leipzig',
      `Everything happens today: a train, a jacket and a sore throat. Use Scenes 11 to 15. ${howItWorks}`,
    ),
    choose(
      'You ask for the station. Listen. Where is it?',
      ['Straight on, then left', 'Straight on, then right', 'Second street on the left'],
      'Geradeaus und dann links.',
      {
        audio: 'Zum Bahnhof? Gehen Sie hier geradeaus und dann links. Fünf Minuten.',
        ...L('u11-imperative'),
      },
    ),
    build(
      'Buy a ticket: “A ticket to Dresden, please, there and back.”',
      'Eine Fahrkarte nach Dresden, bitte, hin und zurück.',
      'Hin und zurück is a return ticket.',
      { extra: ['zu'], ...W('u12-tickets') },
    ),
    choose(
      'Listen to the announcement. What has changed?',
      ['The platform', 'The departure time', 'The destination'],
      'Heute von Gleis zwölf: another platform.',
      {
        audio: 'Achtung: Der Zug nach Dresden fährt heute von Gleis zwölf ab.',
        ...L('u12-tickets'),
      },
    ),
    type(
      'Ask a passenger: “Can I sit here?”',
      [
        'Kann ich hier sitzen?',
        'Kann ich hier Platz nehmen?',
        'Kann ich mich hier hinsetzen?',
        'Darf ich hier sitzen?',
        'Ist hier noch frei?',
        'Ist hier frei?',
      ],
      'Kann ich …?',
      'Kann ich hier sitzen? The second verb goes to the end.',
      W('u12-koennen'),
    ),
    choose(
      'In the shop. Which sentence says that the jacket is too small?',
      ['Die Jacke ist mir zu klein.', 'Die Jacke passt mir gut.', 'Die Jacke ist zu teuer.'],
      'Zu klein: too small.',
      R('u13-clothes'),
    ),
    type(
      'Tell the assistant: “I’m looking for a blue jacket.”',
      [
        'Ich suche eine blaue Jacke.',
        'Ich suche eine blaue Jacke, bitte.',
        'Ich hätte gern eine blaue Jacke.',
        'Ich möchte eine blaue Jacke.',
      ],
      'die Jacke: eine blau…',
      'Eine blaue Jacke: -e for die-words.',
      W('u13-adjectives'),
    ),
    choose(
      'Listen to the patient. What is wrong?',
      ['Her throat hurts.', 'Her stomach hurts.', 'Her back hurts.'],
      'Mein Hals tut weh.',
      {
        audio: 'Guten Morgen. Mein Hals tut weh, und ich habe seit gestern Fieber.',
        ...L('u14-body'),
      },
    ),
    type(
      'Where must the patient stay for three days? Write the two German words from the note.',
      ['zu Hause', 'zuhause'],
      'Look at the note.',
      'Drei Tage zu Hause bleiben.',
      {
        context:
          'Praxis Dr. Vogel: Bitte dreimal täglich eine Tablette nehmen, viel trinken und drei Tage zu Hause bleiben.',
        ...R('u14-muessen'),
      },
    ),
    build(
      'Call work: “I can’t come today, I’m ill.”',
      'Ich kann heute nicht kommen, ich bin krank.',
      'Kann second, kommen at the end of its part.',
      { extra: ['muss'], also: ['Ich bin krank, ich kann heute nicht kommen.'], ...W('u14-real') },
    ),
    choose(
      'Read the message. Where was Ben yesterday?',
      ['At the doctor’s', 'At work', 'At home all day'],
      'Ich war beim Arzt.',
      {
        context:
          'Hi, sorry! Gestern war ich nicht im Büro. Ich war beim Arzt und hatte keine Zeit zu schreiben. Ben',
        ...R('u15-war'),
      },
    ),
    type(
      'Answer the question “Was sind Sie von Beruf?” with: “I’m a teacher.” (man or woman)',
      [
        'Ich bin Lehrer.',
        'Ich bin Lehrerin.',
        'Ich arbeite als Lehrer.',
        'Ich arbeite als Lehrerin.',
      ],
      'No article before a job.',
      'Ich bin Lehrer or Lehrerin, without ein.',
      W('u15-jobs'),
    ),
    speak(
      'At the doctor’s: say what hurts, since when, and ask what you should do.',
      ['Mir geht es nicht gut.', 'Ich habe seit zwei Tagen Kopfschmerzen.', 'Was kann ich machen?'],
      {
        mission: {
          checks: ['I said since when.'],
          twist: 'The doctor asks about your job. Tell her what you do.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A long Thursday in Halle',
      `Everything happens today: a bus, a pair of shoes and a bad back. Use Scenes 11 to 15. ${howItWorks}`,
    ),
    choose(
      'You ask for the chemist’s. Listen. Where is it?',
      ['Second street on the right', 'First street on the right', 'Second street on the left'],
      'Die zweite Straße rechts.',
      {
        audio: 'Eine Apotheke? Nehmen Sie die zweite Straße rechts. Da ist sie schon.',
        ...L('u11-imperative'),
      },
    ),
    build(
      'Buy a ticket: “A ticket to Erfurt, please, one way only.”',
      'Eine Fahrkarte nach Erfurt, bitte, nur einfach.',
      'Einfach is a single ticket.',
      { extra: ['zu'], ...W('u12-tickets') },
    ),
    choose(
      'Listen to the announcement. What is the problem?',
      ['The train is late.', 'The train is not running.', 'The platform is different.'],
      'Zwanzig Minuten Verspätung.',
      {
        audio: 'Der Zug nach Erfurt hat heute leider zwanzig Minuten Verspätung.',
        ...L('u12-tickets'),
      },
    ),
    type(
      'Ask a passenger: “Can you help me?” (Sie)',
      [
        'Können Sie mir helfen?',
        'Können Sie mir bitte helfen?',
        'Könnten Sie mir helfen?',
        'Könnten Sie mir bitte helfen?',
      ],
      'Können Sie …?',
      'Können Sie mir helfen? The second verb goes to the end.',
      W('u12-koennen'),
    ),
    choose(
      'In the shop. Which sentence says that the shoes fit?',
      ['Die Schuhe passen mir gut.', 'Die Schuhe sind zu groß.', 'Die Schuhe sind zu eng.'],
      'Passen is about size.',
      R('u13-clothes'),
    ),
    type(
      'Tell the assistant: “I’m looking for a black coat.”',
      [
        'Ich suche einen schwarzen Mantel.',
        'Ich suche einen schwarzen Mantel, bitte.',
        'Ich hätte gern einen schwarzen Mantel.',
        'Ich möchte einen schwarzen Mantel.',
      ],
      'der Mantel: einen schwarz…',
      'Einen schwarzen Mantel: -en for der-words you look for or buy.',
      W('u13-adjectives'),
    ),
    choose(
      'Listen to the patient. What is wrong?',
      ['His back hurts.', 'His head hurts.', 'His leg hurts.'],
      'Mein Rücken tut weh.',
      { audio: 'Guten Tag. Mein Rücken tut weh. Ich kann nicht gut schlafen.', ...L('u14-body') },
    ),
    type(
      'How often must he take the tablets each day? Write the number.',
      ['2', 'zwei', 'zweimal', '2 mal', '2x', 'zwei Mal'],
      'Look at the note.',
      'Zweimal täglich: twice a day.',
      {
        context:
          'Praxis Dr. Sommer: Bitte zweimal täglich eine Tablette nehmen. Kein Sport! In einer Woche wieder kommen.',
        ...R('u14-muessen'),
      },
    ),
    build(
      'Call the course: “I have to go to the doctor today.”',
      'Ich muss heute zum Arzt gehen.',
      'Muss second, gehen at the end.',
      { extra: ['kann'], also: ['Heute muss ich zum Arzt gehen.'], ...W('u14-real') },
    ),
    choose(
      'Read the message. Why didn’t Mia answer yesterday?',
      ['She was travelling.', 'She was ill.', 'She was at work.'],
      'Ich war im Zug.',
      {
        context:
          'Hallo! Entschuldige, gestern war ich den ganzen Tag im Zug und hatte kein Internet. Wie war dein Tag? Mia',
        ...R('u15-war'),
      },
    ),
    type(
      'Answer “Was machst du beruflich?” with: “I work in a shop.”',
      [
        'Ich arbeite in einem Geschäft.',
        'Ich arbeite in einem Laden.',
        'Ich arbeite im Geschäft.',
        'Ich arbeite im Laden.',
        'Ich bin Verkäufer.',
        'Ich bin Verkäuferin.',
      ],
      'Ich arbeite in …',
      'Ich arbeite in einem Geschäft. Ich bin Verkäufer or Verkäuferin works too.',
      W('u15-jobs'),
    ),
    speak(
      'At the chemist’s: say what hurts, since when, and ask for something for it.',
      [
        'Guten Tag, ich habe Halsschmerzen.',
        'Seit gestern Abend.',
        'Haben Sie etwas gegen Halsschmerzen?',
      ],
      {
        mission: {
          checks: ['I said since when.'],
          twist: 'The chemist asks: how often are you ill? Answer.',
        },
      },
    ),
  ],
};

const cp4: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'A trip to Hamburg',
      `Rain, an email to the office and a weekend by the water. Use Scenes 16 to 20. ${howItWorks}`,
    ),
    choose(
      'Listen to the forecast. What is the weather on Saturday?',
      ['Sun and wind', 'Rain and wind', 'Snow'],
      'Am Samstag scheint die Sonne, aber es ist windig.',
      {
        audio: 'Am Freitag regnet es noch. Am Samstag scheint die Sonne, aber es ist windig.',
        ...L('u16-weather'),
      },
    ),
    type(
      'Look out of the window and tell a friend: “It’s raining.”',
      ['Es regnet.', 'Es regnet!', 'Es regnet gerade.', 'Es regnet jetzt.'],
      'Es …',
      'Regnen is already the verb: Es regnet.',
      W('u16-es'),
    ),
    choose(
      'At the office they ask: “Wann sind Sie geboren?” What do they want?',
      ['Your date of birth', 'Your place of birth', 'Your address'],
      'Wann: when. Wo sind Sie geboren? asks for the place.',
      R('u17-details'),
    ),
    form(
      'Fill in the hotel form for your friend.',
      'Ihre Freundin Lina Costa kommt aus Portugal. Sie wohnt in Leipzig, Gartenstraße 8. Sie bleibt zwei Nächte.',
      [
        { label: 'Vorname', kind: 'text', accepted: ['Lina'], hint: 'The given name.' },
        { label: 'Familienname', kind: 'text', accepted: ['Costa'], hint: 'The surname.' },
        { label: 'Wohnort', kind: 'text', accepted: ['Leipzig'], hint: 'The city she lives in.' },
        {
          label: 'Staatsangehörigkeit',
          kind: 'text',
          accepted: ['portugiesisch', 'Portugiesisch', 'Portugal', 'Portugiesin'],
          hint: 'From Portugal.',
        },
        { label: 'Nächte (Zahl)', kind: 'digits', accepted: ['2'], hint: 'How long she stays.' },
      ],
      'Lina, Costa, Leipzig, portugiesisch, 2.',
      W('u17-exam'),
    ),
    choose(
      'You write to the hotel. How do you start?',
      ['Sehr geehrte Damen und Herren,', 'Hallo ihr Lieben,', 'Liebe Grüße'],
      'You do not know the reader: Sehr geehrte Damen und Herren.',
      R('u18-formal'),
    ),
    build(
      'Write to the hotel: “I would like to book a room.”',
      'Ich möchte gern ein Zimmer reservieren.',
      'Möchte second, reservieren at the end.',
      { extra: ['reserviert'], ...W('u18-formal') },
    ),
    choose(
      'Listen to Ben’s voice message. How did he get to Hamburg?',
      ['By train', 'By car', 'By plane'],
      'Ich bin mit dem Zug gefahren.',
      {
        audio: 'Hamburg war super! Ich bin mit dem Zug gefahren, das war ganz einfach.',
        ...L('u21-sein'),
      },
    ),
    type(
      'Tell him what you did: “I cooked and read a book.”',
      [
        'Ich habe gekocht und ein Buch gelesen.',
        'Ich hab gekocht und ein Buch gelesen.',
        'Ich habe gekocht und habe ein Buch gelesen.',
        'Ich habe ein Buch gelesen und gekocht.',
      ],
      'Ich habe ge… und … ge…',
      'Both with haben: gekocht, gelesen.',
      W('u19-perfekt'),
    ),
    build(
      'Say: “We went to the harbour on Sunday.”',
      'Wir sind am Sonntag zum Hafen gegangen.',
      'Gehen uses sein, and the participle goes to the end.',
      { extra: ['haben'], also: ['Am Sonntag sind wir zum Hafen gegangen.'], ...W('u21-sein') },
    ),
    type(
      'At the hotel: “I have reserved a room.”',
      [
        'Ich habe ein Zimmer reserviert.',
        'Ich hab ein Zimmer reserviert.',
        'Ich habe ein Zimmer gebucht.',
        'Ich habe hier ein Zimmer reserviert.',
      ],
      'Ich habe … reserviert.',
      'Ich habe ein Zimmer reserviert. Auf den Namen …',
      W('u21-hotel'),
    ),
    choose(
      'Read the sign at reception. When can you have breakfast on Sunday?',
      ['At ten', 'At half past six', 'At eleven'],
      'Sonntag 8 bis 10.30 Uhr.',
      {
        context:
          'Frühstück: Montag bis Samstag 6.30 bis 9.30 Uhr, Sonntag 8 bis 10.30 Uhr. Guten Appetit!',
        ...R('u21-hotel'),
      },
    ),
    speak(
      'Tell a colleague about your weekend: the weather, where you went, and what you did.',
      [
        'Es war sonnig, aber kalt.',
        'Ich bin nach Hamburg gefahren.',
        'Ich habe viel gesehen und gut gegessen.',
      ],
      {
        mission: {
          checks: ['I used bin and habe in the past.'],
          twist: 'Something went wrong. Say what happened.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'A trip to the mountains',
      `Snow, a letter to the office and a weekend near Munich. Use Scenes 16 to 20. ${howItWorks}`,
    ),
    choose(
      'Listen to the forecast. What is the weather on Sunday?',
      ['Snow', 'Rain', 'Sun'],
      'Am Sonntag schneit es.',
      {
        audio: 'Am Samstag ist es sonnig und kalt. Am Sonntag schneit es im Süden.',
        ...L('u16-weather'),
      },
    ),
    type(
      'Tell a friend on the phone: “It’s cold.”',
      [
        'Es ist kalt.',
        'Es ist kalt!',
        'Es ist sehr kalt.',
        'Es ist hier kalt.',
        'Hier ist es kalt.',
      ],
      'Es …',
      'Es ist kalt. Weather starts with es.',
      W('u16-es'),
    ),
    choose(
      'At the office they ask for your “Staatsangehörigkeit”. What do they want?',
      ['Your nationality', 'Your marital status', 'Your job'],
      'Staatsangehörigkeit: the country on your passport.',
      R('u17-details'),
    ),
    form(
      'Fill in the hotel form for your friend.',
      'Ihr Freund Pedro Silva kommt aus Spanien. Er wohnt in Halle, Marktplatz 3. Er bleibt drei Nächte.',
      [
        { label: 'Vorname', kind: 'text', accepted: ['Pedro'], hint: 'The given name.' },
        { label: 'Familienname', kind: 'text', accepted: ['Silva'], hint: 'The surname.' },
        { label: 'Wohnort', kind: 'text', accepted: ['Halle'], hint: 'The city he lives in.' },
        {
          label: 'Staatsangehörigkeit',
          kind: 'text',
          accepted: ['spanisch', 'Spanisch', 'Spanien', 'Spanier'],
          hint: 'From Spain.',
        },
        { label: 'Nächte (Zahl)', kind: 'digits', accepted: ['3'], hint: 'How long he stays.' },
      ],
      'Pedro, Silva, Halle, spanisch, 3.',
      W('u17-exam'),
    ),
    choose(
      'You finish a formal email. What do you write at the end?',
      ['Mit freundlichen Grüßen', 'Bis dann, LG', 'Sehr geehrte Frau Klein,'],
      'Mit freundlichen Grüßen, then your name.',
      R('u18-formal'),
    ),
    build(
      'Write to the office: “Unfortunately I cannot come on Monday.”',
      'Leider kann ich am Montag nicht kommen.',
      'Leider first, so the verb is next: kann ich.',
      {
        extra: ['gekommen'],
        also: [
          'Ich kann am Montag leider nicht kommen.',
          'Ich kann leider am Montag nicht kommen.',
        ],
        ...W('u18-formal'),
      },
    ),
    choose(
      'Listen to Mia’s voice message. How did she get to Munich?',
      ['By bus', 'By train', 'By car'],
      'Ich bin mit dem Bus gefahren.',
      {
        audio: 'München ist toll! Ich bin mit dem Bus gefahren, das war sehr billig.',
        ...L('u21-sein'),
      },
    ),
    type(
      'Tell her what you did: “I worked and watched a film.”',
      [
        'Ich habe gearbeitet und einen Film gesehen.',
        'Ich hab gearbeitet und einen Film gesehen.',
        'Ich habe gearbeitet und einen Film geschaut.',
        'Ich habe einen Film gesehen und gearbeitet.',
        'Ich habe gearbeitet und einen Film geguckt.',
      ],
      'Ich habe ge… und … ge…',
      'Both with haben: gearbeitet, gesehen.',
      W('u19-perfekt'),
    ),
    build(
      'Say: “We stayed at home on Sunday.”',
      'Wir sind am Sonntag zu Hause geblieben.',
      'Bleiben uses sein, and the participle goes to the end.',
      { extra: ['haben'], also: ['Am Sonntag sind wir zu Hause geblieben.'], ...W('u21-sein') },
    ),
    type(
      'At the hotel desk, ask: “When is breakfast?”',
      [
        'Wann gibt es Frühstück?',
        'Wann ist das Frühstück?',
        'Wann ist Frühstück?',
        'Um wie viel Uhr gibt es Frühstück?',
        'Ab wann gibt es Frühstück?',
      ],
      'Wann gibt es …?',
      'Wann gibt es Frühstück?',
      W('u21-hotel'),
    ),
    choose(
      'Read the sign in the lift. Where is breakfast?',
      ['On the ground floor', 'On the first floor', 'On the roof'],
      'Frühstück im Erdgeschoss.',
      {
        context:
          'Erdgeschoss: Rezeption, Frühstück\n1. Stock: Zimmer 1 bis 12\n2. Stock: Zimmer 13 bis 24\nDach: Sauna',
        ...R('u21-hotel'),
      },
    ),
    speak(
      'Tell a friend about your last trip: the weather, how you travelled, and what you did.',
      [
        'Es hat jeden Tag geregnet.',
        'Ich bin mit dem Bus nach München gefahren.',
        'Ich habe ein Museum besucht.',
      ],
      {
        mission: {
          checks: ['I used bin and habe in the past.'],
          twist: 'Your friend asks: was it expensive? Answer.',
        },
      },
    ),
  ],
};

// The practice exam. Two sessions, so it can be done in two sittings: listening and reading, then
// writing and speaking. The second version is a second complete paper.

const examOne: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'Hören und Lesen',
      'This follows the Goethe-Zertifikat A1: short talks, announcements and messages, then notes, ads and signs. In the real exam, listening takes about 20 minutes and reading about 25, and you need 60 of 100 points overall. Aim for 80 per cent here, so you have room for nerves.',
    ),
    choose(
      'Hören, part 1. When does the course start?',
      ['At 18:30', 'At 19:30', 'At 18:00'],
      'Um halb sieben: 18:30.',
      {
        audio:
          'Wann fängt der Kurs denn an? Um sieben? Nein, schon um halb sieben. Komm bitte pünktlich!',
        ...L('u8-time'),
      },
    ),
    choose(
      'Hören, part 1. What does the woman buy?',
      ['Apples', 'Pears', 'Tomatoes'],
      'Die Birnen sind zu teuer. Dann nehme ich die Äpfel.',
      {
        audio:
          'Was kosten die Birnen? Vier Euro das Kilo. Oh, das ist teuer. Dann nehme ich die Äpfel.',
        ...L('u6-shopping'),
      },
    ),
    choose(
      'Hören, part 1. Where is the man’s room?',
      ['On the third floor', 'On the second floor', 'On the ground floor'],
      'Im dritten Stock.',
      {
        audio: 'Hier ist Ihr Schlüssel. Ihr Zimmer ist im dritten Stock. Der Aufzug ist da hinten.',
        ...L('u21-hotel'),
      },
    ),
    choose(
      'Hören, part 2. “Passengers to Köln should go to platform five.”',
      ['Richtig', 'Falsch: platform nine', 'Falsch: the train is cancelled'],
      'Heute von Gleis fünf.',
      {
        audio:
          'Liebe Fahrgäste, der Zug nach Köln fährt heute von Gleis fünf, nicht von Gleis neun.',
        ...L('u12-tickets'),
      },
    ),
    choose(
      'Hören, part 2. “The shop closes in ten minutes.”',
      ['Richtig', 'Falsch: in an hour', 'Falsch: it is open all night'],
      'Wir schließen in zehn Minuten.',
      {
        audio:
          'Liebe Kunden, wir schließen in zehn Minuten. Bitte gehen Sie jetzt zur Kasse. Vielen Dank!',
        ...L('u22-class'),
      },
    ),
    choose(
      'Hören, part 3. What should Anna bring?',
      ['A salad', 'A cake', 'Drinks'],
      'Getränke haben wir schon. Kannst du einen Salat mitbringen?',
      {
        audio:
          'Hallo Anna, hier ist Peter. Danke, Getränke haben wir schon. Aber kannst du einen Salat mitbringen? Bis Samstag!',
        ...L('u23-exam'),
      },
    ),
    type(
      'Hören, part 3. Write the phone number of the practice in digits.',
      ['0341552710'],
      'It starts with null drei vier eins.',
      'Null drei vier eins, fünf fünf zwei, sieben eins null.',
      {
        audio:
          'Praxis Doktor Lang. Wir sind heute nicht da. Bitte rufen Sie diese Nummer an: null drei vier eins, fünf fünf zwei, sieben eins null.',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    choose(
      'Lesen, part 1. Why is Julia writing?',
      ['To change the time', 'To say she is ill', 'To cancel the cinema'],
      'Können wir uns eine Stunde später treffen?',
      {
        context:
          'Liebe Sara,\nich muss heute länger arbeiten. Können wir uns eine Stunde später treffen, also um acht? Der Film fängt erst um halb neun an.\nBis nachher, Julia',
        ...R('u9-plans'),
      },
    ),
    choose(
      'Lesen, part 1. When do Julia and Sara meet?',
      ['At eight', 'At half past eight', 'At seven'],
      'Also um acht.',
      {
        context:
          'Liebe Sara,\nich muss heute länger arbeiten. Können wir uns eine Stunde später treffen, also um acht? Der Film fängt erst um halb neun an.\nBis nachher, Julia',
        ...R('u8-time'),
      },
    ),
    choose(
      'Lesen, part 2. You want to learn German in the evening. Which one fits?',
      ['A', 'B', 'Neither'],
      'A starts at 18:30. B is in the morning.',
      {
        context:
          'A: Deutsch A2, Dienstag und Donnerstag, 18.30 bis 20 Uhr. Volkshochschule am Markt.\n\nB: Deutsch A2, Montag bis Freitag, 9 bis 12 Uhr. Sprachschule Lingua.',
        ...R('u22-class'),
      },
    ),
    choose(
      'Lesen, part 2. You are looking for a cheap used bike. Which one fits?',
      ['B', 'A', 'Neither'],
      'Gebraucht means used, and B costs 60 euros.',
      {
        context:
          'A: Fahrrad-Haus Stein. Neue Räder ab 499 Euro. Wir reparieren auch!\n\nB: Verkaufe mein altes Fahrrad, gebraucht, aber gut. 60 Euro. Tel. 0341 88 12 40',
        ...R('u26-geld'),
      },
    ),
    choose(
      'Lesen, part 3. On the door of the practice. “You can see the doctor on Wednesday afternoon.”',
      ['Falsch', 'Richtig', 'The sign does not say'],
      'Mittwochnachmittag geschlossen.',
      {
        context:
          'Sprechstunde: Mo bis Fr 8 bis 12 Uhr, Mo, Di, Do auch 15 bis 18 Uhr. Mittwochnachmittag geschlossen.',
        ...R('u14-exam'),
      },
    ),
    choose(
      'Lesen, part 3. In the swimming pool. “Children under six swim for free.”',
      ['Richtig', 'Falsch', 'The sign does not say'],
      'Kinder unter 6 Jahren: frei.',
      {
        context:
          'Eintritt: Erwachsene 5 Euro, Kinder 3 Euro. Kinder unter 6 Jahren: frei. Hunde sind nicht erlaubt.',
        ...R('u22-exam'),
      },
    ),
    type(
      'Lesen, part 3. How much do two adults and one child of eight pay? Write the number.',
      ['13', '13 Euro', 'dreizehn'],
      'Add it up from the sign.',
      '5 + 5 + 3 = 13 Euro.',
      {
        context:
          'Eintritt: Erwachsene 5 Euro, Kinder 3 Euro. Kinder unter 6 Jahren: frei. Hunde sind nicht erlaubt.',
        ...R('u3-age-prices'),
      },
    ),
  ],
  retake: [
    rule(
      'Hören und Lesen, paper 2',
      'A second paper with new talks, messages, ads and signs in the order of the Goethe-Zertifikat A1. Listen twice if you need to: in most parts of the real exam you hear everything twice.',
    ),
    choose(
      'Hören, part 1. When does the bus leave?',
      ['At 9:45', 'At 10:15', 'At 9:15'],
      'Um Viertel vor zehn: 9:45.',
      {
        audio:
          'Entschuldigung, wann fährt der nächste Bus? Um Viertel vor zehn. Also in fünf Minuten!',
        ...L('u8-time'),
      },
    ),
    choose(
      'Hören, part 1. What does the man drink?',
      ['Water', 'Beer', 'Coffee'],
      'Ich nehme lieber ein Wasser.',
      {
        audio:
          'Möchten Sie ein Bier? Nein danke, ich muss noch fahren. Ich nehme lieber ein Wasser.',
        ...L('u9-lieber'),
      },
    ),
    choose(
      'Hören, part 1. Where is the woman’s key?',
      ['In the coat', 'On the table', 'In the bag'],
      'Ah, hier im Mantel!',
      {
        audio:
          'Wo ist denn mein Schlüssel? Auf dem Tisch ist er nicht, in der Tasche auch nicht. Ah, hier im Mantel!',
        ...L('u24-wo'),
      },
    ),
    choose(
      'Hören, part 2. “The museum is closed today.”',
      ['Falsch: it closes at six', 'Richtig', 'Falsch: it opens at six'],
      'Das Museum schließt heute um achtzehn Uhr.',
      {
        audio:
          'Liebe Besucher, das Museum schließt heute um achtzehn Uhr. Der Ausgang ist im Erdgeschoss.',
        ...L('u22-exam'),
      },
    ),
    choose(
      'Hören, part 2. “Passengers to Rome should wait.”',
      ['Falsch: they should board now', 'Richtig', 'Falsch: they should go home'],
      'Steigen Sie jetzt ein: board now.',
      {
        audio:
          'Alle Passagiere nach Rom: Bitte kommen Sie zum Ausgang acht und steigen Sie jetzt ein.',
        ...L('u21-airport'),
      },
    ),
    choose(
      'Hören, part 3. Why is Max calling?',
      ['He will be late.', 'He is ill.', 'He has lost his ticket.'],
      'Ich komme eine halbe Stunde später.',
      {
        audio:
          'Hi, hier ist Max. Der Bus ist nicht gekommen. Ich laufe jetzt und komme eine halbe Stunde später. Wartet bitte!',
        ...L('u19-real'),
      },
    ),
    type(
      'Hören, part 3. Write the phone number of the hotel in digits.',
      ['0381224690'],
      'It starts with null drei acht eins.',
      'Null drei acht eins, zwei zwei vier, sechs neun null.',
      {
        audio:
          'Hotel Seeblick, guten Tag. Sie erreichen uns auch unter null drei acht eins, zwei zwei vier, sechs neun null.',
        answerKind: 'digits',
        ...L('u3-numbers'),
      },
    ),
    choose(
      'Lesen, part 1. What is Tarek writing about?',
      ['A party', 'A new job', 'A holiday'],
      'Am Freitag feiern wir.',
      {
        context:
          'Hallo Leute,\nich habe die Prüfung bestanden! Am Freitag feiern wir bei mir. Es gibt Pizza. Bringt bitte Getränke mit und klingelt bei Haddad, 4. Stock.\nTarek',
        ...R('u25-feiern'),
      },
    ),
    choose(
      'Lesen, part 1. What should the guests bring?',
      ['Drinks', 'Pizza', 'Music'],
      'Bringt bitte Getränke mit.',
      {
        context:
          'Hallo Leute,\nich habe die Prüfung bestanden! Am Freitag feiern wir bei mir. Es gibt Pizza. Bringt bitte Getränke mit und klingelt bei Haddad, 4. Stock.\nTarek',
        ...R('u23-exam'),
      },
    ),
    choose(
      'Lesen, part 2. You need a doctor on Saturday. Which one fits?',
      ['B', 'A', 'Neither'],
      'B is open on Saturday morning.',
      {
        context:
          'A: Dr. Weiß, Hausärztin. Mo bis Fr 8 bis 13 Uhr.\n\nB: Praxis am Zoo. Mo bis Fr 9 bis 17 Uhr, Sa 9 bis 12 Uhr.',
        ...R('u14-exam'),
      },
    ),
    choose(
      'Lesen, part 2. You want to eat vegetarian food at lunchtime. Which one fits?',
      ['A', 'B', 'Neither'],
      'A has vegetarian lunch. B opens only in the evening.',
      {
        context:
          'A: Café Grün. Mittagessen von 12 bis 14 Uhr, alles vegetarisch.\n\nB: Restaurant Garten Eden. Vegetarische Küche. Täglich ab 18 Uhr.',
        ...R('u23-exam'),
      },
    ),
    choose(
      'Lesen, part 3. On the bus. “You buy your ticket from the driver.”',
      ['Falsch', 'Richtig', 'The sign does not say'],
      'Beim Fahrer gibt es keine Fahrkarten.',
      {
        context:
          'Fahrkarten bitte am Automaten oder in der App kaufen. Beim Fahrer gibt es keine Fahrkarten.',
        ...R('u12-exam'),
      },
    ),
    choose(
      'Lesen, part 3. On the lift. “The lift is working again on Friday.”',
      ['Richtig', 'Falsch', 'The sign does not say'],
      'Bis Donnerstag außer Betrieb: from Friday it works.',
      {
        context: 'Aufzug bis Donnerstag außer Betrieb. Bitte nehmen Sie die Treppe.',
        ...R('u22-exam'),
      },
    ),
    type(
      'Lesen, part 3. From which hour is it quiet time in this building? Write the number.',
      ['22', '22 Uhr', 'zweiundzwanzig', 'ab 22 Uhr', '10'],
      'ab … Uhr',
      'Ab 22 Uhr: from ten at night.',
      {
        context:
          'Liebe Nachbarn, bitte ab 22 Uhr keine laute Musik mehr. Danke! Die Hausverwaltung',
        ...R('u22-exam'),
      },
    ),
  ],
};

const examTwo: Record<'main' | 'retake', LessonStep[]> = {
  main: [
    rule(
      'Schreiben und Sprechen',
      'First a form with five gaps and a short message of about 30 words with three points. Then speaking: introduce yourself, ask and answer with cards, make a request. In the real exam, writing takes about 20 minutes and speaking about 15, in a small group.',
    ),
    form(
      'Schreiben, part 1. Your friend wants to join a sports club. Fill in the form.',
      'Ihre Freundin Eva Kiss wohnt mit ihrem Mann und zwei Kindern in Leipzig, Rosenstraße 12, 04109 Leipzig. Sie ist Ärztin. Sie möchte schwimmen lernen und bar zahlen.',
      [
        { label: 'Familienname', kind: 'text', accepted: ['Kiss'], hint: 'The surname.' },
        {
          label: 'Postleitzahl',
          kind: 'digits',
          accepted: ['04109'],
          hint: 'Five digits before the city.',
        },
        { label: 'Zahl der Kinder', kind: 'digits', accepted: ['2'], hint: 'How many children?' },
        { label: 'Beruf', kind: 'text', accepted: ['Ärztin', 'Arzt'], hint: 'What does she do?' },
        {
          label: 'Zahlung (bar oder Karte)',
          kind: 'text',
          accepted: ['bar', 'Bar'],
          hint: 'How does she want to pay?',
        },
      ],
      'Kiss, 04109, 2, Ärztin, bar.',
      W('u17-exam'),
    ),
    rule(
      'Schreiben, part 2: your message',
      'You are going to Berlin in August. Write to the tourist office. Three points: why you are writing, what you want to see, ask for hotel addresses. The next steps build it sentence by sentence.',
      { examples: ['Sehr geehrte Damen und Herren,'] },
    ),
    build(
      'Point 1. “I am coming to Berlin in August.”',
      'Ich komme im August nach Berlin.',
      'Im with months, nach with cities.',
      { extra: ['am'], also: ['Im August komme ich nach Berlin.'], ...W('u10-months') },
    ),
    type(
      'Point 2. “I would like to visit a museum.”',
      [
        'Ich möchte ein Museum besuchen.',
        'Ich möchte gern ein Museum besuchen.',
        'Ich möchte ein Museum besichtigen.',
        'Ich würde gern ein Museum besuchen.',
        'Ich möchte ein Museum sehen.',
      ],
      'Ich möchte … besuchen.',
      'Möchte second, the other verb at the end.',
      W('u21-exam'),
    ),
    type(
      'Point 3. “Can you please send me hotel addresses?”',
      [
        'Können Sie mir bitte Hoteladressen schicken?',
        'Können Sie mir bitte Adressen von Hotels schicken?',
        'Können Sie mir Hoteladressen schicken?',
        'Könnten Sie mir bitte Hoteladressen schicken?',
        'Können Sie mir bitte Hoteladressen senden?',
        'Können Sie mir bitte die Hoteladressen schicken?',
      ],
      'Können Sie mir bitte … schicken?',
      'Hoteladressen is one word. Schicken goes to the end.',
      W('u18-exam'),
    ),
    choose(
      'How do you end the message?',
      ['Mit freundlichen Grüßen', 'Tschüss, bis bald', 'Sehr geehrte Damen und Herren'],
      'Formal start, formal end. Then your name.',
      W('u18-formal'),
    ),
    speak(
      'Sprechen, part 1. Introduce yourself: name, age, country, home, languages, job, hobbies. Then spell your surname.',
      [
        'Ich heiße Eva Kiss und bin vierunddreißig.',
        'Ich komme aus Ungarn und wohne in Leipzig.',
        'Ich spreche Ungarisch, Englisch und Deutsch.',
        'Ich bin Ärztin, und ich schwimme gern.',
      ],
      { tip: 'Practise spelling your own name until it is boring. You will be asked.' },
    ),
    build(
      'Sprechen, part 2. Topic “Wohnen”, word “Miete”. Ask your partner.',
      'Wie hoch ist deine Miete?',
      'Rent is hoch, not teuer, in German.',
      { extra: ['dein'], ...W('u7-flat') },
    ),
    type(
      'Sprechen, part 2. Topic “Wohnen”, word “Balkon”. Write your question.',
      [
        'Hast du einen Balkon?',
        'Haben Sie einen Balkon?',
        'Hat deine Wohnung einen Balkon?',
        'Hat Ihre Wohnung einen Balkon?',
        'Gibt es einen Balkon?',
        'Hast du auch einen Balkon?',
      ],
      'der Balkon → einen',
      'Hast du einen Balkon?',
      W('u7-exam'),
    ),
    speak('Sprechen, part 2. Topic “Wohnen”. Ask and answer: Miete, Balkon, Nachbarn, Zimmer.', [
      'Hast du einen Balkon? Nein, leider nicht.',
      'Sind deine Nachbarn nett? Ja, sehr!',
      'Wie viele Zimmer hast du? Zwei.',
    ]),
    build(
      'Sprechen, part 3. The picture shows a glass of water. Ask for it politely.',
      'Können Sie mir bitte ein Glas Wasser geben?',
      'Können Sie mir bitte … geben? fits almost every card.',
      { extra: ['mich'], also: ['Können Sie mir ein Glas Wasser geben bitte?'], ...W('u20-exam') },
    ),
    speak(
      'Sprechen, part 3. Make four requests: a pen, the window, the salt, the bill. Then answer each one.',
      [
        'Haben Sie bitte einen Stift für mich? Ja, hier bitte.',
        'Können Sie bitte das Fenster aufmachen? Ja, gern.',
        'Geben Sie mir bitte das Salz? Natürlich!',
        'Kann ich bitte die Rechnung haben? Sofort!',
      ],
      {
        mission: {
          checks: ['I said bitte in every request.', 'I also answered them.'],
          twist: 'Do it once more without looking at the lines.',
        },
      },
    ),
  ],
  retake: [
    rule(
      'Schreiben und Sprechen, paper 2',
      'A second paper: a form, a message with three points, and all three speaking parts with new cards. Speak aloud the whole time, as if two examiners were sitting there.',
    ),
    form(
      'Schreiben, part 1. Your friend is booking a bus tour. Fill in the form.',
      'Ihr Freund Ivan Horvat ist aus Kroatien und wohnt in 01067 Dresden, Seestraße 5. Er reist mit seiner Frau und einem Kind. Sie möchten am 3. Juli nach Prag fahren und mit Karte zahlen.',
      [
        { label: 'Familienname', kind: 'text', accepted: ['Horvat'], hint: 'The surname.' },
        {
          label: 'Postleitzahl',
          kind: 'digits',
          accepted: ['01067'],
          hint: 'Five digits before the city.',
        },
        {
          label: 'Personen (Zahl)',
          kind: 'digits',
          accepted: ['3'],
          hint: 'Count everyone who travels.',
        },
        { label: 'Reiseziel', kind: 'text', accepted: ['Prag'], hint: 'Where are they going?' },
        {
          label: 'Zahlung (bar oder Karte)',
          kind: 'text',
          accepted: ['Karte', 'mit Karte', 'karte'],
          hint: 'How do they want to pay?',
        },
      ],
      'Horvat, 01067, 3, Prag, Karte.',
      W('u17-exam'),
    ),
    rule(
      'Schreiben, part 2: your message',
      'Your friend Jan has invited you to his birthday. You can’t come. Three points: say thank you, say why you can’t come, suggest another day. The next steps build it sentence by sentence.',
      { examples: ['Lieber Jan,'] },
    ),
    build(
      'Point 1. “Thank you very much for your invitation.”',
      'Vielen Dank für deine Einladung.',
      'Für plus deine Einladung.',
      { extra: ['dein'], ...W('u23-exam') },
    ),
    type(
      'Point 2. “Unfortunately I can’t come because I have to work.” (with denn)',
      [
        'Leider kann ich nicht kommen, denn ich muss arbeiten.',
        'Ich kann leider nicht kommen, denn ich muss arbeiten.',
        'Leider kann ich nicht kommen, weil ich arbeiten muss.',
        'Ich kann leider nicht kommen, weil ich arbeiten muss.',
      ],
      'Leider kann ich …, denn ich muss …',
      'After denn, normal word order: ich muss arbeiten.',
      W('u26-notfall'),
    ),
    type(
      'Point 3. “Do you have time on Sunday?”',
      [
        'Hast du am Sonntag Zeit?',
        'Hast du Zeit am Sonntag?',
        'Hast du vielleicht am Sonntag Zeit?',
        'Hast du am Sonntag auch Zeit?',
        'Kannst du am Sonntag?',
      ],
      'Hast du am …?',
      'Am with days: Hast du am Sonntag Zeit?',
      W('u9-plans'),
    ),
    choose(
      'How do you end the message?',
      ['Liebe Grüße', 'Mit freundlichen Grüßen', 'Lieber Jan'],
      'To a friend: Liebe Grüße, or Viele Grüße. Then your name.',
      W('u18-chat'),
    ),
    speak(
      'Sprechen, part 1. Introduce yourself: name, age, country, home, languages, job, hobbies. Then say your phone number.',
      [
        'Mein Name ist Ivan Horvat, ich bin einundvierzig.',
        'Ich bin aus Kroatien, aber ich wohne in Dresden.',
        'Ich spreche Kroatisch und Deutsch.',
        'Ich bin Koch, und ich höre gern Musik.',
      ],
      { tip: 'Say phone numbers one digit at a time. It is slower, and it always works.' },
    ),
    build(
      'Sprechen, part 2. Topic “Einkaufen”, word “Supermarkt”. Ask your partner.',
      'Wo ist hier ein Supermarkt?',
      'Wo ist hier …? asks for the nearest one.',
      { extra: ['eine'], also: ['Wo ist ein Supermarkt hier?'], ...W('u11-places') },
    ),
    type(
      'Sprechen, part 2. Topic “Einkaufen”, word “Brot”. Write your question.',
      [
        'Wo kaufst du Brot?',
        'Wo kaufst du dein Brot?',
        'Wo kaufen Sie Brot?',
        'Wo kaufen Sie Ihr Brot?',
        'Isst du gern Brot?',
        'Was kostet das Brot?',
        'Kaufst du oft Brot?',
        'Wie viel kostet das Brot?',
        'Essen Sie gern Brot?',
      ],
      'Wo …?',
      'Wo kaufst du Brot? Any correct question with the word counts.',
      W('u6-exam'),
    ),
    speak('Sprechen, part 2. Topic “Einkaufen”. Ask and answer: Brot, Kleidung, Samstag, online.', [
      'Wo kaufst du Brot? In der Bäckerei.',
      'Kaufst du gern Kleidung? Nein, nicht so gern.',
      'Kaufst du am Samstag ein? Ja, immer.',
    ]),
    build(
      'Sprechen, part 3. The picture shows a lamp. Ask someone to turn it on.',
      'Können Sie bitte das Licht anmachen?',
      'Können Sie bitte …? fits almost every card.',
      { extra: ['ausmachen'], also: ['Können Sie das Licht bitte anmachen?'], ...W('u24-kaputt') },
    ),
    speak(
      'Sprechen, part 3. Make four requests: a dictionary, the door, a photo, less noise. Then answer each one.',
      [
        'Haben Sie ein Wörterbuch für mich? Ja, einen Moment.',
        'Können Sie bitte die Tür zumachen? Natürlich.',
        'Können Sie bitte ein Foto von uns machen? Ja, gern!',
        'Können Sie bitte leiser sprechen? Oh, Entschuldigung!',
      ],
      {
        mission: {
          checks: ['I said bitte in every request.', 'I also answered them.'],
          twist: 'Do it once more without looking at the lines.',
        },
      },
    ),
  ],
};

const checkpoint = (
  number: number,
  after: number,
  title: string,
  canDo: string,
  steps: Record<'main' | 'retake', LessonStep[]>,
) =>
  defineUnit(
    'DE',
    'A1',
    {
      id: `de-a1-cp${number}`,
      number: after,
      checkpoint: number,
      title,
      canDo,
      icon: 'flag-checkered',
    },
    [
      {
        id: `de-a1-cp${number}`,
        session: 'Mixed practice',
        title: `Checkpoint ${number}: ${title}`,
        outcome:
          'See how reading, listening, writing and speaking are going, and what to practise next.',
        minutes: 8,
        steps: steps.main,
        retakeSteps: steps.retake,
      },
    ],
  );

export const germanA1Checkpoint1 = checkpoint(
  1,
  5,
  'Someone new',
  'Use Scenes 1 to 5 together with a person you have not met before.',
  cp1,
);
export const germanA1Checkpoint2 = checkpoint(
  2,
  10,
  'A room and a plan',
  'Use Scenes 6 to 10 to shop, see a room and arrange to meet.',
  cp2,
);
export const germanA1Checkpoint3 = checkpoint(
  3,
  15,
  'A long day',
  'Use Scenes 11 to 15 to get through a day where nothing is simple.',
  cp3,
);
export const germanA1Checkpoint4 = checkpoint(
  4,
  20,
  'A weekend away',
  'Use Scenes 16 to 20 to plan a trip and talk about it afterwards.',
  cp4,
);

export const germanA1PracticeExam = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-cp5',
    number: 26,
    checkpoint: 5,
    title: 'Goethe A1 practice exam',
    canDo: 'Work through every part of the exam. Do it again for a second, different paper.',
    icon: 'certificate-outline',
  },
  [
    {
      id: 'de-a1-cp5-listening-reading',
      session: 'Hören und Lesen',
      title: 'Practice exam: listening and reading',
      outcome: 'Find out whether you are ready for the listening and reading parts.',
      minutes: 15,
      steps: examOne.main,
      retakeSteps: examOne.retake,
    },
    {
      id: 'de-a1-cp5-writing-speaking',
      session: 'Schreiben und Sprechen',
      title: 'Practice exam: writing and speaking',
      outcome: 'Fill in a form, write a message and go through all three speaking parts aloud.',
      minutes: 15,
      steps: examTwo.main,
      retakeSteps: examTwo.retake,
    },
  ],
);
