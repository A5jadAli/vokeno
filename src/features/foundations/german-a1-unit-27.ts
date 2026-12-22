import { build, choose, form, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// German A1 unit 26 as learners see it (id u27): the everyday words of the Goethe A1 list that no
// other unit had used, and sich-verbs. See docs/german-a1-review.md for how they were found.

export const germanA1Unit27 = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u27',
    number: 26,
    title: 'Hallo Leute!',
    canDo: 'Talk about your day, introduce yourself to a group and handle a change of plan.',
    icon: 'account-group-outline',
  },
  [
    {
      id: 'de-a1-u27-morgen',
      session: 'Words',
      title: 'Shower, start, stop',
      outcome: 'Say when things begin and end, and what is happening outside.',
      minutes: 6,
      steps: [
        scene('One bathroom, three people', 'Half past eight. Jonas is knocking on the door.', [
          says('Jonas', 'Lena! Duschst du immer noch?', 'Lena! Are you still in the shower?'),
          says('Lena', 'Ich habe gerade angefangen!', 'I’ve only just started!'),
          says(
            'Jonas',
            'Mein Kurs beginnt um neun! Ich muss mich waschen!',
            'My course begins at nine! I have to wash!',
          ),
          says(
            'Lena',
            'Dann geh in die Küche. Dort gibt es auch Wasser.',
            'Then go to the kitchen. There’s water there too.',
          ),
          says('Jonas', 'Und meine Haare wasche ich draußen?', 'And I wash my hair outside?'),
        ]),
        teach(
          'In the morning',
          ['duschen', 'to have a shower', 'Perfect: Ich habe geduscht.'],
          ['sich waschen', 'to wash (yourself)', 'Ich wasche mich.'],
          ['dort', 'there', 'The same as da, a little further away.'],
          ['draußen', 'outside', 'The opposite is drinnen.'],
        ),
        type(
          'Someone knocks on the bathroom door. Call: “I’m having a shower!”',
          [
            'Ich dusche!',
            'Ich dusche gerade!',
            'Ich bin in der Dusche!',
            'Ich bin unter der Dusche!',
          ],
          'duschen, with ich',
          'Ich dusche! German has no extra form for “I’m doing it right now”.',
        ),
        choose(
          'Listen. Where can he smoke?',
          ['Outside', 'In the kitchen', 'Nowhere'],
          'Draußen: outside.',
          { audio: 'Rauchen? Hier nicht, bitte! Aber draußen ist es kein Problem.' },
        ),
        build(
          'Say: “The children are playing outside.”',
          'Die Kinder spielen draußen.',
          'Draußen is where they are. No article, no ending.',
          { extra: ['dort'], also: ['Draußen spielen die Kinder.'] },
        ),
        teach(
          'Start, stop, fetch',
          ['beginnen', 'to begin', 'The same as anfangen, but it never splits.'],
          ['aufhören', 'to stop, finish', 'It splits: Hör auf!'],
          ['holen', 'to fetch, go and get', 'Ich hole Brot.'],
          ['wenig', 'little, not much', 'The opposite of viel.'],
        ),
        type(
          'Write: “The course begins at nine.”',
          [
            'Der Kurs beginnt um neun.',
            'Der Kurs beginnt um neun Uhr.',
            'Der Kurs fängt um neun an.',
            'Der Kurs fängt um neun Uhr an.',
          ],
          'beginnen or anfangen',
          'Der Kurs beginnt um neun. Der Kurs fängt um neun an means the same.',
        ),
        match(
          'Which verb fits?',
          ['Ich ___ Brot vom Bäcker.', 'hole'],
          ['Der Film ___ um acht.', 'beginnt'],
          ['Ich ___ um fünf auf.', 'höre'],
          ['Ich ___ jeden Morgen kalt.', 'dusche'],
        ),
        build(
          'Ask a friend at work: “When do you finish today?”',
          'Wann hörst du heute auf?',
          'Aufhören splits: hörst … auf.',
          { extra: ['aufhörst'] },
        ),
        choose(
          'Read the sign at the lake. What costs extra?',
          ['A shower', 'Swimming with children', 'Parking'],
          'Duschen 1 Euro: a shower is one euro more.',
          {
            context:
              'Schwimmbad am See\nBaden von 8 bis 20 Uhr. Eintritt 4 Euro, Kinder frei. Duschen 1 Euro. Parken kostet nichts.',
          },
        ),
        type(
          'Say: “I don’t have much time.” (wenig)',
          [
            'Ich habe wenig Zeit.',
            'Ich hab wenig Zeit.',
            'Ich habe nur wenig Zeit.',
            'Ich habe nicht viel Zeit.',
          ],
          'the opposite of viel',
          'Wenig Zeit, or: nicht viel Zeit.',
        ),
        speak(
          'Describe your morning until work or class begins. Then say when you finish.',
          [
            'Ich stehe um sieben auf und dusche.',
            'Dann hole ich Brot.',
            'Meine Arbeit beginnt um neun.',
            'Um fünf höre ich auf.',
          ],
          { tip: 'Draußen, aufstehen, aufhören: au sounds like the “ow” in “now”.' },
        ),
      ],
    },
    {
      id: 'de-a1-u27-freuen',
      session: 'Grammar',
      title: 'Ich freue mich!',
      outcome: 'Introduce yourself to a group and say what you look forward to.',
      minutes: 7,
      steps: [
        scene('New faces', 'Tim runs a German evening in the café. Tonight eleven people came.', [
          says(
            'Tim',
            'Hallo Leute! Stellt euch bitte kurz vor.',
            'Hello everyone! Please introduce yourselves briefly.',
          ),
          says(
            'Karim',
            'Hallo! Ich bin Karim, und ich freue mich sehr.',
            'Hello! I’m Karim, and I’m very pleased to be here.',
          ),
          says('Tim', 'Und was ist dein Hobby? Erzähl mal!', 'And what’s your hobby? Tell us!'),
          says(
            'Karim',
            'Kochen! Am Sonntag kochen wir in der Gruppe. Machst du mit?',
            'Cooking! On Sunday we’re cooking as a group. Will you join in?',
          ),
          says(
            'Tim',
            'Klar. Ich kümmere mich um den Kuchen. Also, ich esse ihn.',
            'Sure. I’ll look after the cake. I mean, I’ll eat it.',
          ),
        ]),
        rule(
          'mich, dich, sich: back to the person',
          'Some verbs need a small word that points back to the person: ich freue mich. You know mich, dich, uns and euch already. With er, sie, es and Sie it is always sich.',
          {
            table: [
              ['ich freue mich', 'wir freuen uns'],
              ['du freust dich', 'ihr freut euch'],
              ['er, sie, es freut sich', 'sie, Sie freuen sich'],
            ],
            examples: ['Ich freue mich auf Samstag.', 'Darf ich mich vorstellen?'],
          },
        ),
        teach(
          'Meeting people',
          ['sich freuen', 'to be glad, to look forward', 'Ich freue mich auf dich!'],
          ['sich vorstellen', 'to introduce yourself', 'Ich stelle mich vor.'],
          ['die Leute', 'the people', 'Always plural.'],
          ['das Hobby, die Hobbys', 'the hobby, the hobbies'],
        ),
        choose(
          'Complete: Wir freuen ___ auf die Party.',
          ['uns', 'sich', 'euch'],
          'Wir goes with uns.',
        ),
        type(
          'Say: “I’m looking forward to Saturday.”',
          [
            'Ich freue mich auf Samstag.',
            'Ich freue mich auf den Samstag.',
            'Ich freu mich auf Samstag.',
            'Ich freue mich schon auf Samstag.',
          ],
          'Ich freue … auf …',
          'Sich freuen auf: to look forward to.',
        ),
        match(
          'Who goes with which word?',
          ['ich', 'mich'],
          ['du', 'dich'],
          ['Maria', 'sich'],
          ['wir', 'uns'],
          ['ihr', 'euch'],
        ),
        build(
          'Ask politely: “May I introduce myself?”',
          'Darf ich mich vorstellen?',
          'After dürfen, vorstellen stays in one piece at the end.',
          { extra: ['mir'] },
        ),
        teach(
          'Doing things together',
          ['die Gruppe', 'the group'],
          ['mitmachen', 'to join in', 'Mach mit!'],
          ['sich kümmern um', 'to look after', 'Ich kümmere mich um die Kinder.'],
          ['erzählen', 'to tell', 'Erzähl mal! No ge- in the perfect: Sie hat viel erzählt.'],
        ),
        choose(
          'Listen. What does she want you to do?',
          ['Look after her cat', 'Come for the weekend', 'Buy a cat'],
          'Kümmerst du dich um meine Katze? asks if you can look after it.',
          { audio: 'Am Wochenende bin ich nicht da. Kümmerst du dich bitte um meine Katze?' },
        ),
        type(
          'Ask someone new, with du: “What are your hobbies?”',
          [
            'Was sind deine Hobbys?',
            'Was sind denn deine Hobbys?',
            'Was sind so deine Hobbys?',
            'Welche Hobbys hast du?',
            'Was hast du für Hobbys?',
          ],
          'das Hobby, die Hobbys',
          'Was sind deine Hobbys? The German plural is Hobbys, with a y.',
        ),
        build(
          'Say: “Karim is looking after the food.”',
          'Karim kümmert sich um das Essen.',
          'He looks after it himself: sich.',
          { extra: ['ihn'], also: ['Um das Essen kümmert sich Karim.'] },
        ),
        speak(
          'Eleven people are looking at you. Introduce yourself, name a hobby, and say what you look forward to.',
          [
            'Darf ich mich vorstellen? Ich bin Sam.',
            'Mein Hobby ist Musik.',
            'Ich freue mich auf den Abend mit euch!',
          ],
          {
            mission: {
              checks: ['I used mich.', 'I named at least one hobby.'],
              twist: 'Now introduce a friend: name, job, and what they like doing.',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u27-unterwegs',
      session: 'Real talk',
      title: '“Haben Sie die Durchsage gehört?”',
      outcome: 'Cope when the platform, the train or the plan changes.',
      minutes: 7,
      steps: [
        teach(
          'At the station',
          ['die Durchsage', 'the announcement', 'Also: die Ansage.'],
          ['der Bahnsteig', 'the platform', 'Announcements usually name the track: Gleis fünf.'],
          ['der Anschluss', 'the connection (next train)'],
          ['die Auskunft', 'the information desk, information'],
        ),
        scene(
          'Six minutes in Hannover',
          'Maria and Tom are changing trains. Or trying to.',
          [
            says(
              'Maria',
              'Hast du die Durchsage verstanden?',
              'Did you understand the announcement?',
            ),
            says(
              'Tom',
              'Ja. Unser Zug fährt heute vom anderen Bahnsteig ab.',
              'Yes. Our train leaves from the other platform today.',
            ),
            says(
              'Maria',
              'Und er fährt in zwei Minuten! Den kriegen wir nicht mehr.',
              'And it leaves in two minutes! We won’t catch it now.',
            ),
            says('Tom', 'Dann nehmen wir ein Taxi!', 'Then we’ll take a taxi!'),
            says(
              'Maria',
              'Nach Bremen? Das kostet zweihundert Euro! Ich frage bei der Auskunft.',
              'To Bremen? That costs two hundred euros! I’ll ask at the information desk.',
            ),
          ],
          'Kriegen is everyday German for bekommen, and for catching a train. Say it, but write bekommen.',
        ),
        match(
          'Match.',
          ['die Durchsage', 'You hear it.'],
          ['der Bahnsteig', 'You wait there.'],
          ['der Anschluss', 'You take it after your first train.'],
          ['die Auskunft', 'You ask there.'],
        ),
        choose(
          'Listen. What about the train to Hamburg?',
          ['It is waiting', 'It has already left', 'It is not running today'],
          'Ihr Anschluss nach Hamburg wartet: your connection is waiting.',
          {
            audio:
              'Liebe Fahrgäste, wir sind heute zehn Minuten zu spät. Ihr Anschluss nach Hamburg wartet auf Gleis drei.',
          },
        ),
        build(
          'Ask at the desk: “When is there a connection to Bremen?”',
          'Wann gibt es einen Anschluss nach Bremen?',
          'Der Anschluss, and es gibt takes einen.',
          { extra: ['ein'] },
        ),
        teach(
          'On the road',
          ['das Taxi', 'the taxi'],
          ['der Fahrer / die Fahrerin', 'the driver'],
          ['die Autobahn', 'the motorway'],
          ['gültig', 'valid', 'Ihre Fahrkarte ist nicht gültig.'],
        ),
        type(
          'The last bus has gone. Tell a friend: “I’ll take a taxi.”',
          ['Ich nehme ein Taxi.', 'Ich nehm ein Taxi.', 'Ich fahre mit dem Taxi.'],
          'das Taxi',
          'Ich nehme ein Taxi, or: Ich fahre mit dem Taxi.',
        ),
        choose(
          'Read the ticket. “You and a friend can travel with it.”',
          ['Falsch', 'Richtig', 'The ticket does not say'],
          'Für eine Person: for one person only.',
          { context: 'Tageskarte\nGültig am 4. Mai bis 24 Uhr für eine Person, Bus und Bahn.' },
        ),
        build(
          'Tell the inspector: “My ticket is still valid.”',
          'Meine Fahrkarte ist noch gültig.',
          'Noch gültig: still valid.',
          { extra: ['nicht'] },
        ),
        type(
          'Halbpension means breakfast and dinner are included. How much is the double room with it? Write the number.',
          ['120', '120 Euro', 'hundertzwanzig', 'einhundertzwanzig'],
          'Look for Halbpension.',
          'Mit Halbpension 120 Euro.',
          {
            context:
              'Hotel Seeblick, ein kleiner Ort am Meer. Doppelzimmer 90 Euro, mit Halbpension 120 Euro. Reiseführer gibt es an der Rezeption.',
          },
        ),
        speak(
          'You get into a taxi with a suitcase and little time. Say where to, ask how long it takes, and how you can pay.',
          [
            'Guten Tag! Zum Flughafen, bitte.',
            'Wie lange dauert das? Ich habe wenig Zeit.',
            'Kann ich mit Karte zahlen?',
          ],
          { tip: 'Durchsage: the ch is the soft one, like a whispered “hue”.' },
        ),
      ],
    },
    {
      id: 'de-a1-u27-exam',
      session: 'Exam',
      title: 'The words on the exam paper',
      outcome: 'Understand every instruction, and talk about your family’s story.',
      minutes: 7,
      steps: [
        teach(
          'On the paper',
          ['das Beispiel', 'the example', 'zum Beispiel: for example. In writing: z. B.'],
          ['der Teil', 'the part'],
          ['das Thema', 'the topic'],
          ['die Lösung', 'the answer, the solution'],
        ),
        match(
          'You open the exam paper. What is what?',
          ['Teil 1', 'the first section'],
          ['Beispiel', 'already done for you'],
          ['Thema', 'what you talk about'],
          ['Lösung', 'the right answer'],
        ),
        choose(
          'Listen to the examiner. What is the topic?',
          ['Free time', 'Work', 'Shopping'],
          'Das Thema ist Freizeit: free time.',
          {
            audio: 'Das Thema ist heute Freizeit. Zum Beispiel: Welche Hobbys haben Sie?',
          },
        ),
        type(
          'Write: “I like sport, for example football.”',
          [
            'Ich mag Sport, zum Beispiel Fußball.',
            'Ich mag Sport, z. B. Fußball.',
            'Ich mache gern Sport, zum Beispiel Fußball.',
            'Mir gefällt Sport, zum Beispiel Fußball.',
          ],
          'Ich mag …, zum …',
          'Zum Beispiel makes any answer longer, and examiners like that.',
        ),
        teach(
          'You and your papers',
          ['der Buchstabe', 'the letter (A, B, C)', 'Not der Brief, the letter you post.'],
          ['der Kugelschreiber', 'the ballpoint pen', 'Everyday: der Kuli.'],
          ['das Geburtsjahr', 'the year of birth'],
          ['arbeitslos', 'unemployed'],
        ),
        form(
          'Fill in the form for your friend, who is looking for work.',
          'Ihr Freund Samir Aziz ist 1995 in Kairo geboren. Er ist verheiratet und zurzeit arbeitslos. Er sucht einen Arbeitsplatz als Fahrer.',
          [
            { label: 'Familienname', kind: 'text', accepted: ['Aziz'], hint: 'The surname.' },
            { label: 'Geburtsjahr', kind: 'digits', accepted: ['1995'], hint: 'Four digits.' },
            {
              label: 'Geburtsort',
              kind: 'text',
              accepted: ['Kairo', 'Cairo'],
              hint: 'The city where he was born.',
            },
            {
              label: 'Familienstand',
              kind: 'text',
              accepted: ['verheiratet'],
              hint: 'Single or married?',
            },
            {
              label: 'Arbeit als',
              kind: 'text',
              accepted: ['Fahrer', 'als Fahrer'],
              hint: 'The job he is looking for.',
            },
          ],
          'Aziz, 1995, Kairo, verheiratet, Fahrer.',
        ),
        build(
          'You have nothing to write with. Ask the examiner: “Do you have a pen for me?”',
          'Haben Sie einen Kugelschreiber für mich?',
          'Der Kugelschreiber, so einen Kugelschreiber.',
          { extra: ['ein'] },
        ),
        choose(
          'Read the text. Where do the grandparents live?',
          ['In a village in Spain', 'In a town in Germany', 'All over the world'],
          'In einem Dorf in Spanien: in a village in Spain.',
          {
            context:
              'Meine Großeltern leben in einem Dorf in Spanien. Mein Großvater war Lehrer, meine Großmutter war Hausfrau. Meine Eltern sind nach Deutschland gekommen und haben hier geheiratet. Und meine Heimat? Die ganze Welt!',
          },
        ),
        type(
          'Same text. What was the grandfather’s job? Write the German word.',
          ['Lehrer', 'Er war Lehrer.', 'Mein Großvater war Lehrer.'],
          'Mein Großvater war …',
          'Mein Großvater war Lehrer.',
          {
            context:
              'Meine Großeltern leben in einem Dorf in Spanien. Mein Großvater war Lehrer, meine Großmutter war Hausfrau. Meine Eltern sind nach Deutschland gekommen und haben hier geheiratet. Und meine Heimat? Die ganze Welt!',
          },
        ),
        build(
          'You missed one letter. Say: “Please repeat the last letter.”',
          'Wiederholen Sie bitte den letzten Buchstaben.',
          'Buchstabe gets an extra -n here: den Buchstaben.',
          { extra: ['Brief'], also: ['Bitte wiederholen Sie den letzten Buchstaben.'] },
        ),
        speak(
          'Exam, part 1, with a follow-up. Say when and where you were born, and tell the examiners about your family.',
          [
            'Ich bin neunzehnhundertfünfundneunzig in Kairo geboren.',
            'Meine Großeltern leben in einem Dorf.',
            'Meine Eltern haben ein kleines Geschäft.',
          ],
          {
            mission: {
              checks: ['I said more than one word about each person.', 'I used zum Beispiel once.'],
              twist: 'The examiner asks: “Und Ihre Heimat? Erzählen Sie mal!”',
            },
          },
        ),
      ],
    },
  ],
);
