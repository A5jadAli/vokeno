import { type Href, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { BottomSheet } from '@/components/bottom-sheet';
import {
  Eyebrow,
  Group,
  GroupRow,
  LevelPill,
  PressableFace,
  SecondaryButton,
  StatusChip,
  Thumb,
} from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText, More, TextButton } from '@/components/lesson-ui';
import { ProgressFill } from '@/components/motion';
import { SceneThumb } from '@/components/scene-thumb';
import { useRevealInScroll } from '@/components/voka-ui';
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
import { useCoachingStore } from '@/features/coaching/store';
import { getTrackLessons, type FoundationLesson } from '@/features/foundations/catalog';
import type { LessonLevel } from '@/features/foundations/types';
import { useCheckpointNudges } from '@/features/journey/checkpoint-nudges';
import { checkpointBefore, checkpointResult, coveredLessons } from '@/features/journey/checkpoints';
import {
  courseLevels,
  coursePosition,
  groupsAround,
  isFinished,
  isInProgress,
  lessonMinutes,
  levelProgress,
  pathStart,
  type LevelSection,
  type UnitSummary,
} from '@/features/journey/course';
import type { LanguageTrack } from '@/features/language/config';
import { isLevelOpen } from '@/features/launch/open';
import { hasPlacement } from '@/features/placement/items';
import { isPassLesson, usePassNeeded } from '@/features/pass/access';

