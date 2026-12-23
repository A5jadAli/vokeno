import { englishLessons } from './english-lessons';
import { englishA1Units } from './english-a1-units';
import { germanA1Lessons } from './german-a1';
import { germanA2Lessons } from './german-a2';
import { germanB1Lessons } from './german-b1';
import { spanishA1Lessons } from './spanish-a1';
import { spanishA2Lessons } from './spanish-a2';
import { spanishA1Units } from './spanish-a1-units';
import { germanA1Units } from './german-a1-units';
import { japaneseA1Units } from './japanese-a1-units';
import { gradeJapanese, japaneseVariant, soundsOf } from '@/features/japanese/text';
import type { ClassicLesson, FoundationLesson, LessonLevel, LessonTrack } from './types';

export type {
  ClassicLesson,
  FoundationLesson,
  LessonCheck,
  LessonLevel,
  LessonStep,
  LessonTrack,
  StepLesson,
} from './types';

// Original guided lessons. German runs from first words to selected B1 tasks; English covers
// modern everyday communication and optional IELTS skills. Neither is a certified course.
// German A1 is being rebuilt as full units (docs/german-curriculum-blueprint.md); they come
// first, and the starter lessons they replace are retired.
export const germanLessons = [
  ...germanA1Units,
  ...germanA1Lessons,
  ...germanA2Lessons,
  ...germanB1Lessons,
];
export const foundationLessons: FoundationLesson[] = [
  ...germanLessons,
  ...englishA1Units,
  ...englishLessons,
  ...spanishA1Units,
  ...spanishA1Lessons,
  ...spanishA2Lessons,
  ...japaneseA1Units,
];

export const levelOrder: LessonLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

/**
 * The learning path: every lesson of a language, without retired ones, level by level (the
 * catalog order within a level), so "what next" follows the same order as the course.
 */
export function getTrackLessons(track: LessonTrack) {
  return foundationLessons
    .filter((lesson) => lesson.track === track && !lesson.retired)
    .map((lesson, index) => ({ lesson, index }))
    .sort(
      (a, b) =>
        levelOrder.indexOf(a.lesson.level) - levelOrder.indexOf(b.lesson.level) ||
        a.index - b.index,
    )
    .map(({ lesson }) => lesson);
}

/** Every lesson of a language, retired ones included: for review cards and history. */
export function allTrackLessons(track: LessonTrack) {
  return foundationLessons.filter((lesson) => lesson.track === track);
}

export const classicLessons = foundationLessons.filter(
  (lesson): lesson is ClassicLesson => lesson.format === 'classic',
);

/** Anything graded like a written phrase: a classic lesson, or a typing step. */
type WritingTarget = { track: LessonTrack; writing: { accepted: readonly string[] } };

/**
 * Lower-cases and strips punctuation (including Spanish ¿ ¡) so only the words are compared.
 * Accents are kept; `ignoreAccents` also drops Spanish acute accents and the diaeresis in ü
 * (as in pingüino) but never ñ, and never German umlauts, which change meaning.
 */
export function normaliseFoundationAnswer(value: string, { ignoreAccents = false } = {}) {
  let text = value.normalize('NFC').trim().toLocaleLowerCase();
  if (ignoreAccents) {
    text = text
      .normalize('NFD')
      .replace(/([aeiou])\u0301/g, '$1')
      .replace(/([u])\u0308(?=[ei])/g, '$1')
      .normalize('NFC');
  }
  return text
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/['’‘`]/g, '')
    .replace(/[.,!?¿¡;:„“”"«»–—。、！？-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export type WritingGrade =
  | { status: 'correct' }
  /** Right words, missing or wrong accents. Accepted, with the accented form to notice. */
  | { status: 'accents'; expected: string }
  /** Right Japanese words with a long vowel typed short. Accepted, and shown. */
  | { status: 'long-vowels'; expected: string }
  | { status: 'close' }
  | { status: 'wrong' };

export function gradeFoundationWriting(lesson: WritingTarget, value: string): WritingGrade {
  if (lesson.track === 'JA') {
    const graded = lesson.writing.accepted.map((item) => ({
      item,
      grade: gradeJapanese(item, value),
    }));
    if (graded.some(({ grade }) => grade === 'correct')) return { status: 'correct' };
    const long = graded.find(({ grade }) => grade === 'long-vowels');
    if (long) return { status: 'long-vowels', expected: long.item };
    if (japaneseVariant(lesson.writing.accepted, value)) return { status: 'correct' };
    return isNearMiss(lesson, value) ? { status: 'close' } : { status: 'wrong' };
  }
  const answer = normaliseFoundationAnswer(value);
  if (!answer) return { status: 'wrong' };
  if (lesson.writing.accepted.some((item) => normaliseFoundationAnswer(item) === answer))
    return { status: 'correct' };
  if (lesson.track === 'ES') {
    const loose = normaliseFoundationAnswer(value, { ignoreAccents: true });
    // Show the fully punctuated form (¿Cuánto cuesta?) when the lesson accepts several.
    const match = lesson.writing.accepted
      .filter((item) => normaliseFoundationAnswer(item, { ignoreAccents: true }) === loose)
      .sort((a, b) => Number(/[¿¡]/.test(b)) - Number(/[¿¡]/.test(a)))[0];
    if (match) return { status: 'accents', expected: match };
  }
  return isNearMiss(lesson, value) ? { status: 'close' } : { status: 'wrong' };
}

export function checkFoundationWriting(lesson: WritingTarget, value: string) {
  const grade = gradeFoundationWriting(lesson, value).status;
  return grade === 'correct' || grade === 'accents' || grade === 'long-vowels';
}

/** True when an answer is not accepted but is within two letters of an accepted one. */
export function isNearMiss(lesson: WritingTarget, value: string) {
  if (lesson.track === 'JA') {
    const said = soundsOf(value);
    return (
      said.length >= 5 &&
      lesson.writing.accepted.some((item) => editDistance(soundsOf(item), said, 2) <= 2)
    );
  }
  // Spanish accents are graded separately, so they should not count as typos here.
  const options = { ignoreAccents: lesson.track === 'ES' };
  const answer = normaliseFoundationAnswer(value, options);
  if (answer.length < 4) return false;
  if (lesson.writing.accepted.some((item) => normaliseFoundationAnswer(item, options) === answer))
    return false;
  return lesson.writing.accepted.some(
    (item) => editDistance(normaliseFoundationAnswer(item, options), answer, 2) <= 2,
  );
}

function editDistance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++)
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    previous = current;
  }
  return previous[b.length];
}

/** A stable shuffled display order, so the correct option is not predictable by position. */
export function optionOrder(seed: string, count: number) {
  let state = 0;
  for (const char of seed) state = (Math.imul(state, 31) + char.charCodeAt(0)) >>> 0;
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
