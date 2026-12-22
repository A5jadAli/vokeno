import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Eyebrow, Group, GroupRow, LevelPill, WeekStrip } from '@/components/film';
import { BottomSheet } from '@/components/bottom-sheet';
import { lessonText, More } from '@/components/lesson-ui';
import { ProgressFill } from '@/components/motion';
import { LanguagePicker } from '@/components/tab-header';
import { AppScreen, useRevealInScroll } from '@/components/voka-ui';
import {
  FontSize,
  Grade,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import { useAssessmentStore } from '@/features/assessment/store';
import { useAuthSession } from '@/features/auth/use-auth-session';
import { testDateFor, useCoachingStore } from '@/features/coaching/store';
import { useHabits } from '@/features/habits/use-habits';
import {
  courseLevels,
  coursePosition,
  courseUnits,
  levelProgress,
} from '@/features/journey/course';
import { useSelectedLanguage } from '@/features/language/selection';
import { showsUnfinished } from '@/features/launch/open';
import { getProfileDisplayName, getProfileInitials } from '@/features/profile/name';
import { formatTestDate } from '@/features/profile/test-date';
import { reviewSummary } from '@/features/review/schedule';
import { passOn } from '@/features/pass/access';

/** You (S6): what you can do now, this week, and everything about you and the app. */
export default function YouScreen() {
  const router = useRouter();
  const { focus } = useLocalSearchParams<{ focus?: string }>();
  const weekSection = useRef<View>(null);
  const [streakInfo, setStreakInfo] = useState(false);
  const [signalsOpen, setSignalsOpen] = useState(false);
  const [track, setTrack] = useSelectedLanguage();
  const { loading, session } = useAuthSession();
  const signedIn = Boolean(session && !session.user.is_anonymous);
  const name = getProfileDisplayName({
    email: session?.user.email,
    isPermanent: signedIn,
    metadata: session?.user.user_metadata,
  });
  const progress = useCoachingStore((state) => state.foundations);
  const startAt = useCoachingStore((state) => state.preferences[track].startAt);
  const signals = useCoachingStore((state) => state.signals).filter(
    (signal) => signal.track === track,
  );
  const testDate = useCoachingStore((state) => testDateFor(state, track));
  const assessed = useAssessmentStore((state) => state.assessments[track]);
  const { streak, week } = useHabits(track);
  const position = coursePosition(progress, track, startAt);
  const levels = courseLevels(track, progress);
  const here =
    levels.find((section) => section.groups.some((group) => group.id === position.unit?.id)) ??
    levels.find((section) => section.groups.length > 0)!;
  const { text, value } = levelProgress(here);
  const canDo = courseUnits(track, progress)
    .filter((unit) => unit.kind === 'unit' && unit.done === unit.lessons.length)
    .slice(-3)
    .map((unit) => unit.canDo);
  const words = reviewSummary(progress, track);
  const go = (href: string) => router.push(href as Href);

  return (
    <AppScreen activeNav="you">
      <RevealOnOpen target={weekSection} when={focus === 'streak'} />
      <View style={styles.page}>
        <View style={styles.header}>
          <View importantForAccessibility="no-hide-descendants" style={styles.avatar}>
            <Text maxFontSizeMultiplier={1.2} style={styles.initials}>
              {loading ? '' : getProfileInitials(name)}
            </Text>
          </View>
          <View style={styles.grow}>
            <Text accessibilityRole="header" numberOfLines={2} style={lessonText.prompt}>
              {loading ? ' ' : signedIn ? name : 'You'}
            </Text>
          </View>
          <LanguagePicker onChange={setTrack} track={track} />
        </View>

        <View style={styles.card}>
          <View style={styles.levelTop}>
            <LevelPill label={here.level} track={track} />
            <Text style={styles.level}>
              {here.reached ? `${here.level} finished` : `Working towards ${here.level}`}
            </Text>
          </View>
          <View style={styles.bar}>
            <ProgressFill color={Grade[track].grade} value={value} />
          </View>
          <Text style={lessonText.small}>
            {[text, words.learning ? `${words.learning} phrases learned` : '']
              .filter(Boolean)
              .join(' · ')}
          </Text>
          {canDo.length ? (
            <View style={styles.canDo}>
              <Eyebrow>You can now</Eyebrow>
              {canDo.map((item) => (
                <Text key={item} style={styles.canDoText}>
                  {item}
                </Text>
              ))}
            </View>
          ) : null}
        </View>

        {/* Opened from the streak chip, this screen lands here rather than at its top. */}
        <View ref={weekSection} style={styles.section}>
          <Eyebrow>
            {streak.current
              ? `${streak.current} ${streak.current === 1 ? 'day' : 'days'} in a row`
              : 'This week'}
          </Eyebrow>
          <WeekStrip days={week} />
          {streakInfo ? (
            <Text style={lessonText.small}>
              Days you practise any language. One missed day a week counts as a rest day, and
              nothing you have learned is lost when a run ends.
              {streak.best > streak.current ? ` Your longest run is ${streak.best} days.` : ''}
            </Text>
          ) : null}
          <More onPress={() => setStreakInfo(!streakInfo)} open={streakInfo} />
        </View>

        <Group>
          {signedIn ? null : (
            <GroupRow
              icon="user-plus"
              meta="Keep your progress on every phone"
              onPress={() => go('/auth')}
              title="Sign in"
            />
          )}
          {signals.length ? (
            <GroupRow
              icon="chat-circle"
              meta="From your calls"
              onPress={() => setSignalsOpen(true)}
              title="What Vokeno noticed"
            />
          ) : null}
          <GroupRow
            icon="calendar-blank"
            meta={testDate ? formatTestDate(testDate) : 'Not set'}
            onPress={() => go('/test-date')}
            title="Goal date"
          />
          <GroupRow
            icon="microphone"
            onPress={() => go('/accent')}
            title="Speaking style and goals"
          />
          {assessed || showsUnfinished ? (
            <GroupRow
              icon="gauge"
              onPress={() =>
                go(assessed ? `/assessment-result?track=${track}` : `/level-check?track=${track}`)
              }
              title={assessed ? 'Your spoken level check' : 'Spoken level check'}
            />
          ) : null}
          <GroupRow icon="brain" onPress={() => go('/coach-memory')} title="Coach memory" />
          {passOn ? (
            <GroupRow icon="star" onPress={() => go('/pass')} title="German A1 Pass" />
          ) : null}
          <GroupRow icon="gear" onPress={() => go('/settings')} title="Settings" />
        </Group>
      </View>

      <BottomSheet closeLabel="Close" onClose={() => setSignalsOpen(false)} visible={signalsOpen}>
        {() => (
          <>
            <Text accessibilityRole="header" style={lessonText.prompt}>
              What Vokeno noticed
            </Text>
            {signals.slice(0, 3).map((signal) => (
              <View key={signal.label} style={styles.signal}>
                <Text style={lessonText.line}>{signal.label}</Text>
                <Text style={lessonText.lead}>{signal.reason}</Text>
              </View>
            ))}
          </>
        )}
      </BottomSheet>
    </AppScreen>
  );
}

/** Scrolls to a section once, on arrival (from the streak chip, to the week). */
function RevealOnOpen({ target, when }: { target: RefObject<View | null>; when: boolean }) {
  const reveal = useRevealInScroll();
  useEffect(() => {
    if (when) reveal(target.current, 'top');
  }, [reveal, target, when]);
  return null;
}

const styles = StyleSheet.create({
  page: {
    gap: space(5),
    paddingBottom: space(6),
    paddingHorizontal: space(4),
    paddingTop: space(3),
  },
  header: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  avatar: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: space(14),
    justifyContent: 'center',
    width: space(14),
  },
  initials: { color: OnStage.text, fontFamily: VokaFonts.bodyBold, fontSize: FontSize.heading },
  grow: { flex: 1 },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2.5),
    padding: space(4.5),
  },
  levelTop: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  level: {
    color: OnStage.text,
    flex: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  bar: { flexDirection: 'row' },
  canDo: { gap: space(1.5), marginTop: space(1) },
  canDoText: {
    color: OnStage.text,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  section: { gap: space(2.5) },
  signal: { gap: space(0.5) },
});
