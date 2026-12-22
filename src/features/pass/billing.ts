import { Platform } from 'react-native';
import Purchases, {
  LOG_LEVEL,
  PURCHASES_ERROR_CODE,
  type CustomerInfo,
  type PurchasesPackage,
} from 'react-native-purchases';
import { getSupabaseAnonKey, getSupabaseFunctionUrl, supabase } from '@/features/auth/supabase';
import { callMinutes, usePassStore } from './access';
import type { PassAccess, PassState, ProductKind, PurchaseOutcome } from './types';

/** The RevenueCat entitlement of the Pass, as in supabase/functions/_shared/pass.ts. */
const PASS_ENTITLEMENT = 'german_a1';
let configuredUserId: string | undefined;
let queue: Promise<unknown> = Promise.resolve();
let changingPurchase = false;

function apiKey() {
  if (Platform.OS === 'android') return process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY?.trim();
  if (Platform.OS === 'ios') return process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY?.trim();
  return undefined;
}
/** Whether this build can sell anything: the website APK cannot. */
export const canSell = Boolean(apiKey());

async function requireUser(userId: string) {
  const result = await supabase?.auth.getSession();
  const session = result?.data.session;
  if (result?.error || !session || session.user.is_anonymous || session.user.id !== userId)
    throw new Error('Sign in to your Vokeno account before continuing.');
  return session;
}

// Serialize the complete operation, not just logIn: an account switch must not
// change the SDK identity while another account's purchase sheet is open.
function serial<T>(action: () => Promise<T>): Promise<T> {
  const next = queue.then(action, action);
  queue = next.catch(() => undefined);
  return next;
}

async function configure(userId: string) {
  await requireUser(userId);
  const key = apiKey();
  if (!key || !(Platform.OS === 'android' ? key.startsWith('goog_') : key.startsWith('appl_')))
    throw new Error('Store purchases are not available in this build.');
  if (!configuredUserId) {
    await Purchases.setLogLevel(LOG_LEVEL.ERROR);
    if (await Purchases.isConfigured()) {
      configuredUserId = await Purchases.getAppUserID();
    } else {
      Purchases.configure({ apiKey: key, appUserID: userId });
      configuredUserId = userId;
    }
  }
  if (configuredUserId !== userId) {
    await Purchases.logIn(userId);
    configuredUserId = userId;
  }
  await requireUser(userId);
}

