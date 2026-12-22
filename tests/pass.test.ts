import { describe, expect, it, jest } from '@jest/globals';

import { getTrackLessons } from '@/features/foundations/catalog';
import { isPassLesson, isPassScene } from '@/features/pass/access';
import { parsePurchases, syncPass, type PassAccess } from '../supabase/functions/_shared/pass';

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} },
}));

const user = '00000000-0000-4000-8000-000000000001';
const now = Date.parse('2026-12-22T12:00:00Z');
const config: PassAccess['config'] = {
  enabled: true,
  salesEnabled: true,
  environment: 'PRODUCTION',
  products: [
    { store: 'play_store', id: 'german_a1_pass', kind: 'pass', callSeconds: 3600 },
    { store: 'play_store', id: 'call_minutes_30', kind: 'minutes', callSeconds: 1800 },
  ],
};
const bought = (id: string, extra = {}) => ({
  id,
  is_sandbox: false,
  purchase_date: '2026-12-20T10:00:00Z',
  store: 'play_store',
  ...extra,
});
const customer = (extra = {}, time = now) => ({
  request_date_ms: time,
  subscriber: {
    original_app_user_id: user,
    entitlements: {
      german_a1: { expires_date: null, product_identifier: 'german_a1_pass' },
    },
    non_subscriptions: { german_a1_pass: [bought('a')], call_minutes_30: [bought('b')] },
    ...extra,
  },
});
const ids = (input: unknown, by = config) =>
  parsePurchases(input, user, by, now).purchases.map((item) => item.id);

describe('what a RevenueCat customer has bought', () => {
  it('counts the Pass and every pack', () => {
    expect(ids(customer())).toEqual(['a', 'b']);
  });
  it('drops a refunded Pass, whose entitlement is gone, and keeps the packs', () => {
    expect(ids(customer({ entitlements: {} }))).toEqual(['b']);
  });
  it('ignores test purchases in production, and the other way round', () => {
    const test = customer({
      non_subscriptions: { german_a1_pass: [bought('t', { is_sandbox: true })] },
    });
    expect(ids(test)).toEqual([]);
    expect(ids(test, { ...config, environment: 'SANDBOX' })).toEqual(['t']);
  });
  it('ignores products that are not configured and purchases from another store', () => {
    expect(
      ids(
        customer({
          non_subscriptions: {
            other: [bought('x')],
            call_minutes_30: [bought('y', { store: 'app_store' })],
          },
        }),
      ),
    ).toEqual([]);
  });
  it('never reads a broken, old or foreign answer as “bought nothing”', () => {
    for (const input of [
      {},
      { request_date_ms: now },
      customer({}, now - 600_000),
      customer({ original_app_user_id: 'someone-else' }),
      customer({ non_subscriptions: undefined }),
    ])
      expect(() => parsePurchases(input, user, config, now)).toThrow('Invalid');
  });
});

describe('asking the store', () => {
  const access: PassAccess = {
    config,
    knownUser: true,
    syncAllowed: true,
    owned: true,
    secondsLeft: 900,
    freeCallUsed: true,
  };
  const client = (data: PassAccess) => ({ rpc: jest.fn(async () => ({ data, error: null })) });
  const failing = jest.fn<typeof fetch>().mockRejectedValue(new Error('offline'));

  it('does not ask when the Pass is off, for a guest, or when it was asked today', async () => {
    const fetcher = jest.fn<typeof fetch>();
    for (const data of [
      { ...access, config: { ...config, enabled: false } },
      { ...access, knownUser: false },
      { ...access, syncAllowed: false },
    ])
      expect(await syncPass(client(data), user, 'secret', false, fetcher)).toBe(data);
    expect(fetcher).not.toHaveBeenCalled();
  });
  it('keeps the Pass open when the store cannot be reached', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    expect((await syncPass(client(access), user, 'secret', false, failing)).owned).toBe(true);
    warn.mockRestore();
  });
  it('reports a failed check after a purchase', async () => {
    await expect(syncPass(client(access), user, 'secret', true, failing)).rejects.toThrow();
    await expect(
      syncPass(client({ ...access, syncAllowed: false }), user, 'secret', true, failing),
    ).rejects.toThrow('a moment ago');
  });
  it('saves what the store answered', async () => {
    const saved = client(access);
    const fetcher = jest
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(JSON.stringify(customer({}, Date.now()))));
    await syncPass(saved, user, 'secret', true, fetcher);
    expect(saved.rpc).toHaveBeenLastCalledWith(
      'voka_pass',
      expect.objectContaining({
        p_action: 'save',
        p_snapshot: expect.objectContaining({ environment: 'PRODUCTION' }),
      }),
    );
  });
});

describe('what is free', () => {
  const units = (pass: boolean) => [
    ...new Set(
      getTrackLessons('DE')
        .filter((lesson) => lesson.level === 'A1' && isPassLesson(lesson) === pass)
        .map((lesson) => (lesson.format === 'steps' ? lesson.unit.id : lesson.id)),
    ),
  ];
  it('is Part 1: five scenes and the first checkpoint', () => {
    expect(units(false)).toEqual([
      'de-a1-u1',
      'de-a1-u2',
      'de-a1-u3',
      'de-a1-u4',
      'de-a1-u5',
      'de-a1-cp1',
    ]);
    expect(units(true)).toHaveLength(26);
  });
  it('includes the story episodes of the same scenes', () => {
    expect([5, 6].map(isPassScene)).toEqual([false, true]);
  });
});
