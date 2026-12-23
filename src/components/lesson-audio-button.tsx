import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { PressableFace } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonTextStyles } from '@/components/lesson-text';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { written } from '@/features/japanese/text';

/**
 * Plays one line. `main` is the step's one play button (paper, 56); the others are 48, raised on
 * the stage and black on script paper. `slow` says so in a word.
 */
export function AudioIconButton({
  speech,
  text,
  label,
  speaker,
  rate = 0.9,
  slow = false,
  main = false,
  onPaper = false,
}: {
  speech: LessonAudio;
  text: string;
  label: string;
  /** The character who says it, for a line from a scene or story. */
  speaker?: string;
  rate?: number;
  slow?: boolean;
  main?: boolean;
  onPaper?: boolean;
}) {
  const active = speech.activeText === text && speech.activeRate === rate && speech.busy;
  const loading = active && speech.loading;
  const ink = main ? Palette.black : onPaper ? Paper.face : OnStage.text;
  const face = main ? Palette.paper : onPaper ? Palette.black : Palette.raised;
  return (
    <PressableFace
      accessibilityLabel={written(label)}
      accessibilityState={{ busy: loading, selected: active }}
      onPress={() =>
        active
          ? speech.stop()
          : void (speaker ? speech.play(text, rate, speaker) : speech.play(text, rate))
      }
      radius={Radius.pill}
      style={[styles.round, main && styles.main, slow && styles.slow, { backgroundColor: face }]}
    >
      {loading ? (
        <ActivityIndicator color={ink} size="small" />
      ) : slow && !active ? (
        <Text style={[styles.slowText, { color: ink }]}>Slow</Text>
      ) : (
        <Icon
          color={ink}
          name={active ? 'stop' : main ? 'play' : 'speaker-high'}
          size={main ? IconSize.default : IconSize.button}
          weight={main || active ? 'fill' : 'regular'}
        />
      )}
    </PressableFace>
  );
}

/** The step's play button with its slow twin, for a line to listen to. */
export function ListenControls({
  speech,
  text,
  label = 'Play the audio',
}: {
  speech: LessonAudio;
  text: string;
  label?: string;
}) {
  return (
    <View style={styles.controls}>
      <AudioIconButton label={label} main speech={speech} text={text} />
      <AudioIconButton label={`${label} slowly`} rate={0.6} slow speech={speech} text={text} />
    </View>
  );
}

/** Play with its words beside it, for a page about one sentence. */
export function LessonAudioButton({
  speech,
  text,
  label,
  rate = 0.82,
}: {
  speech: LessonAudio;
  text: string;
  label: string;
  rate?: number;
}) {
  const own = speech.activeText === text && speech.activeRate === rate;
  return (
    <View style={styles.labelled}>
      <View style={styles.controls}>
        <AudioIconButton label={label} main rate={rate} speech={speech} text={text} />
        <Text style={[lessonTextStyles.lead, styles.grow]}>{label}</Text>
      </View>
      {own && speech.error ? (
        <Text accessibilityRole="alert" style={lessonTextStyles.small}>
          {speech.error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  round: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: space(12),
    justifyContent: 'center',
    minWidth: space(12),
  },
  main: { height: space(14), width: space(14) },
  slow: { paddingHorizontal: space(3) },
  slowText: {
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  controls: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  labelled: { gap: space(2) },
  grow: { flex: 1 },
});
