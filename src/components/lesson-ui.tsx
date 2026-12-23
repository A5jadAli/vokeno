import { type PropsWithChildren } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type TextInputProps } from 'react-native';

import { useScreenTrack } from '@/components/accent-context';
import {
  Eyebrow,
  GroupRow,
  LessonBar,
  Notice,
  Option,
  PressableFace,
  PrimaryButton as FilmPrimary,
  ResultSheet,
  SecondaryButton,
  type ResultTone,
} from '@/components/film';
import { Line } from '@/components/line';
import { Icon, type IconName } from '@/components/icon';
import { AudioIconButton } from '@/components/lesson-audio-button';
import { lessonTextStyles as lessonText } from '@/components/lesson-text';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import { useReader } from '@/features/japanese/reader';
import { explain } from '@/features/japanese/text';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';

// What the learning flows share, made of the Film parts (docs/design-system.md).

/**
 * Settings for a box where the learner types an answer: no autocorrect, no autofill and, on
 * Android, no suggestion bar (Gboard ignores the plain flag in multi-line boxes, so the
 * visible-password keyboard is used: letters, umlauts by long press, but no suggestions).
 */
export const answerInputProps: TextInputProps = {
  autoCorrect: false,
  autoComplete: 'off',
  spellCheck: false,
  importantForAutofill: 'no',
  keyboardType: Platform.OS === 'android' ? 'visible-password' : 'default',
};

export { lessonText };

/** Close, then the session's progress. Without `progress` only the close shows. */
export function LessonTopBar({ progress, label }: { progress?: number; label?: string }) {
  const track = useScreenTrack() ?? 'DE';
  return <LessonBar counter={label} progress={progress} track={track} />;
}

/** The step's name over its question, in the language's grade. */
export function StepName({ children }: { children: string }) {
  return <Eyebrow track={useScreenTrack() ?? undefined}>{children}</Eyebrow>;
}

/** The main action, or with `tone="secondary"` one of two equal choices. */
export function PrimaryButton({
  tone = 'primary',
  busy,
  ...button
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: 'primary' | 'secondary';
  icon?: IconName;
  accessibilityLabel?: string;
  busy?: boolean;
}) {
  return tone === 'secondary' ? (
    <SecondaryButton {...button} />
  ) : (
    <FilmPrimary busy={busy} {...button} />
  );
}

/** A quiet action under the main one. `expanded` makes it open and close something in place. */
export function TextButton({
  title,
  onPress,
  icon,
  disabled = false,
  expanded,
}: {
  title: string;
  onPress: () => void;
  icon?: IconName;
  disabled?: boolean;
  expanded?: boolean;
}) {
  const color = disabled ? Palette.faint : OnStage.textSecondary;
  return (
    <PressableFace
      accessibilityLabel={title}
      accessibilityState={{ expanded }}
      disabled={disabled}
      onPress={onPress}
      radius={Radius.pill}
      style={styles.textButton}
    >
      {icon ? <Icon color={color} name={icon} size={IconSize.button} /> : null}
      <Text style={[styles.textButtonLabel, { color }]}>{title}</Text>
    </PressableFace>
  );
}

/** A right answer's title, varied a little so a session's thirtieth is not the same word. */
export const praise = (seed: number) =>
  ['Right', 'Nice', 'That’s it', 'Exactly', 'Spot on'][Math.abs(seed) % 5];

const tones = { correct: 'right', wrong: 'wrong', close: 'near' } satisfies Record<
  string,
  ResultTone
>;

/** The foot of a flow: the next action, or with `feedback` the result sheet around it. */
export function ActionBar({
  children,
  feedback,
}: PropsWithChildren<{
  feedback?: { tone: 'correct' | 'wrong' | 'close'; title: string; message?: string };
}>) {
  const reader = useReader();
  if (!feedback) return <View style={styles.actionBar}>{children}</View>;
  return (
    <ResultSheet
      message={feedback.message && explain(feedback.message, reader)}
      title={feedback.title}
      tone={tones[feedback.tone]}
    >
      {children}
    </ResultSheet>
  );
}

/** A full-width row: something to open, or with `choice` one option of a pick-one list. */
export function ActionRow({
  icon,
  title,
  subtitle,
  onPress,
  selected = false,
  trailing,
  choice = false,
}: {
  icon?: IconName;
  title: string;
  subtitle?: string;
  onPress: () => void;
  selected?: boolean;
  trailing?: string;
  choice?: boolean;
}) {
  const track = useScreenTrack() ?? undefined;
  if (choice)
    return (
      <Option
        label={title}
        meta={subtitle}
        onPress={onPress}
        state={selected ? 'selected' : 'idle'}
        track={track}
      />
    );
  return (
    <View style={styles.rowFace}>
      <GroupRow
        icon={icon}
        meta={[subtitle, trailing].filter(Boolean).join(' · ') || undefined}
        onPress={onPress}
        title={title}
      />
    </View>
  );
}

/** Something worth knowing, on the surface: a tip, an answer, a task. */
export function InfoCard({
  icon,
  title,
  children,
}: PropsWithChildren<{ icon: IconName; title: string }>) {
  return (
    <View style={styles.info}>
      <View style={styles.infoHeading}>
        <Icon color={OnStage.text} name={icon} size={IconSize.button} />
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      {typeof children === 'string' ? <Text style={styles.infoText}>{children}</Text> : children}
    </View>
  );
}

/** A voice that failed, or another problem that is not an answer. */
export const FlowNotice = ({ children }: { children: string }) =>
  children ? <Notice>{children}</Notice> : null;

/** A phrase of an older lesson: the line, its meaning, when to use it, and its sound. */
export function PhraseCard({
  phrase,
  speech,
}: {
  phrase: { target: string; meaning: string; use: string };
  speech: LessonAudio;
}) {
  return (
    <View style={styles.info}>
      <View style={styles.phraseRow}>
        <View style={styles.phraseCopy}>
          <Line style={lessonText.line}>{phrase.target}</Line>
          <Text style={lessonText.meaning}>{phrase.meaning}</Text>
        </View>
        <AudioIconButton label={`Hear: ${phrase.target}`} speech={speech} text={phrase.target} />
        <AudioIconButton
          label={`Hear slowly: ${phrase.target}`}
          rate={0.6}
          slow
          speech={speech}
          text={phrase.target}
        />
      </View>
      <Text style={lessonText.small}>{phrase.use}</Text>
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <View style={styles.section}>
      <Eyebrow>{children}</Eyebrow>
    </View>
  );
}

/** Opens a longer explanation in place: small print stays one tap away (§10). */
export function More({ open, onPress }: { open: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      aria-expanded={open}
      hitSlop={space(3)}
      onPress={onPress}
      style={styles.more}
    >
      <Text style={styles.moreText}>{open ? 'Less' : 'More'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  textButton: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: space(2),
    justifyContent: 'center',
    minHeight: space(12),
    paddingHorizontal: space(3),
  },
  textButtonLabel: {
    flexShrink: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    textAlign: 'center',
  },
  actionBar: {
    gap: space(1),
    paddingBottom: space(5),
    paddingHorizontal: space(4),
    paddingTop: space(3),
  },
  info: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2),
    padding: space(4),
  },
  infoHeading: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  infoTitle: {
    color: OnStage.text,
    flex: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  infoText: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  phraseRow: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  phraseCopy: { flex: 1, gap: space(0.5) },
  section: { marginTop: space(2) },
  rowFace: { backgroundColor: Palette.surface, borderRadius: Radius.lg, overflow: 'hidden' },
  more: { alignSelf: 'flex-start', paddingVertical: space(1) },
  moreText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});
