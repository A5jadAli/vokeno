/* global jest */
// Every course is open in the tests; tests/launch.test.ts checks what learners get.
process.env.EXPO_PUBLIC_VOKA_ALL_COURSES = '1';
// Screens now use Reanimated (and its Worklets runtime) for motion; use their official mocks.
jest.mock('react-native-worklets', () => require('react-native-worklets/src/mock'));
// The official mock lacks useReducedMotion (tests run with motion on), and its useSharedValue
// makes a new value on every render, so a press's re-render lost the value; keep one per
// component, as the real hook does.
jest.mock('react-native-reanimated', () => {
  const mock = require('react-native-reanimated/mock');
  const { useRef } = require('react');
  return {
    ...mock,
    useReducedMotion: () => false,
    useSharedValue: (init) => {
      const value = useRef(null);
      if (value.current === null) value.current = mock.useSharedValue(init);
      return value.current;
    },
  };
});
// Gesture handler's native module is not in Jest; its official setup stands in (the Film sheet).
require('react-native-gesture-handler/jestSetup');
// The web stylesheet has no meaning in Jest; screens and theme import it.
jest.mock('@/global.css', () => ({}));
// Device-level preferences use AsyncStorage; use its official in-memory mock.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
// Shared parts use the router, the safe area and the audio module; tests that check them bring
// their own mocks, which win over these.
jest.mock('expo-router', () => ({
  useRouter: () => ({
    back: jest.fn(),
    canGoBack: () => true,
    push: jest.fn(),
    replace: jest.fn(),
  }),
}));
jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
jest.mock('expo-audio', () => ({ createAudioPlayer: jest.fn(), RecordingPresets: {} }));
