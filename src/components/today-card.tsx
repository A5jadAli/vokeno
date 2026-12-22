import { type Href, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenTrack } from '@/components/accent-context';
import { BottomSheet } from '@/components/bottom-sheet';
import {
  Eyebrow,
  HeroFrame,
  PrimaryButton,
  Row,
  SecondaryButton,
  Thumb,
  TitleCard,
  WeekStrip,
} from '@/components/film';
import { Icon, type IconName } from '@/components/icon';
import { lessonText } from '@/components/lesson-ui';
import { ReminderPicker } from '@/components/reminder-picker';
import { TopBar } from '@/components/tab-header';
import { IconSize, OnStage, Palette, Radius, space } from '@/constants/theme';
import { germanScenes } from '@/features/art/german-a1';
import { posterFor } from '@/features/art/pictures';
import { prefetchClips } from '@/features/audio/use-lesson-audio';
import { lessonLines } from '@/features/audio/inventory';
import type { PlanStep } from '@/features/coaching/daily-plan';
import type { GoalPlan } from '@/features/coaching/goal-plan';
import { useCoachingStore } from '@/features/coaching/store';
import { foundationLessons, getTrackLessons } from '@/features/foundations/catalog';
import { unitName } from '@/features/foundations/types';
import type { useHabits } from '@/features/habits/use-habits';
import { lessonContext } from '@/features/journey/course';
import { languageDetails, type LanguageTrack } from '@/features/language/config';
import { isLevelOpen } from '@/features/launch/open';
import { isPassLesson, usePassNeeded } from '@/features/pass/access';
import { levelLabel, levelNote } from '@/features/foundations/level-status';
import { remindersSupported } from '@/features/habits/reminder-scheduler';
import { useReminderStore } from '@/features/habits/reminders';
import { formatTestDate } from '@/features/profile/test-date';
import { reviewSize, reviewSummary } from '@/features/review/schedule';

const stepIcon: Record<PlanStep['kind'], IconName> = {
  lesson: 'film-strip',
  review: 'cards',
  listening: 'headphones',
  speaking: 'microphone',
};

const stepName: Record<PlanStep['kind'], string> = {
  lesson: 'Scene',
  review: 'Review',
  listening: 'Listening',
  speaking: 'Speaking',
};

/** Room under the hero for its button, so both show on a small phone without scrolling. */
const BUTTON_ROOM = 24;

