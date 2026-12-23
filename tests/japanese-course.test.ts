import { describe, expect, it } from '@jest/globals';

import { gradeFoundationWriting } from '@/features/foundations/catalog';
import { japaneseA1Units } from '@/features/foundations/japanese-a1-units';
import type { LessonStep } from '@/features/foundations/types';
import { heardMessage } from '@/features/foundations/wrong-answer';
import { withVoiced } from '@/features/japanese/kana';
import {
  explain,
  explainStep,
  isJapanese,
  kanjiWords,
  romaji,
  written,
  type Reader,
} from '@/features/japanese/text';

const papers = japaneseA1Units.flatMap((lesson) => [
  { id: lesson.id, steps: lesson.steps },
  ...(lesson.retakeSteps ? [{ id: `${lesson.id} (retake)`, steps: lesson.retakeSteps }] : []),
]);

const texts = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : value && typeof value === 'object'
      ? Object.values(value).flatMap(texts)
      : [];

/** All text of a step; the character a card teaches stands alone and has its sound beside it. */
const stepTexts = (step: LessonStep) =>
  step.kind === 'kana'
    ? step.items.flatMap(({ hook, word, meaning }) => [hook, word, meaning])
    : texts(step);

const bare = (text: string) => text.replace(/\{[^|{}]*\|[^{}]*\}/g, '');

describe('the Japanese course', () => {
  it('takes every accepted answer in the letters the app shows, and as a Japanese keyboard writes it', () => {
    const refused = papers.flatMap(({ id, steps }) =>
      steps.flatMap((step) =>
        step.kind !== 'type' || step.answerKind
          ? []
          : step.accepted
              .flatMap((answer) => [romaji(answer), written(answer)])
              .filter(
                (typed) =>
                  gradeFoundationWriting(
                    { track: 'JA', writing: { accepted: step.accepted } },
                    typed,
                  ).status !== 'correct',
              )
              .map((typed) => `${id}: ${typed}`),
      ),
    );
    expect(refused).toEqual([]);
  });

  it('gives every kanji a reading, so a beginner is never stuck', () => {
    const missing = papers.flatMap(({ id, steps }) =>
      steps.flatMap((step) =>
        stepTexts(step)
          .filter((text) => /[\u4e00-\u9fff々]/.test(bare(text)))
          .map((text) => `${id}: ${text}`),
      ),
    );
    expect(missing).toEqual([]);
  });

  it('says what was heard once, without reading marks', () => {
    const beginner: Reader = { help: 'fade', known: new Set() };
    const wrong = papers.flatMap(({ steps }) =>
      steps.flatMap((source) => {
        if (source.kind !== 'choose' || !source.audio) return [];
        const step = explainStep(source, beginner);
        const message = explain(heardMessage(source.audio, step.explanation), beginner);
        return /[{|}]/.test(message) || message.split('You heard').length > 2 ? [message] : [];
      }),
    );
    expect(wrong).toEqual([]);
  });

  it('puts Japanese inside English text in 「 」, where the app adds the reading help', () => {
    const loose = papers.flatMap(({ id, steps }) =>
      steps.flatMap((step) =>
        stepTexts(step)
          .filter((text) => /[a-z]{2}/i.test(bare(text)) && isJapanese(text))
          .filter((text) => isJapanese(text.replace(/「[^」]*」/g, '')))
          .map((text) => `${id}: ${text}`),
      ),
    );
    expect(loose).toEqual([]);
  });

  it('asks a learner to read only what a card has taught', () => {
    const cards = new Set<string>();
    const words = new Set<string>();
    const early: string[] = [];
    let asked = 0;
    for (const { id, steps } of papers)
      for (const step of steps) {
        if (step.kind === 'kana')
          for (const item of step.items) {
            for (const character of item.kana) cards.add(character);
            for (const word of kanjiWords(item.word)) words.add(word);
          }
        if (step.kind !== 'type' || !step.context || !/you read|Type the sound/.test(step.prompt))
          continue;
        asked += 1;
        const known = withVoiced([...cards]);
        for (const word of kanjiWords(step.context))
          if (!words.has(word)) early.push(`${id}: ${word}`);
        for (const character of bare(step.context).match(/[ぁ-ゖァ-ヺ]/g) ?? [])
          if (!known.has(character)) early.push(`${id}: ${character} in ${step.context}`);
      }
    expect(early).toEqual([]);
    expect(asked).toBeGreaterThan(70);
  });
});
