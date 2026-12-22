import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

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
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import { weekDayStateNames, type WeekDayState } from '@/features/habits/practice-log';
import type { LanguageTrack } from '@/features/language/config';

// Progress parts (§5): the scrubber and the week strip.

/**
 * Lesson, level and audio progress: a 4 track at paper 16%, the grade fill from the start side
 * (right to left too), and a paper knob 10 at the fill's end.
 */
export function Scrubber({
  value,
  track,
  label,
  testID,
}: {
  /** 0 to 1. */
  value: number;
  track: LanguageTrack;
  label: string;
  testID?: string;
}) {
  const share = Math.min(1, Math.max(0, value));
  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(share * 100) }}
      accessible
      style={styles.scrubber}
      testID={testID}
    >
      <View
        style={[styles.fill, { backgroundColor: Grade[track].grade, width: `${share * 100}%` }]}
      >
        <View style={styles.knob} />
      </View>
    </View>
  );
}

/**
 * Seven days, Monday first, as weekView gives them, one look per state the streak knows (§5), each
 * also spoken: practised, paper with a black filled flame; today and not yet practised, a 2 paper
 * ring with a paper initial; a rest day (it keeps the streak), raised with a moon in dim; missed,
 * no face and a 1.5 edge outline; coming up, or before you started, raised with a faint initial.
 */
export function WeekStrip({
  days,
  testID,
}: {
  days: { day: string; label: string; state: WeekDayState }[];
  testID?: string;
}) {
  return (
    <View style={styles.week} testID={testID}>
      {days.map((day) => (
        <View
          accessibilityLabel={`${day.day}: ${weekDayStateNames[day.state]}`}
          accessible
          key={day.day}
          style={styles.day}
        >
          <View
            style={[styles.circle, faces[day.state]]}
            testID={testID ? `${testID}-${day.state}` : undefined}
          >
            {/* Today's ring sits outside the circle, as the mock draws it, so the circle stays 32. */}
            {day.state === 'today' ? <View style={styles.todayRing} /> : null}
            {day.state === 'done' ? (
              <Icon color={Palette.black} name="flame" size={IconSize.chip} weight="fill" />
            ) : day.state === 'rest' ? (
              <Icon color={OnStage.textSecondary} name="moon" size={IconSize.chip} />
            ) : null}
          </View>
          <Text
            style={[
              styles.initial,
              { color: day.state === 'today' ? OnStage.text : OnStage.textFaint },
            ]}
          >
            {day.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

// Each state's face; raised (styles.circle) for a rest day, a day coming up and a day before you started.
const faces = {
  done: { backgroundColor: Palette.paper },
  today: { backgroundColor: 'transparent' },
  rest: null,
  missed: {
    backgroundColor: 'transparent',
    borderColor: Palette.edge,
    borderWidth: Stroke.control,
  },
  future: null,
  before: null,
} satisfies Record<WeekDayState, ViewStyle | null>;

const styles = StyleSheet.create({
  scrubber: {
    backgroundColor: OnStage.track,
    borderRadius: Radius.pill,
    flex: 1,
    height: space(1),
  },
  fill: { borderRadius: Radius.pill, height: '100%' },
  knob: {
    backgroundColor: Palette.paper,
    borderRadius: Radius.pill,
    end: -space(1.25),
    height: space(2.5),
    position: 'absolute',
    top: -space(0.75),
    width: space(2.5),
  },
  week: { flexDirection: 'row', gap: space(1.5) },
  day: { alignItems: 'center', flex: 1, gap: space(1) },
  circle: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: space(8),
    justifyContent: 'center',
    width: space(8),
  },
  todayRing: {
    borderColor: Palette.paper,
    borderRadius: Radius.pill,
    borderWidth: Stroke.ring,
    bottom: -Stroke.ring,
    end: -Stroke.ring,
    position: 'absolute',
    start: -Stroke.ring,
    top: -Stroke.ring,
  },
  initial: {
    fontFamily: VokaFonts.body,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
  },
});