/** Ends a title as a sentence for screen readers, without doubling “!” or “?”. */
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** Story (S4): the level you are in with its scenes, then the levels to come. */
export function CourseView({ track }: { track: LanguageTrack }) {
  const router = useRouter();
  const progress = useCoachingStore((state) => state.foundations);
  const startAt = useCoachingStore((state) => state.preferences[track].startAt);
  const position = coursePosition(progress, track, startAt);
  const levels = courseLevels(track, progress);
  const nextId = position.next?.lesson.id;
  // The level that holds "you are here" (a warm-up sits inside its course's first level).
  const currentLevel =
    levels.find((item) => item.groups.some((group) => group.id === position.unit?.id))?.level ??
    levels.find((item) => item.groups.length)?.level;
  // The level and scene you are in start open; what you open or close yourself stays that way.
  const [levelToggled, setLevelToggled] = useState<Partial<Record<LessonLevel, boolean>>>({});
  const [showAll, setShowAll] = useState<Partial<Record<LessonLevel, boolean>>>({});
  const [noteOpen, setNoteOpen] = useState<Partial<Record<LessonLevel, boolean>>>({});
  const levelRefs = useRef<Partial<Record<LessonLevel, View | null>>>({});
  const reveal = useRevealInScroll();
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const levelShown = (level: LessonLevel) => levelToggled[level] ?? level === currentLevel;
  const isOpen = (unit: UnitSummary) => toggled[unit.id] ?? unit.id === position.unit?.id;
  const go = (lesson: FoundationLesson) => router.push(`/foundation/${lesson.id}` as Href);
  // Jumping past a checkpoint not taken yet: say so once, with two equal choices. Never a lock.
  const [jump, setJump] = useState<{ gate: FoundationLesson; lesson: FoundationLesson } | null>(
    null,
  );
  const later = levels.filter(
    (section) => !section.groups.length || !isLevelOpen(track, section.level),
  );
  const passNeeded = usePassNeeded();
  const isLocked = (unit: UnitSummary) => passNeeded && isPassLesson(unit.lessons[0]);
  const openLesson = (lesson: FoundationLesson) => {
    if (passNeeded && isPassLesson(lesson)) return router.push('/pass' as Href);
    const gate = checkpointBefore(
      getTrackLessons(track),
      progress,
      lesson,
      pathStart(track, startAt),
    );
    if (!gate || useCheckpointNudges.getState().seen.includes(gate.id)) return go(lesson);
    useCheckpointNudges.getState().markSeen(gate.id);
    setJump({ gate, lesson });
  };
  const gateName = jump?.gate.format === 'steps' ? `Checkpoint ${jump.gate.unit.checkpoint}` : '';

  return (
    <View style={styles.page}>
      {position.next === null ? (
        <Text style={lessonText.lead}>
          You have finished every scene so far. New ones appear here when they are ready.
        </Text>
      ) : null}

      {levels.map((section) => {
        if (later.includes(section)) return null;
        const open = levelShown(section.level);
        const all = showAll[section.level] ?? false;
        const shown = all ? section.groups : groupsAround(section.groups, position.unit?.id);
        const here = section.groups.findIndex((group) => group.id === position.unit?.id);
        return (
          <View
            key={section.level}
            ref={(node: View | null) => {
              levelRefs.current[section.level] = node;
            }}
            style={styles.level}
          >
            <LevelHeader
              current={section.level === currentLevel}
              onToggle={() => {
                setLevelToggled((state) => ({ ...state, [section.level]: !open }));
                // What opens comes into view, rather than opening below the fold.
                if (!open) reveal(levelRefs.current[section.level] ?? null);
              }}
              open={open}
              section={section}
              track={track}
            />
            {open ? (
              <Animated.View entering={FadeIn.duration(200)} style={styles.scenes}>
                {shown.map((unit) => {
                  const index = section.groups.indexOf(unit);
                  return unit.kind === 'checkpoint' && unit.lessons.length === 1 ? (
                    <GateRow
                      locked={isLocked(unit)}
                      isNext={unit.lessons[0].id === nextId}
                      key={unit.id}
                      onOpen={() => openLesson(unit.lessons[0])}
                      track={track}
                      unit={unit}
                    />
                  ) : (
                    <SceneRow
                      ahead={here >= 0 && index > here && unit.done === 0}
                      current={unit.id === position.unit?.id}
                      key={unit.id}
                      locked={isLocked(unit)}
                      nextId={nextId}
                      onOpenLesson={openLesson}
                      onToggle={() =>
                        isLocked(unit)
                          ? router.push('/pass' as Href)
                          : setToggled((state) => ({ ...state, [unit.id]: !isOpen(unit) }))
                      }
                      open={isOpen(unit) && !isLocked(unit)}
                      track={track}
                      unit={unit}
                    />
                  );
                })}
                {section.groups.length > shown.length || all ? (
                  <TextButton
                    expanded={all}
                    icon={all ? 'caret-up' : 'caret-down'}
                    onPress={() => setShowAll((state) => ({ ...state, [section.level]: !all }))}
                    title={all ? 'Show fewer' : `Show all of ${section.level}`}
                  />
                ) : null}
                {/* Only a level that is not whole yet has something to explain. */}
                {section.note && section.label !== section.level ? (
                  <View>
                    <Text
                      numberOfLines={noteOpen[section.level] ? undefined : 1}
                      style={lessonText.small}
                    >
                      {section.note}
                    </Text>
                    <More
                      onPress={() =>
                        setNoteOpen((state) => ({
                          ...state,
                          [section.level]: !state[section.level],
                        }))
                      }
                      open={noteOpen[section.level] ?? false}
                    />
                  </View>
                ) : null}
              </Animated.View>
            ) : null}
          </View>
        );
      })}

      {later.length ? <LaterLevels levels={later} track={track} /> : null}

      <Group>
        <GroupRow
          icon="sliders-horizontal"
          onPress={() => router.push('/learning-plan' as Href)}
          title="Change where I start"
        />
        {hasPlacement(track) ? (
          <GroupRow
            icon="compass"
            onPress={() => router.push(`/placement?track=${track}` as Href)}
            title="Find my level with a short check"
          />
        ) : null}
      </Group>

      <BottomSheet
        closeLabel="Close checkpoint note"
        onClose={() => setJump(null)}
        visible={jump !== null}
      >
        {(close) =>
          jump ? (
            <>
              <Text accessibilityRole="header" style={lessonText.prompt}>
                This is past {gateName}
              </Text>
              <Text style={lessonText.lead}>
                {gateName} shows what you can do so far. Take it first, or any time later.
              </Text>
              <SecondaryButton
                onPress={() => {
                  close();
                  go(jump.gate);
                }}
                title={`Take ${gateName}`}
              />
              <SecondaryButton
                onPress={() => {
                  close();
                  go(jump.lesson);
                }}
                title="Start anyway"
              />
            </>
          ) : null
        }
      </BottomSheet>
    </View>
  );
}

/** The levels that cannot be opened yet, on one line. */
function LaterLevels({ levels, track }: { levels: LevelSection[]; track: LanguageTrack }) {
  return (
    <View
      accessibilityLabel={`${levels.map((section) => section.level).join(', ')}. Coming soon.`}
      accessible
      style={styles.later}
    >
      {levels.map((section) => (
        <LevelPill key={section.level} label={section.level} track={track} />
      ))}
      <View style={styles.grow} />
      <StatusChip label="Coming soon" />
    </View>
  );
}

