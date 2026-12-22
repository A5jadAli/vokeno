import { describe, expect, it } from '@jest/globals';

import { getTrackLessons, type StepLesson } from '@/features/foundations/catalog';
import { freshFoundationEntry, type FoundationProgress } from '@/features/foundations/progress';
import { finalStep, isGradedStep } from '@/features/foundations/types';
import { dayNumber } from '@/features/review/schedule';
import { REVIEW_SENTENCES, reviewSentences } from '@/features/review/sentences';

const lessons = getTrackLessons('DE').filter(
  (lesson): lesson is StepLesson => lesson.format === 'steps' && !lesson.unit.checkpoint,
);
const at = '2026-10-01T10:00:00.000Z';
const today = dayNumber(Date.parse(at));
const done = (count: number, firstTry: (lesson: StepLesson) => boolean[] = () => []) =>
  Object.fromEntries(
    lessons.slice(0, count).map((lesson) => [
      lesson.id,
      {
        ...freshFoundationEntry(),
        step: finalStep(lesson),
        firstTry: firstTry(lesson),
        attempts: [{ at, correctFirstTry: 5, spoken: true }],
      },
    ]),
  ) as FoundationProgress;

describe('sentences at the end of a review', () => {
  it('come from different lessons finished on an earlier day', () => {
    expect(reviewSentences({}, 'DE', today)).toEqual([]);
    expect(reviewSentences(done(8), 'DE', today)).toEqual([]);
    const sentences = reviewSentences(done(8), 'DE', today + 1);
    expect(sentences).toHaveLength(REVIEW_SENTENCES);
    expect(new Set(sentences.map((item) => item.lesson.id)).size).toBe(REVIEW_SENTENCES);
    for (const { step } of sentences) {
      expect(['build', 'type']).toContain(step.kind);
      expect(step).not.toHaveProperty('context');
      expect(step).not.toHaveProperty('audio');
    }
  });

  it('bring back what went wrong first', () => {
    const missed = lessons[2];
    const graded = missed.steps.filter(isGradedStep);
    const index = graded.findIndex((step) => step.kind === 'build');
    const progress = done(8, (lesson) =>
      lesson.id === missed.id ? graded.map((_, position) => position !== index) : [],
    );
    for (const day of [1, 2, 9])
      expect(reviewSentences(progress, 'DE', today + day)[0].step).toBe(graded[index]);
  });

  it('change from day to day, and stay out of the other languages', () => {
    const keys = [1, 2, 3, 4].map((day) =>
      reviewSentences(done(20), 'DE', today + day)
        .map((item) => item.key)
        .join(),
    );
    expect(new Set(keys).size).toBeGreaterThan(1);
    expect(reviewSentences(done(20), 'EN', today + 1)).toEqual([]);
  });
});
