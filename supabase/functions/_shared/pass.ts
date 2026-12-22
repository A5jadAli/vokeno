/** The RevenueCat entitlement the Pass unlocks. It disappears when the Pass is refunded. */
export const PASS_ENTITLEMENT = 'german_a1';

export type PassProduct = {
  id: string;
  store: 'play_store' | 'app_store';
  kind: 'pass' | 'minutes';
  callSeconds: number;
};
export type PassAccess = {
  config: {
    enabled: boolean;
    salesEnabled: boolean;
    environment: 'PRODUCTION' | 'SANDBOX';
    products: PassProduct[];
  };
  knownUser: boolean;
  syncAllowed: boolean;
  owned: boolean;
  secondsLeft: number;
  freeCallUsed: boolean;
};

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

/** The purchases that count, from a server-fetched RevenueCat customer. Never from the app. */
export function parsePurchases(
  input: unknown,
  userId: string,
  config: PassAccess['config'],
  now = Date.now(),
) {
  const body = record(input);
  const subscriber = record(body.subscriber);
  const time = body.request_date_ms;
  // An answer that is not a full customer must not look like "bought nothing".
  if (
    typeof time !== 'number' ||
    Math.abs(now - time) > 300_000 ||
    subscriber.original_app_user_id !== userId ||
    !subscriber.entitlements ||
    typeof subscriber.non_subscriptions !== 'object' ||
    subscriber.non_subscriptions === null
  )
    throw new Error('Invalid purchase response.');
  const entitlement = record(record(subscriber.entitlements)[PASS_ENTITLEMENT]);
  const unlocked = (product: PassProduct) =>
    entitlement.product_identifier === product.id &&
    (entitlement.expires_date === null || Date.parse(String(entitlement.expires_date)) > now);
  const bought = record(subscriber.non_subscriptions);
  const purchases = config.products.flatMap((product) =>
    product.kind === 'pass' && !unlocked(product)
      ? []
      : (Array.isArray(bought[product.id]) ? (bought[product.id] as unknown[]) : [])
          .map(record)
          .filter(
            (item) =>
              item.store === product.store &&
              item.is_sandbox === (config.environment === 'SANDBOX') &&
              typeof item.id === 'string' &&
              Number.isFinite(Date.parse(String(item.purchase_date))),
          )
          .map((item) => ({
            id: item.id as string,
            store: product.store,
            productId: product.id,
            purchasedAt: item.purchase_date as string,
          })),
  );
  return {
    environment: config.environment,
    providerUpdatedAt: new Date(time).toISOString(),
    purchases,
  };
}

async function passAccess(
  client: PassClient,
  userId: string,
  action: 'read' | 'prepare' | 'save',
  extra: { p_snapshot?: unknown; p_force?: boolean } = {},
): Promise<PassAccess> {
  const { data, error } = await client.rpc('voka_pass', {
    p_action: action,
    p_user_id: userId,
    ...extra,
  });
  if (error || !data || typeof data !== 'object' || !('config' in data))
    throw new Error('Purchases are temporarily unavailable.');
  return data as PassAccess;
}

export type PassClient = {
  rpc: (
    name: 'voka_pass',
    args: { p_action: string; p_user_id: string; p_snapshot?: unknown; p_force?: boolean },
  ) => PromiseLike<{ data: unknown; error: unknown }>;
};

/**
 * What the learner owns, asking the store when that is due. A purchase never expires, so when the
 * store cannot be reached the last answer stands; only a forced check reports the failure.
 */
export async function syncPass(
  client: PassClient,
  userId: string,
  secret: string | undefined,
  force = false,
  fetcher: typeof fetch = fetch,
): Promise<PassAccess> {
  const access = await passAccess(client, userId, 'prepare', { p_force: force });
  if (!access.config.enabled || !access.knownUser) return access;
  try {
    if (!access.syncAllowed) {
      if (force) throw new Error('The store was asked a moment ago. Please retry shortly.');
      return access;
    }
    if (!secret) throw new Error('Purchases are not configured.');
    const response = await fetcher(
      `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(userId)}`,
      {
        headers: { Authorization: `Bearer ${secret}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(8_000),
      },
    );
    if (!response.ok) throw new Error('The store could not confirm your purchase.');
    const snapshot = parsePurchases(await response.json(), userId, access.config);
    return await passAccess(client, userId, 'save', { p_snapshot: snapshot });
  } catch (error) {
    if (force) throw error;
    console.warn('Purchase refresh unavailable; keeping the last confirmed state.');
    return access;
  }
}
