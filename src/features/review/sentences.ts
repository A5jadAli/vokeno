// Grammar comes back too: after the due cards, a German or Japanese review ends with a few sentences to write
// or build again, from lessons finished on an earlier day. Missed ones come first.
import { getTrackLessons, type LessonTrack, type StepLesson } from '@/features/foundations/catalog';
import { isGradedStep, type LessonStep } from '@/features/foundations/types';
import type { FoundationProgress } from '@/features/foundations/progress';
import { dayNumber } from '@/features/review/schedule';

export type SentenceStep = Extract<LessonStep, { kind: 'build' | 'type' }>;
export type ReviewSentence = { key: string; lesson: StepLesson; step: SentenceStep };

export const REVIEW_SENTENCES = 3;

/** A stable shuffle that changes from day to day. */
function rank(text: string) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++)
    hash = Math.imul(hash ^ text.charCodeAt(index), 0x01000193) >>> 0;
  return hash;
}

export function reviewSentences(
  progress: FoundationProgress,
  track: LessonTrack,
  today = dayNumber(),
): ReviewSentence[] {
  if (track !== 'DE' && track !== 'JA') return [];
  const pool = getTrackLessons(track).flatMap((lesson) => {
    const entry = progress[lesson.id];
    const last = entry?.attempts.at(-1);
    if (lesson.format !== 'steps' || lesson.unit.checkpoint || !last) return [];
    if (dayNumber(Date.parse(last.at)) >= today) return [];
    return lesson.steps.filter(isGradedStep).flatMap((step, index) =>
      // Exercises about a text or a recording belong to their lesson; sentences stand alone.
      (step.kind === 'build' || step.kind === 'type') &&
      !('context' in step && step.context) &&
      !('audio' in step && step.audio)
        ? [
            {
              key: `${lesson.id}:${index}`,
              lesson,
              step,
              missed: entry.firstTry[index] === false,
              grammar: lesson.session === 'Grammar',
            },
          ]
        : [],
    );
  });
  const order = pool.sort((a, b) => rank(`${today}:${a.key}`) - rank(`${today}:${b.key}`));
  // Two that went wrong, then grammar, then anything: never two from the same lesson.
  const picked: typeof pool = [];
  const take = (items: typeof pool, limit: number) => {
    for (const item of items)
      if (picked.length < limit && !picked.some((other) => other.lesson.id === item.lesson.id))
        picked.push(item);
  };
  take(
    order.filter((item) => item.missed),
    2,
  );
  take(
    order.filter((item) => item.grammar),
    REVIEW_SENTENCES,
  );
  take(order, REVIEW_SENTENCES);
  return picked.map(({ key, lesson, step }) => ({ key, lesson, step }));
}
