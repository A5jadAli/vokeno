import { describe, expect, it } from '@jest/globals';

import { allTrackLessons } from '@/features/foundations/catalog';
import { heardMessage, wrongChoiceMessage } from '@/features/foundations/wrong-answer';

const phrase = allTrackLessons('DE')
  .flatMap((lesson) => lesson.phrases)
  .find((item) => item.target !== item.meaning)!;

describe('wrong choice messages', () => {
  it('says what a taught phrase means, then how to try again', () => {
    const message = wrongChoiceMessage('DE', phrase.target, 'Pick another answer.');
    expect(message.startsWith('“Hallo!” means “Hello! / Hi!”')).toBe(true);
    expect(message.endsWith('Pick another answer.')).toBe(true);
  });

  it('turns a picked meaning back into the phrase, without giving the answer', () => {
    expect(wrongChoiceMessage('DE', phrase.meaning, 'Pick another answer.')).toBe(
      '“Hello! / Hi!” would be “Hallo!” Pick another answer.',
    );
  });

  it('adds no second full stop after a meaning that already ends a sentence', () => {
    expect(wrongChoiceMessage('EN', 'Bye.', '')).toBe(
      '“Bye.” means “Goodbye.” Use it when you leave.',
    );
  });

  it('keeps the plain retry for anything the course does not teach', () => {
    expect(wrongChoiceMessage('DE', 'Something else entirely', 'Pick another answer.')).toBe(
      'Pick another answer.',
    );
  });
});

describe('after a listening question', () => {
  const audio = 'Warte bitte hier. Ich bin in einer Stunde zurück!';
  it('shows the whole line, and an explanation only when it adds something', () => {
    expect(heardMessage(audio, '“Ich bin in einer Stunde zurück.”')).toBe(`You heard “${audio}”`);
    expect(heardMessage(audio, 'You heard “in einer Stunde”: in an hour.')).toBe(
      `You heard “${audio}”\n“in einer Stunde”: in an hour.`,
    );
    expect(heardMessage('Raum neun', 'You heard “Raum neun”: room nine.')).toBe(
      'You heard “Raum neun”: room nine.',
    );
  });
});
