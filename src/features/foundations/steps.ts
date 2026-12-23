// Short builders for unit steps, so a session reads like a lesson plan. They only name the
// fields; the shapes and rules live in types.ts.
import type { LessonStep, SceneLine } from './types';

type Of<K extends LessonStep['kind']> = Extract<LessonStep, { kind: K }>;
type Extra<K extends LessonStep['kind'], F extends keyof Of<K>> = Partial<Pick<Of<K>, F>>;

export const says = (
  speaker: string,
  text: string,
  meaning: string,
  spoken: Pick<SceneLine, 'real' | 'realMeaning'> = {},
): SceneLine => ({ speaker, text, meaning, ...spoken });

export const scene = (
  title: string,
  intro: string,
  lines: SceneLine[],
  note?: string,
): Of<'scene'> => ({ kind: 'scene', title, intro, lines, ...(note ? { note } : {}) });

export const teach = (
  title: string,
  ...items: [target: string, meaning: string, note?: string][]
): Of<'teach'> => ({
  kind: 'teach',
  title,
  items: items.map(([target, meaning, note]) => ({ target, meaning, ...(note ? { note } : {}) })),
});

export const kana = (
  title: string,
  ...items: [kana: string, sound: string, hook: string, word: string, meaning: string][]
): Of<'kana'> => ({
  kind: 'kana',
  title,
  items: items.map(([char, sound, hook, word, meaning]) => ({
    kana: char,
    sound,
    hook,
    word,
    meaning,
  })),
});

export const rule = (
  title: string,
  body: string,
  extra: Extra<'rule', 'table' | 'examples'> = {},
): Of<'rule'> => ({ kind: 'rule', title, body, ...extra });

/** The right answer comes first here; the player shuffles what the learner sees. */
export const choose = (
  prompt: string,
  options: [right: string, ...wrong: string[]],
  explanation: string,
  extra: Extra<'choose', 'audio' | 'context' | 'skill' | 'revisit'> = {},
): Of<'choose'> => ({ kind: 'choose', prompt, options, answer: 0, explanation, ...extra });

/** `sentence` is split into tiles at its spaces. */
export const build = (
  prompt: string,
  sentence: string,
  explanation: string,
  extra: Extra<'build', 'extra' | 'also' | 'skill' | 'revisit'> = {},
): Of<'build'> => ({ kind: 'build', prompt, answer: sentence.split(' '), explanation, ...extra });

export const type = (
  prompt: string,
  accepted: string[],
  hint: string,
  explanation: string,
  extra: Extra<'type', 'audio' | 'context' | 'answerKind' | 'skill' | 'revisit'> = {},
): Of<'type'> => ({ kind: 'type', prompt, accepted, hint, explanation, ...extra });

export const match = (
  prompt: string,
  ...pairs: [target: string, meaning: string][]
): Of<'match'> => ({ kind: 'match', prompt, pairs });

export const speak = (
  prompt: string,
  lines: string[],
  extra: Extra<'speak', 'tip' | 'mission'> = {},
): Of<'speak'> => ({ kind: 'speak', prompt, lines, ...extra });

export const form = (
  prompt: string,
  context: string,
  fields: Of<'form'>['fields'],
  explanation: string,
  extra: Extra<'form', 'audio' | 'skill' | 'revisit'> = {},
): Of<'form'> => ({ kind: 'form', prompt, context, fields, explanation, ...extra });
