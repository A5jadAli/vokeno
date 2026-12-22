import type { FoundationLesson } from '@/features/foundations/catalog';

export const articles = ['der', 'die', 'das'] as const;
export type Article = (typeof articles)[number];

export type Noun = {
  article: Article;
  word: string;
  meaning: string;
  /** The line as its lesson teaches and speaks it, such as "das Kind, die Kinder". */
  taught: string;
};

const pattern = /^(der|die|das) ([A-ZÄÖÜ][\p{L}-]+)$/u;

/** The nouns these lessons teach with their article, each once, in course order. */
export function nounsIn(lessons: FoundationLesson[]): Noun[] {
  const nouns = new Map<string, Noun>();
  for (const lesson of lessons) {
    if (lesson.format !== 'steps') continue;
    for (const step of lesson.steps) {
      if (step.kind !== 'teach') continue;
      for (const item of step.items) {
        const [, article, word] = pattern.exec(item.target.split(/[,(·/]/)[0].trim()) ?? [];
        if (!word || nouns.has(word)) continue;
        nouns.set(word, {
          article: article as Article,
          word,
          // "child, children" goes with "das Kind, die Kinder": only the first belongs here.
          meaning: item.target.includes(',') ? item.meaning.split(',')[0] : item.meaning,
          taught: item.target,
        });
      }
    }
  }
  return [...nouns.values()];
}

/** A round of nouns: another part of the list each day, and never the same article throughout. */
export function nounRound(nouns: Noun[], day: number, size = 10): Noun[] {
  if (nouns.length <= size) return nouns;
  // A step that shares no factor with the length visits every noun before any comes back.
  let step = 7;
  while (gcd(step, nouns.length) > 1) step += 2;
  const start = (day * size * step) % nouns.length;
  return Array.from({ length: size }, (_, index) => nouns[(start + index * step) % nouns.length]);
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
