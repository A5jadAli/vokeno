import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { PassAccess } from '@/features/pass/types';

let mockUser = 'account-a';
let mockGuest = false;
const mockPurchases = {
  isConfigured: jest.fn<() => Promise<boolean>>(),
  getAppUserID: jest.fn<() => Promise<string>>(),
  setLogLevel: jest.fn<() => Promise<void>>(),
  configure: jest.fn(),
  logIn: jest.fn<() => Promise<void>>(),
  getCustomerInfo: jest.fn<() => Promise<unknown>>(),
  getOfferings: jest.fn<() => Promise<unknown>>(),
  purchasePackage: jest.fn<() => Promise<unknown>>(),
  restorePurchases: jest.fn<() => Promise<unknown>>(),
};
jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: mockPurchases,
  LOG_LEVEL: { ERROR: 'ERROR' },
  PURCHASES_ERROR_CODE: { PURCHASE_CANCELLED_ERROR: '1', PAYMENT_PENDING_ERROR: '20' },
}));
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} },
}));
jest.mock('@/features/auth/supabase', () => ({
  supabase: {
    auth: {
      getSession: async () => ({
        data: {
          session: { access_token: 'synthetic', user: { id: mockUser, is_anonymous: mockGuest } },
        },
      }),
    },
  },
  getSupabaseAnonKey: () => 'synthetic-public',
  getSupabaseFunctionUrl: () => 'https://voka.test/functions/v1/realtime-session',
}));

const emptyInfo = { entitlements: { active: {} } };
const activeInfo = { entitlements: { active: { german_a1: { isActive: true } } } };
const pkg = (identifier: string, priceString: string) => ({ product: { identifier, priceString } });
const passPkg = pkg('german_a1_pass', '$39.99');
const minutesPkg = pkg('call_minutes_30', '$5.99');
const access: PassAccess = {
  config: {
    enabled: true,
    salesEnabled: true,
    environment: 'PRODUCTION',
    products: [
      { store: 'play_store', id: 'german_a1_pass', kind: 'pass', callSeconds: 3600 },
      { store: 'play_store', id: 'german_a1_pass_regional', kind: 'pass', callSeconds: 1800 },
      { store: 'play_store', id: 'call_minutes_30', kind: 'minutes', callSeconds: 1800 },
    ],
  },
  owned: false,
  secondsLeft: 0,
  freeCallUsed: false,
};
const owner: PassAccess = { ...access, owned: true, secondsLeft: 1200 };
let billing: typeof import('@/features/pass/billing');
let store: typeof import('@/features/pass/access');
let fetchMock: ReturnType<typeof jest.fn<typeof fetch>>;
const server = (...answers: PassAccess[]) => {
  fetchMock.mockReset();
  answers.slice(0, -1).forEach((pass) => {
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ pass })));
  });
  fetchMock.mockImplementation(async () => new Response(JSON.stringify({ pass: answers.at(-1) })));
};
beforeEach(() => {
  jest.clearAllMocks();
  mockUser = 'account-a';
  mockGuest = false;
  process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY = 'goog_synthetic';
  mockPurchases.setLogLevel.mockResolvedValue(undefined);
  mockPurchases.isConfigured.mockResolvedValue(false);
  mockPurchases.getAppUserID.mockResolvedValue('previous-account');
  mockPurchases.logIn.mockResolvedValue(undefined);
  mockPurchases.getCustomerInfo.mockResolvedValue(emptyInfo);
  mockPurchases.getOfferings.mockResolvedValue({
    current: { availablePackages: [passPkg, minutesPkg] },
  });
  mockPurchases.purchasePackage.mockResolvedValue({ customerInfo: activeInfo });
  mockPurchases.restorePurchases.mockResolvedValue(emptyInfo);
  fetchMock = jest.fn<typeof fetch>();
  server(access);
  globalThis.fetch = fetchMock;
  jest.isolateModules(() => {
    store = jest.requireActual('@/features/pass/access');
    billing = jest.requireActual('@/features/pass/billing');
  });
});

