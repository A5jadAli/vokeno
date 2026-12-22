import { build, choose, match, rule, says, scene, speak, teach, type } from './steps';
import { defineUnit } from './types';

// German A1 units 23 to 25 as learners see them (ids u24 to u26): where things are and go,
// people and celebrations, and money, post and emergencies. See german-a1-units-21-23.ts.

const wohin = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u24',
    number: 23,
    title: 'Wo ist mein Schlüssel?',
    canDo: 'Say where things are and where you put them, and get something repaired.',
    icon: 'key-outline',
  },
  [
    {
      id: 'de-a1-u24-wo',
      session: 'Words',
      title: 'On, under, behind: where is it?',
      outcome: 'Find anything in the flat by asking the right question.',
      minutes: 7,
      steps: [
        scene('Late again', 'Jonas has to be at work in ten minutes. His key is on holiday.', [
          says(
            'Jonas',
            'Wo ist mein Schlüssel? Er liegt immer auf dem Tisch!',
            'Where’s my key? It’s always on the table!',
          ),
          says('Lena', 'Auf dem Tisch liegt nur Brot.', 'There’s only bread on the table.'),
          says(
            'Jonas',
            'Unter dem Sofa? Nein. Hinter der Lampe? Nein.',
            'Under the sofa? No. Behind the lamp? No.',
          ),
          says('Lena', 'Was hast du denn da in der Hand?', 'What’s that in your hand?'),
          says('Jonas', 'Oh. Danke. Bis später.', 'Oh. Thanks. See you later.'),
        ]),
        teach(
          'Where?',
          ['auf dem Tisch', 'on the table'],
          ['unter dem Bett', 'under the bed'],
          ['hinter der Tür', 'behind the door'],
          ['neben dem Schrank', 'next to the wardrobe'],
        ),
        rule(
          'Where something is: dem, der, den',
          'After auf, unter, hinter, vor, neben, in, an, über and zwischen, a place answers Wo? The article changes: der and das become dem, die becomes der, plural die becomes den.',
          {
            table: [
              ['der Tisch', 'auf dem Tisch'],
              ['das Sofa', 'unter dem Sofa'],
              ['die Tür', 'hinter der Tür'],
              ['in dem, an dem', 'im, am'],
            ],
            examples: ['Die Lampe steht neben dem Bett.', 'Das Kind ist im Garten.'],
          },
        ),
        choose(
          'Complete: Die Katze schläft unter ___ Bett.',
          ['dem', 'das', 'der'],
          'Wo? Das Bett becomes dem Bett.',
        ),
        type(
          'Answer: Where is the bag? “Behind the door.”',
          [
            'Hinter der Tür.',
            'Sie ist hinter der Tür.',
            'Die Tasche ist hinter der Tür.',
            'Sie liegt hinter der Tür.',
            'Sie steht hinter der Tür.',
          ],
          'hinter + die Tür',
          'Die Tür becomes der Tür when you say where.',
        ),
        teach(
          'Top and bottom',
          ['oben / unten', 'at the top, upstairs / at the bottom, downstairs'],
          ['liegen', 'to lie, be (flat)', 'Das Buch liegt auf dem Bett.'],
          ['stehen', 'to stand, be (upright)', 'Die Flasche steht im Kühlschrank.'],
          ['zwischen', 'between'],
        ),
        match(
          'liegt or steht? Match.',
          ['Das Handy ___ auf dem Sofa.', 'liegt'],
          ['Die Milch ___ im Kühlschrank.', 'steht'],
          ['Die Schlüssel ___ da unten.', 'liegen'],
          ['Die Stühle ___ in der Küche.', 'stehen'],
        ),
        choose(
          'Listen. Where are the glasses?',
          ['At the top, next to the cups', 'At the bottom, next to the cups', 'In the fridge'],
          'Oben im Schrank, neben den Tassen.',
          { audio: 'Die Gläser stehen oben im Schrank, neben den Tassen.' },
        ),
        build(
          'Say: “Your mobile is on the sofa.”',
          'Dein Handy liegt auf dem Sofa.',
          'Something flat liegt. Das Sofa becomes dem Sofa.',
          { extra: ['das'], also: ['Auf dem Sofa liegt dein Handy.'] },
        ),
        type(
          'Ask: “Where are my shoes?”',
          ['Wo sind meine Schuhe?', 'Wo stehen meine Schuhe?', 'Wo sind denn meine Schuhe?'],
          'Schuhe is plural: meine',
          'Wo sind meine Schuhe? Add denn and it sounds like a real morning.',
        ),
        speak(
          'Describe your room to someone who has never seen it. Say where four things are.',
          [
            'Mein Bett steht am Fenster.',
            'Neben dem Bett steht eine Lampe.',
            'Meine Bücher liegen auf dem Tisch.',
            'Und unter dem Bett liegt mein Koffer.',
          ],
          {
            mission: {
              checks: ['I used auf, unter or neben.', 'I said dem or der after them.'],
              twist: 'Now describe where your phone is right now.',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u24-wohin',
      session: 'Grammar',
      title: 'Ich stelle es in den Schrank: where to?',
      outcome: 'Tell people where to put things when you move or tidy up.',
      minutes: 7,
      steps: [
        scene(
          'Moving day for a shelf',
          'Lena has bought a shelf at the flea market. Three people, one narrow staircase.',
          [
            says(
              'Lena',
              'Vorsicht! Stellt das Regal bitte ins Wohnzimmer.',
              'Careful! Put the shelf in the living room, please.',
            ),
            says(
              'Karim',
              'An die Wand oder vor das Fenster?',
              'Against the wall or in front of the window?',
            ),
            says(
              'Lena',
              'An die Wand, neben die Tür. Ja, da!',
              'Against the wall, next to the door. Yes, there!',
            ),
            says(
              'Jonas',
              'Super. Und wohin legen wir die hundert Bücher?',
              'Great. And where do we put the hundred books?',
            ),
            says('Lena', 'Erst mal auf den Boden. Pause!', 'On the floor for now. Break!'),
          ],
        ),
        rule(
          'Wo or wohin?',
          'The same small words answer two questions. Wo? Something is already there: dem, der, den. Wohin? You move it there: den, die, das.',
          {
            table: [
              ['Wo ist es?', 'Es liegt auf dem Tisch.'],
              ['Wohin kommt es?', 'Ich lege es auf den Tisch.'],
              ['Wo bist du?', 'Ich bin in der Küche.'],
              ['Wohin gehst du?', 'Ich gehe in die Küche.'],
            ],
            examples: ['Wir gehen in den Park.', 'Wir sind im Park.'],
          },
        ),
        teach(
          'Put it there',
          ['stellen', 'to put (upright)', 'Then it steht there.'],
          ['legen', 'to put (flat)', 'Then it liegt there.'],
          ['das Regal', 'the shelf'],
          ['die Wand', 'the wall'],
        ),
        choose(
          'Complete: Ich gehe jetzt in ___ Küche.',
          ['die', 'der', 'dem'],
          'You are moving there: Wohin? In die Küche.',
        ),
        choose(
          'Complete: Ich bin schon in ___ Küche.',
          ['der', 'die', 'den'],
          'You are already there: Wo? In der Küche.',
        ),
        build(
          'Tell a friend: “Put the bottle on the table, please.”',
          'Stell die Flasche bitte auf den Tisch!',
          'A bottle stands, so stellen. Moving it: auf den Tisch.',
          { extra: ['dem'], also: ['Stell bitte die Flasche auf den Tisch!'] },
        ),
        teach(
          'More of the room',
          ['der Boden', 'the floor'],
          ['das Bild', 'the picture'],
          ['hängen', 'to hang', 'Ich hänge das Bild an die Wand.'],
          ['Wohin?', 'Where to?'],
        ),
        type(
          'Say: “I’ll put the book on the shelf.” (das Buch, flat, in + das Regal)',
          [
            'Ich lege das Buch ins Regal.',
            'Ich lege das Buch in das Regal.',
            'Ich lege das Buch auf das Regal.',
            'Ich lege das Buch aufs Regal.',
            'Ich stelle das Buch ins Regal.',
            'Ich stelle das Buch in das Regal.',
          ],
          'in das = ins',
          'Ins Regal. Upright books: Ich stelle das Buch ins Regal is fine too.',
        ),
        match(
          'Wo or wohin? Match the question.',
          ['Ich bin im Kino.', 'Wo bist du?'],
          ['Ich gehe ins Kino.', 'Wohin gehst du?'],
          ['Das Bild hängt an der Wand.', 'Wo ist das Bild?'],
          ['Ich hänge es an die Wand.', 'Wohin kommt das Bild?'],
        ),
        type(
          'Ask: “Where should I put the lamp?” (stellen)',
          [
            'Wohin soll ich die Lampe stellen?',
            'Wohin stelle ich die Lampe?',
            'Wo soll ich die Lampe hinstellen?',
          ],
          'Wohin soll ich …?',
          'You are moving it, so Wohin.',
        ),
        build(
          'Answer: “Next to the sofa, please.” (moving it)',
          'Stell sie bitte neben das Sofa.',
          'Wohin? Neben das Sofa. Once it is there: neben dem Sofa.',
          { extra: ['dem'], also: ['Bitte stell sie neben das Sofa.'] },
        ),
        speak(
          'Two friends are helping you move in. Tell them where to put the bed, the table and the picture.',
          [
            'Stellt das Bett bitte ans Fenster.',
            'Der Tisch kommt in die Küche.',
            'Und das Bild hängen wir an die Wand.',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u24-kaputt',
      session: 'Real talk',
      title: '“Die Heizung ist kaputt!” Getting things fixed',
      outcome: 'Say what doesn’t work and get someone to repair it.',
      minutes: 7,
      steps: [
        teach(
          'It’s not working',
          ['kaputt', 'broken'],
          ['funktionieren', 'to work (things)', 'Everyday: Es geht nicht.'],
          ['die Heizung', 'the heating'],
          ['das Licht', 'the light'],
        ),
        scene(
          'Calling the caretaker',
          'It is minus five outside and only a little warmer in Aylin’s flat.',
          [
            says(
              'Aylin',
              'Guten Tag, hier ist Demir aus dem dritten Stock.',
              'Hello, this is Demir from the third floor.',
            ),
            says(
              'Vermieter',
              'Guten Tag, Frau Demir. Was ist denn los?',
              'Hello, Ms Demir. What’s the matter?',
            ),
            says(
              'Aylin',
              'Die Heizung funktioniert nicht. Es ist sehr kalt!',
              'The heating isn’t working. It’s very cold!',
            ),
            says('Vermieter', 'Oh. Ist nur ein Zimmer kalt?', 'Oh. Is only one room cold?'),
            says(
              'Aylin',
              'Nein, alles. Können Sie heute noch kommen?',
              'No, everything. Can you come today?',
            ),
            says(
              'Vermieter',
              'Ja, ich bin um vier bei Ihnen. Ziehen Sie einen Pullover an!',
              'Yes, I’ll be with you at four. Put a jumper on!',
            ),
          ],
        ),
        choose(
          'What is the problem?',
          ['The heating is not working.', 'The light is not working.', 'Her jumper is too small.'],
          'Die Heizung funktioniert nicht.',
        ),
        type(
          'Tell your landlord: “The light in the kitchen is broken.”',
          [
            'Das Licht in der Küche ist kaputt.',
            'Das Licht in der Küche funktioniert nicht.',
            'Das Licht in der Küche geht nicht.',
            'In der Küche ist das Licht kaputt.',
          ],
          'Das Licht in der …',
          'Wo? In der Küche. Kaputt, or: funktioniert nicht.',
        ),
        teach(
          'On, off, repaired',
          ['anmachen / ausmachen', 'to turn on / to turn off', 'Mach das Licht aus!'],
          ['reparieren', 'to repair', 'Perfect: repariert, with no ge-.'],
          ['der Hausmeister', 'the caretaker'],
          ['die Waschmaschine', 'the washing machine'],
        ),
        build(
          'Tell a friend: “Turn the light off, please.”',
          'Mach bitte das Licht aus!',
          'Ausmachen splits: mach … aus.',
          { extra: ['an'], also: ['Mach das Licht bitte aus!'] },
        ),
        match(
          'Problem and solution.',
          ['Es ist dunkel.', 'Mach das Licht an!'],
          ['Die Waschmaschine ist kaputt.', 'Ruf den Hausmeister an!'],
          ['Es ist zu warm.', 'Mach die Heizung aus!'],
          ['Der Aufzug geht nicht.', 'Nimm die Treppe!'],
        ),
        choose(
          'Listen to the voicemail. When will the caretaker come?',
          [
            'Tomorrow between eight and ten',
            'Today between eight and ten',
            'Tomorrow at ten to eight',
          ],
          'Morgen, zwischen acht und zehn.',
          {
            audio:
              'Guten Tag, hier ist der Hausmeister. Ich komme morgen zwischen acht und zehn Uhr. Sind Sie zu Hause?',
          },
        ),
        type(
          'Ask on the phone: “Can you repair the washing machine?” (Sie)',
          [
            'Können Sie die Waschmaschine reparieren?',
            'Können Sie bitte die Waschmaschine reparieren?',
            'Können Sie die Waschmaschine bitte reparieren?',
          ],
          'Können Sie … reparieren?',
          'Reparieren goes to the end.',
        ),
        build(
          'Good news: “He has already repaired the heating.”',
          'Er hat die Heizung schon repariert.',
          'Verbs in -ieren take no ge-: repariert, telefoniert, studiert.',
          { extra: ['ist'] },
        ),
        speak(
          'Call the caretaker: say who you are, what is broken and since when, and ask when he can come.',
          [
            'Guten Tag, hier ist Sam Berg aus dem ersten Stock.',
            'Meine Dusche ist seit gestern kaputt.',
            'Wann können Sie kommen?',
          ],
          { tip: 'Kaputt has the stress on the second half: ka-PUTT.' },
        ),
      ],
    },
    {
      id: 'de-a1-u24-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: homes to rent, notes from neighbours',
      outcome: 'Compare flat ads, read a note in the hallway and answer it.',
      minutes: 7,
      steps: [
        teach(
          'Moving in, moving out',
          ['mieten / vermieten', 'to rent / to rent out'],
          ['umziehen', 'to move house'],
          ['der Garten', 'the garden'],
          ['der Keller', 'the cellar'],
          ['die Möbel', 'the furniture', 'Plural in German.'],
          ['der Herd', 'the cooker'],
        ),
        choose(
          'You are looking for a flat for three people with a garden. Which ad fits?',
          ['Ad B', 'Ad A', 'Neither'],
          'Ad B: three rooms, Garten. Ad A has only one room and a balcony.',
          {
            context:
              'A: 1-Zimmer-Wohnung, 30 qm, Balkon, 4. Stock ohne Aufzug. 390 Euro warm.\n\nB: 3 Zimmer, Küche mit Herd, Bad, kleiner Garten. 850 Euro warm. Ab 1. Mai.',
          },
        ),
        type(
          'From when is flat B free? Write the date.',
          [
            '1. Mai',
            'ab 1. Mai',
            'ab dem 1. Mai',
            'erster Mai',
            'am 1. Mai',
            '1.5.',
            '1 Mai',
            'ab ersten Mai',
            'ab dem ersten Mai',
          ],
          'ab …',
          'Ab 1. Mai: from the first of May.',
          {
            context: 'B: 3 Zimmer, Küche mit Herd, Bad, kleiner Garten. 850 Euro warm. Ab 1. Mai.',
          },
        ),
        match(
          'Match the words.',
          ['vermieten', 'to rent out'],
          ['umziehen', 'to move house'],
          ['der Keller', 'the cellar'],
          ['die Möbel', 'the furniture'],
          ['der Herd', 'the cooker'],
        ),
        choose(
          'You read this note in the hallway. What does the neighbour want?',
          ['To say that it will be loud', 'To invite everyone to eat', 'To sell his furniture'],
          'Es wird ein bisschen laut: a typical, polite German note.',
          {
            context:
              'Liebe Nachbarn, am Samstag ziehe ich um. Von neun bis zwölf Uhr wird es ein bisschen laut. Tut mir leid! Ihr Paul Neumann, 2. Stock',
          },
        ),
        build(
          'Answer him: “No problem! Can I help you?” (Sie)',
          'Kein Problem! Kann ich Ihnen vielleicht helfen?',
          'Helfen takes Ihnen.',
          { extra: ['Sie'], also: ['Kein Problem! Vielleicht kann ich Ihnen helfen?'] },
        ),
        type(
          'Ask about flat A: “Is the flat still free?”',
          [
            'Ist die Wohnung noch frei?',
            'Ist Ihre Wohnung noch frei?',
            'Ist die Wohnung noch zu haben?',
          ],
          'noch frei',
          'The first question in every call about a flat.',
        ),
        build(
          'Ask: “When can I see the flat?”',
          'Wann kann ich die Wohnung sehen?',
          'Question word, können, I, and sehen at the end.',
          { extra: ['gesehen'] },
        ),
        choose(
          'Listen to the landlord. What does the flat not have?',
          ['A cooker', 'A cellar', 'A bathroom with a window'],
          'Leider ohne Herd: unfortunately without a cooker.',
          { audio: 'Ja, die ist noch frei. Bad mit Fenster, ein Keller, aber leider ohne Herd.' },
        ),
        rule(
          'In Germany, the kitchen may move too',
          'Many flats are rented without a cooker, a sink or even lamps. Ask: Ist eine Küche in der Wohnung? The abbreviation EBK in an ad means a fitted kitchen is included.',
          { examples: ['Ist eine Küche in der Wohnung?'] },
        ),
        speak(
          'You call about flat B. Ask if it is still free, how much it costs, and when you can see it.',
          [
            'Guten Tag! Ist die Wohnung noch frei?',
            'Wie hoch ist die Miete?',
            'Wann kann ich sie sehen?',
          ],
        ),
      ],
    },
  ],
);

const menschen = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u25',
    number: 24,
    title: 'Menschen und Feste',
    canDo: 'Describe people, talk about relationships, and celebrate with them.',
    icon: 'gift-outline',
  },
  [
    {
      id: 'de-a1-u25-aussehen',
      session: 'Words',
      title: 'What does she look like?',
      outcome: 'Describe someone so well that a friend can find them in a crowd.',
      minutes: 7,
      steps: [
        scene('At the station', 'Tom is picking up Lena’s cousin. He has never seen her.', [
          says('Tom', 'Wie sieht deine Cousine aus?', 'What does your cousin look like?'),
          says(
            'Lena',
            'Sie ist groß und hat kurze, schwarze Haare.',
            'She’s tall and has short black hair.',
          ),
          says(
            'Tom',
            'Hier sind zehn Frauen mit schwarzen Haaren!',
            'There are ten women with black hair here!',
          ),
          says(
            'Lena',
            'Sie trägt eine gelbe Brille. Und sie lacht immer.',
            'She wears yellow glasses. And she’s always laughing.',
          ),
          says(
            'Tom',
            'Ah! Jetzt sehe ich sie. Sie isst mein Eis.',
            'Ah! Now I see her. She’s eating my ice cream.',
          ),
        ]),
        teach(
          'Faces',
          ['die Haare', 'the hair', 'Plural in German: Meine Haare sind braun.'],
          ['das Auge, die Augen', 'the eye, the eyes'],
          ['die Brille', 'the glasses', 'Singular in German: eine Brille.'],
          ['aussehen', 'to look (like)', 'Er sieht müde aus.'],
        ),
        rule(
          'aussehen splits, and sehen changes',
          'Aussehen is separable, and the e becomes ie with du and er: du siehst … aus, er sieht … aus.',
          {
            table: [
              ['ich sehe … aus', 'wir sehen … aus'],
              ['du siehst … aus', 'ihr seht … aus'],
              ['er, sie, es sieht … aus', 'sie, Sie sehen … aus'],
            ],
            examples: ['Du siehst heute gut aus!', 'Wie sieht dein Bruder aus?'],
          },
        ),
        type(
          'Give a compliment: “You look good!” (du)',
          [
            'Du siehst gut aus!',
            'Du siehst super aus!',
            'Du siehst toll aus!',
            'Du siehst heute gut aus!',
          ],
          'Du siehst … aus!',
          'The answer is a simple Danke!',
        ),
        choose(
          'Listen. Who is she looking for?',
          ['A man with glasses and grey hair', 'A man with a grey coat', 'A woman with glasses'],
          'Er hat graue Haare und eine Brille.',
          { audio: 'Haben Sie meinen Mann gesehen? Er hat graue Haare und eine Brille.' },
        ),
        teach(
          'What are they like?',
          ['nett', 'nice, kind'],
          ['lustig', 'funny'],
          ['der Mann', 'the man, the husband'],
          ['das Mädchen / der Junge', 'the girl / the boy', 'Das Mädchen, because of -chen.'],
        ),
        match(
          'Match the opposites.',
          ['groß', 'klein'],
          ['alt', 'jung'],
          ['lang', 'kurz'],
          ['lustig', 'langweilig'],
        ),
        build(
          'Describe your brother: “He has brown eyes and short hair.”',
          'Er hat braune Augen und kurze Haare.',
          'Plural without an article: the adjective ends in -e.',
          { extra: ['ist'], also: ['Er hat kurze Haare und braune Augen.'] },
        ),
        type(
          'Ask a friend: “What does your sister look like?”',
          ['Wie sieht deine Schwester aus?', 'Wie sieht denn deine Schwester aus?'],
          'Wie sieht … aus?',
          'Wie, not was: Wie sieht sie aus?',
        ),
        choose(
          'Which sentence describes character, not looks?',
          ['Er ist sehr nett.', 'Er ist sehr groß.', 'Er hat blaue Augen.'],
          'Nett says what somebody is like.',
        ),
        build(
          'Say: “My neighbour looks tired today.”',
          'Meine Nachbarin sieht heute müde aus.',
          'Sieht second, aus at the very end.',
          { extra: ['seht'], also: ['Heute sieht meine Nachbarin müde aus.'] },
        ),
        speak(
          'Describe a person you like: hair, eyes, and what they are like.',
          [
            'Meine Freundin hat lange, braune Haare.',
            'Sie hat grüne Augen und trägt eine Brille.',
            'Sie ist sehr lustig!',
          ],
          {
            mission: {
              checks: ['I described looks and character.', 'I used at least one colour.'],
              twist: 'Describe them again without saying “groß”, “klein” or “nett”.',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u25-mich',
      session: 'Grammar',
      title: 'Kennst du ihn? mich, dich, ihn, sie',
      outcome: 'Talk about people without repeating their names.',
      minutes: 7,
      steps: [
        scene('New at the party', 'Aylin has seen somebody interesting by the fridge.', [
          says(
            'Aylin',
            'Du, wer ist der Mann da? Kennst du ihn?',
            'Hey, who’s that man? Do you know him?',
          ),
          says(
            'Lena',
            'Ja, ich kenne ihn gut. Das ist Karim.',
            'Yes, I know him well. That’s Karim.',
          ),
          says(
            'Aylin',
            'Er sieht nett aus. Hat er eine Freundin?',
            'He looks nice. Does he have a girlfriend?',
          ),
          says('Lena', 'Nein. Soll ich ihn für dich fragen?', 'No. Shall I ask him for you?'),
          says(
            'Aylin',
            'Nein! Ich möchte ihn selbst kennenlernen.',
            'No! I’d like to get to know him myself.',
          ),
        ]),
        rule(
          'mich, dich, ihn: the person you see, know or love',
          'Most verbs take these forms. Only er really changes: ihn. After für and ohne you need them too: für mich, ohne dich.',
          {
            table: [
              ['ich → mich', 'Er kennt mich.'],
              ['du → dich', 'Ich liebe dich.'],
              ['er → ihn', 'Ich sehe ihn.'],
              ['sie → sie, es → es', 'Kennst du sie?'],
              ['wir → uns, ihr → euch', 'Wir besuchen euch.'],
              ['Sie → Sie', 'Ich verstehe Sie nicht.'],
            ],
            examples: ['Der Brief ist für dich.', 'Ohne ihn gehe ich nicht!'],
          },
        ),
        teach(
          'People and feelings',
          ['kennen', 'to know (a person)', 'Facts take wissen: Ich weiß es nicht.'],
          ['kennenlernen', 'to get to know, meet', 'Perfect: kennengelernt.'],
          ['lieben', 'to love', 'Ich liebe dich.'],
          ['besuchen', 'to visit (people)', 'Perfect: besucht, with no ge-.'],
        ),
        choose(
          'Complete: Das ist mein Bruder. Kennst du ___?',
          ['ihn', 'er', 'ihm'],
          'You know him: ihn.',
        ),
        type(
          'Say it: “I love you.”',
          ['Ich liebe dich.', 'Ich liebe dich!'],
          'du → …',
          'Ich liebe dich. For family and friends Germans say: Ich hab dich lieb.',
        ),
        match(
          'Match the forms.',
          ['ich', 'mich'],
          ['du', 'dich'],
          ['er', 'ihn'],
          ['wir', 'uns'],
          ['ihr', 'euch'],
        ),
        build(
          'Ask a friend: “Can you visit me tomorrow?”',
          'Kannst du mich morgen besuchen?',
          'Besuchen takes mich. The verb goes to the end.',
          { extra: ['mir'] },
        ),
        teach(
          'With and without',
          ['für dich', 'for you'],
          ['ohne mich', 'without me'],
          ['zusammen sein', 'to be a couple', 'Wir sind seit einem Jahr zusammen.'],
        ),
        type(
          'Hand over a present: “This is for you!” (du)',
          ['Das ist für dich!', 'Das ist für dich.', 'Hier, das ist für dich!', 'Für dich!'],
          'für + du',
          'Für always takes mich, dich, ihn.',
        ),
        choose(
          'Listen. How did they meet?',
          ['On a train', 'At work', 'At a party'],
          'Wir haben uns im Zug kennengelernt.',
          {
            audio:
              'Mein Mann und ich? Wir haben uns im Zug kennengelernt. Der Zug hatte drei Stunden Verspätung!',
          },
        ),
        build(
          'Tell the story: “I met him in Leipzig.”',
          'Ich habe ihn in Leipzig kennengelernt.',
          'Kennengelernt is one long word at the end.',
          { extra: ['ihm'], also: ['In Leipzig habe ich ihn kennengelernt.'] },
        ),
        speak(
          'Talk about your best friend: how you know them, how often you see them, and what you do together.',
          [
            'Ich kenne ihn seit zehn Jahren.',
            'Ich habe ihn in der Schule kennengelernt.',
            'Ich besuche ihn oft am Wochenende.',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u25-feiern',
      session: 'Real talk',
      title: '“Herzlichen Glückwunsch!” Weddings, babies and birthdays',
      outcome: 'Say the right thing at a party and bring the right present.',
      minutes: 7,
      steps: [
        teach(
          'Time to celebrate',
          ['feiern', 'to celebrate, to party'],
          ['die Hochzeit', 'the wedding'],
          ['der Gast, die Gäste', 'the guest, the guests'],
          ['das Geschenk', 'the present'],
        ),
        scene(
          'What do we give them?',
          'Tim’s sister is getting married. Tim has one evening left to find a present.',
          [
            says(
              'Tim',
              'Hilfe! Was schenke ich meiner Schwester zur Hochzeit?',
              'Help! What do I give my sister for her wedding?',
            ),
            says('Maria', 'Schenk ihr doch Blumen.', 'Why don’t you give her flowers?'),
            says('Tim', 'Nur Blumen? Und ihrem Mann?', 'Just flowers? And her husband?'),
            says(
              'Maria',
              'Dem schenkst du ein Kochbuch. Er kocht gern!',
              'Give him a cookbook. He likes cooking!',
            ),
            says(
              'Tim',
              'Er? Nein. Aber meine Schwester hat immer Hunger.',
              'Him? No. But my sister is always hungry.',
            ),
          ],
        ),
        rule(
          'Giving: who gets it, and what',
          'With schenken and geben, the person comes first and takes mir, dir, ihm, ihr. The thing comes second.',
          {
            table: [
              ['Ich schenke ihr Blumen.', 'her: flowers'],
              ['Wir geben ihm das Buch.', 'him: the book'],
              ['Schenkst du mir etwas?', 'me: something'],
            ],
            examples: ['Ich schenke dir mein altes Rad.', 'Gib mir bitte das Salz!'],
          },
        ),
        type(
          'Say: “I’m giving him a book.” (schenken)',
          ['Ich schenke ihm ein Buch.', 'Ich schenk ihm ein Buch.'],
          'er → ihm',
          'The person first: ihm. Then the present: ein Buch.',
        ),
        teach(
          'The right words',
          [
            'Herzlichen Glückwunsch!',
            'Congratulations!',
            'For weddings, babies, exams and birthdays.',
          ],
          ['die Blume, die Blumen', 'the flower, the flowers'],
          ['schenken', 'to give (as a present)'],
          ['einladen', 'to invite', 'Ich lade dich ein! also means: it’s on me.'],
        ),
        choose(
          'A colleague has had a baby. What do you say?',
          ['Herzlichen Glückwunsch!', 'Gute Besserung!', 'Guten Appetit!'],
          'Herzlichen Glückwunsch works for all good news.',
        ),
        choose(
          'Before the birthday, a German friend stops you from saying “Alles Gute!”. Why?',
          [
            'Early wishes are said to bring bad luck.',
            'It is too informal.',
            'It is only for weddings.',
          ],
          'Never congratulate early. After the day you say: Alles Gute nachträglich!',
        ),
        build(
          'Invite a friend: “I’m inviting you to my party.”',
          'Ich lade dich zu meiner Party ein.',
          'Einladen splits: ich lade … ein.',
          { extra: ['dir'] },
        ),
        match(
          'What do you say when …?',
          ['Your friend gets married.', 'Herzlichen Glückwunsch!'],
          ['Your friend is ill.', 'Gute Besserung!'],
          ['You drink together.', 'Zum Wohl!'],
          ['Your friend travels.', 'Gute Reise!'],
        ),
        type(
          'Listen and write what she says.',
          ['Ich lade euch alle ein!', 'Ich lade euch alle ein.'],
          'einladen, to several friends',
          'Ich lade euch alle ein! I’m inviting you all.',
          { audio: 'Ich lade euch alle ein!' },
        ),
        build(
          'Thank them: “Thank you for the lovely flowers!”',
          'Vielen Dank für die schönen Blumen!',
          'Danke für …: schönen, because of die in the plural.',
          { extra: ['der'] },
        ),
        speak(
          'You arrive at a birthday party. Congratulate, hand over your present, and say thank you for the invitation.',
          [
            'Herzlichen Glückwunsch zum Geburtstag!',
            'Hier, das ist für dich.',
            'Danke für die Einladung!',
          ],
          { tip: 'Glückwunsch: start with G and L together, then a short ü.' },
        ),
      ],
    },
    {
      id: 'de-a1-u25-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: people, moods and family news',
      outcome: 'Understand short news about people and write a congratulation card.',
      minutes: 7,
      steps: [
        teach(
          'How people feel',
          ['glücklich', 'happy'],
          ['traurig', 'sad'],
          ['zufrieden', 'content, satisfied'],
          ['der Mensch, die Menschen', 'the person, the people'],
          ['die Verwandten', 'the relatives'],
          ['der Hund', 'the dog'],
        ),
        rule(
          'unser and euer',
          'You know mein, dein, sein, ihr. The last two: unser (our) and euer (your, for several friends). Euer loses an e before an ending: eure Kinder.',
          {
            table: [
              ['unser Hund', 'unsere Kinder'],
              ['euer Hund', 'eure Kinder'],
            ],
            examples: ['Unsere Nachbarn sind nett.', 'Wie heißt euer Hund?'],
          },
        ),
        choose(
          'Complete: Lena und Tom, ist das ___ Auto?',
          ['euer', 'eure', 'unsere'],
          'Das Auto, two friends: euer Auto.',
        ),
        type(
          'Ask two friends: “What’s your cat called?”',
          ['Wie heißt eure Katze?', 'Wie heißt denn eure Katze?'],
          'die Katze → eure',
          'Die Katze: eure Katze, without the second e.',
        ),
        choose(
          'Read the message. Why is Sofia happy?',
          ['She has a new niece.', 'She is getting married.', 'She has a new dog.'],
          'Meine Schwester hat ein Baby bekommen: her sister has had a baby.',
          {
            context:
              'Hallo ihr Lieben! Ich bin so glücklich: Meine Schwester hat ein Baby bekommen! Ein Mädchen, drei Kilo. Am Sonntag besuchen wir sie. Liebe Grüße, Sofia',
          },
        ),
        type(
          'When is Sofia visiting her sister? Write the day.',
          ['Sonntag', 'am Sonntag', 'Am Sonntag'],
          'Look at the last sentence.',
          'Am Sonntag besuchen wir sie.',
          {
            context:
              'Hallo ihr Lieben! Ich bin so glücklich: Meine Schwester hat ein Baby bekommen! Ein Mädchen, drei Kilo. Am Sonntag besuchen wir sie. Liebe Grüße, Sofia',
          },
        ),
        match(
          'Match feeling and reason.',
          ['glücklich', 'Ich habe die Prüfung bestanden!'],
          ['traurig', 'Mein Hund ist krank.'],
          ['müde', 'Ich habe nur drei Stunden geschlafen.'],
          ['zufrieden', 'Ich mag meine Arbeit.'],
        ),
        choose(
          'Listen. Who is coming at the weekend?',
          ['Relatives', 'Colleagues', 'Neighbours'],
          'Unsere Verwandten aus Köln.',
          {
            audio:
              'Am Wochenende habe ich keine Zeit. Unsere Verwandten aus Köln kommen. Elf Menschen!',
          },
        ),
        build(
          'Write to Sofia: “Congratulations on the baby!”',
          'Herzlichen Glückwunsch zum Baby, liebe Sofia!',
          'Zum, because of das Baby.',
          { extra: ['zur'], also: ['Liebe Sofia, herzlichen Glückwunsch zum Baby!'] },
        ),
        type(
          'Add a question: “What’s the girl called?”',
          [
            'Wie heißt das Mädchen?',
            'Wie heißt das Mädchen denn?',
            'Wie heißt sie?',
            'Wie heißt das Baby?',
          ],
          'Wie heißt …?',
          'Das Mädchen: Wie heißt das Mädchen? People also say: Wie heißt sie?',
        ),
        speak(
          'Exam, part 2. Topic “Familie und Freunde”. Ask one question each with: Geschwister, besuchen, Geburtstag.',
          [
            'Hast du Geschwister?',
            'Wen besuchst du am Wochenende?',
            'Wie feierst du deinen Geburtstag?',
          ],
        ),
      ],
    },
  ],
);

const alltag = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u26',
    number: 25,
    title: 'Geld, Post und Notfälle',
    canDo: 'Deal with money, post and phones, compare things, and get help in an emergency.',
    icon: 'lifebuoy',
  },
  [
    {
      id: 'de-a1-u26-geld',
      session: 'Words',
      title: 'Money: what it costs, what is left',
      outcome: 'Pay bills, open an account and say what is cheaper.',
      minutes: 7,
      steps: [
        scene(
          'End of the month',
          'It is the 28th. Jonas opens his banking app with one eye closed.',
          [
            says(
              'Jonas',
              'Oh nein. Auf meinem Konto sind nur noch elf Euro.',
              'Oh no. There are only eleven euros left in my account.',
            ),
            says(
              'Lena',
              'Elf? Du hast doch letzte Woche Geld bekommen!',
              'Eleven? But you got paid last week!',
            ),
            says(
              'Jonas',
              'Ja, aber ich musste die Miete überweisen.',
              'Yes, but I had to transfer the rent.',
            ),
            says('Lena', 'Und die neuen Kopfhörer?', 'And the new headphones?'),
            says(
              'Jonas',
              'Die waren billiger als letztes Jahr!',
              'They were cheaper than last year!',
            ),
          ],
        ),
        teach(
          'Money words',
          ['das Geld', 'the money'],
          ['das Konto', 'the account'],
          ['überweisen', 'to transfer (money)'],
          ['bezahlen', 'to pay (for)', 'Perfect: bezahlt, with no ge-.'],
        ),
        type(
          'Say: “I have to pay the bill.”',
          [
            'Ich muss die Rechnung bezahlen.',
            'Ich muss die Rechnung zahlen.',
            'Ich muss noch die Rechnung bezahlen.',
            'Ich muss die Rechnung überweisen.',
          ],
          'Ich muss … bezahlen.',
          'Müssen second, bezahlen at the end.',
        ),
        rule(
          'Comparing: billiger als',
          'Add -er and use als: billiger als. Short words often change the vowel. Gern, gut and viel go their own way.',
          {
            table: [
              ['billig', 'billiger, am billigsten'],
              ['groß', 'größer, am größten'],
              ['gut', 'besser, am besten'],
              ['viel', 'mehr, am meisten'],
              ['gern', 'lieber, am liebsten'],
            ],
            examples: ['Der Bus ist billiger als der Zug.', 'Heute geht es mir besser.'],
          },
        ),
        choose(
          'Complete: Dein Deutsch ist ___ als letztes Jahr!',
          ['besser', 'guter', 'am besten'],
          'Gut, besser, am besten.',
        ),
        build(
          'Compare: “My room is smaller than your room.”',
          'Mein Zimmer ist kleiner als dein Zimmer.',
          'Kleiner als: smaller than.',
          { extra: ['wie'] },
        ),
        teach(
          'Price and pay',
          ['der Preis, die Preise', 'the price, the prices'],
          ['verdienen', 'to earn', 'Perfect: verdient.'],
          ['besser', 'better'],
          ['am besten', 'best (of all)'],
        ),
        match(
          'Match the pairs.',
          ['gut', 'besser'],
          ['viel', 'mehr'],
          ['gern', 'lieber'],
          ['teuer', 'teurer'],
          ['alt', 'älter'],
        ),
        choose(
          'Listen. What does she decide?',
          [
            'To take the blue one, because it is cheaper',
            'To take the red one, because it is nicer',
            'To buy nothing',
          ],
          'Ich nehme die blaue. Die ist billiger.',
          { audio: 'Hm, die rote Tasche ist schöner. Aber ich nehme die blaue. Die ist billiger.' },
        ),
        type(
          'Ask in a shop: “Do you have something cheaper?”',
          [
            'Haben Sie etwas Billigeres?',
            'Haben Sie etwas billigeres?',
            'Haben Sie was Billigeres?',
            'Haben Sie etwas Günstigeres?',
            'Haben Sie etwas günstigeres?',
            'Haben Sie auch etwas Günstigeres?',
          ],
          'etwas Billig…es',
          'Etwas Billigeres, or a little nicer: etwas Günstigeres.',
        ),
        build(
          'Tell your flatmate: “I transferred the rent yesterday.”',
          'Ich habe die Miete gestern überwiesen.',
          'Überweisen, überwiesen: no ge-, because über- does not split off.',
          {
            extra: ['bin'],
            also: [
              'Ich habe gestern die Miete überwiesen.',
              'Gestern habe ich die Miete überwiesen.',
            ],
          },
        ),
        speak(
          'Compare two shops, cafés or cities you know. Which is better, cheaper, bigger?',
          [
            'Leipzig ist kleiner als Berlin.',
            'Aber die Wohnungen sind billiger.',
            'Und der Kaffee schmeckt mir hier am besten!',
          ],
          {
            mission: {
              checks: ['I used als after the comparison.', 'I used besser, not “guter”.'],
              twist: 'Someone disagrees with you. Defend your choice with one more sentence.',
            },
          },
        ),
      ],
    },
    {
      id: 'de-a1-u26-post',
      session: 'Grammar',
      title: 'Zur Post, beim Friseur, von der Arbeit',
      outcome: 'Say where you are going, where you are and where you have come from.',
      minutes: 7,
      steps: [
        scene('A busy Saturday', 'Aylin calls Tim at the worst possible moment.', [
          says('Aylin', 'Hallo Tim! Wo bist du gerade?', 'Hi Tim! Where are you right now?'),
          says(
            'Tim',
            'Beim Friseur. Und dann muss ich noch zur Post.',
            'At the hairdresser’s. And then I still have to go to the post office.',
          ),
          says('Aylin', 'Zur Post? Am Samstag um eins?', 'To the post office? On Saturday at one?'),
          says(
            'Tim',
            'Ja, mit einem Paket für meine Oma. Warum?',
            'Yes, with a parcel for my gran. Why?',
          ),
          says(
            'Aylin',
            'Ich komme gerade von der Post. Sie ist zu!',
            'I’ve just come from the post office. It’s closed!',
          ),
        ]),
        rule(
          'mit, bei, zu, von, aus, nach: always dem or der',
          'These six never change their mind: der and das become dem, die becomes der. Short forms: bei dem = beim, zu dem = zum, zu der = zur, von dem = vom.',
          {
            table: [
              ['Wohin? zum Arzt, zur Post', 'to a person or place in town'],
              ['Wo? beim Arzt, bei der Post', 'at'],
              ['Woher? vom Arzt, von der Post', 'from'],
              ['mit dem Bus, mit der Bahn', 'by'],
            ],
            examples: ['Ich fahre mit dem Rad zur Arbeit.', 'Sie kommt gerade vom Sport.'],
          },
        ),
        teach(
          'At the post office',
          ['der Brief', 'the letter'],
          ['die Briefmarke', 'the stamp'],
          ['das Paket', 'the parcel'],
          ['der Schalter', 'the counter'],
        ),
        choose(
          'Complete: Ich gehe heute ___ Zahnarzt.',
          ['zum', 'nach', 'in den'],
          'People and their practices take zu: zum Zahnarzt.',
        ),
        build(
          'Say: “I go to work by bike.”',
          'Ich fahre mit dem Rad zur Arbeit.',
          'How before where to: mit dem Rad, then zur Arbeit.',
          { extra: ['nach'], also: ['Mit dem Rad fahre ich zur Arbeit.'] },
        ),
        type(
          'At the counter: “Two stamps for letters, please.”',
          [
            'Zwei Briefmarken für Briefe, bitte.',
            'Zwei Briefmarken für Briefe bitte!',
            'Ich hätte gern zwei Briefmarken für Briefe.',
            'Ich möchte zwei Briefmarken für Briefe, bitte.',
          ],
          'die Briefmarke, die Briefmarken',
          'Zwei Briefmarken für Briefe, bitte.',
        ),
        teach(
          'Coming and going',
          ['zur Arbeit', 'to work'],
          ['beim Friseur', 'at the hairdresser’s'],
          ['von der Arbeit', 'from work'],
          ['gerade', 'right now, just'],
        ),
        match(
          'Wohin, wo, woher? Match.',
          ['Ich gehe zum Arzt.', 'You are on your way.'],
          ['Ich bin beim Arzt.', 'You are there.'],
          ['Ich komme vom Arzt.', 'You were there.'],
          ['Ich fahre nach Hause.', 'You are going home.'],
        ),
        choose(
          'Listen. Where is Lena now?',
          ['At her grandmother’s', 'At the doctor’s', 'At work'],
          'Ich bin noch bei meiner Oma.',
          {
            audio:
              'Hallo, hier ist Lena. Ich bin noch bei meiner Oma. Ich komme um sechs nach Hause.',
          },
        ),
        type(
          'Answer: “I’ve just come from work.”',
          [
            'Ich komme gerade von der Arbeit.',
            'Ich komm gerade von der Arbeit.',
            'Ich bin gerade von der Arbeit gekommen.',
          ],
          'von + die Arbeit',
          'Von der Arbeit. Gerade makes it “just now”.',
        ),
        build(
          'Ask: “Are you coming to the doctor’s with me?”',
          'Kommst du mit mir zum Arzt?',
          'Mit takes mir. Zu dem Arzt = zum Arzt.',
          { extra: ['mich'] },
        ),
        speak(
          'Describe a busy day: where you go first, where you are at noon, where you come from in the evening.',
          [
            'Zuerst fahre ich mit dem Bus zur Arbeit.',
            'Um zwölf bin ich beim Arzt.',
            'Am Abend komme ich vom Sport.',
          ],
        ),
      ],
    },
    {
      id: 'de-a1-u26-technik',
      session: 'Real talk',
      title: '“Mein Handy geht nicht!” Screens and gadgets',
      outcome: 'Solve small tech problems and say which one you mean.',
      minutes: 7,
      steps: [
        teach(
          'Screens and paper',
          ['der Computer', 'the computer'],
          ['der Drucker', 'the printer'],
          ['das Foto', 'the photo'],
          ['die Zeitung', 'the newspaper'],
        ),
        scene('The printer', 'Frau Wagner has bought a printer. It has not said a word since.', [
          says('Frau Wagner', 'Kennen Sie sich mit Computern aus?', 'Do you know about computers?'),
          says('Jonas', 'Ein bisschen. Was ist denn das Problem?', 'A little. What’s the problem?'),
          says(
            'Frau Wagner',
            'Dieser Drucker hier druckt nicht.',
            'This printer here won’t print.',
          ),
          says('Jonas', 'Hm. Welchen Knopf haben Sie gedrückt?', 'Hm. Which button did you press?'),
          says('Frau Wagner', 'Alle!', 'All of them!'),
          says(
            'Jonas',
            'Aha. Und dieses Kabel hier? Das ist nicht drin.',
            'I see. And this cable here? It’s not plugged in.',
          ),
        ]),
        rule(
          'welcher? dieser!',
          'Welcher asks “which?”, dieser answers “this one”. Both take the endings of der, die, das.',
          {
            table: [
              ['der Drucker', 'welcher? dieser'],
              ['die Zeitung', 'welche? diese'],
              ['das Handy', 'welches? dieses'],
              ['den Computer', 'welchen? diesen'],
            ],
            examples: ['Welches Foto gefällt dir?', 'Ich nehme diesen Computer.'],
          },
        ),
        choose(
          'Complete: ___ Foto findest du besser?',
          ['Welches', 'Welcher', 'Welchen'],
          'Das Foto: welches Foto.',
        ),
        type(
          'Point at a mobile: “This mobile is too expensive.”',
          [
            'Dieses Handy ist zu teuer.',
            'Das Handy ist zu teuer.',
            'Dieses Handy hier ist zu teuer.',
          ],
          'das Handy → dieses',
          'Das Handy, so dieses Handy.',
        ),
        teach(
          'Daily tech',
          ['ausdrucken', 'to print out'],
          ['fernsehen', 'to watch TV', 'Ich sehe fern.'],
          ['der Akku', 'the battery (of a phone)', 'Mein Akku ist leer.'],
          ['das Passwort', 'the password'],
        ),
        match(
          'Problem and help.',
          ['Mein Akku ist leer.', 'Hier ist ein Kabel.'],
          ['Ich komme nicht ins Internet.', 'Das Passwort ist neu.'],
          ['Ich brauche das Ticket auf Papier.', 'Ich drucke es aus.'],
          ['Die Fotos sind weg!', 'Schau mal im Papierkorb!'],
        ),
        choose(
          'Listen. What is the problem?',
          ['Her battery is empty.', 'Her phone is lost.', 'Her phone is new.'],
          'Mein Akku ist fast leer: my battery is almost empty.',
          {
            audio:
              'Du, ich muss schnell machen. Mein Akku ist fast leer! Ich rufe dich später zurück.',
          },
        ),
        build(
          'Ask: “Can you print this out for me?” (du)',
          'Kannst du mir das bitte ausdrucken?',
          'Für dich, or simply mir. Ausdrucken stays whole at the end.',
          { extra: ['mich'], also: ['Kannst du mir bitte das ausdrucken?'] },
        ),
        type(
          'In a café: “What is the password for the wifi?” (das WLAN)',
          [
            'Wie ist das Passwort für das WLAN?',
            'Wie ist das WLAN-Passwort?',
            'Was ist das Passwort für das WLAN?',
            'Wie ist das Passwort fürs WLAN?',
            'Wie lautet das Passwort für das WLAN?',
            'Haben Sie das Passwort für das WLAN?',
          ],
          'Wie ist das … für das WLAN?',
          'WLAN is said letter-like: “WEH-lahn”.',
        ),
        build(
          'Say: “In the evening I like watching TV.”',
          'Am Abend sehe ich gern fern.',
          'Fernsehen splits: ich sehe … fern.',
          { extra: ['fernsehe'], also: ['Ich sehe am Abend gern fern.'] },
        ),
        speak(
          'Your phone does not work. Explain the problem to a friend and ask for help.',
          [
            'Mein Handy funktioniert nicht.',
            'Der Akku ist immer leer.',
            'Kannst du mir bitte helfen?',
          ],
          { tip: 'Handy sounds like English “handy” with an e: HEN-dee.' },
        ),
      ],
    },
    {
      id: 'de-a1-u26-notfall',
      session: 'Exam task',
      title: 'Hilfe! Lost things, accidents and why',
      outcome: 'Get help fast, report a lost bag and give a reason.',
      minutes: 7,
      steps: [
        teach(
          'When it is urgent',
          ['Hilfe!', 'Help!'],
          ['der Unfall', 'the accident'],
          ['die Polizei', 'the police', 'Phone 110.'],
          ['die Feuerwehr', 'the fire brigade', 'Phone 112, also for an ambulance.'],
        ),
        scene(
          'The emergency call',
          'A cyclist has fallen in front of the café. Alex phones 112.',
          [
            says(
              'Notruf',
              'Notruf, guten Tag. Was ist passiert?',
              'Emergency services, hello. What has happened?',
            ),
            says(
              'Alex',
              'Ein Unfall! Ein Mann ist vom Rad gefallen.',
              'An accident! A man has fallen off his bike.',
            ),
            says('Notruf', 'Wo sind Sie genau?', 'Where are you exactly?'),
            says(
              'Alex',
              'In der Gartenstraße vierzehn, vor dem Café.',
              'At fourteen Gartenstraße, in front of the café.',
            ),
            says(
              'Notruf',
              'Bleiben Sie bitte bei ihm. Wir kommen sofort.',
              'Please stay with him. We’re coming right away.',
            ),
          ],
          'Three questions decide everything: Was ist passiert? Wo? Wie viele Menschen? Then wait: they end the call, not you.',
        ),
        choose(
          'There is a fire. Which number do you call in Germany?',
          ['112', '110', '911'],
          '112 is for fire and ambulance, everywhere in the EU. 110 is the German police.',
        ),
        type(
          'On the phone they ask: “Was ist passiert?” Say: “There was an accident.”',
          [
            'Es gab einen Unfall.',
            'Ein Unfall!',
            'Ein Unfall ist passiert.',
            'Es ist ein Unfall passiert.',
            'Da war ein Unfall.',
          ],
          'Ein … ist passiert.',
          'Short is good here. Ein Unfall! is enough.',
        ),
        teach(
          'Lost and found',
          ['verlieren, verloren', 'to lose, lost', 'Ich habe meinen Schlüssel verloren.'],
          ['das Fundbüro', 'the lost property office'],
          ['denn', 'because', 'Word order stays normal after denn.'],
        ),
        build(
          'Say: “I have lost my bag.”',
          'Ich habe meine Tasche verloren.',
          'Haben second, verloren at the end.',
          { extra: ['bin'] },
        ),
        rule(
          'denn: giving a reason',
          'Denn joins two sentences and changes nothing: Ich komme nicht, denn ich bin krank. You will also hear weil, which sends the verb to the end. At A1, denn is all you need.',
          {
            examples: [
              'Ich lerne Deutsch, denn ich wohne hier.',
              'Er kommt später, denn der Zug hat Verspätung.',
            ],
          },
        ),
        type(
          'Finish the sentence with denn: “I’m staying at home because I’m ill.”',
          [
            'Ich bleibe zu Hause, denn ich bin krank.',
            'Ich bleibe zu Hause, weil ich krank bin.',
            'Ich bleib zu Hause, denn ich bin krank.',
          ],
          'Ich bleibe zu Hause, denn …',
          'After denn: normal word order, ich bin krank.',
        ),
        choose(
          'Listen at the lost property office. What did the man lose?',
          ['A black bag with a laptop', 'A black jacket', 'A bag with keys'],
          'Eine schwarze Tasche, and: Mein Computer war auch in der Tasche.',
          {
            audio:
              'Guten Tag. Ich habe im Bus eine schwarze Tasche verloren. Mein Computer war auch in der Tasche!',
          },
        ),
        match(
          'Who can help?',
          ['Es brennt!', 'die Feuerwehr'],
          ['Mein Geld ist weg! Ein Mann ist weggelaufen!', 'die Polizei'],
          ['Meine Tasche liegt noch im Bus.', 'das Fundbüro'],
          ['Mein Bauch tut sehr weh.', 'der Arzt'],
        ),
        build(
          'Give your reason: “I’m learning German because I live here.”',
          'Ich lerne Deutsch, denn ich wohne hier.',
          'Denn, then normal order: ich wohne.',
          { extra: ['weil'] },
        ),
        speak(
          'You left your bag on the tram. Tell the lost property office what it looks like, what was in it, and when it happened.',
          [
            'Guten Tag, ich habe meine Tasche verloren.',
            'Sie ist klein und rot.',
            'Mein Schlüssel und mein Geld waren in der Tasche.',
            'Das war heute um acht in der Straßenbahn.',
          ],
        ),
      ],
    },
  ],
);

export const germanA1Units24to26 = [...wohin, ...menschen, ...alltag];
