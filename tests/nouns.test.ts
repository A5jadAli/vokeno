import { describe, expect, it } from '@jest/globals';

import { getTrackLessons } from '@/features/foundations/catalog';
import { nounRound, nounsIn } from '@/features/foundations/nouns';

const nouns = nounsIn(getTrackLessons('DE').filter((lesson) => lesson.level === 'A1'));

describe('nouns with their article', () => {
  it('finds the nouns the A1 scenes teach, each once, with all three articles', () => {
    expect(nouns.length).toBeGreaterThan(250);
    expect(new Set(nouns.map((noun) => noun.word)).size).toBe(nouns.length);
    expect(new Set(nouns.map((noun) => noun.article))).toEqual(new Set(['der', 'die', 'das']));
    expect(nouns.find((noun) => noun.word === 'Kind')).toMatchObject({
      article: 'das',
      meaning: 'child',
    });
  });

  it('gives ten different nouns a round, others the next day, and reaches all of them', () => {
    const seen = new Set<string>();
    for (let day = 0; day < nouns.length; day++) {
      const round = nounRound(nouns, day).map((noun) => noun.word);
      expect(new Set(round).size).toBe(10);
      round.forEach((word) => seen.add(word));
    }
    expect(seen.size).toBe(nouns.length);
    expect(nounRound(nouns, 1)).not.toEqual(nounRound(nouns, 2));
  });

  it('returns a short list as it is', () => {
    expect(nounRound(nouns.slice(0, 4), 3)).toEqual(nouns.slice(0, 4));
  });
});
