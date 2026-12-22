import { useEffect, useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { Motion, OnStage, Palette, Radius, Shadow, space } from '@/constants/theme';

// The sheet (§5, §8): language, reminder, goal and checkpoint. SheetSurface is its look alone;
// Sheet adds the motion, the scrim and closing.

/** The sheet's face: surface, 24 at the top, a 36 × 4 handle, padding 20 16, a gap of 10. */
export function SheetSurface({
  children,
  bottomInset = 0,
  testID,
}: {
  children: ReactNode;
  bottomInset?: number;
  testID?: string;
}) {
  return (
    <View style={[styles.sheet, { paddingBottom: space(5) + bottomInset }]} testID={testID}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.handle}
      />
      {children}
    </View>
  );
}

/**
 * A sheet from the bottom edge. It opens on today's spring, follows the finger (0.15 as far past
 * the top), and on release closes past 25% of its height or on a flick, or springs back; either
 * way the motion starts at the finger's speed, and a new touch stops it. A close with no flick
 * (the scrim, Back, a choice) takes 220 ms. With reduce motion every move is a 220 ms move with no
 * spring, passing ReduceMotion.Never so it plays; the drag still follows the finger.
 */
export function Sheet({
  visible,
  onClose,
  closeLabel,
  children,
  testID,
}: {
  visible: boolean;
  onClose: () => void;
  /** The scrim's label for the screen reader, such as "Close languages". */
  closeLabel: string;
  /** Content, or a function that receives `close` to slide the sheet away (after a choice). */
  children: ReactNode | ((close: () => void) => ReactNode);
  testID?: string;
}) {
  const { height: screen } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const [height, setHeight] = useState(screen);
  // 0 is fully open; `screen` is fully below the screen edge.
  const offset = useSharedValue(screen);
  // Where the sheet was when the touch began, so a drag that interrupts a moving sheet starts there.
  const start = useSharedValue(0);
  // Whether that touch stopped a moving sheet (rather than landing on one at rest).
  const stopped = useSharedValue(false);

  const plain = { duration: Motion.sheetClose, reduceMotion: ReduceMotion.Never };

  useEffect(() => {
    if (!visible) return;
    offset.set(screen);
    offset.set(reduceMotion ? withTiming(0, plain) : withSpring(0, Motion.sheetSpring));
    // The open runs once per showing; reduce motion is read as it opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offset, screen, visible]);

  const finish = () => onClose();
  // A close with no flick: 220 ms, then the parent is told.
  const close = () =>
    offset.set(
      withTiming(screen, plain, (done) => {
        if (done) scheduleOnRN(finish);
      }),
    );

  const pan = Gesture.Pan()
    // Taps on rows still work; only a clear vertical drag moves the sheet.
    .activeOffsetY([-8, 8])
    .onBegin(() => {
      // A new touch stops a sheet that is still moving, where it is.
      stopped.set(offset.get() !== 0);
      cancelAnimation(offset);
      start.set(offset.get());
    })
    .onUpdate((event) => {
      const next = start.get() + event.translationY;
      // Past the top it moves 0.15 as far as the finger.
      offset.set(next > 0 ? next : next * Motion.sheetRubberBand);
    })
    .onEnd((event) => {
      const closing =
        offset.get() > height * Motion.sheetCloseShare || event.velocityY > Motion.sheetFlick;
      const target = closing ? screen : 0;
      const after = (done?: boolean) => {
        'worklet';
        if (done && closing) scheduleOnRN(finish);
      };
      // The motion starts at the finger's speed; with reduce motion, a plain move.
      if (reduceMotion) offset.set(withTiming(target, plain, after));
      else
        offset.set(withSpring(target, { ...Motion.sheetSpring, velocity: event.velocityY }, after));
    })
    .onFinalize((_event, success) => {
      // A touch that stopped a moving sheet but never became a drag: back to open from where it
      // stopped. A tap on a sheet at rest (a row, a button) changes nothing.
      if (success || !stopped.get()) return;
      if (reduceMotion) offset.set(withTiming(0, plain));
      else offset.set(withSpring(0, Motion.sheetSpring));
    });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
  const scrimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(offset.get(), [0, Math.min(height, screen)], [1, 0], 'clamp'),
  }));

  if (!visible) return null;
  return (
    <Modal
      animationType="none"
      navigationBarTranslucent
      onRequestClose={close}
      statusBarTranslucent
      transparent
      visible
    >
      <GestureHandlerRootView style={styles.root}>
        <Animated.View style={[styles.scrim, scrimStyle]}>
          <Pressable
            accessibilityLabel={closeLabel}
            accessibilityRole="button"
            onPress={close}
            style={styles.fill}
            testID={testID ? `${testID}-scrim` : undefined}
          />
        </Animated.View>
        <GestureDetector gesture={pan}>
          <Animated.View
            onLayout={(event) => setHeight(event.nativeEvent.layout.height)}
            style={sheetStyle}
          >
            <SheetSurface bottomInset={insets.bottom} testID={testID}>
              {typeof children === 'function' ? children(close) : children}
            </SheetSurface>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: OnStage.scrim },
  fill: { flex: 1 },
  sheet: {
    backgroundColor: Palette.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    boxShadow: Shadow.sheet,
    gap: space(2.5),
    paddingHorizontal: space(4),
    paddingTop: space(5),
  },
  // 36 × 4 in edge, 8 into the top padding, and 4 more than the gap above the content, as the
  // mock draws it.
  handle: {
    alignSelf: 'center',
    backgroundColor: Palette.edge,
    borderRadius: Radius.pill,
    height: space(1),
    marginBottom: space(1),
    marginTop: -space(2),
    width: space(9),
  },
});
