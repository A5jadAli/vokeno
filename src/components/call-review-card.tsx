import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Eyebrow, PaperPage, paperText, Slug } from '@/components/film';
import { Icon } from '@/components/icon';
import { AudioIconButton } from '@/components/lesson-audio-button';
import { lessonText, TextButton } from '@/components/lesson-ui';
import { Line } from '@/components/line';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import type { CallReview } from '@/features/conversation/backend';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { useReader } from '@/features/japanese/reader';
import { explain, inline } from '@/features/japanese/text';
import type { UnitCallPhrase } from '../../supabase/functions/_shared/unit-calls';

type Props = {
  review: CallReview | null;
  pending: boolean;
  error: string;
  phrases: (UnitCallPhrase & { used: boolean })[];
  /** False when the call was too short to judge, so no phrase was moved in review. */
  scheduled: boolean;
  speech: LessonAudio;
  accent: string;
};

/**
 * After a unit call: what to say differently, one tip, which of the unit's phrases came up, and
 * what the coach will remember. Phrases not used come back in tomorrow's review.
 */
export function CallReviewCard({
  review,
  pending,
  error,
  phrases,
  scheduled,
  speech,
  accent,
}: Props) {
  const router = useRouter();
  const reader = useReader();
  const avoided = phrases.filter((item) => !item.used);
  return (
    <Animated.View entering={FadeInDown.duration(260)} style={styles.stack}>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        What the coach noticed
      </Text>
      {pending ? (
        <Text accessibilityLiveRegion="polite" style={lessonText.lead}>
          Reviewing what you said…
        </Text>
      ) : error ? (
        <Text accessibilityRole="alert" style={lessonText.lead}>
          {error}
        </Text>
      ) : review ? (
        <PaperPage>
          <Slug>Your lines, with notes</Slug>
          {review.corrections.length ? (
            review.corrections.map((item) => (
              <View key={`${item.said}-${item.better}`}>
                <Line style={styles.said}>{item.said}</Line>
                <View style={styles.better}>
                  <Line style={[styles.betterText, styles.grow]}>{item.better}</Line>
                  <AudioIconButton
                    label={`Hear: ${item.better}`}
                    onPaper
                    speech={speech}
                    text={item.better}
                  />
                </View>
                <Text style={paperText.small}>{explain(item.why, reader)}</Text>
              </View>
            ))
          ) : (
            <Text style={paperText.body}>Nothing to correct this time.</Text>
          )}
          {review.tip ? <Text style={paperText.body}>{explain(review.tip, reader)}</Text> : null}
        </PaperPage>
      ) : null}

      <Eyebrow>Lines from the scene</Eyebrow>
      <View style={styles.chips}>
        {phrases.map((item) => (
          <View
            accessibilityLabel={`${item.say}: ${item.used ? 'used' : 'not used yet'}`}
            accessible
            key={item.say}
            style={[styles.chip, item.used && { borderColor: accent }]}
          >
            <Icon
              color={item.used ? accent : OnStage.textSecondary}
              name={item.used ? 'check' : 'circle'}
              size={IconSize.chip}
            />
            <Text style={styles.chipText}>{inline(item.say, reader)}</Text>
          </View>
        ))}
      </View>
      {scheduled ? (
        <Text style={lessonText.small}>
          {avoided.length
            ? 'The ones you did not use come back in tomorrow’s review.'
            : 'You used every line from the scene.'}
        </Text>
      ) : null}

      {review?.facts.length ? (
        <>
          <Eyebrow>Your coach will remember</Eyebrow>
          {review.facts.map((fact) => (
            <Text key={fact} style={lessonText.lead}>
              · {fact}
            </Text>
          ))}
          <TextButton
            onPress={() => router.push('/coach-memory' as Href)}
            title="See or change what it remembers"
          />
        </>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space(3) },
  grow: { flex: 1 },
  said: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    textDecorationLine: 'line-through',
  },
  better: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  betterText: {
    color: Paper.text,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  chip: {
    alignItems: 'center',
    borderColor: Palette.edge,
    borderRadius: Radius.md,
    borderWidth: Stroke.control,
    flexDirection: 'row',
    gap: space(1.5),
    paddingHorizontal: space(3),
    paddingVertical: space(2),
  },
  chipText: {
    color: OnStage.text,
    flexShrink: 1,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});
