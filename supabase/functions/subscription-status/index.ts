import '@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from '@supabase/server';
import { readBoundedJson } from '../_shared/ai-budget.ts';
import type { Database } from '../_shared/database.types.ts';
import { syncPass } from '../_shared/pass.ts';
import { syncSubscription } from '../_shared/subscription-service.ts';

export default {
  fetch: withSupabase<Database>({ auth: 'user' }, async (request, context) => {
    if (request.method !== 'POST')
      return Response.json({ error: 'Method not allowed.' }, { status: 405 });
    const userId = context.userClaims?.id ?? context.jwtClaims?.sub;
    if (typeof userId !== 'string')
      return Response.json({ error: 'Sign in to view the Pass.' }, { status: 401 });
    let force: boolean;
    try {
      const body = (await readBoundedJson(request, 1024)) as { action?: unknown } | null;
      if (!body || !['status', 'sync'].includes(String(body.action)))
        throw new Error('Invalid action');
      force = body.action === 'sync';
    } catch {
      return Response.json({ error: 'Invalid request.' }, { status: 400 });
    }
    try {
      const access = await syncSubscription(
        context.supabaseAdmin,
        userId,
        Deno.env.get('REVENUECAT_SECRET_API_KEY'),
        force,
      );
      if (!access.knownUser)
        return Response.json({ error: 'Create an account to buy the Pass.' }, { status: 403 });
      const pass = await syncPass(
        context.supabaseAdmin,
        userId,
        Deno.env.get('REVENUECAT_SECRET_API_KEY'),
        force,
      );
      // Sales also require a configured, authenticated lifecycle-notification endpoint.
      const notified = Boolean(
        (Deno.env.get('REVENUECAT_WEBHOOK_AUTH')?.length ?? 0) >= 32 &&
        Deno.env.get('REVENUECAT_WEBHOOK_SIGNING_SECRET'),
      );
      access.config.salesEnabled &&= notified;
      pass.config.salesEnabled &&= notified;
      const { syncAllowed: _sync, knownUser: _known, ...publicAccess } = access;
      const { syncAllowed: _passSync, knownUser: _passKnown, ...publicPass } = pass;
      return Response.json(
        { ...publicAccess, pass: publicPass },
        { headers: { 'Cache-Control': 'no-store' } },
      );
    } catch {
      return Response.json(
        {
          error:
            'Your purchase could not be confirmed. Please retry in a few seconds. You will not be charged again by refreshing.',
        },
        { status: 503, headers: { 'Retry-After': '10', 'Cache-Control': 'no-store' } },
      );
    }
  }),
};
