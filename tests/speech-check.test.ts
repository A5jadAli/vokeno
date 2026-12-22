import { describe, expect, it } from '@jest/globals';

import { claimAiBudget } from '../supabase/functions/_shared/ai-budget';
import { decodeRecording } from '../supabase/functions/_shared/speech-check';

const recording = (size: number, type = 'ftyp') =>
  Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from(type), Buffer.alloc(size)]).toString(
    'base64',
  );

describe('the speech check', () => {
  it('passes on one short recording and nothing else', () => {
    expect(decodeRecording(recording(5_000))).toHaveLength(5_008);
    expect(() => decodeRecording(undefined)).toThrow('Missing');
    expect(() => decodeRecording(recording(10))).toThrow('Not one spoken line');
    expect(() => decodeRecording(recording(500_000))).toThrow('Not one spoken line');
    expect(() => decodeRecording(recording(5_000, 'RIFF'))).toThrow('Not an MP4');
    expect(() => decodeRecording('no base64!')).toThrow();
  });

  it('has its own daily allowance, so a story never uses up the coach’s', async () => {
    const calls: unknown[] = [];
    const rpc = async (_name: string, args: unknown) => {
      calls.push(args);
      return { data: { allowed: false, reason: 'daily', retryAfter: 60 }, error: null };
    };
    expect(await claimAiBudget({ rpc }, 'user-a', 'speech')).toMatchObject({
      status: 429,
      error: expect.stringContaining('listening allowance'),
    });
    expect(calls).toEqual([{ p_user_id: 'user-a', p_kind: 'speech' }]);
  });
});
