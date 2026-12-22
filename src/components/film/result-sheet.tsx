import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  useReducedMotion,
  withTiming,
  type EntryAnimationsValues,
  type ExitAnimationsValues,
} from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/icon';
import {
  FontSize,
  IconSize,
  LineHeight,
  Motion,
  OnStage,
  Palette,
  Radius,
  Shadow,
  space,
  VokaFonts,
} from '@/constants/theme';

// The result sheet and the note under the options (§5, §8): how a step says right, wrong or Almost.

export type ResultTone = 'right' | 'wrong' | 'near';

const looks: Record<ResultTone, { badge: string; mark: IconName; verdict: string }> = {
  right: { badge: Palette.right, mark: 'check', verdict: Palette.right },
  wrong: { badge: Palette.wrong, mark: 'x', verdict: Palette.wrong },
  // Field on surface is 4.4:1 at 18, under 4.5, so the Almost verdict is paper (§3).
  near: { badge: Palette.field, mark: 'approximate-equals', verdict: OnStage.text },
};

const easeIn = { duration: Motion.resultIn, easing: Easing.out(Easing.cubic) };
const easeOut = { duration: Motion.resultOut, easing: Easing.in(Easing.cubic) };

// As today: it rises from just below its own resting place (its height plus 24), fading in, and
// leaves the same way down. Never a spring.
function riseIn(values: EntryAnimationsValues) {
  'worklet';
  return {
    initialValues: {
      opacity: 0,
      transform: [{ translateY: values.targetHeight + Motion.resultRise }],
    },
    animations: {
      opacity: withTiming(1, easeIn),
      transform: [{ translateY: withTiming(0, easeIn) }],
    },
  };
}

function sinkOut(values: ExitAnimationsValues) {
  'worklet';
  return {
    initialValues: { opacity: 1, transform: [{ translateY: 0 }] },
    animations: {
      opacity: withTiming(0, easeOut),
      transform: [{ translateY: withTiming(values.currentHeight + Motion.resultRise, easeOut) }],
    },
  };
}

// With reduce motion: a fade in place. It passes ReduceMotion.Never, because it is the reduced
// form already; with the default, Reanimated would skip it and the sheet would jump.
function fadeIn() {
  'worklet';
  return {
    initialValues: { opacity: 0 },
    animations: { opacity: withTiming(1, { ...easeIn, reduceMotion: ReduceMotion.Never }) },
  };
}

function fadeOut() {
  'worklet';
  return {
    initialValues: { opacity: 1 },
    animations: { opacity: withTiming(0, { ...easeOut, reduceMotion: ReduceMotion.Never }) },
  };
}

/**
 * Right, wrong or Almost, fixed at the bottom over the action, always on surface: the badge 28
 * with its black mark, the verdict in the result's colour (paper for Almost), the reason, then the
 * primary button (children). Announced politely, the verdict as a header.
 */
export function ResultSheet({
  tone,
  title,
  message,
  children,
  testID,
}: {
  tone: ResultTone;
  title: string;
  message?: string;
  children: ReactNode;
  testID?: string;
}) {
  const reduceMotion = useReducedMotion();
  const look = looks[tone];
  return (
    <Animated.View
      entering={reduceMotion ? fadeIn : riseIn}
      exiting={reduceMotion ? fadeOut : sinkOut}
      // A new result is a new sheet, so a change of verdict rises again rather than morphing.
      key={`${tone}-${title}`}
      style={styles.sheet}
      testID={testID}
    >
      <View accessibilityLiveRegion="polite" style={styles.copy}>
        <View style={styles.verdict}>
          <View style={[styles.badge, { backgroundColor: look.badge }]}>
            <Icon color={Palette.black} name={look.mark} size={IconSize.chip} />
          </View>
          <Text accessibilityRole="header" style={[styles.title, { color: look.verdict }]}>
            {title}
          </Text>
        </View>
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
      <View style={styles.action}>{children}</View>
    </Animated.View>
  );
}

/** The reason under the options after a wrong pick (S12): ✗ 16 and the words, in wrong. */
export function WrongNote({ children, testID }: { children: string; testID?: string }) {
  return (
    <View style={styles.note} testID={testID}>
      <Icon color={Palette.wrong} name="x" size={IconSize.chip} />
      <Text style={styles.noteText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Palette.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    boxShadow: Shadow.sheet,
    gap: space(2.5),
    paddingBottom: space(5),
    paddingHorizontal: space(4),
    paddingTop: space(5),
  },
  copy: { gap: space(2.5) },
  verdict: { alignItems: 'center', flexDirection: 'row', gap: space(2.5) },
  badge: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: space(7),
    justifyContent: 'center',
    width: space(7),
  },
  title: {
    flex: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  message: {
    color: OnStage.text,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  // The mock's button sits 6 further down than the sheet's gap of 10.
  action: { marginTop: space(1.5) },
  note: { alignItems: 'center', flexDirection: 'row', gap: space(1.5) },
  noteText: {
    color: Palette.wrong,
    flex: 1,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});
