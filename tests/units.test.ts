import { describe, expect, it } from '@jest/globals';

import {
  checkFoundationWriting,
  foundationLessons,
  getTrackLessons,
  normaliseFoundationAnswer,
  type StepLesson,
} from '@/features/foundations/catalog';
import { learningRecommendation } from '@/features/coaching/recommendation';
import { germanA1Units } from '@/features/foundations/german-a1-units';
import { listeningScenarios } from '@/features/listening/scenarios';
import { nextLesson } from '@/features/foundations/next';
import { freshFoundationEntry, parseFoundationProgress } from '@/features/foundations/progress';
import {
  finalStep,
  gradedCount,
  isGradedStep,
  MAX_LESSON_STEPS,
} from '@/features/foundations/types';
import { buildReviewSession, dueCards, seedCards } from '@/features/review/schedule';

const sessions: StepLesson[] = germanA1Units.filter((lesson) => !lesson.unit.checkpoint);
const checkpoints: StepLesson[] = germanA1Units.filter((lesson) => lesson.unit.checkpoint);
const words = (text: string) => normaliseFoundationAnswer(text).split(' ').sort().join(' ');

describe('German A1 units: structure', () => {
  it('has twenty-six units, with four to six sessions each, in path order', () => {
    const units = [...new Set(sessions.map((session) => session.unit.number))];
    expect(units).toEqual(Array.from({ length: 27 }, (_, index) => index + 1));
    for (const number of units)
      expect([4, 5, 6]).toContain(
        sessions.filter((session) => session.unit.number === number).length,
      );
    const path = getTrackLessons('DE');
    expect(path.slice(0, germanA1Units.length).map((lesson) => lesson.id)).toEqual(
      germanA1Units.map((session) => session.id),
    );
    expect(new Set(foundationLessons.map((lesson) => lesson.id)).size).toBe(
      foundationLessons.length,
    );
  });

  it('keeps every session short, varied and marked', () => {
    for (const session of sessions) {
      const kinds = new Set(session.steps.map((step) => step.kind));
      expect([session.id, session.steps.length >= 9]).toEqual([session.id, true]);
      expect(session.steps.length).toBeLessThanOrEqual(MAX_LESSON_STEPS);
      expect([session.id, gradedCount(session) >= 5]).toEqual([session.id, true]);
      expect([session.id, kinds.size >= 5]).toEqual([session.id, true]);
      expect(session.minutes).toBeGreaterThanOrEqual(4);
      expect(session.minutes).toBeLessThanOrEqual(8);
      // Never the same exercise three times in a row.
      session.steps.forEach((step, index) => {
        const run = session.steps.slice(index, index + 3).map((item) => item.kind);
        expect([session.id, index, run.length === 3 && new Set(run).size === 1]).toEqual([
          session.id,
          index,
          false,
        ]);
      });
      expect(session.steps.at(-1)?.kind).toMatch(/speak|match/);
    }
  });

  it('teaches each word once, so every review card is unique', () => {
    const targets = sessions.flatMap((session) => session.phrases.map((phrase) => phrase.target));
    expect(targets.filter((target, index) => targets.indexOf(target) !== index)).toEqual([]);
    for (const session of sessions)
      expect([session.id, session.phrases.length >= 2]).toEqual([session.id, true]);
  });
});

describe('German A1 checkpoints', () => {
  const at = new Map(germanA1Units.map((lesson, index) => [lesson.id, index]));

  it('comes after every five units, with the practice exam at the end', () => {
    const before = checkpoints.map((checkpoint) => {
      const units = germanA1Units.slice(0, at.get(checkpoint.id)).filter((l) => !l.unit.checkpoint);
      return [checkpoint.id, new Set(units.map((lesson) => lesson.unit.number)).size];
    });
    expect(before).toEqual([
      ['de-a1-cp1', 5],
      ['de-a1-cp2', 10],
      ['de-a1-cp3', 15],
      ['de-a1-cp4', 20],
      ['de-a1-cp5-listening-reading', 27],
      ['de-a1-cp5-writing-speaking', 27],
    ]);
  });

  for (const checkpoint of checkpoints)
    it(`${checkpoint.id} has two versions, teaches nothing and points back`, () => {
      expect(checkpoint.phrases).toEqual([]);
      const kinds = (steps: StepLesson['steps']) => steps.map((step) => step.kind);
      expect(kinds(checkpoint.retakeSteps!)).toEqual(kinds(checkpoint.steps));
      for (const steps of [checkpoint.steps, checkpoint.retakeSteps!]) {
        expect(steps.length).toBeLessThanOrEqual(MAX_LESSON_STEPS);
        for (const step of steps.filter(isGradedStep)) {
          expect([step.prompt, Boolean(step.skill)]).toEqual([step.prompt, true]);
          const revisit = at.get(step.revisit ?? '');
          expect([step.revisit, revisit !== undefined && revisit < at.get(checkpoint.id)!]).toEqual(
            [step.revisit, true],
          );
        }
      }
    });
});