/** Today (S1 to S3): the one thing to play now, then what else is on today. */
export function TodayCard({
  track,
  onTrack,
  habits,
}: {
  track: LanguageTrack;
  onTrack: (track: LanguageTrack) => void;
  habits: ReturnType<typeof useHabits>;
}) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const [reminder, setReminder] = useState(false);
  const { goal, plan, week, milestone } = habits;
  const progress = useCoachingStore((state) => state.foundations);
  const reminderAsked = useReminderStore((state) => state.asked);
  const review = reviewSummary(progress, track);
  const current = plan.steps.find((step) => !step.done);
  // While Today is open, fetch the next lesson's voices so it plays instantly from the first tap.
  const upcoming = [current, plan.bonus].find((step) => step?.kind === 'lesson')?.key;
  useEffect(() => {
    const lesson = foundationLessons.find((item) => `lesson:${item.id}` === upcoming);
    if (lesson) prefetchClips(track, lessonLines(lesson));
  }, [track, upcoming]);

  const open = (href: string) => router.push(href as Href);
  const context =
    current?.kind === 'lesson'
      ? lessonContext(track, progress, current.key.slice('lesson:'.length))
      : undefined;
  const lesson = context?.unit.lessons[context.number - 1];
  const passNeeded = usePassNeeded();
  const locked = Boolean(passNeeded && lesson && isPassLesson(lesson));
  // Review, listening and talking belong to where the story stands, so they borrow its picture.
  const sceneId = context?.unit.id ?? plan.position.unit?.id;
  const poster = posterFor(current?.key.slice(current.key.indexOf(':') + 1)) ?? posterFor(sceneId);
  const heroHeight = window.height - insets.bottom - space(16) - space(14) - space(BUTTON_ROOM / 4);

  const later = plan.steps.filter((step) => step !== current && !step.done);
  const planned = new Set([current, ...later].map((step) => step?.kind));
  const alsoToday = [
    ...later.map((step) => ({
      icon: stepIcon[step.kind],
      title: step.title,
      meta: `${stepName[step.kind]} · ${step.minutes} min`,
      href: step.href,
    })),
    ...(!planned.has('review') && review.due
      ? [
          {
            icon: 'cards' as const,
            title: 'Review',
            meta: `${reviewSize(track, review.due)} phrases ready`,
            href: `/review?track=${track}`,
          },
        ]
      : []),
    ...(!planned.has('speaking') && plan.position.started
      ? [
          {
            icon: 'microphone' as const,
            title: 'Talk',
            meta: 'A short chat with the coach',
            href: `/conversation?track=${track}`,
          },
        ]
      : []),
  ].slice(0, 3);

  const nextLevel = milestone?.nextLevel;
  const nextLevelStart =
    nextLevel && isLevelOpen(track, nextLevel)
      ? getTrackLessons(track).find((item) => item.level === nextLevel)
      : undefined;
  // The next scene after a finished day, so tomorrow already has a name.
  const next = plan.position.next?.lesson.title;

  return (
    <ScreenTrack track={track}>
      <HeroFrame alt={poster?.alt} dim={!current} height={heroHeight} source={poster?.source}>
        {current ? (
          <>
            <Eyebrow track={track}>
              {context
                ? lesson?.format === 'steps'
                  ? context.unit.lessons.length > 1
                    ? `${unitName(lesson.unit)} · Part ${context.number} of ${context.unit.lessons.length}`
                    : unitName(lesson.unit)
                  : `${context.unit.title} · ${context.number} of ${context.unit.lessons.length}`
                : stepName[current.kind]}
            </Eyebrow>
            <TitleCard>{current.title}</TitleCard>
            <Text style={styles.logline}>
              {plan.returning
                ? 'Welcome back. One small step is enough today.'
                : ((context && germanScenes[context.unit.id]?.logline) ?? current.why)}
            </Text>
          </>
        ) : (
          <View style={styles.wrap}>
            <Eyebrow>Today’s session is done</Eyebrow>
            <TitleCard center>That’s a wrap for today</TitleCard>
            <Text style={[styles.logline, styles.centered]}>
              {plan.courseFinished
                ? `You have finished every ${languageDetails[track].name} scene. Review keeps it fresh.`
                : `See you tomorrow.${next ? ` Next: ${next}` : ''}`}
            </Text>
          </View>
        )}
      </HeroFrame>
      <View style={[styles.top, { top: insets.top }]}>
        <TopBar onTrack={onTrack} track={track} />
      </View>

      <View style={styles.page}>
        {current ? (
          <PrimaryButton
            accessibilityLabel={
              locked
                ? `Go on with the Pass: ${current.title}`
                : `${current.action}: ${current.title}. ${current.minutes} minutes`
            }
            icon={locked ? 'lock-key' : current.kind === 'review' ? undefined : 'play'}
            onPress={() => open(locked ? '/pass' : current.href)}
            title={locked ? 'Go on with the Pass' : `${current.action} · ${current.minutes} min`}
          />
        ) : (
          <SecondaryButton
            accessibilityLabel={
              plan.bonus ? `Extra practice: ${plan.bonus.title}` : 'Extra practice'
            }
            onPress={() => open(plan.bonus?.href ?? '/practice')}
            title="Extra practice"
          />
        )}

        {milestone ? (
          <View style={styles.card}>
            <Text accessibilityRole="header" style={lessonText.prompt}>
              {languageDetails[track].name} {levelLabel(track, milestone.level)} finished
            </Text>
            <Eyebrow>You can now</Eyebrow>
            {milestone.canDo.map((item) => (
              <View key={item} style={styles.canDo}>
                <Icon color={Palette.right} name="check" size={IconSize.button} />
                <Text style={[lessonText.lead, styles.grow]}>{item}</Text>
              </View>
            ))}
            {levelNote(track, milestone.level) ? (
              <Text style={lessonText.small}>{levelNote(track, milestone.level)}</Text>
            ) : null}
            {nextLevelStart ? (
              <SecondaryButton
                onPress={() => open(`/foundation/${nextLevelStart.id}`)}
                title={`Start ${nextLevel}`}
              />
            ) : null}
          </View>
        ) : null}

        {alsoToday.length || goal ? (
          <View style={styles.section}>
            <Eyebrow>{current ? 'Also today' : 'If you like'}</Eyebrow>
            {alsoToday.map((item) => (
              <Row
                key={item.title}
                leading={<Thumb icon={item.icon} kind="icon" />}
                meta={item.meta}
                onPress={() => open(item.href)}
                title={item.title}
              />
            ))}
            {goal ? <GoalRow goal={goal} onOpen={open} track={track} /> : null}
          </View>
        ) : null}

        <View style={styles.section}>
          <Eyebrow>This week</Eyebrow>
          <WeekStrip days={week} />
        </View>

        {!reminderAsked && remindersSupported && plan.position.finishedLessons > 0 ? (
          <Row
            leading={<Thumb icon="clock" kind="icon" />}
            onPress={() => setReminder(true)}
            title="When will you practise tomorrow?"
          />
        ) : null}
      </View>

      <BottomSheet
        closeLabel="Close reminder"
        onClose={() => setReminder(false)}
        visible={reminder}
      >
        {(close) => (
          <>
            <Text accessibilityRole="header" style={lessonText.prompt}>
              When will you practise tomorrow?
            </Text>
            <Text style={lessonText.lead}>A set time makes it easier to come back.</Text>
            <ReminderPicker />
            <PrimaryButton onPress={close} title="Done" />
          </>
        )}
      </BottomSheet>
    </ScreenTrack>
  );
}

