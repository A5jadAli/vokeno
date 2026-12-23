// Every line the app can speak, with who speaks it. The voice generator records exactly this
// list, screens prefetch their part of it, and a test checks that every entry has a clip.

import {
  foundationLessons,
  type FoundationLesson,
  type LessonStep,
} from '@/features/foundations/catalog';
import { languageTracks, type LanguageTrack } from '@/features/language/config';
import { listeningScenarios, type ListeningScenario } from '@/features/listening/scenarios';
import { placementItems } from '@/features/placement/items';
import { allStories, learnerVoice } from '@/features/story/catalog';
import type { Story } from '@/features/story/types';

import { levelCheckSentences, listeningWarmUpSample } from './spoken-texts';
import type { EnglishReference } from '../../../supabase/functions/_shared/english-reference';

export type SpokenLine = {
  track: LanguageTrack;
  text: string;
  speaker?: string;
  reference?: EnglishReference;
};

function collector() {
  const lines: SpokenLine[] = [];
  const add = (track: LanguageTrack, text: string | undefined, speaker?: string) => {
    if (text && text.trim()) lines.push({ track, text, speaker });
  };
  return { lines, add };
}

/** What one step of a unit lesson can say. */
export function stepLines(track: LanguageTrack, step: LessonStep): SpokenLine[] {
  const { lines, add } = collector();
  if (step.kind === 'scene')
    step.lines.forEach((line) => {
      add(track, line.text, line.speaker);
      add(track, line.real, line.speaker);
    });
  if (step.kind === 'teach') step.items.forEach((item) => add(track, item.target));
  if (step.kind === 'kana') step.items.forEach((item) => add(track, item.word));
  if (step.kind === 'choose' || step.kind === 'type' || step.kind === 'form')
    add(track, step.audio);
  if (step.kind === 'speak') step.lines.forEach((line) => add(track, line));
  if (step.kind === 'rule') step.examples?.forEach((example) => add(track, example));
  // A correct word-order answer is read back.
  if (step.kind === 'build') add(track, step.answer.join(' '));
  return lines;
}

/** Everything a lesson can say, in the order a learner meets it. */
export function lessonLines(lesson: FoundationLesson): SpokenLine[] {
  const { lines, add } = collector();
  const { track } = lesson;
  if (lesson.format === 'classic') {
    if (lesson.reading) add(track, lesson.reading.spoken ?? lesson.reading.target);
    lesson.phrases.forEach((phrase) => add(track, phrase.target));
    lesson.checks.forEach((check) => add(track, check.audio));
    return lines;
  }
  for (const step of [...lesson.steps, ...(lesson.retakeSteps ?? [])])
    lines.push(...stepLines(track, step));
  return lines;
}

export function scenarioLines(scenario: ListeningScenario): SpokenLine[] {
  return scenario.lines.map((line) => ({
    track: scenario.track,
    text: line.text,
    speaker: line.speaker,
  }));
}

/** Everyone's lines in an episode, and each reply as the learner would say it. */
export function storyLines(story: Story): SpokenLine[] {
  const { lines, add } = collector();
  for (const turn of story.turns) {
    turn.lines.forEach((line) => add(story.track, line.say, line.who));
    for (const reply of turn.replies) {
      add(story.track, reply.say, learnerVoice);
      reply.then.forEach((line) => add(story.track, line.say, line.who));
    }
  }
  return lines;
}

export function spokenLines(): SpokenLine[] {
  const { lines, add } = collector();
  for (const lesson of foundationLessons) lines.push(...lessonLines(lesson));
  for (const scenario of listeningScenarios) lines.push(...scenarioLines(scenario));
  for (const story of allStories) lines.push(...storyLines(story));
  for (const track of languageTracks) {
    placementItems[track].forEach((item) => add(track, item.audio));
    add(track, levelCheckSentences[track].sentence);
  }
  add('EN', listeningWarmUpSample);
  return lines.flatMap((line): SpokenLine[] =>
    line.track === 'EN' && !line.speaker ? [line, { ...line, reference: 'en-US' }] : [line],
  );
}
