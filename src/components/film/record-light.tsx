import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import {
  FontSize,
  LineHeight,
  Palette,
  Radius,
  Shadow,
  space,
  Stroke,
  Tracking,
  VokaFonts,
} from '@/constants/theme';

import { PressableFace } from './press';

/** Lime means you are speaking (§3). The dot becomes a rounded square while it records. */
export function RecordLight({
  live,
  disabled = false,
  label = 'Record your line',
  onPress,
}: {
  live: boolean;
  disabled?: boolean;
  label?: string;
  onPress: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const shape = useSharedValue(live ? 1 : 0);
  const glow = useSharedValue(1);
  useEffect(() => {
    shape.set(withTiming(live ? 1 : 0, { duration: 160 }));
    glow.set(
      live && !reduceMotion
        ? withRepeat(
            withTiming(0.55, { duration: 830, easing: Easing.inOut(Easing.ease) }),
            -1,
            true,
          )
        : withTiming(1, { duration: 160 }),
    );
  }, [glow, live, reduceMotion, shape]);
  const dot = useAnimatedStyle(() => ({
    borderRadius: 13 - shape.get() * 7,
    height: 26 - shape.get() * 4,
    opacity: glow.get(),
    width: 26 - shape.get() * 4,
  }));
  return (
    <PressableFace
      accessibilityLabel={live ? 'Stop recording' : label}
      accessibilityState={{ selected: live }}
      disabled={disabled}
      onPress={onPress}
      radius={Radius.pill}
      style={styles.light}
    >
      <Animated.View style={[styles.dot, dot, disabled && styles.off]} />
    </PressableFace>
  );
}

/** "YOUR LINE", then "REC 0:03". */
export function RecordLabel({ children }: { children: string }) {
  return (
    <View accessibilityLiveRegion="polite">
      <Text style={styles.label}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  light: {
    alignItems: 'center',
    backgroundColor: Palette.black,
    borderColor: Palette.raised,
    borderRadius: Radius.pill,
    borderWidth: Stroke.ring + Stroke.hairline,
    height: space(20.5),
    justifyContent: 'center',
    width: space(20.5),
  },
  dot: { backgroundColor: Palette.lime, boxShadow: Shadow.record },
  off: { backgroundColor: Palette.edge, boxShadow: 'none' },
  label: {
    color: Palette.lime,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.caption,
    letterSpacing: Tracking.eyebrow,
    textTransform: 'uppercase',
    lineHeight: LineHeight.caption,
  },
});
