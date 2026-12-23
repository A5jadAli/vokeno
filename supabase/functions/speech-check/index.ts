import '@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from '@supabase/server';
import { claimAiBudget, readBoundedJson } from '../_shared/ai-budget.ts';
import type { Database } from '../_shared/database.types.ts';
import { decodeRecording, MAX_REQUEST_BYTES } from '../_shared/speech-check.ts';

// Turns one short recording into text for the spoken stories (docs/the-take.md, "speech-check").
// The recording is passed on and never stored. The transcriber is not told what the learner was
// meant to say: told what to expect, it hears it.

// The prompt has to be in the language that is spoken.
const languages = {
  DE: {
    code: 'de',
    prompt: 'Jemand lernt Deutsch und sagt einen kurzen Satz. Wort für Wort, mit allen Fehlern.',
  },
  EN: {
    code: 'en',
    prompt: 'Someone learning English says one short line. Word for word, mistakes included.',
  },
  ES: {
    code: 'es',
    prompt: 'Alguien que aprende español dice una frase corta. Palabra por palabra, con errores.',
  },
  JA: {
    code: 'ja',
    prompt: '日本語を勉強している人が短い文を言います。間違いもそのまま書いてください。',
  },
} as const;
type Language = (typeof languages)[keyof typeof languages];

async function transcribe(apiKey: string, audio: Uint8Array<ArrayBuffer>, language: Language) {
  const form = new FormData();
  form.append('file', new Blob([audio], { type: 'audio/mp4' }), 'line.m4a');
  form.append('model', Deno.env.get('OPENAI_SPEECH_CHECK_MODEL') ?? 'gpt-transcribe');
  form.append('languages[]', language.code);
  form.append('prompt', language.prompt);
  const upstream = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  if (!upstream?.ok) return null;
  const body = await upstream.json().catch(() => null);
  return typeof body?.text === 'string' ? body.text.trim().slice(0, 400) : null;
}

export default {
  fetch: withSupabase<Database>({ auth: 'user' }, async (request, context) => {
    if (request.method !== 'POST')
      return Response.json({ error: 'Method not allowed.' }, { status: 405 });
    const userId = context.userClaims?.id ?? context.jwtClaims?.sub;
    if (typeof userId !== 'string' || !userId)
      return Response.json({ error: 'Authentication is required.' }, { status: 401 });

    let audio: Uint8Array<ArrayBuffer>;
    let language: Language;
    try {
      const body = (await readBoundedJson(request, MAX_REQUEST_BYTES)) as Record<string, unknown>;
      language = languages[body.track as keyof typeof languages];
      if (!language) throw new Error('Invalid language.');
      audio = decodeRecording(body.audio);
    } catch {
      return Response.json({ error: 'Invalid request.' }, { status: 400 });
    }

    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) return Response.json({ error: 'Listening is not configured.' }, { status: 503 });
    const budget = await claimAiBudget(context.supabaseAdmin, userId, 'speech');
    if (!budget.allowed)
      return Response.json(
        { error: budget.error },
        { status: budget.status, headers: { 'Retry-After': String(budget.retryAfter) } },
      );
    const heard = await transcribe(apiKey, audio, language);
    if (heard === null)
      return Response.json(
        { error: 'Vokeno could not hear that. Try once more.' },
        { status: 502 },
      );
    return Response.json({ heard });
  }),
};
