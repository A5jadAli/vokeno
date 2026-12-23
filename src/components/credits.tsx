import { useEffect, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Eyebrow, TitleCard } from '@/components/film';
import { lessonText } from '@/components/lesson-ui';
import {
  FontSize,
  Grade,
  LineHeight,
  Motion,
  OnStage,
  Palette,
  space,
  VokaFonts,
} from '@/constants/theme';
import { written } from '@/features/japanese/text';
import type { LanguageTrack } from '@/features/language/config';

/** The end of a scene (S18). It rolls up once and then holds still. */
export function Credits({
  title,
  cast,
  spoken,
  lines,
  notes,
  track,
  children,
}: {
  title: string;
  cast: string[];
  /** The learner said their lines, so they are in the cast. */
  spoken: boolean;
  lines: string[];
  notes: string[];
  track: LanguageTrack;
  /** Under the title: how it ended. */
  children?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const roll = useSharedValue(reduceMotion ? 1 : 0);
  useEffect(() => {
    roll.set(withTiming(1, { duration: Motion.credits, easing: Easing.out(Easing.cubic) }));
  }, [roll]);
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, roll.get() * 2),
    transform: [{ translateY: (1 - roll.get()) * Motion.creditsRise }],
  }));
  return (
    <Animated.View style={[styles.credits, style]}>
      <Eyebrow>Vokeno presents</Eyebrow>
      <TitleCard center size="creditsTitle">
        {title}
      </TitleCard>
      {children}
      {cast.length || spoken ? (
        <View style={styles.block}>
          <Eyebrow>Starring</Eyebrow>
          {cast.map((name) => (
            <Text key={name} style={styles.name}>
              {name}
            </Text>
          ))}
          {spoken ? (
            <Text style={[styles.name, styles.you]}>{cast.length ? 'and you' : 'You'}</Text>
          ) : null}
        </View>
      ) : null}
      {lines.length ? (
        <View style={styles.block}>
          <Eyebrow>Your lines</Eyebrow>
          {lines.map((line) => (
            <Text key={line} style={styles.line}>
              <Text style={{ color: Grade[track].grade }}>“</Text>
              {written(line)}
              <Text style={{ color: Grade[track].grade }}>”</Text>
            </Text>
          ))}
        </View>
      ) : null}
      <View style={styles.block}>
        {notes.map((note) => (
          <Text key={note} style={[lessonText.small, styles.centered]}>
            {note}
          </Text>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  credits: { alignItems: 'center', gap: space(4), paddingTop: space(10) },
  block: { alignItems: 'center', gap: space(1) },
  name: {
    color: OnStage.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.castName,
    lineHeight: LineHeight.castName,
    textAlign: 'center',
  },
  you: { color: Palette.lime },
  line: {
    color: OnStage.text,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.body,
    lineHeight: LineHeight.castName,
    textAlign: 'center',
  },
  centered: { textAlign: 'center' },
});
