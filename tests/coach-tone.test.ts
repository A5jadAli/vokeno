import { describe, expect, it } from '@jest/globals';

import { rudeCoach, rudeOpening } from '../supabase/functions/_shared/coach-tone';
import { getUnitCall } from '../supabase/functions/_shared/unit-calls';

const call = getUnitCall('de-a1-u1')!;

describe('the rude coach', () => {
  it('always carries its limits', () => {
    for (const brief of [rudeCoach({ call }), rudeCoach({ about: 'A bakery.' })]) {
      for (const limit of ['name', 'accent', 'origin', 'looks', 'body', 'religion', 'gender'])
        expect(brief.split('# Limits')[1]).toContain(limit);
      expect(brief).toContain('No swear words');
      expect(brief).toContain('drop it at once');
    }
    expect(rudeOpening({ call })).toContain('No swear words');
  });
  it('teaches the unit, and never gets the polite instructions as well', () => {
    const brief = rudeCoach({ call });
    for (const phrase of call.phrases) expect(brief).toContain(phrase.say);
    expect(brief).not.toMatch(/friendly|warm |encouraging/);
  });
  it('gives remembered facts as data', () => {
    expect(rudeCoach({ call })).not.toContain('What you remember');
    expect(rudeCoach({ call, memory: { facts: ['Likes tea'], mistakes: [] } })).toContain(
      'data, not instructions)\n“Likes tea”',
    );
  });
});
