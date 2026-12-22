import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Motion } from '@/constants/theme';

/**
 * A wrong pick's one shake (§5, §8): 6 out, 6 the other way and back, over 50, 100 and 50 ms
 * (200 ms), on the UI thread. With reduce motion nothing moves; the part's ✗ says it alone.
 * Returns the style for the part's wrapper and the call that starts the shake.
 */
export function useShake() {
  const reduceMotion = useReducedMotion();
  const offset = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));
  const shake = () => {
    if (reduceMotion) return;
    const [out, across, back] = Motion.shakeSteps;
    offset.set(
      withSequence(
        withTiming(-Motion.shake, { duration: out }),
        withTiming(Motion.shake, { duration: across }),
        withTiming(0, { duration: back }),
      ),
    );
  };
  return { style, shake };
}