/** The goal in one line, and in the last six weeks the speaking test in its exam format. */
function GoalRow({
  goal,
  track,
  onOpen,
}: {
  goal: GoalPlan;
  track: LanguageTrack;
  onOpen: (href: string) => void;
}) {
  const exam = goal.level === 'A1' && track !== 'EN' && goal.daysLeft > 0 && goal.daysLeft <= 42;
  return (
    <>
      <Row
        leading={<Thumb icon="flag" kind="icon" />}
        meta={
          goal.daysLeft < 0
            ? 'This date has passed. Change it any time'
            : goal.perWeek > 0
              ? `${Math.min(goal.doneThisWeek, goal.perWeek)} of ${goal.perWeek} parts this week`
              : `${goal.daysLeft} days to go`
        }
        onPress={() => onOpen('/test-date')}
        title={`${goal.level} by ${formatTestDate(goal.date)}`}
      />
      {exam ? (
        <Row
          leading={<Thumb icon="microphone" kind="icon" />}
          meta="Exam cards with your coach. Practice, not a score"
          onPress={() => onOpen(`/speaking-mock?track=${track}&level=A1`)}
          title={`Practise the ${track === 'DE' ? 'Goethe A1' : 'DELE A1'} speaking test`}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  top: { left: 0, position: 'absolute', right: 0 },
  logline: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.textOverFrame },
  wrap: { alignItems: 'center', gap: space(2) },
  centered: { textAlign: 'center' },
  page: { gap: space(5), paddingBottom: space(6), paddingHorizontal: space(4) },
  section: { gap: space(2.5) },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2.5),
    padding: space(4),
  },
  canDo: { flexDirection: 'row', gap: space(2) },
  grow: { flex: 1 },
});
