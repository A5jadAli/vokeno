import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { FontSize, LineHeight, OnStage, Radius, space, VokaFonts } from '@/constants/theme';
import type { LanguageTrack } from '@/features/language/config';

import { PressableFace } from './press';
import { Scrubber } from './progress';

/** Back (an arrow, on pages) or close (a cross, on flows): 48 × 48, no face (§5). */
export function BackButton({
  variant = 'back',
  onPress,
}: {
  variant?: 'back' | 'close';
  onPress?: () => void;
}) {
  const router = useRouter();
  return (
    <PressableFace
      accessibilityLabel={variant === 'close' ? 'Close' : 'Go back'}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      radius={Radius.pill}
      style={styles.back}
    >
      <Icon color={OnStage.text} name={variant === 'close' ? 'x' : 'arrow-left'} />
    </PressableFace>
  );
}

/** The bar of a flow: close, the scrubber, and a counter in the script face. */
export function LessonBar({
  progress,
  counter,
  track,
  label = 'Lesson progress',
}: {
  /** 0 to 1; without it only the close shows. */
  progress?: number;
  counter?: string;
  track: LanguageTrack;
  label?: string;
}) {
  return (
    <View style={styles.bar}>
      <BackButton variant="close" />
      {progress === undefined ? null : <Scrubber label={label} track={track} value={progress} />}
      {counter ? <Text style={styles.counter}>{counter}</Text> : <View style={styles.end} />}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(1),
    minHeight: space(14),
    paddingEnd: space(2),
    paddingStart: space(1),
  },
  back: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: space(12),
    justifyContent: 'center',
    width: space(12),
  },
  counter: {
    color: OnStage.textFaint,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
    minWidth: space(11),
    textAlign: 'right',
  },
  end: { width: space(3) },
});
