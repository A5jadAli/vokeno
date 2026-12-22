import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { CloseUp } from '@/components/film';
import type { Picture } from '@/features/art/pictures';

/** The coach during a call: one face while they wait for you, another while they speak. */
export function CoachFace({
  waiting,
  shouting,
  speaking,
  height,
}: {
  waiting: Picture;
  shouting?: Picture;
  speaking: boolean;
  height: number;
}) {
  const loud = useSharedValue(0);
  useEffect(() => {
    loud.set(withTiming(speaking ? 1 : 0, { duration: speaking ? 90 : 260 }));
  }, [loud, speaking]);
  const style = useAnimatedStyle(() => ({ opacity: loud.get() }));
  return (
    <View>
      <CloseUp alt={waiting.alt} height={height} source={waiting.source} />
      {shouting ? (
        <Animated.View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, style]}
        >
          <CloseUp alt="" height={height} source={shouting.source} />
        </Animated.View>
      ) : null}
    </View>
  );
}