/** A level's heading: its name, how far you are, and a bar. */
function LevelHeader({
  section,
  open,
  current,
  track,
  onToggle,
}: {
  section: LevelSection;
  open: boolean;
  current: boolean;
  track: LanguageTrack;
  onToggle: () => void;
}) {
  const { text, value, label } = levelProgress(section);
  return (
    <PressableFace
      accessibilityLabel={`${section.label}, ${section.name}. ${label}${current ? '. You are in this level' : ''}.`}
      accessibilityState={{ expanded: open }}
      onPress={onToggle}
      radius={Radius.lg}
      style={styles.levelHeader}
    >
      <View style={styles.levelTop}>
        <LevelPill label={section.label} track={track} />
        <Text style={styles.levelName}>{section.name}</Text>
        <Text style={lessonText.meta}>{text}</Text>
      </View>
      <View style={styles.bar}>
        <ProgressFill color={Grade[track].grade} value={value} />
      </View>
    </PressableFace>
  );
}

/** One scene: its still, title and state. The one you are in shows its parts. */
function SceneRow({
  unit,
  open,
  current,
  ahead,
  locked,
  nextId,
  track,
  onToggle,
  onOpenLesson,
}: {
  unit: UnitSummary;
  open: boolean;
  current: boolean;
  ahead: boolean;
  /** Opens with the Pass. */
  locked: boolean;
  nextId?: string;
  track: LanguageTrack;
  onToggle: () => void;
  onOpenLesson: (lesson: FoundationLesson) => void;
}) {
  const progress = useCoachingStore((state) => state.foundations);
  const covered = coveredLessons(getTrackLessons(track), progress);
  const total = unit.lessons.length;
  const finished = unit.done === total;
  const next = unit.lessons.findIndex((lesson) => lesson.id === nextId);
  const first = unit.lessons[0];
  const name = first.format === 'steps' && unit.kind === 'unit' ? `Scene ${first.unit.number}` : '';
  const state = finished
    ? unit.covered
      ? 'covered by a checkpoint'
      : 'done'
    : current && next >= 0
      ? `Part ${next + 1} of ${total}`
      : unit.done
        ? `${unit.done} of ${total} parts`
        : `${total} ${total === 1 ? 'part' : 'parts'}`;
  const meta = [current && !finished ? '' : name, state].filter(Boolean).join(' · ');
  return (
    <View
      style={[
        styles.scene,
        current && { borderColor: Grade[track].grade, borderWidth: Stroke.ring },
      ]}
    >
      <PressableFace
        accessibilityLabel={`${sentence(unit.label)} ${meta}${current ? '. You are here' : ''}${locked ? '. Opens with the Pass' : ''}`}
        accessibilityState={locked ? undefined : { expanded: open }}
        onPress={onToggle}
        radius={Radius.lg}
        style={styles.sceneRow}
      >
        <SceneThumb
          ahead={ahead}
          id={unit.id}
          number={
            first.format === 'steps' && !first.unit.checkpoint ? first.unit.number : undefined
          }
          track={track}
        />
        <View style={styles.grow}>
          {current ? <Eyebrow>You are here</Eyebrow> : null}
          <Text style={[styles.sceneTitle, ahead && styles.aheadText]}>{unit.title}</Text>
          <Text style={lessonText.small}>{meta}</Text>
        </View>
        {locked ? (
          <Icon color={OnStage.textFaint} name="lock-key" size={IconSize.button} />
        ) : finished ? (
          <Icon color={Palette.right} name="check" size={IconSize.button} />
        ) : null}
      </PressableFace>
      {open ? (
        <Animated.View entering={FadeIn.duration(180)} style={styles.parts}>
          {unit.lessons.map((lesson, index) => {
            const done = isFinished(progress[lesson.id]) || covered.has(lesson.id);
            const now = lesson.id === nextId;
            const minutes = `${lessonMinutes(lesson)} min`;
            const status = done
              ? 'done'
              : isInProgress(lesson, progress[lesson.id])
                ? `started · ${minutes}`
                : minutes;
            return (
              <PressableFace
                accessibilityLabel={`Part ${index + 1}. ${sentence(lesson.title)} ${status}${now ? '. Next' : ''}`}
                key={lesson.id}
                onPress={() => onOpenLesson(lesson)}
                radius={Radius.md}
                style={styles.part}
              >
                <View
                  style={[
                    styles.partMark,
                    now && { borderColor: Grade[track].grade },
                    done && styles.partDone,
                  ]}
                >
                  {done ? (
                    <Icon color={Palette.right} name="check" size={IconSize.chip} />
                  ) : (
                    <Text style={styles.partNumber}>{index + 1}</Text>
                  )}
                </View>
                <Text style={[styles.partTitle, now && styles.partNow]}>{lesson.title}</Text>
                <Text style={lessonText.meta}>{status}</Text>
              </PressableFace>
            );
          })}
        </Animated.View>
      ) : null}
    </View>
  );
}

