import {
  germanA1Checkpoint1,
  germanA1Checkpoint2,
  germanA1Checkpoint3,
  germanA1Checkpoint4,
  germanA1PracticeExam,
} from './german-a1-checkpoints';
import { germanA1Units2to5 } from './german-a1-units-2-5';
import { germanA1Units6to10 } from './german-a1-units-6-10';
import { germanA1Units11to15 } from './german-a1-units-11-15';
import { germanA1Unit20 } from './german-a1-unit-20';
import { germanA1Units16to19 } from './german-a1-units-16-19';
import { germanA1Unit21, germanA1Units22to23 } from './german-a1-units-21-23';
import { germanA1Units24to26 } from './german-a1-units-24-26';
import { germanA1Unit27 } from './german-a1-unit-27';
import { defineUnit } from './types';

/*
 * German A1, built as full units (docs/german-curriculum-blueprint.md).
 *
 * Story: Alex (the learner's stand-in, any gender) moves into a shared flat in Leipzig with Lena
 * and Jonas (from Hamburg), meets the neighbour Frau Wagner, and starts a German course with
 * Frau Schulz, Maria (from Brazil) and Karim (from Egypt).
 *
 * Every unit: careful and everyday versions of real scenes, words in small sets, one grammar
 * point with graded practice, and a task in a Goethe-Zertifikat A1 format.
 */

