import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import {
  FontSize,
  Grade,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  Tracking,
  VokaFonts,
} from '@/constants/theme';
import type { LanguageTrack } from '@/features/language/config';

// Parts that say something and are not pressed (§5): the notice, the status chip, the level pill.

/**
 * A problem that is not an answer: a voice that failed to play, offline inside a flow. Never
 * wrong-red, which only means a wrong answer. Announced as an alert (only that: an added live
 * region would make Android read it twice). The icon centres on the first line, measured, so it
 * stays beside the text when the phone's text is larger.
 */
export function Notice({ children, testID }: { children: string; testID?: string }) {
  const [firstLine, setFirstLine] = useState<number>(LineHeight.label);
  return (
    <View accessibilityRole="alert" accessible style={styles.notice} testID={testID}>
      <View style={{ marginTop: Math.max(0, (firstLine - IconSize.button) / 2) }}>
        <Icon color={OnStage.text} name="warning" size={IconSize.button} />
      </View>
      <Text
        onTextLayout={(event) => {
          const line = event.nativeEvent.lines[0];
          if (line) setFirstLine(line.height);
        }}
        style={styles.noticeText}
      >
        {children}
      </Text>
    </View>
  );
}

/** Scene number, step name or section label: small bold capitals, in the grade or quiet. */
export function Eyebrow({ children, track }: { children: string; track?: LanguageTrack }) {
  return (
    <Text style={[styles.eyebrow, { color: track ? Grade[track].grade : OnStage.textFaint }]}>
      {children}
    </Text>
  );
}

/** A state in a word, such as "Behind" on the goal card. The word carries it; no feedback colour. */
export function StatusChip({ label, testID }: { label: string; testID?: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: Palette.raised }]} testID={testID}>
      <Text style={[styles.chipText, { color: OnStage.textSecondary }]}>{label}</Text>
    </View>
  );
}

/** A level, such as "A1", in the language's grade. */
export function LevelPill({
  label,
  track,
  testID,
}: {
  label: string;
  track: LanguageTrack;
  testID?: string;
}) {
  return (
    <View style={[styles.chip, { backgroundColor: Grade[track].pill }]} testID={testID}>
      <Text style={[styles.chipText, { color: Grade[track].grade }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    alignItems: 'flex-start',
    backgroundColor: Palette.surface,
    borderRadius: Radius.md,
    flexDirection: 'row',
    gap: space(2),
    padding: space(3),
  },
  noticeText: {
    color: OnStage.text,
    flex: 1,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  eyebrow: {
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.eyebrow,
    letterSpacing: Tracking.eyebrow,
    lineHeight: LineHeight.eyebrow,
    textTransform: 'uppercase',
  },
  // Its row centres it beside the text; in a column, give it a row of its own.
  chip: {
    alignItems: 'center',
    borderRadius: Radius.xs,
    justifyContent: 'center',
    minHeight: space(6),
    paddingHorizontal: space(2),
  },
  chipText: {
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
  },
});
