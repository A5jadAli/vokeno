import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { OnStage, Radius, space } from '@/constants/theme';

/** A thin progress bar whose fill springs to its new value, optionally from an earlier one. */
export function ProgressFill({
  value,
  color,
  height = space(1),
  from = 0,
}: {
  value: number;
  color: string;
  height?: number;
  /** Where the fill starts, so a completion can show progress moving forward. */
  from?: number;
}) {
  const [width, setWidth] = useState(0);
  const fill = useSharedValue(Math.max(0, Math.min(1, from)));
  useEffect(() => {
    fill.value = withSpring(Math.max(0, Math.min(1, value)), { damping: 20, stiffness: 140 });
  }, [fill, value]);
  // Nothing done is an empty track; any progress shows at least a round cap.
  const style = useAnimatedStyle(() => ({
    width: fill.value <= 0.001 ? 0 : Math.max(height, fill.value * width),
  }));
  return (
    <View
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={{
        backgroundColor: OnStage.track,
        borderRadius: Radius.pill,
        flex: 1,
        height,
        overflow: 'hidden',
      }}
    >
      <Animated.View
        style={[{ backgroundColor: color, borderRadius: Radius.pill, height }, style]}
      />
    </View>
  );
}
