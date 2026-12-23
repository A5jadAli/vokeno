import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BottomSheet } from '@/components/bottom-sheet';
import { PressableFace, StatusChip, Thumb } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText } from '@/components/lesson-ui';
import {
  FontSize,
  Frame,
  Grade,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import { languageStills } from '@/features/art/pictures';
import { useCoachingStore } from '@/features/coaching/store';
import { useHabits } from '@/features/habits/use-habits';
import { coursePosition } from '@/features/journey/course';
import { languageDetails, languageTracks, type LanguageTrack } from '@/features/language/config';
import { isLanguageOpen } from '@/features/launch/open';

/** What a language offers, said plainly where a language is chosen. */
export const languageAudience: Record<LanguageTrack, string> = {
  DE: 'From your first words to A1',
  ES: 'From your first words',
  EN: 'For people who know basic English',
  JA: 'From zero to your first conversations',
};

/** The bar of every tab: the language on the left, the streak on the right (§5, Top bar). */
export function TopBar({
  track,
  onTrack,
}: {
  track: LanguageTrack;
  onTrack: (track: LanguageTrack) => void;
}) {
  const router = useRouter();
  const { streak } = useHabits(track);
  return (
    <View style={styles.bar}>
      <LanguagePicker onChange={onTrack} track={track} />
      {streak.current > 0 ? (
        <PressableFace
          accessibilityLabel={`${streak.current} ${streak.current === 1 ? 'day' : 'days'} in a row. See your week`}
          onPress={() => router.push('/progress?focus=streak' as Href)}
          radius={Radius.pill}
          style={[styles.chip, styles.streak]}
        >
          <Icon
            color={OnStage.text}
            name="flame"
            size={IconSize.chip}
            weight={streak.practisedToday ? 'fill' : 'regular'}
          />
          <Text style={styles.count}>{streak.current}</Text>
        </PressableFace>
      ) : null}
    </View>
  );
}

/** The top of a tab with a title. Today has its frame instead. */
export function TabHeader({
  title,
  track,
  onTrack,
}: {
  title: string;
  track: LanguageTrack;
  onTrack: (track: LanguageTrack) => void;
}) {
  return (
    <View>
      <TopBar onTrack={onTrack} track={track} />
      <Text accessibilityRole="header" style={[lessonText.title, styles.title]}>
        {title}
      </Text>
    </View>
  );
}

/** One control for the active language; the sheet shows where you are in each one. */
export function LanguagePicker({
  track,
  onChange,
}: {
  track: LanguageTrack;
  onChange: (track: LanguageTrack) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PressableFace
        accessibilityLabel={`Learning ${languageDetails[track].name}. Change language`}
        onPress={() => setOpen(true)}
        radius={Radius.pill}
        style={styles.chip}
      >
        <View style={[styles.dot, { backgroundColor: Grade[track].grade }]} />
        <Text style={styles.name}>{languageDetails[track].name}</Text>
        <Icon color={OnStage.text} name="caret-down" size={IconSize.chip} />
      </PressableFace>
      <BottomSheet closeLabel="Close language list" onClose={() => setOpen(false)} visible={open}>
        {(close) => (
          <>
            <Text accessibilityRole="header" style={styles.sheetTitle}>
              Your languages
            </Text>
            <LanguageList
              onChoose={(item) => {
                onChange(item);
                close();
              }}
              track={track}
            />
          </>
        )}
      </BottomSheet>
    </>
  );
}

/** Each language with its still. One that is not ready says so and cannot be chosen. */
export function LanguageList({
  track,
  onChoose,
}: {
  track: LanguageTrack;
  onChoose: (track: LanguageTrack) => void;
}) {
  const progress = useCoachingStore((state) => state.foundations);
  const preferences = useCoachingStore((state) => state.preferences);
  // What can be opened comes first.
  const order = [...languageTracks].sort(
    (a, b) => Number(isLanguageOpen(b)) - Number(isLanguageOpen(a)),
  );
  return (
    <View accessibilityRole="radiogroup" style={styles.list}>
      {order.map((item) => {
        const { name } = languageDetails[item];
        const still = <Thumb kind="wide" source={languageStills[item].source} />;
        if (!isLanguageOpen(item))
          return (
            <View
              accessibilityLabel={`${name}. Coming soon`}
              accessible
              key={item}
              style={[styles.row, styles.later]}
            >
              <View style={styles.laterStill}>{still}</View>
              <Text style={[styles.rowTitle, styles.grow, styles.laterText]}>{name}</Text>
              <StatusChip label="Coming soon" />
            </View>
          );
        const selected = item === track;
        const position = coursePosition(progress, item, preferences[item].startAt);
        const where = !position.started
          ? languageAudience[item]
          : position.next
            ? `${position.finishedLessons} of ${position.totalLessons} parts done`
            : `All ${position.totalLessons} parts done`;
        return (
          <PressableFace
            accessibilityLabel={`${name}. ${where}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            key={item}
            onPress={() => onChoose(item)}
            radius={Radius.lg}
            style={[styles.row, selected && { borderColor: Grade[item].grade }]}
          >
            {still}
            <View style={styles.grow}>
              <Text style={styles.rowTitle}>{name}</Text>
              <Text style={styles.rowMeta}>{where}</Text>
            </View>
            <View
              style={[
                styles.radio,
                selected && {
                  borderColor: Grade[item].grade,
                  borderWidth: Stroke.radioSelected,
                },
              ]}
            />
          </PressableFace>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(3),
    justifyContent: 'space-between',
    minHeight: space(14),
    paddingHorizontal: space(4),
  },
  chip: {
    alignItems: 'center',
    backgroundColor: Frame.chip,
    borderColor: Frame.chipLine,
    borderRadius: Radius.pill,
    borderWidth: Stroke.hairline,
    flexDirection: 'row',
    gap: space(2),
    minHeight: space(10),
    paddingHorizontal: space(3.5),
  },
  streak: { gap: space(1), paddingHorizontal: space(3) },
  dot: { borderRadius: Radius.pill, height: space(2), width: space(2) },
  name: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  count: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  title: { paddingHorizontal: space(4) },
  sheetTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  list: { gap: space(2.5) },
  row: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: Radius.lg,
    borderWidth: Stroke.ring,
    flexDirection: 'row',
    gap: space(3),
    minHeight: space(16),
    padding: space(1.5),
    paddingEnd: space(3),
  },
  later: { paddingEnd: space(2) },
  laterStill: { opacity: Frame.dimmed },
  laterText: { color: OnStage.textSecondary },
  grow: { flex: 1 },
  rowTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.rowTitle,
  },
  rowMeta: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  radio: {
    borderColor: Palette.field,
    borderRadius: Radius.pill,
    borderWidth: Stroke.ring,
    height: space(5),
    width: space(5),
  },
});
