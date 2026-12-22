import { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  type AccessibilityRole,
  type AccessibilityState,
  type AccessibilityValue,
  type Insets,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { OnStage, Press } from '@/constants/theme';

// How every Film part answers a press (§5 Pressed). Every part scales to 0.98. Most also get a
// paper 8% overlay; paper-faced parts (the primary button, the chosen segment) change their face
// instead, passed as pressedFace. With reduce motion, the face change only. No Android ripple: on
// the dark stage it would not show. The overlay sits on the face, under the content. Imports only what
// Expo Go has, so the parts run there for the phone check.

export type PressableFaceProps = {
  onPress?: () => void;
  disabled?: boolean;
  /** The part's face: background, border, radius, padding and layout. */
  style: StyleProp<ViewStyle>;
  /** Its corner radius, so the overlay follows the face. */
  radius: number;
  /** Layout of the scaling wrapper around the face, such as flex: 1 for a segment. */
  wrapperStyle?: StyleProp<ViewStyle>;
  /** For a paper face: the face while pressed, in place of the overlay. */
  pressedFace?: string;
  hitSlop?: Insets;
  testID?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityState?: AccessibilityState;
  accessibilityValue?: AccessibilityValue;
  children: ReactNode;
};

export function PressableFace({
  onPress,
  disabled = false,
  style,
  radius,
  wrapperStyle,
  pressedFace,
  hitSlop,
  testID,
  accessibilityRole = 'button',
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  accessibilityValue,
  children,
}: PressableFaceProps) {
  const reduceMotion = useReducedMotion();
  const press = useSharedValue(0);
  const [pressed, setPressed] = useState(false);
  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduceMotion ? 1 : 1 - press.value * (1 - Press.scale) }],
  }));
  const overlayStyle = useAnimatedStyle(() => ({ opacity: press.value }));
  return (
    <Animated.View style={[wrapperStyle, scaleStyle]}>
      <Pressable
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ ...accessibilityState, disabled }}
        accessibilityValue={accessibilityValue}
        aria-busy={accessibilityState?.busy}
        aria-checked={accessibilityState?.checked}
        aria-disabled={disabled}
        aria-expanded={accessibilityState?.expanded}
        aria-selected={accessibilityState?.selected}
        disabled={disabled}
        hitSlop={hitSlop}
        onPress={onPress}
        onPressIn={() => {
          setPressed(true);
          press.set(withTiming(1, { duration: Press.inMs }));
        }}
        onPressOut={() => {
          setPressed(false);
          press.set(withTiming(0, { duration: Press.outMs }));
        }}
        style={[style, pressed && pressedFace ? { backgroundColor: pressedFace } : null]}
        testID={testID}
      >
        {pressedFace ? null : (
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { borderRadius: radius },
              styles.overlay,
              overlayStyle,
            ]}
          />
        )}
        {children}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: { backgroundColor: OnStage.pressed },
});