export async function fetchPassAccess(userId: string, force = false): Promise<PassAccess> {
  const session = await requireUser(userId);
  const url = getSupabaseFunctionUrl()?.replace(/\/realtime-session$/, '/subscription-status');
  if (!url) throw new Error('Account services are not configured.');
  const response = await fetch(url, {
    method: 'POST',
    signal: AbortSignal.timeout(15_000),
    headers: {
      Authorization: `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
      ...(getSupabaseAnonKey() ? { apikey: getSupabaseAnonKey()! } : {}),
    },
    body: JSON.stringify({ action: force ? 'sync' : 'status' }),
  });
  await requireUser(userId);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? 'Your purchases could not be loaded.');
  const access = body.pass as PassAccess | undefined;
  if (typeof access?.owned !== 'boolean' || !Array.isArray(access.config?.products))
    throw new Error('The purchase service returned an invalid response.');
  usePassStore.getState().save(userId, access);
  return access;
}

function storeOwned(info: CustomerInfo) {
  // Stops a second purchase only; this NEVER unlocks anything.
  return Boolean(info.entitlements.active[PASS_ENTITLEMENT]?.isActive);
}

/** What the store sells here: only configured products, and only those offered in this country. */
async function storePackages(access: PassAccess) {
  const store = Platform.OS === 'ios' ? 'app_store' : 'play_store';
  const available = (await Purchases.getOfferings()).current?.availablePackages ?? [];
  const find = (kind: ProductKind) => {
    for (const pkg of available) {
      const product = access.config.products.find(
        (item) => item.store === store && item.kind === kind && item.id === pkg.product.identifier,
      );
      if (product && pkg.product.priceString) return { pkg, product };
    }
  };
  return { pass: find('pass'), minutes: find('minutes') };
}

type Found = Awaited<ReturnType<typeof storePackages>>[ProductKind];
const offer = (found: Found) =>
  found && {
    price: (found.pkg as PurchasesPackage).product.priceString,
    callMinutes: callMinutes(found.product.callSeconds),
  };

export function loadPass(userId: string): Promise<PassState> {
  return serial(async () => {
    const access = await fetchPassAccess(userId);
    const state: PassState = { ...access, offers: {}, canRestore: false, storeOwned: false };
    if (!access.config.enabled || !apiKey()) return state;
    try {
      await configure(userId);
      state.canRestore = !access.owned;
      state.storeOwned = storeOwned(await Purchases.getCustomerInfo());
      if (access.config.salesEnabled && (access.owned || !state.storeOwned)) {
        const packages = await storePackages(access);
        // Minutes are for someone who has the Pass.
        if (access.owned) state.offers.minutes = offer(packages.minutes);
        else {
          state.offers.pass = offer(packages.pass);
          if (!state.offers.pass)
            state.storeError =
              'The Pass is not available from your store yet. Please try again later.';
        }
      }
    } catch {
      state.storeError = 'The store could not be reached. Check your connection and try again.';
    }
    await requireUser(userId);
    return state;
  });
}

/** Asks the server to check with the store. More minutes than before means the pack arrived. */
async function confirm(
  userId: string,
  kind: ProductKind,
  secondsBefore: number,
): Promise<PurchaseOutcome> {
  try {
    const access = await fetchPassAccess(userId, true);
    const arrived = kind === 'pass' ? access.owned : access.secondsLeft > secondsBefore;
    return arrived ? 'active' : 'confirming';
  } catch {
    await requireUser(userId);
    return 'confirming';
  }
}

function changePurchase(userId: string, action: () => Promise<PurchaseOutcome>) {
  if (changingPurchase)
    return Promise.reject(new Error('A purchase or restore is already in progress.'));
  changingPurchase = true;
  return serial(async () => {
    await requireUser(userId);
    return action();
  }).finally(() => {
    changingPurchase = false;
  });
}

export function purchase(userId: string, kind: ProductKind): Promise<PurchaseOutcome> {
  return changePurchase(userId, async () => {
    const access = await fetchPassAccess(userId);
    if (kind === 'pass' && access.owned) return 'active';
    if (!access.config.enabled || !access.config.salesEnabled)
      throw new Error('The Pass is not on sale yet.');
    if (kind === 'minutes' && !access.owned) throw new Error('Call minutes come after the Pass.');
    await configure(userId);
    if (kind === 'pass' && storeOwned(await Purchases.getCustomerInfo()))
      return confirm(userId, kind, access.secondsLeft);
    const found = (await storePackages(access))[kind];
    if (!found) throw new Error('This is unavailable right now. Please try again later.');
    await requireUser(userId);
    try {
      await Purchases.purchasePackage(found.pkg);
    } catch (reason) {
      const error = reason as { code?: string; userCancelled?: boolean } | undefined;
      if (error?.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR || error?.userCancelled)
        return 'cancelled';
      if (error?.code === PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR) return 'pending';
      throw new Error(
        'The purchase could not be completed. Check your store account, or try Restore purchase if you were charged.',
      );
    }
    await requireUser(userId);
    return confirm(userId, kind, access.secondsLeft);
  });
}

export function restorePass(userId: string): Promise<PurchaseOutcome> {
  return changePurchase(userId, async () => {
    const access = await fetchPassAccess(userId);
    if (!access.config.enabled) throw new Error('Purchases are not available yet.');
    await configure(userId);
    const info = await Purchases.restorePurchases();
    await requireUser(userId);
    const confirmed = await confirm(userId, 'pass', access.secondsLeft);
    if (confirmed === 'active') return confirmed;
    return storeOwned(info) ? 'confirming' : 'not-found';
  });
}