describe('German A1 units: nothing repeats', () => {
  const key = (text: string) =>
    normaliseFoundationAnswer(text)
      .replace(/[^\p{L}\p{N} ]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();

  it('teaches each phrase in only one active German lesson', () => {
    // Older A2/B1 lessons that overlap with the units; remove these when A2 is rebuilt.
    const known = new Set(['zusammen oder getrennt', 'stimmt so', 'genau']);
    const taughtIn = new Map<string, string>();
    const twice: string[] = [];
    for (const lesson of getTrackLessons('DE'))
      for (const phrase of lesson.phrases) {
        const text = key(phrase.target);
        const first = taughtIn.get(text);
        if (first && first !== lesson.id && !known.has(text))
          twice.push(`${phrase.target}: ${first} and ${lesson.id}`);
        taughtIn.set(text, first ?? lesson.id);
      }
    expect(twice).toEqual([]);
  });

  it('never reuses a sentence learners hear or build in another session or listening lesson', () => {
    const usedIn = new Map<string, Set<string>>();
    const use = (text: string, where: string) => {
      const sentence = key(text);
      if (sentence.split(' ').length < 4) return;
      usedIn.set(sentence, (usedIn.get(sentence) ?? new Set()).add(where));
    };
    for (const session of sessions)
      for (const step of session.steps) {
        if (step.kind === 'scene')
          for (const line of step.lines) {
            use(line.text, session.id);
            if (line.real) use(line.real, session.id);
          }
        if (step.kind === 'choose' && step.audio) use(step.audio, session.id);
        if (step.kind === 'build') use(step.answer.join(' '), session.id);
        if (step.kind === 'type') use(step.accepted[0], session.id);
      }
    for (const scenario of listeningScenarios.filter((item) => item.track === 'DE'))
      for (const line of scenario.lines) use(line.text, scenario.id);
    const reused = [...usedIn].filter(([, places]) => places.size > 1);
    expect(reused.map(([sentence, places]) => `${sentence}: ${[...places].join(', ')}`)).toEqual(
      [],
    );
  });
});

describe('German A1 units: every exercise works', () => {
  it('keeps every explanation card short enough to read at a glance', () => {
    const long = foundationLessons
      .filter((lesson): lesson is StepLesson => lesson.format === 'steps')
      .filter((lesson) => lesson.id.startsWith('de-a1-'))
      .flatMap((lesson) => lesson.steps)
      .flatMap((step) =>
        step.kind === 'rule' && step.body.split(/\s+/).length > 50 ? [step.title] : [],
      );
    expect(long).toEqual([]);
  });

  for (const session of germanA1Units)
    it(`${session.id}`, () => {
      for (const step of [...session.steps, ...(session.retakeSteps ?? [])]) {
        if (step.kind === 'choose') {
          expect(step.options.length).toBeGreaterThanOrEqual(2);
          expect(step.options.length).toBeLessThanOrEqual(3);
          expect(new Set(step.options).size).toBe(step.options.length);
          expect(step.options[step.answer]).toBeTruthy();
          expect(step.explanation.trim()).toBeTruthy();
        }
        if (step.kind === 'build') {
          expect(step.answer.length).toBeGreaterThanOrEqual(3);
          const answerWords = step.answer.map((word) => normaliseFoundationAnswer(word));
          for (const extra of step.extra ?? [])
            expect([extra, answerWords.includes(normaliseFoundationAnswer(extra))]).toEqual([
              extra,
              false,
            ]);
          // Other accepted orders must use exactly the same tiles.
          for (const other of step.also ?? [])
            expect(words(other)).toBe(words(step.answer.join(' ')));
        }
        if (step.kind === 'type') {
          const target = { track: session.track, writing: { accepted: step.accepted } };
          for (const answer of step.accepted)
            expect(checkFoundationWriting(target, answer)).toBe(true);
          expect(checkFoundationWriting(target, 'etwas ganz anderes')).toBe(false);
          expect(step.hint.trim()).toBeTruthy();
        }
        if (step.kind === 'match') {
          expect(step.pairs.length).toBeGreaterThanOrEqual(3);
          expect(step.pairs.length).toBeLessThanOrEqual(6);
          expect(new Set(step.pairs.map(([left]) => left)).size).toBe(step.pairs.length);
          expect(new Set(step.pairs.map(([, right]) => right)).size).toBe(step.pairs.length);
        }
        if (step.kind === 'scene') {
          expect(step.lines.length).toBeGreaterThanOrEqual(4);
          for (const line of step.lines) {
            expect(line.meaning.trim()).toBeTruthy();
            if (line.real) expect(line.real).not.toBe(line.text);
            if (line.realMeaning) expect(line.real).toBeTruthy();
          }
        }
        if (step.kind === 'teach') {
          expect(step.items.length).toBeGreaterThanOrEqual(2);
          expect(step.items.length).toBeLessThanOrEqual(6);
        }
      }
    });
});

describe('German A1 units: language and audio', () => {
  const spoken = sessions.flatMap((session) =>
    session.steps.flatMap((step) => {
      if (step.kind === 'choose') return step.audio ? [step.audio] : [];
      if (step.kind === 'speak') return step.lines;
      if (step.kind === 'scene') return step.lines.flatMap((line) => [line.text, line.real ?? '']);
      if (step.kind === 'teach') return step.items.map((item) => item.target);
      return [];
    }),
  );

  it('never asks the voice to read digits or symbols in a listening task', () => {
    for (const session of sessions)
      for (const step of session.steps)
        if (step.kind === 'choose' && step.audio)
          expect([step.audio, /[\d@€$]/.test(step.audio)]).toEqual([step.audio, false]);
  });

  it('writes German with ß and umlauts, not keyboard substitutes', () => {
    const substitutes =
      /\b(heisse|heisst|gruesse|grues|schoen|oesterreich|aegypten|tuerkei|strasse|fuenf|zwoelf|tschuess)\b/i;
    expect(spoken.filter((text) => substitutes.test(text))).toEqual([]);
  });

  it('keeps model lines free of placeholders the voice would read badly', () => {
    expect(spoken.filter((text) => /…|\.\.\.|___/.test(text) && !text.endsWith('…'))).toEqual([]);
    for (const session of sessions)
      for (const step of session.steps)
        if (step.kind === 'speak')
          expect(step.lines.some((line) => line.includes('…'))).toBe(false);
  });
});

describe('German A1 units: progress and review', () => {
  const session = sessions[0];

  it('accepts a finished session and rejects a step past the end', () => {
    const at = '2026-10-08T10:00:00.000Z';
    const done = {
      ...freshFoundationEntry(),
      step: finalStep(session),
      answers: [1],
      firstTry: Array.from({ length: gradedCount(session) }, () => true),
      attempts: [{ at, correctFirstTry: gradedCount(session), spoken: true }],
    };
    const parsed = parseFoundationProgress({
      [session.id]: done,
      [sessions[1].id]: { ...done, step: finalStep(sessions[1]) + 1 },
    });
    expect(Object.keys(parsed)).toEqual([session.id]);
    expect(parsed[session.id].attempts).toHaveLength(1);
  });

  it('sends a learner to the session in progress, then to the next unstarted one', () => {
    const progress = { [session.id]: { ...freshFoundationEntry(), step: 3 } };
    expect(nextLesson(progress, 'DE').id).toBe(session.id);
    const finished = {
      [session.id]: {
        ...freshFoundationEntry(),
        step: finalStep(session),
        attempts: [{ at: new Date().toISOString(), correctFirstTry: 5, spoken: true }],
      },
    };
    expect(nextLesson(finished, 'DE').id).toBe(sessions[1].id);
  });

  it('turns every taught word into a review card due the next day', () => {
    const today = 20_000;
    const seeded = seedCards(session, freshFoundationEntry(), today);
    expect(seeded.cards).toHaveLength(session.phrases.length);
    const progress = { [session.id]: { ...freshFoundationEntry(), ...seeded } };
    expect(dueCards(progress, 'DE', today)).toHaveLength(0);
    const review = buildReviewSession(progress, 'DE', today + 1);
    expect(review.length).toBeGreaterThan(0);
    expect(review.every((item) => item.lessonId === session.id)).toBe(true);
  });

  it('keeps review cards from retired starter lessons', () => {
    const retired = foundationLessons.find((lesson) => lesson.id === 'greetings')!;
    expect(retired.retired).toBe(true);
    const progress = {
      greetings: {
        ...freshFoundationEntry(),
        ...seedCards(retired, freshFoundationEntry(), 1),
      },
    };
    expect(dueCards(progress, 'DE', 5).length).toBe(retired.phrases.length);
  });

  it('never recommends a lesson that is missing or retired', () => {
    const path = new Set(foundationLessons.filter((lesson) => !lesson.retired).map((l) => l.id));
    for (const track of ['DE', 'EN', 'ES'] as const)
      for (const ability of ['new', 'basics', 'conversational'] as const)
        for (const goal of ['everyday', 'work-study', 'ielts-academic', 'ielts-general'] as const) {
          const { href } = learningRecommendation(track, ability, goal);
          const id = href.startsWith('/foundation/') ? href.slice('/foundation/'.length) : null;
          if (id) expect([href, path.has(id)]).toEqual([href, true]);
        }
    expect(learningRecommendation('DE', 'new').href).toBe('/foundation/de-a1-u1-hallo');
  });

  it('moves a starting point saved for a retired lesson to the unit that replaced it', () => {
    const retired = foundationLessons.filter((lesson) => lesson.track === 'DE' && lesson.retired);
    const path = new Set(getTrackLessons('DE').map((lesson) => lesson.id));
    for (const lesson of retired)
      expect([lesson.id, path.has(lesson.replacedBy ?? '')]).toEqual([lesson.id, true]);
    // Earlier versions saved the café lesson as the start for learners who knew some German.
    expect(nextLesson({}, 'DE', 'cafe').id).toBe('de-a1-u5-order');
    expect(nextLesson({}, 'DE', 'time-routine').id).toBe('de-a1-u8-time');
  });

  it('starts German beginners and learners who know some words inside A1', () => {
    for (const ability of ['new', 'basics'] as const)
      for (const goal of ['everyday', 'work-study'] as const) {
        const id = learningRecommendation('DE', ability, goal).href.split('/').at(-1);
        expect([ability, goal, foundationLessons.find((l) => l.id === id)?.level]).toEqual([
          ability,
          goal,
          'A1',
        ]);
      }
  });

  it('orders every language level by level, so Today and Course agree', () => {
    const rank = ['A1', 'A2', 'B1', 'B2'];
    for (const track of ['DE', 'EN', 'ES'] as const) {
      const levels = getTrackLessons(track).map((lesson) => rank.indexOf(lesson.level));
      expect([
        track,
        levels.every((level, index) => index === 0 || level >= levels[index - 1]),
      ]).toEqual([track, true]);
    }
  });

  it('starts more experienced learners later on the path, never earlier', () => {
    for (const track of ['DE', 'EN', 'ES'] as const) {
      const path = getTrackLessons(track).map((lesson) => lesson.id);
      for (const goal of ['everyday', 'work-study', 'ielts-academic', 'ielts-general'] as const) {
        const start = (['new', 'basics', 'conversational'] as const).map((ability) => {
          const id = learningRecommendation(track, ability, goal).href.split('/').at(-1) ?? '';
          expect([track, ability, goal, path.includes(id)]).toEqual([track, ability, goal, true]);
          return path.indexOf(id);
        });
        expect([track, goal, start[0] <= start[1] && start[1] <= start[2]]).toEqual([
          track,
          goal,
          true,
        ]);
      }
    }
  });

  it('counts only marked steps towards the score', () => {
    expect(gradedCount(session)).toBe(session.steps.filter(isGradedStep).length);
  });
});
