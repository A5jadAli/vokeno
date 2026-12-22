import { build, choose, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// German A1, second half of the course after Scene 19: the words and grammar of the Goethe A1 list
// that the first units leave out (docs/german-a1-review.md). The ids carry on from u20; the
// numbers learners see put these units before “Alles zusammen”, which closes the level.

export const germanA1Unit21 = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u21',
    number: 20,
    title: 'Auf Reisen',
    canDo: 'Travel by plane and train, check in at a hotel, and say where you went.',
    icon: 'bag-suitcase-outline',
  },
  [
    {
      id: 'de-a1-u21-airport',
      session: 'Words',
      title: 'At the airport',
      outcome: 'Find your way from the front door to your seat on the plane.',
      minutes: 7,
      steps: [
        scene(
          'Too much luggage',
          'Maria flies home to Brazil for two weeks. Jonas carries the suitcase down the stairs. Listen first.',
          [
            says('Jonas', 'Uff! Was ist denn in dem Koffer?', 'Phew! What’s in that suitcase?'),
            says(
              'Maria',
              'Nur Geschenke. Und ein bisschen Käse.',
              'Only presents. And a bit of cheese.',
            ),
            says(
              'Jonas',
              'Wann musst du am Flughafen sein?',
              'When do you have to be at the airport?',
            ),
            says(
              'Maria',
              'Um zehn. Das Flugzeug fliegt um zwölf.',
              'At ten. The plane leaves at twelve.',
            ),
            says('Jonas', 'Hast du deinen Pass?', 'Have you got your passport?'),
            says(
              'Maria',
              'Ja. Moment. Nein! Der liegt in der Küche!',
              'Yes. Wait. No! It’s in the kitchen!',
            ),
          ],
          'Listen again: Der liegt in der Küche. In everyday German der, die, das often replace er, sie, es.',
        ),
        teach(
          'Going by plane',
          ['der Flughafen', 'the airport'],
          ['das Flugzeug', 'the plane'],
          ['fliegen', 'to fly', 'ich fliege, du fliegst'],
          ['die Reise', 'the journey, the trip', 'Gute Reise! Have a good trip!'],
        ),
        match(
          'Match the words.',
          ['der Flughafen', 'the airport'],
          ['das Flugzeug', 'the plane'],
          ['die Reise', 'the trip'],
          ['der Bahnhof', 'the station'],
        ),
        type(
          'Write in German: “I’m flying to Berlin.”',
          ['Ich fliege nach Berlin.', 'Ich flieg nach Berlin.'],
          'fliegen + nach + city',
          'Cities and most countries take nach: nach Berlin, nach Brasilien.',
        ),
        teach(
          'What you carry',
          ['der Koffer', 'the suitcase'],
          ['das Gepäck', 'the luggage', 'No plural: viel Gepäck, a lot of luggage.'],
          ['der Ausweis', 'the ID card'],
          ['einsteigen', 'to get on', 'Bitte einsteigen! The opposite is aussteigen.'],
        ),
        choose(
          'Listen to the announcement. What should passengers do?',
          ['Get on now', 'Wait an hour', 'Show their luggage'],
          'Bitte steigen Sie jetzt ein: please board now.',
          { audio: 'Flug sieben nach Hamburg: Bitte steigen Sie jetzt ein.' },
        ),
        build(
          'Say: “My suitcase is too heavy.”',
          'Mein Koffer ist zu schwer.',
          'Der Koffer, so mein Koffer. Zu schwer: too heavy.',
          { extra: ['meine', 'nach'] },
        ),
        rule(
          'Where to? nach, in, zu',
          'Three small words answer “Wohin?”. Cities and most countries: nach. Countries with an article, like die Türkei: in die. Places in town: zum or zur.',
          {
            table: [
              ['nach Berlin, nach Spanien', 'cities and most countries'],
              ['in die Türkei, in die Schweiz', 'countries with an article'],
              ['zum Flughafen, zur Post', 'places in town'],
              ['nach Hause', 'home'],
            ],
            examples: ['Wir fliegen in die Türkei.', 'Ich fahre zum Flughafen.'],
          },
        ),
        build(
          'Say: “We’re going to the airport by train.”',
          'Wir fahren mit dem Zug zum Flughafen.',
          'How comes before where to: mit dem Zug, then zum Flughafen.',
          { extra: ['nach'], also: ['Mit dem Zug fahren wir zum Flughafen.'] },
        ),
        type(
          'Complete: Im Sommer fliegen wir ___ Schweiz. (two words)',
          ['in die', 'Im Sommer fliegen wir in die Schweiz.'],
          'die Schweiz has an article',
          'Countries with an article take in die: in die Schweiz, in die Türkei, in die USA.',
        ),
        choose(
          'You are at the desk. What does “Haben Sie Gepäck?” ask?',
          ['If you have luggage', 'If you have a ticket', 'If you have time'],
          'Das Gepäck is all your bags together.',
        ),
        speak(
          'You are at the check-in desk. Say where you are flying, that you have one suitcase, and give them your ID.',
          [
            'Guten Tag! Ich fliege nach Wien.',
            'Ich habe nur einen Koffer.',
            'Hier ist mein Ausweis.',
          ],
          { tip: 'Flughafen has two halves: FLUG-hafen. Stress the first one.' },
        ),
      ],
    },
    {
      id: 'de-a1-u21-sein',
      session: 'Grammar',
      title: 'Ich bin gefahren: when the past needs sein',
      outcome: 'Say where you went, how you got there and what happened.',
      minutes: 7,
      steps: [
        scene('Back in Leipzig', 'Maria is home again. Lena wants to hear everything.', [
          says(
            'Lena',
            'Da bist du ja! Wann bist du angekommen?',
            'There you are! When did you arrive?',
          ),
          says(
            'Maria',
            'Gestern Nacht. Ich bin elf Stunden geflogen!',
            'Last night. I flew for eleven hours!',
          ),
          says('Lena', 'Oh je. Und wie war’s?', 'Oh dear. And how was it?'),
          says(
            'Maria',
            'Super! Ich bin jeden Tag ans Meer gefahren.',
            'Great! I went to the sea every day.',
          ),
          says('Lena', 'Und hier ist nichts passiert.', 'And nothing happened here.'),
          says(
            'Maria',
            'Oh! Und du bist die ganze Zeit hier geblieben?',
            'Oh! And you stayed here the whole time?',
          ),
        ]),
        rule(
          'Moving? Then sein',
          'Most verbs make the perfect with haben: Ich habe gekocht. Verbs that take you from A to B use sein: Ich bin gefahren. So do bleiben and passieren.',
          {
            table: [
              ['fahren', 'ich bin gefahren'],
              ['fliegen', 'ich bin geflogen'],
              ['gehen', 'ich bin gegangen'],
              ['kommen', 'ich bin gekommen'],
              ['bleiben', 'ich bin geblieben'],
              ['passieren', 'es ist passiert'],
            ],
            examples: ['Ich bin zu Hause geblieben.', 'Wir sind mit dem Rad gekommen.'],
          },
        ),
        teach(
          'Been and gone',
          ['gefahren', 'gone (by vehicle)', 'Ich bin nach Köln gefahren.'],
          ['geflogen', 'flown', 'Sie ist nach Wien geflogen.'],
          ['angekommen', 'arrived', 'Wir sind um acht angekommen.'],
          ['geblieben', 'stayed', 'Ich bin zu Hause geblieben.'],
        ),
        choose(
          'Complete: Gestern ___ ich nach Berlin gefahren.',
          ['bin', 'habe', 'war'],
          'Fahren takes you from A to B, so it needs sein: ich bin gefahren.',
        ),
        build(
          'Say: “We arrived yesterday evening.”',
          'Wir sind gestern Abend angekommen.',
          'Sein stands second, the participle goes to the end.',
          { extra: ['haben'], also: ['Gestern Abend sind wir angekommen.'] },
        ),
        type(
          'Write: “I stayed at home.”',
          ['Ich bin zu Hause geblieben.', 'Ich bin zuhause geblieben.', 'Ich blieb zu Hause.'],
          'Ich bin … geblieben.',
          'Bleiben uses sein even though nobody moves.',
        ),
        teach(
          'What happened?',
          ['Was ist passiert?', 'What happened?'],
          ['gelaufen', 'walked, run', 'Ich bin nach Hause gelaufen.'],
          ['umgezogen', 'moved house', 'umziehen: Wir sind umgezogen.'],
        ),
        match(
          'haben or sein? Match each sentence with its helper.',
          ['Ich ___ geschlafen.', 'habe'],
          ['Ich ___ gelaufen.', 'bin'],
          ['Wir ___ geflogen.', 'sind'],
          ['Sie (she) ___ gekocht.', 'hat'],
          ['Er ___ umgezogen.', 'ist'],
        ),
        choose(
          'Listen. How did he get home?',
          ['On foot', 'By bus', 'By taxi'],
          'Ich bin gelaufen: I walked. The bus had already gone.',
          { audio: 'Der Bus war schon weg. Da bin ich nach Hause gelaufen.' },
        ),
        build(
          'Ask a friend: “When did you get up?”',
          'Wann bist du aufgestanden?',
          'Aufstehen changes your position, so: bist du aufgestanden.',
          { extra: ['hast'] },
        ),
        type(
          'Your friend looks shocked. Ask: “What happened?”',
          ['Was ist passiert?', 'Was ist denn passiert?', 'Was ist los?'],
          'Was ist …?',
          'Was ist passiert? With denn it sounds softer: Was ist denn passiert?',
        ),
        speak(
          'Tell a friend about your last trip: where you went, how, and how long you stayed.',
          [
            'Ich bin mit dem Zug nach Prag gefahren.',
            'Ich bin drei Tage geblieben.',
            'Es war toll!',
          ],
          {
            mission: {
              checks: ['I used ich bin with a travel verb.', 'I put the participle at the end.'],
              twist: 'Now something went wrong on the way. What happened?',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u21-hotel',
      session: 'Real talk',
      title: '“Ich habe ein Zimmer reserviert.” Checking in',
      outcome: 'Check in at a hotel, ask about breakfast, and say when something is missing.',
      minutes: 7,
      steps: [
        teach(
          'At the hotel',
          ['Ich habe ein Zimmer reserviert.', 'I’ve reserved a room.'],
          ['das Einzelzimmer / das Doppelzimmer', 'the single room / the double room'],
          ['der Schlüssel', 'the key'],
          ['im zweiten Stock', 'on the second floor', 'Erdgeschoss is the ground floor.'],
        ),
        scene(
          'A room by the sea',
          'Lena and Maria arrive in Warnemünde late in the evening.',
          [
            says('Empfang', 'Guten Abend! Herzlich willkommen.', 'Good evening! A warm welcome.'),
            says(
              'Lena',
              'Guten Abend! Ich habe ein Doppelzimmer reserviert.',
              'Good evening! I’ve reserved a double room.',
            ),
            says('Empfang', 'Auf welchen Namen, bitte?', 'Under what name, please?'),
            says(
              'Lena',
              'Auf den Namen Hoffmann. Für zwei Nächte.',
              'Under the name Hoffmann. For two nights.',
            ),
            says(
              'Empfang',
              'Hier ist Ihr Schlüssel. Zimmer zwölf, im zweiten Stock.',
              'Here’s your key. Room twelve, on the second floor.',
            ),
            says(
              'Maria',
              'Gibt es einen Aufzug? Mein Koffer ist wieder zu schwer.',
              'Is there a lift? My suitcase is too heavy again.',
            ),
          ],
          'Auf den Namen … is how you say what name a booking is under.',
        ),
        choose(
          'What does “Auf welchen Namen?” ask for?',
          ['The name on the booking', 'The name of the hotel', 'Your friend’s name'],
          'Answer: Auf den Namen … and then your surname.',
        ),
        type(
          'Say at the desk: “I’ve reserved a single room.”',
          [
            'Ich habe ein Einzelzimmer reserviert.',
            'Ich hab ein Einzelzimmer reserviert.',
            'Ich habe ein Einzelzimmer gebucht.',
          ],
          'Ich habe ein … reserviert.',
          'Das Einzelzimmer, so ein Einzelzimmer.',
        ),
        teach(
          'Asking for things',
          ['übernachten', 'to stay overnight'],
          ['der Aufzug', 'the lift'],
          ['die Dusche', 'the shower'],
          ['inklusive', 'included', 'Frühstück inklusive: breakfast included.'],
        ),
        choose(
          'Listen to the receptionist. When is breakfast?',
          [
            'From half past six until ten',
            'From half past seven until ten',
            'From seven until half past ten',
          ],
          'Halb sieben is 6:30.',
          { audio: 'Frühstück gibt es von halb sieben bis zehn. Das ist inklusive.' },
        ),
        build(
          'Ask: “Is breakfast included?”',
          'Ist das Frühstück inklusive?',
          'A yes/no question starts with the verb.',
          { extra: ['der'] },
        ),
        scene('Something is missing', 'Ten minutes later, Maria is back at the desk.', [
          says('Maria', 'Entschuldigung, die Dusche ist kalt.', 'Excuse me, the shower is cold.'),
          says('Empfang', 'Oh, das tut mir leid! Seit wann?', 'Oh, I’m sorry! Since when?'),
          says(
            'Maria',
            'Seit fünf Minuten. Und es gibt kein Handtuch.',
            'For five minutes. And there’s no towel.',
          ),
          says(
            'Empfang',
            'Ich bringe Ihnen sofort eins. Und Schokolade!',
            'I’ll bring you one straight away. And chocolate!',
          ),
        ]),
        match(
          'Problem and place: match them.',
          ['Die Dusche ist kalt.', 'the shower'],
          ['Der Aufzug fährt nicht.', 'the lift'],
          ['Der Schlüssel passt nicht.', 'the key'],
          ['Das Fenster geht nicht zu.', 'the window'],
        ),
        build(
          'Say politely: “There is no towel in the bathroom.”',
          'Im Bad gibt es kein Handtuch.',
          'Es gibt takes the accusative: kein Handtuch.',
          {
            extra: ['nicht'],
            also: ['Es gibt im Bad kein Handtuch.', 'Es gibt kein Handtuch im Bad.'],
          },
        ),
        type(
          'Ask at the desk: “Is there a lift?”',
          ['Gibt es einen Aufzug?', 'Gibt es hier einen Aufzug?', 'Haben Sie einen Aufzug?'],
          'Gibt es + einen …?',
          'Der Aufzug, so: Gibt es einen Aufzug?',
        ),
        speak(
          'Check in: say good evening, that you have reserved a room, your name, and ask about breakfast.',
          [
            'Guten Abend! Ich habe ein Zimmer reserviert.',
            'Auf den Namen Kaya, für drei Nächte.',
            'Wann gibt es Frühstück?',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u21-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: trips and travel ads',
      outcome: 'Read travel ads, understand a short travel report and plan a day out.',
      minutes: 7,
      steps: [
        teach(
          'Out and about',
          ['der Ausflug', 'the day trip'],
          ['die Sehenswürdigkeit', 'the sight', 'Plural: die Sehenswürdigkeiten.'],
          ['besichtigen', 'to visit, look round', 'For places: ein Schloss besichtigen.'],
          ['das Meer', 'the sea'],
          ['das Reisebüro', 'the travel agency'],
          ['im Ausland', 'abroad'],
        ),
        choose(
          'You want to go to the sea for one day, without a hotel. Which offer fits?',
          ['Offer A', 'Offer B', 'Neither'],
          'Tagesausflug is a trip for one day. Offer B includes two nights.',
          {
            context:
              'A: Tagesausflug an die Ostsee! Abfahrt 6 Uhr, zurück um 22 Uhr. 39 Euro.\n\nB: Zwei Nächte am Meer! Doppelzimmer mit Frühstück. 180 Euro.',
          },
        ),
        type(
          'How much does the day trip cost? Write the number.',
          ['39', 'neununddreißig'],
          'Look at offer A.',
          'Tagesausflug an die Ostsee, 39 Euro.',
          {
            context:
              'Tagesausflug an die Ostsee! Abfahrt 6 Uhr, zurück um 22 Uhr. 39 Euro pro Person. Kinder zahlen die Hälfte.',
          },
        ),
        match(
          'Match the travel words.',
          ['besichtigen', 'to look round'],
          ['der Ausflug', 'the day trip'],
          ['im Ausland', 'abroad'],
          ['das Meer', 'the sea'],
          ['das Reisebüro', 'the travel agency'],
        ),
        choose(
          'Listen to Tom’s message. Why does he call?',
          ['He has missed his train', 'He has lost his suitcase', 'He has arrived early'],
          'Der Zug ist schon weg: the train has already gone.',
          {
            audio:
              'Hallo, hier ist Tom. Ich bin noch in München. Der Zug ist schon weg! Ich komme erst um neun Uhr an.',
          },
        ),
        type(
          'When will Tom arrive? Write the hour as a number.',
          ['9', '21', 'um 9', 'um neun', 'neun'],
          'erst um … Uhr',
          'Ich komme erst um neun Uhr an: not until nine.',
          {
            audio:
              'Hallo, hier ist Tom. Ich bin noch in München. Der Zug ist schon weg! Ich komme erst um neun Uhr an.',
          },
        ),
        rule(
          'Speaking, part 2: ask with a word',
          'In the exam you take a card with one word and ask your partner a question with it. A short, correct question is enough. For the topic “Reisen” and the word “Hotel”: Übernachtest du gern im Hotel?',
          { examples: ['Wohin fährst du gern?', 'Fliegst du oft?'] },
        ),
        build(
          'Topic “Reisen”, word “Zug”. Ask: “Do you like going by train?”',
          'Fährst du gern mit dem Zug?',
          'Fahren changes with du: du fährst.',
          { extra: ['fahrst'] },
        ),
        type(
          'Topic “Reisen”, word “Koffer”. Ask: “How many suitcases do you have?”',
          ['Wie viele Koffer hast du?', 'Wie viele Koffer haben Sie?', 'Wieviele Koffer hast du?'],
          'Wie viele … hast du?',
          'Der Koffer, die Koffer: the plural looks the same.',
        ),
        build(
          'Answer: “Last year I was in Italy.”',
          'Letztes Jahr war ich in Italien.',
          'With war you say where you were, so in, not nach.',
          { extra: ['nach'], also: ['Ich war letztes Jahr in Italien.'] },
        ),
        speak(
          'Exam, part 2. Topic “Reisen”. Ask one question each with: Meer, Flugzeug, Hotel. Then answer them yourself.',
          ['Fährst du gern ans Meer?', 'Fliegst du gern?', 'Wie war dein Hotel?'],
          { tip: 'Let your voice rise at the end of a yes/no question.' },
        ),
      ],
    },
  ],
);

const regeln = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u22',
    number: 21,
    title: 'Wollen, sollen, dürfen',
    canDo: 'Say what you want to do, what you should do, and what is allowed.',
    icon: 'sign-caution',
  },
  [
    {
      id: 'de-a1-u22-wollen',
      session: 'Plans',
      title: 'Ich will! Plans and dreams',
      outcome: 'Say what you want to do and what matters to you.',
      minutes: 7,
      steps: [
        scene(
          'Five years from now',
          'Late at night in the kitchen. Aylin asks the big questions.',
          [
            says(
              'Aylin',
              'Und? Was wollt ihr in fünf Jahren machen?',
              'So? What do you two want to do in five years?',
            ),
            says(
              'Jonas',
              'Ich will ein Café in Hamburg haben. Am Wasser!',
              'I want to have a café in Hamburg. By the water!',
            ),
            says(
              'Maria',
              'Ich will in einem großen Krankenhaus arbeiten. Und reisen!',
              'I want to work in a big hospital. And travel!',
            ),
            says(
              'Aylin',
              'Schön! Und willst du auch heiraten?',
              'Nice! And do you want to get married too?',
            ),
            says(
              'Maria',
              'Heiraten? Nein! Ich will erst mal schlafen.',
              'Get married? No! For now I want to sleep.',
            ),
          ],
        ),
        rule(
          'wollen: to want',
          'Wollen says what you want, clearly and directly. The second verb goes to the end. Careful: ich will means “I want”, not “I will”. To order or ask, möchte is politer.',
          {
            table: [
              ['ich will', 'wir wollen'],
              ['du willst', 'ihr wollt'],
              ['er, sie, es will', 'sie, Sie wollen'],
            ],
            examples: ['Ich will Deutsch lernen.', 'Wollen wir ins Kino gehen?'],
          },
        ),
        choose(
          'What does “Ich will schlafen” mean?',
          ['I want to sleep', 'I will sleep', 'I slept well'],
          'Ich will always means “I want”.',
        ),
        teach(
          'Big plans',
          ['Ich will Koch werden.', 'I want to become a cook.', 'Jobs take no article.'],
          ['das Studium', 'the degree, the studies'],
          ['das Praktikum', 'the internship'],
          ['heiraten', 'to get married'],
        ),
        build(
          'Say: “I want to do an internship.”',
          'Ich will ein Praktikum machen.',
          'Will stands second, machen goes to the end.',
          { extra: ['werde'] },
        ),
        type(
          'Ask a friend: “Do you want to get married?”',
          ['Willst du heiraten?', 'Willst du mal heiraten?', 'Willst du auch heiraten?'],
          'Willst du …?',
          'Du willst. Careful with one more word: Willst du mich heiraten? is a proposal.',
        ),
        teach(
          'What matters',
          ['reisen', 'to travel', 'Perfect with sein: Ich bin viel gereist.'],
          ['leben', 'to live, be alive', 'Wohnen is your address; leben is your life.'],
          ['wichtig', 'important'],
          ['der Plan, die Pläne', 'the plan, the plans'],
        ),
        match(
          'Match the forms of wollen.',
          ['ich', 'will'],
          ['du', 'willst'],
          ['ihr', 'wollt'],
          ['wir', 'wollen'],
        ),
        choose(
          'Listen to Karim. What is important to him?',
          ['His family', 'A lot of money', 'A big flat'],
          'Meine Familie ist mir wichtig: my family matters to me.',
          { audio: 'Ich brauche nicht viel Geld. Meine Familie ist mir wichtig.' },
        ),
        build(
          'Suggest: “Shall we travel to Vienna together?”',
          'Wollen wir zusammen nach Wien reisen?',
          'Wollen wir …? is the friendly way to say “Shall we …?”.',
          { extra: ['will'] },
        ),
        type(
          'Complete: Meine Freunde ___ in Leipzig leben. (wollen)',
          ['wollen', 'Meine Freunde wollen in Leipzig leben.'],
          'they = sie',
          'Sie wollen: the plural looks like the basic form.',
        ),
        speak(
          'Tell Aylin what you want to do in five years. Two or three things, real or dreamed.',
          [
            'Ich will gut Deutsch sprechen.',
            'Ich will in Deutschland leben.',
            'Und ich will viel reisen!',
          ],
          {
            mission: {
              checks: [
                'The second verb was at the end.',
                'I said ich will, not ich möchte, for my plans.',
              ],
              twist: 'Now ask her: what does she want?',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u22-duerfen',
      session: 'Signs and rules',
      title: 'Darf man das? What is allowed',
      outcome: 'Read signs, ask for permission and pass on what someone should do.',
      minutes: 7,
      steps: [
        teach(
          'On the sign',
          ['verboten', 'forbidden'],
          ['erlaubt', 'allowed'],
          ['der Eingang / der Ausgang', 'the entrance / the exit'],
          ['das Schild', 'the sign'],
        ),
        choose(
          'Which sign is on the door you walk in through?',
          ['Eingang', 'Ausgang', 'Notausgang'],
          'Ein- is in, aus- is out. The Notausgang is the emergency exit.',
        ),
        rule(
          'dürfen: to be allowed to',
          'Darf ich …? asks for permission. Nicht dürfen is a clear no. Man means “people in general”, and takes the er form.',
          {
            table: [
              ['ich darf', 'Darf ich hier sitzen?'],
              ['du darfst', 'Du darfst reinkommen.'],
              ['man darf', 'Hier darf man nicht parken.'],
              ['wir dürfen', 'Wir dürfen nicht laut sein.'],
            ],
            examples: ['Darf ich hier rauchen?', 'Hier darf man nicht parken.'],
          },
        ),
        scene('In the museum', 'Tom loves art. The museum does not love Tom.', [
          says(
            'Tom',
            'Entschuldigung, darf ich hier Fotos machen?',
            'Excuse me, may I take photos here?',
          ),
          says('Aufsicht', 'Ja, aber ohne Blitz, bitte.', 'Yes, but without flash, please.'),
          says(
            'Tom',
            'Super. Und darf man hier auch essen?',
            'Great. And are you allowed to eat here too?',
          ),
          says('Aufsicht', 'Nein! Essen ist hier verboten.', 'No! Eating is forbidden here.'),
          says('Tom', 'Und das Eis hier?', 'And this ice cream here?'),
          says('Aufsicht', 'Da ist der Ausgang.', 'There’s the exit.'),
        ]),
        type(
          'Ask politely: “May I sit here?”',
          ['Darf ich hier sitzen?', 'Darf ich mich hier hinsetzen?', 'Darf ich mich setzen?'],
          'Darf ich …?',
          'Darf ich hier sitzen? The second verb goes to the end.',
        ),
        build(
          'Tell a tourist: “You are not allowed to park here.” (man)',
          'Hier darf man nicht parken.',
          'Man darf nicht: people are not allowed to.',
          { extra: ['muss'], also: ['Man darf hier nicht parken.'] },
        ),
        teach(
          'Dos and don’ts',
          ['rauchen', 'to smoke'],
          ['parken', 'to park'],
          ['leise', 'quiet', 'Bitte leise sein! The opposite is laut.'],
        ),
        rule(
          'sollen: what somebody else says',
          'Sollen passes on advice or an order from somebody else: Der Arzt sagt, ich soll viel trinken. Soll ich …? offers help: Shall I …?',
          {
            table: [
              ['ich soll', 'wir sollen'],
              ['du sollst', 'ihr sollt'],
              ['er, sie, es soll', 'sie, Sie sollen'],
            ],
            examples: ['Du sollst deine Mutter anrufen.', 'Soll ich das Fenster zumachen?'],
          },
        ),
        choose(
          'Jonas’s mother phoned. Which message is right?',
          ['Du sollst sie anrufen.', 'Du darfst sie anrufen.', 'Du kannst sie anrufen.'],
          'Someone else wants something from Jonas: du sollst.',
        ),
        type(
          'Your guest is cold. Offer: “Shall I close the window?”',
          [
            'Soll ich das Fenster zumachen?',
            'Soll ich das Fenster schließen?',
            'Soll ich mal das Fenster zumachen?',
          ],
          'Soll ich … zumachen?',
          'Soll ich …? is a friendly offer.',
        ),
        match(
          'Match the sign and its meaning.',
          ['Rauchen verboten', 'No smoking'],
          ['Hunde erlaubt', 'Dogs allowed'],
          ['Kein Eingang', 'No entry here'],
          ['Bitte leise!', 'Quiet, please!'],
        ),
        speak(
          'You visit a friend’s house for the first time. Ask if you may come in, sit here, and open the window.',
          ['Darf ich reinkommen?', 'Darf ich hier sitzen?', 'Darf ich das Fenster aufmachen?'],
          { tip: 'Darf rhymes with “scarf” without a clear r: “dahf”.' },
        ),
      ],
    },
    {
      id: 'de-a1-u22-class',
      session: 'Real talk',
      title: '“Macht bitte Seite zehn auf!” In class',
      outcome: 'Follow a German class and ask for the help you need.',
      minutes: 7,
      steps: [
        scene(
          'Monday, nine o’clock',
          'Frau Schulz starts the lesson. Karim is not quite awake.',
          [
            says(
              'Frau Schulz',
              'Guten Morgen! Macht bitte die Bücher auf, Seite zehn.',
              'Good morning! Open your books please, page ten.',
            ),
            says('Karim', 'Entschuldigung, welche Seite?', 'Sorry, which page?'),
            says(
              'Frau Schulz',
              'Seite zehn. Lest den Text und macht dann Aufgabe drei.',
              'Page ten. Read the text and then do exercise three.',
            ),
            says(
              'Karim',
              'Können Sie das bitte erklären? Ich verstehe die Aufgabe nicht.',
              'Could you explain that, please? I don’t understand the exercise.',
            ),
            says(
              'Frau Schulz',
              'Klar. Hört zu: Da sind fünf Fehler im Text.',
              'Sure. Listen: there are five mistakes in the text.',
            ),
            says(
              'Karim',
              'Nur fünf? In meinem Text sind zwanzig!',
              'Only five? There are twenty in mine!',
            ),
          ],
          'Frau Schulz says du to the class, so to all of them together it is ihr: macht, lest, hört.',
        ),
        teach(
          'Classroom words',
          ['der Unterricht', 'the lesson, classes', 'No plural in this sense.'],
          ['die Aufgabe', 'the exercise, the task'],
          ['der Fehler', 'the mistake', 'Plural: die Fehler.'],
          ['die Pause', 'the break'],
        ),
        rule(
          'Telling several friends: the ihr form',
          'For a group you call du, take the ihr form and drop ihr: ihr macht → Macht! For Sie it stays Machen Sie! Bitte makes both friendlier.',
          {
            table: [
              ['Lies!', 'to one friend'],
              ['Lest!', 'to several friends'],
              ['Lesen Sie!', 'to people you call Sie'],
            ],
            examples: ['Kommt bitte rein!', 'Wartet mal!'],
          },
        ),
        choose(
          'You tell two friends to wait. What do you say?',
          ['Wartet mal!', 'Warte mal!', 'Warten Sie mal!'],
          'Two friends are ihr: ihr wartet, so Wartet!',
        ),
        build(
          'Tell your friends: “Please open the window.”',
          'Macht bitte das Fenster auf!',
          'Aufmachen splits: macht … auf.',
          { extra: ['machen'] },
        ),
        teach(
          'Asking for help',
          ['erklären', 'to explain', 'Kannst du mir das erklären?'],
          ['wiederholen', 'to repeat', 'It never splits: ich wiederhole.'],
          ['fragen', 'to ask', 'Frag mich!'],
          ['fertig', 'finished, ready', 'Ich bin fertig!'],
        ),
        type(
          'Ask your teacher: “Can you repeat that, please?”',
          [
            'Können Sie das bitte wiederholen?',
            'Können Sie das wiederholen, bitte?',
            'Können Sie das bitte noch mal sagen?',
            'Könnten Sie das bitte wiederholen?',
          ],
          'Können Sie das … wiederholen?',
          'With können, wiederholen goes to the end.',
        ),
        match(
          'Match the sentence with the moment.',
          ['Ich bin fertig!', 'You have done the exercise.'],
          ['Ich habe eine Frage.', 'You don’t understand something.'],
          ['Wann ist Pause?', 'You need coffee.'],
          ['Ist das ein Fehler?', 'A word looks wrong.'],
        ),
        choose(
          'Listen to Frau Schulz. What should the class do now?',
          ['Take a break', 'Read page ten', 'Write a text'],
          'Wir machen jetzt Pause: we are having a break now.',
          { audio: 'So, das war sehr gut! Wir machen jetzt fünfzehn Minuten Pause.' },
        ),
        type(
          'Listen and write what your friend says.',
          ['Kannst du mir das erklären?'],
          'Five words, starting with Kannst',
          'Erklären takes mir: Kannst du mir das erklären?',
          { audio: 'Kannst du mir das erklären?' },
        ),
        build(
          'Say: “I have already done the exercise.”',
          'Ich habe die Aufgabe schon gemacht.',
          'Haben second, gemacht at the end.',
          { extra: ['bin'] },
        ),
        speak(
          'You are lost in class. Say you don’t understand, ask for an explanation, and ask when the break is.',
          [
            'Ich verstehe die Aufgabe nicht.',
            'Können Sie das bitte erklären?',
            'Wann haben wir Pause?',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u22-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: signs, true or false',
      outcome: 'Read public signs and house rules, and decide what they really say.',
      minutes: 7,
      steps: [
        rule(
          'Reading, part 3: signs',
          'You see a sign and one sentence about it, and decide: richtig or falsch? Look for the small words that change everything: nur, erst, kein, bis, außer.',
          { examples: ['Nur für Gäste.', 'Außer Betrieb.'] },
        ),
        teach(
          'Small words on signs',
          ['außer Betrieb', 'out of order'],
          ['besetzt', 'occupied, engaged'],
          ['die Treppe', 'the stairs'],
          ['ziehen / drücken', 'pull / push'],
          ['die Toilette', 'the toilet'],
          ['der Besucher', 'the visitor'],
        ),
        choose(
          'On the lift. “You can take the lift.” Right or wrong?',
          ['Falsch', 'Richtig', 'The sign does not say'],
          'Außer Betrieb: it is not working. Take the stairs.',
          { context: 'Aufzug außer Betrieb. Bitte nehmen Sie die Treppe.' },
        ),
        choose(
          'At the library. “You may drink water here.” Right or wrong?',
          ['Richtig', 'Falsch', 'The sign does not say'],
          'Only water is allowed: nur Wasser.',
          { context: 'Bibliothek: Essen verboten. Getränke: nur Wasser erlaubt.' },
        ),
        match(
          'Match the sign with what you do.',
          ['Drücken', 'Push the door.'],
          ['Ziehen', 'Pull the door.'],
          ['Besetzt', 'Wait.'],
          ['Außer Betrieb', 'Find another one.'],
        ),
        type(
          'Until what time must it be quiet? Write the hour.',
          ['7', '7 Uhr', 'sieben', 'bis 7 Uhr', '07'],
          'von … bis …',
          'Ruhezeit: 22 bis 7 Uhr. From ten at night until seven.',
          {
            context:
              'Hausordnung\nRuhezeit: 22 bis 7 Uhr. Keine Musik im Hof. Fahrräder bitte nur in den Keller.',
          },
        ),
        choose(
          'What does the house rule say about bikes?',
          ['They belong in the cellar.', 'They belong in the courtyard.', 'They are forbidden.'],
          'Nur in den Keller: only in the cellar.',
          {
            context:
              'Hausordnung\nRuhezeit: 22 bis 7 Uhr. Keine Musik im Hof. Fahrräder bitte nur in den Keller.',
          },
        ),
        build(
          'Explain the rule to a new neighbour: “After ten you have to be quiet.”',
          'Nach zehn muss man leise sein.',
          'Man muss: everybody has to. Sein goes to the end.',
          { extra: ['darf'], also: ['Man muss nach zehn leise sein.'] },
        ),
        type(
          'Ask a stranger: “Where are the toilets, please?”',
          [
            'Wo sind die Toiletten, bitte?',
            'Wo sind bitte die Toiletten?',
            'Wo sind die Toiletten?',
            'Entschuldigung, wo sind die Toiletten?',
          ],
          'die Toilette, die Toiletten',
          'In a café people also ask: Wo ist die Toilette?',
        ),
        build(
          'The cinema door is locked. Ask: “May we come in?”',
          'Dürfen wir bitte reinkommen?',
          'Wir dürfen. Reinkommen goes to the end in one word.',
          { extra: ['kommen'] },
        ),
        speak(
          'Exam, part 3. Make polite requests: ask someone to be quiet, to open the door, and to explain a sign.',
          [
            'Können Sie bitte leise sein?',
            'Können Sie bitte die Tür aufmachen?',
            'Können Sie mir das Schild erklären?',
          ],
        ),
      ],
    },
  ],
);

const essen = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u23',
    number: 22,
    title: 'Schmeckt’s?',
    canDo: 'Eat out, say what you like, ask for a recommendation and help each other.',
    icon: 'silverware-fork-knife',
  },
  [
    {
      id: 'de-a1-u23-menu',
      session: 'Words',
      title: 'Die Speisekarte, bitte!',
      outcome: 'Read a menu and order a whole meal.',
      minutes: 7,
      steps: [
        teach(
          'On the menu',
          ['die Speisekarte', 'the menu', 'Everyday: die Karte.'],
          ['die Suppe', 'the soup'],
          ['der Salat', 'the salad'],
          ['der Fisch', 'the fish'],
        ),
        scene('Table for two', 'Karim and Lena finally try the new restaurant.', [
          says('Kellnerin', 'Guten Abend! Haben Sie reserviert?', 'Good evening! Have you booked?'),
          says(
            'Karim',
            'Nein. Haben Sie noch einen Tisch für zwei?',
            'No. Do you still have a table for two?',
          ),
          says(
            'Kellnerin',
            'Ja, da am Fenster. Hier ist die Speisekarte.',
            'Yes, over there by the window. Here’s the menu.',
          ),
          says(
            'Lena',
            'Danke! Ich nehme die Suppe und dann den Fisch.',
            'Thanks! I’ll have the soup and then the fish.',
          ),
          says(
            'Karim',
            'Und für mich das Hähnchen mit Reis, bitte.',
            'And the chicken with rice for me, please.',
          ),
          says('Kellnerin', 'Gern. Und zu trinken?', 'Certainly. And to drink?'),
        ]),
        choose(
          'What does “Und zu trinken?” mean?',
          ['And to drink?', 'And too much to drink?', 'And drinks are finished?'],
          'A waiter’s short form of: Was möchten Sie trinken?',
        ),
        teach(
          'More to eat',
          ['das Hähnchen', 'the chicken'],
          ['die Pommes', 'the chips, fries', 'Always plural.'],
          ['der Reis', 'the rice'],
          ['das Getränk, die Getränke', 'the drink, the drinks'],
        ),
        match(
          'der, die or das? Match.',
          ['Salat', 'der'],
          ['Suppe', 'die'],
          ['Hähnchen', 'das'],
          ['Pommes', 'die (plural)'],
        ),
        type(
          'Order for yourself: “I’ll have the fish with rice, please.”',
          [
            'Ich nehme den Fisch mit Reis, bitte.',
            'Ich nehme den Fisch mit Reis.',
            'Ich hätte gern den Fisch mit Reis, bitte.',
            'Ich hätte gern den Fisch mit Reis.',
            'Für mich den Fisch mit Reis, bitte.',
            'Den Fisch mit Reis, bitte.',
          ],
          'der Fisch → den Fisch',
          'What you take is accusative: ich nehme den Fisch.',
        ),
        build(
          'Ask: “Do you still have a table for four?”',
          'Haben Sie noch einen Tisch für vier?',
          'Der Tisch: einen Tisch. Noch: still.',
          { extra: ['ein'] },
        ),
        choose(
          'Listen to the order. What does she want?',
          ['Chicken with salad', 'Chicken with chips', 'Fish with salad'],
          'Lieber Salat, keine Pommes: rather salad, no chips.',
          { audio: 'Ich hätte gern das Hähnchen, aber bitte mit Salat. Keine Pommes.' },
        ),
        type(
          'What is the cheapest main dish? Write the German word.',
          ['Hähnchen', 'das Hähnchen', 'Hähnchen mit Pommes'],
          'Compare the prices.',
          'Hähnchen 11,50 is cheaper than Fisch 15,90.',
          {
            context:
              'Tagessuppe 5,50\nFisch mit Reis 15,90\nHähnchen mit Pommes 11,50\nGetränke ab 3,00',
          },
        ),
        build(
          'Order: “The soup first, please, and then the chicken.”',
          'Zuerst die Suppe, bitte, und dann das Hähnchen.',
          'Zuerst … und dann … puts things in order.',
          { extra: ['der'] },
        ),
        speak(
          'Order a complete meal: something first, a main dish and a drink.',
          [
            'Zuerst nehme ich den Salat, bitte.',
            'Und dann das Hähnchen mit Pommes.',
            'Zu trinken ein Wasser, bitte.',
          ],
          {
            mission: {
              checks: ['I said den for der-words.', 'I said bitte at least once.'],
              twist: 'They are out of chicken. Choose something else.',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u23-dativ',
      session: 'Grammar',
      title: 'Schmeckt es dir? mir, dir, ihm, ihr',
      outcome: 'Say what tastes good to whom, what belongs to whom, and offer help.',
      minutes: 7,
      steps: [
        scene(
          'Jonas cooks',
          'Jonas has cooked for three hours. Everybody is very polite.',
          [
            says('Jonas', 'Und? Schmeckt es euch?', 'So? Do you like it?'),
            says('Maria', 'Mir schmeckt der Reis!', 'I like the rice!'),
            says('Jonas', 'Und das Hähnchen?', 'And the chicken?'),
            says('Maria', 'Hm. Das Hähnchen ist interessant.', 'Hm. The chicken is interesting.'),
            says('Lena', 'Kann ich dir beim nächsten Mal helfen?', 'Can I help you next time?'),
            says(
              'Jonas',
              'Wem schmeckt es nicht? Seid ehrlich!',
              'Who doesn’t like it? Be honest!',
            ),
          ],
          'Interessant about food is a polite German way of saying: never again.',
        ),
        rule(
          'mir, dir, ihm, ihr: the person who gets it',
          'With some verbs the person is not ich or mich but mir. Learn them as a small club: schmecken, gefallen, gehören, helfen, danken.',
          {
            table: [
              ['ich → mir', 'Das schmeckt mir.'],
              ['du → dir', 'Ich helfe dir.'],
              ['er → ihm, sie → ihr', 'Das gehört ihr.'],
              ['wir → uns, ihr → euch', 'Das gefällt uns.'],
              ['Sie → Ihnen', 'Ich danke Ihnen.'],
            ],
            examples: ['Die Suppe schmeckt mir sehr gut.', 'Wie gefällt dir die Musik?'],
          },
        ),
        teach(
          'The mir club',
          ['Das schmeckt mir.', 'I like it (food).', 'schmecken: to taste good.'],
          ['helfen', 'to help', 'Er hilft mir. He helps me.'],
          ['Das gehört mir.', 'That’s mine.', 'gehören: to belong to.'],
          ['danken', 'to thank', 'Ich danke dir!'],
        ),
        choose(
          'Your friend’s bag is on your chair. You ask:',
          ['Gehört das dir?', 'Gehört das du?', 'Gehört das dich?'],
          'Gehören belongs to the mir club: dir.',
        ),
        type(
          'Ask a guest you call du: “Do you like it?” (the food)',
          [
            'Schmeckt es dir?',
            'Schmeckt’s dir?',
            'Schmeckt dir das?',
            'Schmeckt das dir?',
            'Schmeckts dir?',
          ],
          'Schmeckt es …?',
          'Schmeckt es dir? Everyday: Schmeckt’s?',
        ),
        match(
          'Match the pairs.',
          ['ich', 'mir'],
          ['du', 'dir'],
          ['er', 'ihm'],
          ['sie (she)', 'ihr'],
          ['Sie', 'Ihnen'],
        ),
        build(
          'Offer: “Can I help you?” (to a stranger, Sie)',
          'Kann ich Ihnen helfen?',
          'Helfen takes Ihnen. You will hear this in every shop.',
          { extra: ['Sie'] },
        ),
        choose(
          'Listen. Whose jacket is it?',
          ['Maria’s', 'Lena’s', 'Tom’s'],
          'Die gehört Maria: it belongs to Maria.',
          { audio: 'Nein, das ist nicht meine Jacke. Die gehört Maria.' },
        ),
        teach(
          'Good or not?',
          ['lecker', 'tasty'],
          ['empfehlen', 'to recommend', 'Was können Sie mir empfehlen?'],
          ['süß / sauer', 'sweet / sour'],
        ),
        type(
          'Ask the waiter: “What can you recommend to me?”',
          [
            'Was können Sie mir empfehlen?',
            'Was können Sie empfehlen?',
            'Was empfehlen Sie mir?',
            'Was empfehlen Sie?',
            'Können Sie mir etwas empfehlen?',
          ],
          'Was können Sie … empfehlen?',
          'Empfehlen takes the person as mir.',
        ),
        build(
          'Say: “The cake tastes too sweet to me.”',
          'Der Kuchen schmeckt mir zu süß.',
          'Schmecken with mir, then how it tastes.',
          { extra: ['mich'], also: ['Mir schmeckt der Kuchen zu süß.'] },
        ),
        speak(
          'You are a guest at a friend’s table. Praise the food, offer help, and say thank you.',
          [
            'Das ist sehr lecker!',
            'Kann ich dir in der Küche helfen?',
            'Ich danke dir für die Einladung!',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u23-real',
      session: 'Real talk',
      title: '“Ich hab so Hunger!” Eating with friends',
      outcome: 'Say you’re hungry, enjoy a meal together and sort out the bill.',
      minutes: 7,
      steps: [
        scene('After work', 'Aylin and Tim are on the way home. Nothing else matters now.', [
          says('Tim', 'Ich habe so Hunger!', 'I’m so hungry!', { real: 'Ich hab so Hunger!' }),
          says(
            'Aylin',
            'Ich auch. Und Durst! Wollen wir einen Döner essen?',
            'Me too. And thirsty! Shall we get a kebab?',
          ),
          says(
            'Tim',
            'Gern. Aber ich würde gern sitzen. Meine Füße!',
            'Sure. But I’d like to sit. My feet!',
          ),
          says(
            'Aylin',
            'Dann gehen wir zu Luigi. Da ist die Pizza super.',
            'Then let’s go to Luigi’s. The pizza’s great there.',
          ),
          says('Tim', 'Du hast immer die besten Ideen.', 'You always have the best ideas.'),
        ]),
        teach(
          'First things first',
          ['Ich habe Hunger.', 'I’m hungry.', 'German has hunger: haben, not sein.'],
          ['Ich habe Durst.', 'I’m thirsty.'],
          ['Guten Appetit!', 'Enjoy your meal!'],
          ['Ich bin satt.', 'I’m full.'],
        ),
        choose(
          'Everyone has food in front of them. What do you say before you start?',
          ['Guten Appetit!', 'Gute Besserung!', 'Gute Fahrt!'],
          'The others answer: Danke, gleichfalls!',
        ),
        type(
          'Say: “I’m thirsty.”',
          ['Ich habe Durst.', 'Ich hab Durst.', 'Ich bin durstig.'],
          'Ich habe …',
          'Ich habe Durst. Ich bin durstig is correct too, but rarer.',
        ),
        rule(
          'Ich würde gern …: a polite wish',
          'You know ich hätte gern for things. For actions, use ich würde gern with a verb at the end. It is softer than ich will.',
          {
            table: [
              ['Ich hätte gern einen Kaffee.', 'I’d like a coffee.'],
              ['Ich würde gern bestellen.', 'I’d like to order.'],
            ],
            examples: ['Wir würden gern bestellen.', 'Ich würde gern am Fenster sitzen.'],
          },
        ),
        build(
          'Call the waiter: “We would like to pay.”',
          'Wir würden gern zahlen, bitte.',
          'Würden gern plus the verb: a polite wish.',
          { extra: ['hätten'] },
        ),
        scene(
          'The bill',
          'Two hours later.',
          [
            says('Kellner', 'Hat es Ihnen geschmeckt?', 'Did you enjoy your meal?'),
            says(
              'Aylin',
              'Ja, sehr gut, danke! Die Rechnung, bitte.',
              'Yes, very good, thank you! The bill, please.',
            ),
            says('Kellner', 'Das macht sechsundzwanzig Euro.', 'That’s twenty-six euros.'),
            says(
              'Tim',
              'Machen Sie dreißig, bitte. Heute zahle ich!',
              'Make it thirty, please. It’s on me today!',
            ),
          ],
          'Tips in Germany are about five to ten per cent. You say the total you want to pay: Machen Sie dreißig.',
        ),
        teach(
          'Paying',
          ['die Rechnung', 'the bill'],
          ['das Trinkgeld', 'the tip', 'trinken + Geld: “drink money”.'],
        ),
        choose(
          'The bill is €18.50 and you say: “Zwanzig, bitte.” What happens?',
          ['You give a tip of €1.50', 'You pay €18.50', 'You ask for a discount'],
          'You name the total including the tip.',
        ),
        match(
          'Match question and answer.',
          ['Hat es Ihnen geschmeckt?', 'Ja, sehr lecker!'],
          ['Möchtest du noch Reis?', 'Nein danke, ich bin satt.'],
          ['Zusammen oder getrennt?', 'Getrennt, bitte.'],
          ['Guten Appetit!', 'Danke, gleichfalls!'],
        ),
        type(
          'Ask for the bill, politely.',
          [
            'Die Rechnung, bitte.',
            'Die Rechnung bitte!',
            'Wir würden gern zahlen.',
            'Ich würde gern zahlen.',
            'Zahlen, bitte.',
            'Ich möchte bitte zahlen.',
            'Kann ich bitte die Rechnung haben?',
          ],
          'die Rechnung',
          'Die Rechnung, bitte. Or as in Scene 5: Zahlen, bitte!',
        ),
        speak(
          'Act it out: you are hungry, you suggest a place, you wish everyone a good meal, and later you ask for the bill.',
          [
            'Ich habe Hunger! Wollen wir etwas essen?',
            'Guten Appetit!',
            'Die Rechnung, bitte. Stimmt so!',
          ],
          { tip: 'Hunger: HUNG-er, with the ng of “singer”, not “finger”.' },
        ),
      ],
    },
    {
      id: 'de-a1-u23-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: food cards and invitations',
      outcome: 'Understand short food talk, ask about eating and reply to an invitation.',
      minutes: 7,
      steps: [
        teach(
          'For the shopping list and the menu',
          ['das Salz', 'the salt'],
          ['das Öl', 'the oil'],
          ['der Wein', 'the wine'],
          ['das Bier', 'the beer'],
          ['vegetarisch', 'vegetarian'],
          ['der Schinken', 'the ham'],
        ),
        choose(
          'Listen. What does the woman not eat?',
          ['Meat', 'Fish', 'Cheese'],
          'Kein Fleisch, aber Fisch esse ich gern.',
          {
            audio: 'Für mich bitte ohne Schinken. Ich esse kein Fleisch. Aber Fisch esse ich gern.',
          },
        ),
        type(
          'What is missing at home? Write the two things, with und.',
          ['Salz und Öl', 'Öl und Salz', 'das Salz und das Öl'],
          'Wir haben kein … und kein …',
          'Kein Salz und kein Öl mehr.',
          { audio: 'Du, wir haben kein Salz und kein Öl mehr. Kannst du einkaufen?' },
        ),
        match(
          'Match the cards for the topic “Essen”.',
          ['Frühstück', 'Was isst du zum Frühstück?'],
          ['Lieblingsessen', 'Was isst du am liebsten?'],
          ['Fleisch', 'Isst du gern Fleisch?'],
          ['Sonntag', 'Was kochst du am Sonntag?'],
        ),
        build(
          'Topic “Essen”, word “Restaurant”. Ask: “Do you often eat in a restaurant?”',
          'Isst du oft im Restaurant?',
          'Essen changes with du: du isst.',
          { extra: ['esst'] },
        ),
        choose(
          'Which reply fits Petra’s invitation if you do not eat meat?',
          [
            'Danke! Ich komme gern. Ich bin Vegetarierin.',
            'Danke! Ich komme gern. Ich esse nur Fleisch.',
            'Ich hätte gern die Rechnung.',
          ],
          'Say thank you, say yes, and tell her in time.',
          {
            context:
              'Hallo! Am Samstag grillen wir im Garten. Es gibt Fleisch und Bier. Kommst du? Petra',
          },
        ),
        type(
          'Write to Petra: “What should I bring?”',
          ['Was soll ich mitbringen?', 'Was kann ich mitbringen?', 'Soll ich etwas mitbringen?'],
          'Was soll ich …?',
          'Was soll ich mitbringen? This question is expected from guests.',
        ),
        rule(
          'Writing, part 2: three points',
          'Answer every point in the task, about 30 words. Start with a greeting, end with a greeting and your name. One short sentence for each point is enough.',
          { examples: ['Liebe Petra,', 'Ich komme gern am Samstag.', 'Bis bald!'] },
        ),
        build(
          'Point 1. Say yes: “Thank you for the invitation, I’d love to come.”',
          'Danke für die Einladung, ich komme gern.',
          'Danke für plus the thing: für die Einladung.',
          { extra: ['zu'] },
        ),
        build(
          'Point 2. Say what you will bring: “I’ll bring a salad.”',
          'Ich bringe einen Salat mit.',
          'Mitbringen splits: ich bringe … mit.',
          { extra: ['ein'] },
        ),
        speak(
          'Exam, part 2. Topic “Essen und Trinken”. Ask one question each with: Frühstück, Kaffee, kochen.',
          ['Was isst du zum Frühstück?', 'Trinkst du gern Kaffee?', 'Kannst du gut kochen?'],
        ),
      ],
    },
  ],
);

export const germanA1Units22to23 = [...regeln, ...essen];