/** A checkpoint: a flag, outlined, so it reads as a gate and not as one more scene. */
function GateRow({
  unit,
  isNext,
  locked,
  track,
  onOpen,
}: {
  unit: UnitSummary;
  isNext: boolean;
  /** Opens with the Pass. */
  locked: boolean;
  track: LanguageTrack;
  onOpen: () => void;
}) {
  const progress = useCoachingStore((state) => state.foundations);
  const lesson = unit.lessons[0];
  const result = checkpointResult(lesson, progress[lesson.id]);
  const status = result
    ? result.passed
      ? `Passed · ${result.right} of ${result.total} right first time`
      : `${result.right} of ${result.total} right. Try again any time`
    : isInProgress(lesson, progress[lesson.id])
      ? 'Started'
      : 'Checks what you can do so far';
  return (
    <PressableFace
      accessibilityLabel={`${sentence(unit.label)} ${status}.${isNext ? ' You are here' : ''}${locked ? ' Opens with the Pass' : ''}`}
      onPress={onOpen}
      radius={Radius.lg}
      style={[styles.gate, isNext && { borderColor: Grade[track].grade, borderWidth: Stroke.ring }]}
    >
      <Thumb icon="flag" kind="icon" />
      <View style={styles.grow}>
        {isNext ? <Eyebrow>You are here</Eyebrow> : null}
        <Text style={styles.sceneTitle}>{unit.label.split(' · ')[0]}</Text>
        <Text style={lessonText.small}>{status}</Text>
      </View>
      {locked ? (
        <Icon color={OnStage.textFaint} name="lock-key" size={IconSize.button} />
      ) : result?.passed ? (
        <Icon color={Palette.right} name="check" size={IconSize.button} />
      ) : null}
    </PressableFace>
  );
}

const styles = StyleSheet.create({
  page: {
    gap: space(5),
    paddingBottom: space(6),
    paddingHorizontal: space(4),
    paddingTop: space(3),
  },
  level: { gap: space(2.5) },
  levelHeader: { borderRadius: Radius.sm, gap: space(2), minHeight: space(12) },
  levelTop: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  levelName: {
    color: OnStage.text,
    flexGrow: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  later: { alignItems: 'center', flexDirection: 'row', gap: space(2), minHeight: space(12) },
  // The fill is a flex child, so its bar needs a row.
  bar: { flexDirection: 'row' },
  scenes: { gap: space(2.5) },
  scene: {
    backgroundColor: Palette.surface,
    borderColor: 'transparent',
    borderRadius: Radius.lg,
    borderWidth: Stroke.ring,
    overflow: 'hidden',
  },
  sceneRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(3),
    padding: space(2),
    paddingEnd: space(3),
  },
  sceneTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.rowTitle,
  },
  aheadText: { color: OnStage.textSecondary },
  grow: { flex: 1 },
  parts: {
    borderTopColor: OnStage.hairline,
    borderTopWidth: Stroke.hairline,
    padding: space(1.5),
  },
  part: {
    alignItems: 'center',
    borderRadius: Radius.md,
    flexDirection: 'row',
    gap: space(3),
    minHeight: space(12),
    paddingHorizontal: space(2),
    paddingVertical: space(1.5),
  },
  partMark: {
    alignItems: 'center',
    borderColor: Palette.field,
    borderRadius: Radius.pill,
    borderWidth: Stroke.control,
    height: space(7),
    justifyContent: 'center',
    width: space(7),
  },
  partDone: { borderColor: 'transparent' },
  partNumber: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.caption,
  },
  partTitle: {
    color: OnStage.text,
    flex: 1,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.rowTitle,
  },
  partNow: { fontFamily: VokaFonts.bodyBold },
  gate: {
    alignItems: 'center',
    borderColor: Palette.field,
    borderRadius: Radius.lg,
    borderWidth: Stroke.control,
    flexDirection: 'row',
    gap: space(3),
    padding: space(2),
    paddingEnd: space(3),
  },
});