describe('buying the Pass', () => {
  it('reconciles a native SDK identity retained across a JavaScript reload', async () => {
    mockPurchases.isConfigured.mockResolvedValue(true);
    await billing.loadPass(mockUser);
    expect(mockPurchases.configure).not.toHaveBeenCalled();
    expect(mockPurchases.logIn).toHaveBeenCalledWith(mockUser);
  });
  it('offers the Pass at the store price, with its call minutes, and no pack before it', async () => {
    const state = await billing.loadPass(mockUser);
    expect(state.offers).toEqual({ pass: { price: '$39.99', callMinutes: 60 } });
  });
  it('offers the product sold in this country, with the minutes of that product', async () => {
    mockPurchases.getOfferings.mockResolvedValue({
      current: { availablePackages: [pkg('german_a1_pass_regional', 'Rs 3,499')] },
    });
    const state = await billing.loadPass(mockUser);
    expect(state.offers.pass).toEqual({ price: 'Rs 3,499', callMinutes: 30 });
  });
  it('offers minutes to someone who has the Pass, and no second Pass', async () => {
    server(owner);
    const state = await billing.loadPass(mockUser);
    expect(state.offers).toEqual({ minutes: { price: '$5.99', callMinutes: 30 } });
    expect(await billing.purchase(mockUser, 'pass')).toBe('active');
    expect(mockPurchases.purchasePackage).not.toHaveBeenCalled();
  });
  it('sells nothing the server does not list, and says so', async () => {
    mockPurchases.getOfferings.mockResolvedValue({
      current: { availablePackages: [pkg('something_else', '$1.00')] },
    });
    const state = await billing.loadPass(mockUser);
    expect(state.offers.pass).toBeUndefined();
    expect(state.storeError).toContain('not available');
  });
  it('fails closed before launch and does not contact the SDK', async () => {
    server({ ...access, config: { ...access.config, enabled: false, salesEnabled: false } });
    expect((await billing.loadPass(mockUser)).offers).toEqual({});
    await expect(billing.purchase(mockUser, 'pass')).rejects.toThrow('not on sale');
    expect(mockPurchases.configure).not.toHaveBeenCalled();
  });
  it('rejects guests and another account before the store opens', async () => {
    mockGuest = true;
    await expect(billing.purchase(mockUser, 'pass')).rejects.toThrow('Sign in');
    mockGuest = false;
    await expect(billing.purchase('another-account', 'pass')).rejects.toThrow('Sign in');
    expect(mockPurchases.configure).not.toHaveBeenCalled();
  });
  it('opens nothing on the word of the store alone', async () => {
    expect(await billing.purchase(mockUser, 'pass')).toBe('confirming');
    expect(store.usePassStore.getState().owned).toBe(false);
  });
  it('is active, and remembered on the phone, once the server confirms', async () => {
    server(access, owner);
    expect(await billing.purchase(mockUser, 'pass')).toBe('active');
    expect(mockPurchases.purchasePackage).toHaveBeenCalledWith(passPkg);
    expect(store.usePassStore.getState()).toMatchObject({ userId: mockUser, owned: true });
  });
  it('reports minutes as added only when there are more than before', async () => {
    server(owner);
    expect(await billing.purchase(mockUser, 'minutes')).toBe('confirming');
    server(owner, { ...owner, secondsLeft: 3000 });
    expect(await billing.purchase(mockUser, 'minutes')).toBe('active');
    expect(mockPurchases.purchasePackage).toHaveBeenLastCalledWith(minutesPkg);
  });
  it('distinguishes cancellation and pending payment', async () => {
    mockPurchases.purchasePackage.mockRejectedValueOnce({ code: '1' });
    expect(await billing.purchase(mockUser, 'pass')).toBe('cancelled');
    mockPurchases.purchasePackage.mockRejectedValueOnce({ code: '20' });
    expect(await billing.purchase(mockUser, 'pass')).toBe('pending');
  });
  it('blocks a second purchase while one is open', async () => {
    const first = billing.purchase(mockUser, 'pass');
    await expect(billing.purchase(mockUser, 'pass')).rejects.toThrow('already in progress');
    await first;
    expect(mockPurchases.purchasePackage).toHaveBeenCalledTimes(1);
  });
  it('does not charge again when the store already has the Pass', async () => {
    mockPurchases.getCustomerInfo.mockResolvedValue(activeInfo);
    expect(await billing.purchase(mockUser, 'pass')).toBe('confirming');
    expect(mockPurchases.purchasePackage).not.toHaveBeenCalled();
  });
  it('checks identity again after a slow store', async () => {
    mockPurchases.getOfferings.mockImplementation(async () => {
      mockUser = 'account-b';
      return { current: { availablePackages: [passPkg] } };
    });
    await expect(billing.purchase('account-a', 'pass')).rejects.toThrow('Sign in');
    expect(mockPurchases.purchasePackage).not.toHaveBeenCalled();
  });
  it('restores without starting another purchase and reports an empty restore', async () => {
    expect(await billing.restorePass(mockUser)).toBe('not-found');
    mockPurchases.restorePurchases.mockResolvedValue(activeInfo);
    expect(await billing.restorePass(mockUser)).toBe('confirming');
    expect(mockPurchases.purchasePackage).not.toHaveBeenCalled();
  });
  it('refuses Test Store keys', async () => {
    process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY = 'test_synthetic';
    await expect(billing.purchase(mockUser, 'pass')).rejects.toThrow('not available');
    expect(mockPurchases.configure).not.toHaveBeenCalled();
  });
});
