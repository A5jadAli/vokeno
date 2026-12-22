import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import PassScreen from '@/app/pass';
import type { PassState, PurchaseOutcome } from '@/features/pass/types';
jest.mock('@/global.css', () => ({}));

const mockRouter = { replace: jest.fn(), push: jest.fn() };
let mockUser = { id: 'account-a', is_anonymous: false };
const mockLoad = jest.fn<() => Promise<PassState>>();
const mockPurchase = jest.fn<(kind?: string) => Promise<PurchaseOutcome>>();
const mockRestore = jest.fn<() => Promise<PurchaseOutcome>>();
const mockRefresh = jest.fn<() => Promise<PassState>>();
let mockCanSell = true;
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useFocusEffect: (fn: () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(fn, [fn]),
}));
jest.mock('expo-linking', () => ({ openURL: jest.fn() }));
jest.mock('@expo/vector-icons', () => ({ MaterialCommunityIcons: () => null }));
jest.mock('@/features/auth/use-auth-session', () => ({
  useAuthSession: () => ({ loading: false, session: { user: mockUser } }),
}));
jest.mock('@/components/voka-ui', () => {
  const { Text, View } = jest.requireActual<typeof import('react-native')>('react-native');
  return {
    AppScreen: ({ children }: { children: React.ReactNode }) => <View>{children}</View>,
    Eyebrow: ({ children }: { children: React.ReactNode }) => <Text>{children}</Text>,
    HeaderBack: () => null,
  };
});
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} },
}));
jest.mock('@/features/pass/billing', () => ({
  get canSell() {
    return mockCanSell;
  },
  loadPass: (...args: []) => mockLoad(...args),
  purchase: (_user: string, kind: string) => mockPurchase(kind),
  restorePass: () => mockRestore(),
  fetchPassAccess: () => mockRefresh(),
}));
const state: PassState = {
  config: { enabled: true, salesEnabled: true, environment: 'PRODUCTION', products: [] },
  owned: false,
  secondsLeft: 0,
  freeCallUsed: false,
  offers: { pass: { price: 'Rs 3,499', callMinutes: 30 } },
  canRestore: true,
  storeOwned: false,
};
const owner: PassState = {
  ...state,
  owned: true,
  secondsLeft: 1230,
  offers: { minutes: { price: 'Rs 999', callMinutes: 30 } },
  canRestore: false,
};
beforeEach(() => {
  jest.clearAllMocks();
  // Vokeno ships on Android first; its store wording is what learners see.
  jest.requireActual<typeof import('react-native')>('react-native').Platform.OS = 'android';
  mockUser = { id: 'account-a', is_anonymous: false };
  mockCanSell = true;
  mockLoad.mockResolvedValue(state);
  mockRefresh.mockResolvedValue(state);
  mockPurchase.mockResolvedValue('cancelled');
  mockRestore.mockResolvedValue('not-found');
});
const buy = 'Get the Pass · Rs 3,499';

describe('the Pass screen', () => {
  it('shows what is included, the store price and that nothing renews, before paying', async () => {
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByRole('button', { name: buy })).toBeEnabled());
    expect(screen.getByText('30 minutes of live calls with your coach')).toBeTruthy();
    expect(screen.getByText(/One payment through Google Play. No subscription/)).toBeTruthy();
    expect(screen.queryByText(/[Uu]nlimited/)).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: buy }));
    await waitFor(() => expect(mockPurchase).toHaveBeenCalledWith('pass'));
    await waitFor(() => expect(screen.getByText(/You were not charged/)).toBeTruthy());
  });
  it('opens after a confirmed purchase and offers more minutes', async () => {
    mockPurchase.mockResolvedValue('active');
    mockLoad.mockResolvedValueOnce(state).mockResolvedValue(owner);
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByRole('button', { name: buy })).toBeEnabled());
    await fireEvent.press(screen.getByRole('button', { name: buy }));
    await waitFor(() => expect(screen.getByText('The whole film is yours.')).toBeTruthy());
    expect(screen.getByText(/20 call minutes left/)).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Add 30 call minutes · Rs 999' }));
    await waitFor(() => expect(mockPurchase).toHaveBeenLastCalledWith('minutes'));
  });
  it('says a payment is pending and closes the button', async () => {
    mockPurchase.mockResolvedValue('pending');
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByRole('button', { name: buy })).toBeEnabled());
    await fireEvent.press(screen.getByRole('button', { name: buy }));
    await waitFor(() => expect(screen.getByText(/waiting for the payment/)).toBeTruthy());
    expect(screen.getByRole('button', { name: buy })).toBeDisabled();
    expect(screen.queryByText('The whole film is yours.')).toBeNull();
    expect(screen.getByText('Check again')).toBeTruthy();
  });
  it('does not sell again what the store already has', async () => {
    mockLoad.mockResolvedValue({ ...state, offers: {}, storeOwned: true });
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByText(/Your store reports a purchase/)).toBeTruthy());
    expect(screen.getByRole('button', { name: 'Not available yet' })).toBeDisabled();
  });
  it('says so when it is not on sale yet', async () => {
    mockLoad.mockResolvedValue({
      ...state,
      config: { ...state.config, enabled: false, salesEnabled: false },
      offers: {},
      canRestore: false,
    });
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByText('Coming soon')).toBeTruthy());
    expect(screen.getByRole('button', { name: 'Not available yet' })).toBeDisabled();
    expect(screen.queryByText('Restore purchase')).toBeNull();
  });
  it('reports an empty restore', async () => {
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByText('Restore purchase')).toBeTruthy());
    await fireEvent.press(screen.getByText('Restore purchase'));
    await waitFor(() => expect(screen.getByText(/No Pass was found/)).toBeTruthy());
  });
  it('shows a guest what the Pass is, and asks for an account before the store', async () => {
    mockUser.is_anonymous = true;
    const screen = await render(<PassScreen />);
    expect(screen.getByText('All 27 scenes, start to finish')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Create an account' }));
    expect(mockRouter.push).toHaveBeenCalledWith('/auth?mode=sign-up');
    expect(mockLoad).not.toHaveBeenCalled();
  });
  it('sends the website version to the store instead of a dead button', async () => {
    mockCanSell = false;
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByText(/Get Vokeno from Google Play/)).toBeTruthy());
    expect(screen.queryByRole('button', { name: /Get the Pass|Not available/ })).toBeNull();
  });
  it('never shows one account’s Pass to the next', async () => {
    mockLoad.mockResolvedValue(owner);
    const screen = await render(<PassScreen />);
    await waitFor(() => expect(screen.getByText('The whole film is yours.')).toBeTruthy());
    mockUser = { id: 'account-b', is_anonymous: false };
    let finish!: (next: PassState) => void;
    mockLoad.mockImplementation(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    await screen.rerender(<PassScreen />);
    expect(screen.queryByText('The whole film is yours.')).toBeNull();
    await act(async () => finish(state));
    expect(screen.getByRole('button', { name: buy })).toBeTruthy();
  });
});
