import { isLevelOpen } from '@/features/launch/open';
import type { StartingAbility, StudyGoal } from './store';
import type { LanguageTrack } from '@/features/language/config';
export function learningRecommendation(
  track: LanguageTrack,
  ability: StartingAbility = 'new',
  goal: StudyGoal = 'everyday',
) {
  if (track === 'ES') {
    if (ability === 'new')
      return {
        title: 'Your first useful Spanish exchange',
        why: 'Greet someone, ask politely and leave with a complete exchange.',
        href: '/foundation/es-a1-u1-words',
      };
    if (ability === 'basics')
      return {
        title: 'Scene 6: At a café',
        why: 'Put familiar words to work in a real service conversation.',
        href: '/foundation/es-a1-u6-words',
      };
    return goal === 'work-study'
      ? {
          title: 'Make and change an appointment',
          why: 'Start at A2: arrange times and handle changes, as you would at work.',
          href: '/foundation/es-appointment',
        }
      : {
          title: 'What did you do at the weekend?',
          why: 'Start at A2: talk about the past and keep a real conversation going.',
          href: '/foundation/es-weekend',
        };
  }
  if (track === 'JA')
    return {
      title: 'Scene 1: Hajimemashite',
      why: 'No alphabet first: you say your name at a Tokyo front door in five minutes, and learn to read on the way.',
      href: '/foundation/ja-a1-u1-door',
    };
  if (track === 'DE') {
    if (ability === 'new')
      return {
        title: 'Scene 1: Hallo!',
        why: 'Short sessions with real scenes, the words people use, and clear English explanations.',
        href: '/foundation/de-a1-u1-hallo',
      };
    if (ability === 'basics')
      return goal === 'work-study'
        ? {
            title: 'Scene 8: Mein Tag',
            why: 'Scene 8: times, your working day and answering an invitation, all at A1.',
            href: '/foundation/de-a1-u8-time',
          }
        : {
            title: 'Order and pay in a café',
            why: 'Scene 5: order, change your mind and pay the way people do in Germany.',
            href: '/foundation/de-a1-u5-order',
          };
    if (!isLevelOpen('DE', 'A2'))
      return {
        title: 'The A1 practice exam',
        why: 'See if A1 is already yours. What you miss points to the scenes to play. A2 is coming soon.',
        href: '/foundation/de-a1-cp5-listening-reading',
      };
    return goal === 'work-study'
      ? {
          title: 'Arrange an appointment',
          why: 'Start at A2: polite requests and times for work or study.',
          href: '/foundation/appointments',
        }
      : {
          title: 'What did you do at the weekend?',
          why: 'Start at A2: talk about the past and keep a conversation going.',
          href: '/foundation/weekend-smalltalk',
        };
  }
  // The course needs basic English. Someone new to it gets the three warm-up units; the setup
  // screen says why.
  if (ability === 'new')
    return {
      title: 'Warm-up: Hello, I’m Alex',
      why: 'Three short warm-up units check your basics, starting with a name, a question and asking someone to repeat.',
      href: '/foundation/en-a1-u1-meet',
    };
  // Work and exam goals do not skip the A2 lessons that someone with the basics still needs.
  if (ability === 'basics')
    return {
      title: 'English sounds that change meaning',
      why: 'Start at A2: the sounds and stress that decide whether people understand you.',
      href: '/foundation/en-sounds',
    };
  if (goal === 'ielts-academic' || goal === 'ielts-general')
    return {
      title: 'IELTS Listening: numbers, spelling and traps',
      why: 'The first IELTS lesson. Reading, Writing and Speaking follow in order.',
      href: '/foundation/en-ielts-listening',
    };
  if (goal === 'interviews')
    return {
      title: 'Buy time and fix misunderstandings',
      why: 'Practise clarifying a question before building longer interview answers. The full interview pathway is still being built.',
      href: '/foundation/en-repair',
    };
  return goal === 'work-study' || goal === 'meetings' || goal === 'presentations'
    ? {
        title: 'Messages at work: email, Slack and Teams',
        why: 'Start with clear workplace requests and updates. Dedicated meeting and presentation missions are still being built.',
        href: '/foundation/en-workplace',
      }
    : {
        title: 'Ask and suggest politely',
        why: 'Start at B1: sound natural and polite, not just correct.',
        href: '/foundation/en-softening',
      };
}
