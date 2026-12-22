import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { lessonText } from '@/components/lesson-ui';
import { RadioRow } from '@/components/radio-row';
import { OnStage, space, VokaFonts } from '@/constants/theme';
import {
  remindersSupported,
  requestReminderPermission,
} from '@/features/habits/reminder-scheduler';
import { reminderSlots, useReminderStore, type ReminderChoice } from '@/features/habits/reminders';

const choices: { value: ReminderChoice; label: string; time?: string }[] = [
  ...(Object.keys(reminderSlots) as (keyof typeof reminderSlots)[]).map((slot) => ({
    value: slot,
    label: reminderSlots[slot].label,
    time: reminderSlots[slot].time,
  })),
  { value: 'off', label: 'No reminder' },
];

/**
 * Pick a daily reminder time. Turning reminders on asks for notification permission; if the
 * phone blocks it, the learner sees why and how to fix it instead of a silent failure.
 */
export function ReminderPicker() {
  const choice = useReminderStore((state) => state.choice);
  const setChoice = useReminderStore((state) => state.setChoice);
  const [blocked, setBlocked] = useState(false);
  if (!remindersSupported) return null;

  const pick = async (value: ReminderChoice) => {
    setBlocked(false);
    if (value === 'off') {
      setChoice('off');
      return;
    }
    const granted = await requestReminderPermission().catch(() => false);
    if (granted) setChoice(value);
    else {
      setChoice('off');
      setBlocked(true);
    }
  };

  return (
    <View accessibilityRole="radiogroup" style={styles.list}>
      {choices.map((option) => (
        <RadioRow
          key={option.value}
          label={option.time ? `${option.label} · ${option.time}` : option.label}
          onPress={() => void pick(option.value)}
          selected={choice === option.value}
        />
      ))}
      {blocked ? (
        <Text accessibilityRole="alert" style={lessonText.small}>
          Notifications are turned off for Vokeno.{' '}
          <Text
            accessibilityRole="link"
            onPress={() => void Linking.openSettings()}
            style={styles.link}
          >
            Open phone settings
          </Text>{' '}
          to allow them, then choose a time again.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space(2.5) },
  link: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    textDecorationLine: 'underline',
  },
});
