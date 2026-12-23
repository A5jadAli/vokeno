import { afterEach, describe, expect, it, jest } from '@jest/globals';

/* eslint-disable @typescript-eslint/no-require-imports -- loaded again without the switch */
type Open = typeof import('@/features/launch/open');
type Placement = typeof import('@/features/placement/items');
type Recommendation = typeof import('@/features/coaching/recommendation');

const all = process.env.EXPO_PUBLIC_VOKA_ALL_COURSES;

/** The modules as a learner gets them: without the switch the tests run with. */
function asReleased<T>(load: () => T): T {
  delete process.env.EXPO_PUBLIC_VOKA_ALL_COURSES;
  let result: T | undefined;
  jest.isolateModules(() => {
    result = load();
  });
  return result as T;
}

afterEach(() => {
  process.env.EXPO_PUBLIC_VOKA_ALL_COURSES = all;
});

describe('what is open at launch', () => {
  it('opens German A1 and Japanese A1 and nothing else', () => {
    const open = asReleased<Open>(() => require('@/features/launch/open'));
    expect(open.openLanguages).toEqual(['DE', 'JA']);
    for (const track of ['DE', 'JA'] as const) expect(open.isLevelOpen(track, 'A1')).toBe(true);
    for (const level of ['A2', 'B1']) expect(open.isLevelOpen('DE', level)).toBe(false);
    for (const track of ['EN', 'ES'] as const) expect(open.isLevelOpen(track, 'A1')).toBe(false);
    expect(open.showsUnfinished).toBe(false);
  });

  it('never sends a learner to a level that is not open', () => {
    const { learningRecommendation } = asReleased<Recommendation>(() =>
      require('@/features/coaching/recommendation'),
    );
    for (const ability of ['new', 'basics', 'conversational'] as const)
      for (const goal of ['everyday', 'work-study'] as const)
        expect(learningRecommendation('DE', ability, goal).href).toMatch(/^\/foundation\/de-a1-/);
    for (const ability of ['new', 'basics', 'conversational'] as const)
      expect(learningRecommendation('JA', ability).href).toBe('/foundation/ja-a1-u1-door');
  });

  it('checks A1 only, and sends a strong learner to the practice exam', () => {
    const { placementStages, evaluatePlacement } = asReleased<Placement>(() =>
      require('@/features/placement/items'),
    );
    const stages = placementStages('DE');
    expect(stages.map(([first]) => first.level)).toEqual(['A1']);
    const right = Object.fromEntries(stages.flat().map((item) => [item.id, item.answer]));
    const result = evaluatePlacement('DE', right);
    expect(result.secure).toBe('A1');
    expect(result.recommendation.href).toBe('/foundation/de-a1-cp5-listening-reading');
  });
});
