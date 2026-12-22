import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { PressableFace, Segmented } from '@/components/film';
import { Icon } from '@/components/icon';
import { ActionBar, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { Page } from '@/components/page';
import { TestDatePicker } from '@/components/test-date-picker';
import { IconSize, OnStage, Palette, Radius, space, Stroke } from '@/constants/theme';
import { defaultGoalLevel, goalLevels } from '@/features/coaching/goal-plan';
import { testDateFor, useCoachingStore } from '@/features/coaching/store';
import { exams } from '@/features/foundations/level-status';
import type { LessonLevel } from '@/features/foundations/types';
import { useLanguageSelection } from '@/features/language/selection';
import { isLevelOpen } from '@/features/launch/open';
import { formatTestDate, parseDateOnly, toDateOnly } from '@/features/profile/test-date';

function initialDate(saved: string | null) {
  const parsed = parseDateOnly(saved);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsed && parsed >= today) return parsed;
  const nextMonth = new Date();
  nextMonth.setHours(12, 0, 0, 0);
  nextMonth.setDate(nextMonth.getDate() + 30);
  return nextMonth;
}

/** Your goal (S34): the level and the day. Today and You plan towards it. */
export default function TestDateScreen() {
  const router = useRouter();
  const track = useLanguageSelection((state) => state.track);
  const savedDate = useCoachingStore((state) => testDateFor(state, track));
  const setTestDate = useCoachingStore((state) => state.setTestDate);
  const choices = useCoachingStore((state) => state.preferences[track]);
  const progress = useCoachingStore((state) => state.foundations);
  const levels = goalLevels(track).filter((level) => isLevelOpen(track, level));
  const [level, setLevel] = useState<LessonLevel>(() => {
    const wanted = choices.goalLevel ?? defaultGoalLevel(progress, track, choices.startAt);
    return levels.includes(wanted) ? wanted : (levels[0] ?? wanted);
  });
  const [draft, setDraft] = useState(() => initialDate(savedDate));
  const [pickerVisible, setPickerVisible] = useState(Platform.OS !== 'android');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exam = exams[track]?.[level];

  return (
    <ScreenTrack track={track}>
      <Page
        footer={
          <ActionBar>
            <PrimaryButton
              onPress={() => {
                setTestDate(track, toDateOnly(draft), level);
                router.back();
              }}
              title="Save goal"
            />
            {savedDate ? (
              <TextButton
                onPress={() => {
                  setTestDate(track, null);
                  router.back();
                }}
                title="Remove goal"
              />
            ) : null}
          </ActionBar>
        }
        lead="For an exam, a visa or a move. Vokeno plans your weeks to get there. It does not book the exam."
        title={levels.length > 1 ? 'Which level, and by when?' : `${level}, by when?`}
      >
        {levels.length > 1 ? (
          <Segmented
            onChange={setLevel}
            options={levels.map((item) => ({ value: item, label: item }))}
            value={level}
          />
        ) : null}
        {exam ? <Text style={lessonText.lead}>Exam: {exam}</Text> : null}
        {Platform.OS === 'android' ? (
          <PressableFace
            accessibilityLabel={`Choose goal date. Now ${formatTestDate(toDateOnly(draft))}`}
            onPress={() => setPickerVisible(true)}
            radius={Radius.md}
            style={styles.date}
          >
            <Text style={styles.dateText}>{formatTestDate(toDateOnly(draft))}</Text>
            <Icon color={OnStage.text} name="calendar-blank" size={IconSize.default} />
          </PressableFace>
        ) : null}
        {pickerVisible ? (
          <View style={Platform.OS === 'android' ? undefined : styles.picker}>
            <TestDatePicker
              minimumDate={today}
              onChange={(value, dismissed) => {
                if (!dismissed) setDraft(value);
                if (Platform.OS === 'android') setPickerVisible(false);
              }}
              value={draft}
            />
          </View>
        ) : null}
      </Page>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  date: {
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderColor: Palette.field,
    borderRadius: Radius.md,
    borderWidth: Stroke.control,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: space(14),
    paddingHorizontal: space(4),
  },
  dateText: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.text },
  picker: { backgroundColor: Palette.surface, borderRadius: Radius.lg, padding: space(3) },
});