const unit1 = defineUnit(
  'DE',
  'A1',
  {
    id: 'de-a1-u1',
    number: 1,
    icon: 'hand-wave',
    title: 'Hallo!',
    canDo: 'Greet people, say who you are and ask their name, with du or Sie.',
  },
  [
    {
      id: 'de-a1-u1-hallo',
      session: 'Words',
      title: 'Hallo, Tschüss and everything in between',
      outcome: 'Say hello and goodbye like people in Germany do.',
      minutes: 5,
      steps: [
        {
          kind: 'scene',
          title: 'Morning in the shared flat',
          intro:
            'Your first morning in Leipzig. Lena and Jonas, your flatmates, are in the kitchen.',
          lines: [
            { speaker: 'Jonas', text: 'Moin!', meaning: 'Morning! (Hi!)' },
            {
              speaker: 'Lena',
              text: 'Guten Morgen, Jonas!',
              real: 'Morgen!',
              meaning: 'Good morning, Jonas!',
            },
            { speaker: 'Jonas', text: 'Wie geht’s?', meaning: 'How are you?' },
            {
              speaker: 'Lena',
              text: 'Gut, danke. Und dir?',
              real: 'Gut, und selbst?',
              meaning: 'Good, thanks. And you?',
              realMeaning: 'Good, and yourself?',
            },
            {
              speaker: 'Jonas',
              text: 'Auch gut. Ich muss los. Tschüss!',
              real: 'Auch gut. So, ich muss los. Tschüss!',
              meaning: 'Good too. I have to go. Bye!',
            },
            {
              speaker: 'Lena',
              text: 'Tschüss, bis später!',
              real: 'Ciao, bis später!',
              meaning: 'Bye, see you later!',
            },
          ],
          note: 'Jonas is from Hamburg. In the north, Moin means hello, all day long.',
        },
        {
          kind: 'teach',
          title: 'Saying hello',
          items: [
            {
              target: 'Hallo!',
              meaning: 'Hello! / Hi!',
              note: 'Works almost everywhere: friends, colleagues and most shops.',
            },
            {
              target: 'Guten Morgen!',
              meaning: 'Good morning!',
              note: 'Until about 11. Often just Morgen!',
            },
          ],
        },
        {
          kind: 'choose',
          prompt: 'It is 10 in the morning. You walk into a doctor’s practice. What do you say?',
          options: ['Guten Morgen!', 'Gute Nacht!', 'Tschüss!'],
          answer: 0,
          explanation: 'Gute Nacht! is only for bedtime, and Tschüss! is for leaving.',
        },
        {
          kind: 'teach',
          title: 'Saying goodbye',
          items: [
            {
              target: 'Tschüss!',
              meaning: 'Bye!',
              note: 'The everyday goodbye: friends, colleagues and most shops.',
            },
            {
              target: 'Bis später!',
              meaning: 'See you later!',
              note: 'Bis means until: Bis morgen! See you tomorrow!',
            },
          ],
        },
        {
          kind: 'match',
          prompt: 'When do you say it?',
          pairs: [
            ['Guten Morgen!', 'In the morning'],
            ['Hallo!', 'An everyday hello'],
            ['Bis später!', 'See you again later today'],
            ['Tschüss!', 'Leaving, casually'],
          ],
        },
        {
          kind: 'type',
          prompt: 'Write the short everyday goodbye from the cards: “Bye!”',
          accepted: ['Tschüss!', 'Tschüs!', 'Ciao!'],
          hint: 'The scene also used Ciao! as an everyday goodbye.',
          explanation: 'Tschüss! is an everyday goodbye. Tschüs! and Ciao! work too.',
        },
        {
          kind: 'teach',
          title: 'How are you?',
          items: [
            {
              target: 'Wie geht’s?',
              meaning: 'How are you?',
            },
            {
              target: 'Gut, danke.',
              meaning: 'Good, thanks.',
            },
            {
              target: 'Und dir?',
              meaning: 'And you?',
              note: 'To a friend. It returns the question.',
            },
            {
              target: 'Es geht.',
              meaning: 'So-so.',
              note: 'Germans often answer honestly.',
            },
          ],
        },
        {
          kind: 'choose',
          prompt: 'Lena asks “Wie geht’s?” You are tired and not great. What can you say?',
          options: ['Es geht.', 'Gute Nacht!', 'Guten Tag!'],
          answer: 0,
          explanation: 'Es geht means so-so. It is fine to be honest.',
        },
        {
          kind: 'rule',
          title: 'Greetings you may hear',
          body: 'You may hear Moin! in the north, and Servus! or Grüß Gott! in the south. Just answer with Hallo!',
        },
        {
          kind: 'choose',
          prompt: 'Jonas says “Wie geht’s?” You feel good. Which reply returns the question?',
          options: ['Gut, danke. Und dir?', 'Gut, danke.', 'Bis später?'],
          answer: 0,
          explanation: 'Und dir? means “And you?” It invites Jonas to say how he feels too.',
        },
        {
          kind: 'build',
          prompt: 'Answer Lena: “Good, thanks. And you?”',
          answer: ['Gut,', 'danke.', 'Und', 'dir?'],
          extra: ['Tschüss!'],
          also: ['Danke, gut. Und dir?'],
          explanation: 'Und dir? passes the question back to Lena.',
        },
        {
          kind: 'type',
          prompt:
            'You leave the flat. Write “Bye, see you later!” Put the goodbye first, without und.',
          accepted: ['Tschüss, bis später!', 'Tschüs, bis später!', 'Ciao, bis später!'],
          hint: 'Tschüss, then bis (until) and später (later).',
          explanation:
            'Tschüss, bis später! is the everyday goodbye when you will see someone again soon.',
        },
        {
          kind: 'speak',
          prompt: 'Greet Lena in the kitchen, answer her question, then leave.',
          lines: ['Guten Morgen!', 'Gut, danke. Und dir?', 'Tschüss, bis später!'],
          tip: 'In Tschüss, ü is short: say the vowel in English “sit” with rounded lips.',
          mission: {
            checks: ['Did you greet Lena?', 'Did you answer her and say goodbye?'],
            twist:
              'Now it is afternoon. Greet someone at a shop politely, then leave with a short everyday goodbye.',
          },
        },
      ],
    },
    {
      id: 'de-a1-u1-greetings',
      session: 'More greetings',
      title: 'Evening hellos and polite goodbyes',
      outcome: 'Greet someone in the evening and choose a goodbye for the situation.',
      minutes: 4,
      steps: [
        {
          kind: 'scene',
          title: 'An evening on the stairs',
          intro: 'You meet your neighbour Frau Wagner in the evening, then return to the flat.',
          lines: [
            { speaker: 'Frau Wagner', text: 'Guten Abend!', meaning: 'Good evening!' },
            {
              speaker: 'Alex',
              text: 'Guten Abend, Frau Wagner!',
              meaning: 'Good evening, Ms Wagner!',
            },
            { speaker: 'Frau Wagner', text: 'Auf Wiedersehen!', meaning: 'Goodbye!' },
            {
              speaker: 'Alex',
              text: 'Auf Wiedersehen, Frau Wagner!',
              meaning: 'Goodbye, Ms Wagner!',
            },
            { speaker: 'Lena', text: 'Hallo! Wie geht’s?', meaning: 'Hi! How are you?' },
            {
              speaker: 'Alex',
              text: 'Gut, danke. Und dir, Lena?',
              meaning: 'Good, thanks. And you, Lena?',
            },
            { speaker: 'Lena', text: 'Gute Nacht!', meaning: 'Good night!' },
            {
              speaker: 'Alex',
              text: 'Gute Nacht, Lena!',
              real: 'Nacht, Lena!',
              meaning: 'Good night, Lena!',
            },
          ],
          note: 'Gute Nacht! is only for bedtime. When you arrive in the evening, say Guten Abend!',
        },
        {
          kind: 'teach',
          title: 'Daytime, evening and bedtime',
          items: [
            {
              target: 'Guten Abend!',
              meaning: 'Good evening!',
              note: 'An evening hello, often from about six.',
            },
            {
              target: 'Gute Nacht!',
              meaning: 'Good night!',
              note: 'When someone goes to bed. Often just Nacht!',
            },
            {
              target: 'Guten Tag!',
              meaning: 'Hello! (polite, in the daytime)',
              note: 'At offices and receptions, or with people you do not know.',
            },
          ],
        },
        {
          kind: 'choose',
          prompt: 'You arrive at a reception in the evening. Which phrase greets the receptionist?',
          options: ['Guten Abend!', 'Gute Nacht!', 'Tschüss!'],
          answer: 0,
          explanation: 'Guten Abend! greets someone in the evening. Gute Nacht! is for bedtime.',
        },
        {
          kind: 'type',
          prompt: 'Lena is going to bed. Write the two-word wish “Good night!”',
          accepted: ['Gute Nacht!'],
          hint: 'Gute + Nacht.',
          explanation: 'Gute Nacht! is the full bedtime wish. Friends may shorten it to Nacht!',
        },
        {
          kind: 'teach',
          title: 'Polite departures',
          items: [
            {
              target: 'Auf Wiedersehen!',
              meaning: 'Goodbye!',
              note: 'A polite goodbye in person, for example at an office or reception.',
            },
            {
              target: 'Schönen Tag noch!',
              meaning: 'Have a nice day!',
              note: 'A friendly daytime wish when leaving.',
            },
          ],
        },
        {
          kind: 'build',
          prompt: 'Say “Goodbye, Ms Wagner!” using Auf Wiedersehen.',
          answer: ['Auf', 'Wiedersehen,', 'Frau', 'Wagner!'],
          extra: ['Guten', 'Abend!'],
          also: ['Frau Wagner, auf Wiedersehen!'],
          explanation: 'Auf Wiedersehen! is a polite goodbye in person.',
        },
        {
          kind: 'match',
          prompt: 'Match each departure to its meaning.',
          pairs: [
            ['Auf Wiedersehen!', 'Goodbye! (polite)'],
            ['Schönen Tag noch!', 'Have a nice day!'],
            ['Bis später!', 'See you later!'],
            ['Tschüss!', 'Bye!'],
          ],
        },
        {
          kind: 'type',
          prompt: 'It is daytime. Write the three-word departure wish “Have a nice day!”',
          accepted: ['Schönen Tag noch!'],
          hint: 'Schönen + Tag + noch.',
          explanation: 'Schönen Tag noch! wishes someone a pleasant rest of the day.',
        },
        {
          kind: 'speak',
          prompt:
            'Greet Frau Wagner in the evening and say goodbye politely. Later, wish Lena good night.',
          lines: ['Guten Abend!', 'Auf Wiedersehen!', 'Gute Nacht!'],
          mission: {
            checks: ['Did you use an evening greeting?', 'Did you save Gute Nacht! for bedtime?'],
            twist:
              'Now leave a shop at midday. Wish the assistant a nice day, then say you will see Lena later.',
          },
        },
      ],
    },
    {
      id: 'de-a1-u1-ich-bin',
      session: 'Grammar',
      title: 'Ich bin … Who are you?',
      outcome: 'Say your name, ask other people for theirs, and introduce someone.',
      minutes: 6,
      steps: [
        {
          kind: 'scene',
          title: 'First day at the language course',
          intro: 'Alex starts a German course and meets the teacher and Maria from Brazil.',
          lines: [
            {
              speaker: 'Frau Schulz',
              text: 'Guten Morgen! Ich bin Frau Schulz, Ihre Lehrerin. Wie heißen Sie?',
              meaning: 'Good morning! I am Frau Schulz, your teacher. What is your name?',
            },
            {
              speaker: 'Alex',
              text: 'Guten Morgen! Ich heiße Alex.',
              real: 'Morgen! Ich heiß Alex.',
              meaning: 'Good morning! My name is Alex.',
            },
            {
              speaker: 'Frau Schulz',
              text: 'Willkommen, Alex! Und das ist Maria.',
              meaning: 'Welcome, Alex! And this is Maria.',
            },
            {
              speaker: 'Maria',
              text: 'Hallo, ich bin Maria. Freut mich! Wie geht’s?',
              meaning: 'Hi, I am Maria. Nice to meet you! How are you?',
            },
            {
              speaker: 'Alex',
              text: 'Freut mich auch! Gut, danke.',
              meaning: 'Nice to meet you too! Good, thanks.',
            },
          ],
          note: 'The teacher says Sie to a new adult student. Students say du to each other straight away.',
        },
        {
          kind: 'rule',
          title: 'Giving a name',
          body: 'Ich bin … gives your name. Das ist … introduces someone. Change only the name.',
          table: [
            ['Ich bin Alex.', 'I am Alex.'],
            ['Das ist Frau Schulz.', 'This is Ms Schulz.'],
          ],
        },
        {
          kind: 'choose',
          prompt: 'Complete: Ich ___ Alex.',
          options: ['bin', 'ist', 'bist'],
          answer: 0,
          explanation: 'ich bin: I am.',
        },
        {
          kind: 'type',
          prompt: 'Maria is introducing herself. Complete “Ich ___ Maria.” (“I am Maria.”)',
          accepted: ['bin'],
          hint: 'Use just the missing verb.',
          explanation: 'Now try it with your own name.',
        },
        {
          kind: 'rule',
          title: 'Asking and giving a name',
          body: 'Ich heiße … also gives your name. There are two ways to ask: one for friends, one for formal situations.',
          table: [
            ['Ich heiße Alex.', 'My name is Alex.'],
            ['Wie heißt du?', 'What is your name? (familiar)'],
            ['Wie heißen Sie?', 'What is your name? (formal)'],
          ],
        },
        {
          kind: 'teach',
          title: 'Names',
          items: [
            { target: 'Wie heißt du?', meaning: 'What’s your name? (du)' },
            { target: 'Wie heißen Sie?', meaning: 'What’s your name? (Sie)' },
            {
              target: 'Mein Name ist …',
              meaning: 'My name is …',
              note: 'A little formal: on the phone, at offices, in the exam.',
            },
            { target: 'Wer ist das?', meaning: 'Who is that?' },
            { target: 'Das ist Maria.', meaning: 'This is Maria.', note: 'To introduce someone.' },
            {
              target: 'Freut mich!',
              meaning: 'Nice to meet you!',
            },
          ],
        },
        {
          kind: 'build',
          prompt: 'Ask Maria: “What’s your name?”',
          answer: ['Wie', 'heißt', 'du?'],
          extra: ['heißen', 'bist'],
          explanation: 'du is right for another student.',
        },
        {
          kind: 'choose',
          prompt: 'You are at an office. Which question is right for the clerk, an older man?',
          options: ['Wie heißen Sie?', 'Wie heißt du?', 'Wer bist du?'],
          answer: 0,
          explanation: 'Sie is the polite you: Wie heißen Sie?',
        },
        {
          kind: 'rule',
          title: 'Asking about someone',
          body: 'Ask who someone is. In the answer, replace only the name. You may also hear Bist du Jonas? (Are you Jonas?)',
          table: [
            ['Wer ist das?', 'Who is that?'],
            ['Das ist Maria.', 'This is Maria.'],
          ],
        },
        {
          kind: 'build',
          prompt: 'Ask: “Who is that?”',
          answer: ['Wer', 'ist', 'das?'],
          extra: ['Wie', 'heißen'],
          explanation: 'The answer: Das ist … and a name.',
        },
        {
          kind: 'choose',
          prompt: 'Listen. What is the woman’s name?',
          audio: 'Guten Tag! Mein Name ist Becker, Anna Becker.',
          options: ['Anna Becker', 'Hanna Becker', 'Anna Decker'],
          answer: 0,
          explanation:
            'You heard “Mein Name ist Becker, Anna Becker.” People often say the family name first, then the full name.',
        },
        {
          kind: 'type',
          prompt: 'Introduce Maria to Jonas. Write “This is Maria.”',
          accepted: ['Das ist Maria.'],
          hint: 'Das + ist + Maria.',
          explanation: 'Das ist … introduces someone or something.',
        },
        {
          kind: 'speak',
          prompt:
            'Introduce yourself to Maria and ask her name. Use your own name instead of Alex.',
          lines: ['Hallo, ich bin Alex.', 'Wie heißt du?', 'Freut mich!'],
          tip: 'ei sounds like English “eye”, and ß is a sharp s: heiße is HIGH-suh, and heißt ends in st.',
          mission: {
            checks: ['Did you give your name?', 'Did you ask Maria her name?'],
            twist: 'Now meet Frau Schulz at an office. Greet her and ask her name using Sie.',
          },
        },
      ],
    },
    {
      id: 'de-a1-u1-du-sie',
      session: 'Real talk',
      title: 'du or Sie, and what to say when you do not understand',
      outcome: 'Pick du or Sie, and cope when you don’t understand.',
      minutes: 6,
      steps: [
        {
          kind: 'rule',
          title: 'du or Sie?',
          body: 'German has two words for “you”: du is friendly, Sie is polite. Not sure? Start with Sie. People will tell you when du is fine.',
          table: [
            ['du', 'friends, family, children, many workplaces'],
            ['Sie', 'adults you do not know: offices, shops, neighbours'],
            ['ihr', 'two or more people you call du'],
          ],
        },
        {
          kind: 'choose',
          prompt: 'Ask an unfamiliar police officer their name. Which question fits?',
          options: ['Wie heißen Sie?', 'Wie heißt du?', 'Wer bist du?'],
          answer: 0,
          explanation: 'Sie with a police officer, always. du is for friends and children.',
        },
        {
          kind: 'choose',
          prompt: 'At a party, everyone uses the familiar form. How do you ask someone’s name?',
          options: ['Hi, wie heißt du?', 'Guten Tag, wie heißen Sie?', 'Wer sind Sie?'],
          answer: 0,
          explanation: 'Among friends it is du.',
        },
        {
          kind: 'scene',
          title: 'On the stairs',
          intro: 'Alex meets the neighbour, Frau Wagner.',
          lines: [
            {
              speaker: 'Frau Wagner',
              text: 'Guten Tag! Sie sind neu hier, oder?',
              meaning: 'Hello! You are new here, aren’t you?',
            },
            {
              speaker: 'Alex',
              text: 'Ja, guten Tag! Ich bin Alex.',
              meaning: 'Yes, hello! I am Alex.',
            },
            {
              speaker: 'Frau Wagner',
              text: 'Wagner. Freut mich.',
              meaning: 'Wagner. Nice to meet you.',
            },
            {
              speaker: 'Alex',
              text: 'Freut mich auch, Frau Wagner.',
              meaning: 'Nice to meet you too, Frau Wagner.',
            },
            {
              speaker: 'Frau Wagner',
              text: 'Na dann, schönen Tag noch!',
              meaning: 'Well then, have a nice day!',
            },
            { speaker: 'Alex', text: 'Danke, gleichfalls!', meaning: 'Thanks, you too!' },
          ],
          note: 'Frau Wagner gives only her family name. That is typical for older people, and on the phone.',
        },
        {
          kind: 'type',
          prompt:
            'Your neighbour introduced herself as Wagner. Write her title (Ms) and family name.',
          accepted: ['Frau Wagner'],
          hint: 'Frau + her family name.',
          explanation: 'Use Frau or Herr with the family name: Frau Wagner.',
        },
        {
          kind: 'teach',
          title: 'When you do not understand',
          items: [
            {
              target: 'Wie bitte?',
              meaning: 'Sorry? / Pardon?',
              note: 'The polite way to ask someone to repeat.',
            },
            { target: 'Noch mal, bitte.', meaning: 'Once more, please.' },
            { target: 'Langsamer, bitte.', meaning: 'Slower, please.' },
            {
              target: 'Ich verstehe das nicht.',
              meaning: 'I don’t understand.',
              note: 'In everyday speech often: Versteh ich nicht.',
            },
            {
              target: 'Entschuldigung!',
              meaning: 'Excuse me! / Sorry!',
              note: 'To get attention or to apologise. Many people also just say Sorry!',
            },
          ],
        },
        {
          kind: 'teach',
          title: 'What friends say',
          items: [
            { target: 'Ach so!', meaning: 'Oh, I see!', note: 'When something becomes clear.' },
            {
              target: 'Genau.',
              meaning: 'Exactly. / Right.',
              note: 'One of the most frequent words in spoken German.',
            },
            { target: 'Nee.', meaning: 'Nope.', note: 'The everyday spoken form of nein.' },
          ],
        },
        {
          kind: 'match',
          prompt: 'Match what you hear with what it means.',
          pairs: [
            ['Wie bitte?', 'Sorry? (polite)'],
            ['Noch mal, bitte.', 'Once more, please.'],
            ['Ach so!', 'Oh, I see!'],
            ['Genau.', 'Exactly.'],
            ['Nee.', 'Nope.'],
          ],
        },
        {
          kind: 'scene',
          title: 'Too fast',
          intro: 'Jonas speaks fast. Alex asks him to slow down.',
          lines: [
            {
              speaker: 'Jonas',
              text: 'Na, alles klar? Willst du heute Abend mit in die Kneipe?',
              real: 'Na, alles klar? Willste heute Abend mit in die Kneipe?',
              meaning: 'Hey, all good? Do you want to come to the pub tonight?',
            },
            {
              speaker: 'Alex',
              text: 'Wie bitte? Langsamer, bitte.',
              meaning: 'Sorry? Slower, please.',
            },
            {
              speaker: 'Jonas',
              text: 'Ach so, Entschuldigung! Heute Abend. Kneipe. Kommst du mit?',
              real: 'Ach so, sorry! Heute Abend. Kneipe. Kommste mit?',
              meaning: 'Oh, sorry! Tonight. Pub. Are you coming?',
            },
            { speaker: 'Alex', text: 'Ach so! Ja, gern!', meaning: 'Oh, I see! Yes, I’d love to!' },
          ],
          note: 'Asking again is normal, and most people slow down straight away. In fast speech, willst du becomes willste.',
        },
        {
          kind: 'choose',
          prompt: 'Listen. What does the person want?',
          audio: 'Entschuldigung, können Sie das bitte noch mal sagen?',
          options: ['You to say it again', 'To leave', 'To say thank you'],
          answer: 0,
          explanation:
            'You heard “Können Sie das bitte noch mal sagen?”: could you say that again, please?',
        },
        {
          kind: 'build',
          prompt: 'Say: “I don’t understand that.”',
          answer: ['Ich', 'verstehe', 'das', 'nicht.'],
          extra: ['bin'],
          also: ['Das verstehe ich nicht.'],
          explanation: 'nicht goes at the end here. Das verstehe ich nicht is right too.',
        },
        {
          kind: 'type',
          prompt: 'Ask someone politely to repeat. Write the two-word phrase for “Sorry?”.',
          accepted: ['Wie bitte?'],
          hint: 'wie + bitte',
          explanation: 'Wie bitte? is polite with everyone. Hä? is only for friends.',
        },
        {
          kind: 'speak',
          prompt: 'Someone speaks too fast. Ask them to slow down, then show you understood.',
          lines: ['Wie bitte?', 'Noch mal, bitte. Langsamer, bitte.', 'Ach so! Danke.'],
          tip: 'The ch in ach comes from the back of the throat, like a soft hiss. It is never a k.',
          mission: {
            checks: [
              'Did you ask for repetition or slower speech?',
              'Did you show when you understood?',
            ],
            twist:
              'You are speaking to an unfamiliar person at an office. Ask politely for repetition, then thank them.',
          },
        },
      ],
    },
    {
      id: 'de-a1-u1-exam',
      session: 'Exam task',
      title: 'Goethe A1 practice: names and forms',
      outcome: 'Exam practice: names you hear, a simple form, your introduction.',
      minutes: 5,
      steps: [
        {
          kind: 'rule',
          title: 'The exam: Hören Teil 1',
          body: 'You hear six short conversations, each twice, and choose a, b or c. Read the question first, then listen for that one detail.',
        },
        {
          kind: 'choose',
          prompt: 'Hören Teil 1. Wie heißt die Frau?',
          audio:
            'Guten Tag. Wie ist Ihr Name, bitte? Schmidt, Laura Schmidt. Danke, Frau Schmidt. Nehmen Sie bitte Platz.',
          options: ['Laura Schmidt', 'Laura Schmitz', 'Lara Schmidt'],
          answer: 0,
          explanation:
            'She says “Schmidt, Laura Schmidt”: the family name, then the full name. Nehmen Sie bitte Platz means please take a seat.',
        },
        {
          kind: 'teach',
          title: 'Words on forms',
          items: [
            { target: 'der Vorname', meaning: 'first name' },
            {
              target: 'der Familienname',
              meaning: 'family name',
            },
            {
              target: 'der Nachname',
              meaning: 'family name',
              note: 'Another common word for Familienname on forms.',
            },
            { target: 'Herr', meaning: 'Mr' },
            {
              target: 'Frau',
              meaning: 'Ms',
              note: 'Frau is used for every adult woman, married or not.',
            },
            { target: 'das Formular', meaning: 'form' },
          ],
        },
        {
          kind: 'choose',
          prompt: 'Look at the form. Which label means first name?',
          context: 'Anmeldung Deutschkurs\nFrau\nFamilienname: Schmidt\nVorname: Laura',
          options: ['Vorname', 'Familienname', 'Frau'],
          answer: 0,
          explanation:
            'Vorname means first name. Familienname means family name, and Frau is the title Ms.',
        },
        {
          kind: 'type',
          prompt: 'Fill in the form. Vorname: ___',
          context: 'Karim sagt: “Ich heiße Karim Haddad.”',
          accepted: ['Karim'],
          hint: 'Vorname is the first name.',
          explanation: 'Vorname: Karim. Familienname: Haddad.',
        },
        {
          kind: 'rule',
          title: 'The exam: Sprechen Teil 1',
          body: 'The task sheet lists what to say: name, age, country, home, languages, job and hobby. Then you spell a word and give a number. Today: your name.',
          examples: ['Mein Name ist Alex.', 'Ich heiße Alex.'],
        },
        {
          kind: 'build',
          prompt: 'Start the exam introduction: “My name is Alex.”',
          answer: ['Mein', 'Name', 'ist', 'Alex.'],
          extra: ['heiße'],
          also: ['Alex ist mein Name.'],
          explanation:
            'Mein Name ist … is a clear start for the exam. Ich heiße … is just as good.',
        },
        {
          kind: 'choose',
          prompt:
            'The examiner says: “Buchstabieren Sie bitte Ihren Namen.” Buchstaben are letters. What do you do?',
          options: ['Spell your name', 'Say your name slowly', 'Write your name'],
          answer: 0,
          explanation: 'Buchstabieren means to spell. You learn the German alphabet in Scene 3.',
        },
        {
          kind: 'match',
          prompt: 'Scene 1 review: match the pairs.',
          pairs: [
            ['Guten Abend!', 'Good evening!'],
            ['Freut mich!', 'Nice to meet you!'],
            ['Wie bitte?', 'Sorry? (polite)'],
            ['Wie heißen Sie?', 'What’s your name? (Sie)'],
            ['Bis später!', 'See you later!'],
          ],
        },
        {
          kind: 'speak',
          prompt: 'Greet the examiner and say your name. Then ask someone’s name politely.',
          lines: ['Guten Tag!', 'Mein Name ist Alex.', 'Und wie heißen Sie?'],
          mission: {
            checks: ['Did you greet the examiner?', 'Did you give your own or an invented name?'],
            twist:
              'Now you are at a course reception. Greet them, give your name, and ask them to repeat when they speak too fast.',
          },
        },
      ],
    },
  ],
);

/** The course in order: a checkpoint after every five units, and a practice exam at the end. */
export const germanA1Units = [
  ...unit1,
  ...germanA1Units2to5,
  ...germanA1Checkpoint1,
  ...germanA1Units6to10,
  ...germanA1Checkpoint2,
  ...germanA1Units11to15,
  ...germanA1Checkpoint3,
  ...germanA1Units16to19,
  ...germanA1Unit21,
  ...germanA1Checkpoint4,
  ...germanA1Units22to23,
  ...germanA1Units24to26,
  ...germanA1Unit27,
  ...germanA1Unit20,
  ...germanA1PracticeExam,
];
