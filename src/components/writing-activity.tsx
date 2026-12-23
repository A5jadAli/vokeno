import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import {
  Eyebrow,
  Field,
  Group,
  GroupRow,
  PaperPage,
  paperText,
  Segmented,
  Slug,
} from '@/components/film';
import { Icon } from '@/components/icon';
import { ActionBar, InfoCard, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { ReportContent } from '@/components/report-content';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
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
import { useCoachingStore } from '@/features/coaching/store';
import { useSelectedLanguage } from '@/features/language/selection';
import { isWritingFeedbackConfigured, requestWritingFeedback } from '@/features/writing/feedback';
import {
  tasksForTrack,
  writingChecklist,
  writingTasks,
  type WritingFeedback,
  type WritingTaskId,
} from '@/features/writing/progress';
import { countWritingWords } from '@/features/writing/validation';
import { languageDetails, type LanguageTrack } from '@/features/language/config';

const ratingColor = {
  strong: Palette.right,
  developing: OnStage.textSecondary,
  'needs work': Palette.wrong,
} as const;

const keyboardTip = {
  DE: 'Tip: add German to your phone’s keyboard languages. You get ä, ö, ü and ß, and English autocorrect stops changing German words (for example im → I’m).',
  JA: 'Tip: add Japanese to your phone’s keyboard languages.',
  ES: 'Tip: add Spanish to your phone’s keyboard languages. You get á, é, ñ, ¿ and ¡, and English autocorrect stops changing Spanish words (for example que → queue).',
} as const;

export function WritingActivity() {
  const [track] = useSelectedLanguage();
  return (
    <ScreenTrack track={track}>
      <WritingPractice key={track} track={track} />
    </ScreenTrack>
  );
}

function WritingPractice({ track }: { track: LanguageTrack }) {
  const router = useRouter();
  const { task: taskParam } = useLocalSearchParams<{ task?: string }>();
  const ids = tasksForTrack(track);
  const taskId = (ids as string[]).includes(taskParam ?? '')
    ? (taskParam as WritingTaskId)
    : ids[0];
  const task = writingTasks[taskId];
  const exam = 'exam' in task ? task.exam : undefined;
  const draft = useCoachingStore((state) => state.writing[taskId]);
  const saveWriting = useCoachingStore((state) => state.saveWriting);
  const saveFeedback = useCoachingStore((state) => state.saveWritingFeedback);
  const recordWritingPractice = useCoachingStore((state) => state.recordWritingPractice);
  const answer = draft?.text ?? '';
  const submitted = Boolean(answer && draft?.submitted === answer);
  const feedback =
    draft?.feedback && draft.feedback.forText === draft.submitted ? draft.feedback : undefined;
  const [examMode, setExamMode] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [message, setMessage] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');
  const abort = useRef<AbortController | null>(null);
  const minimum = examMode && exam ? exam.minimum : task.minimum;
  const words = countWritingWords(answer);
  const language = languageDetails[track].name;

  useEffect(() => {
    if (!deadline) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [deadline]);
  useEffect(() => () => abort.current?.abort(), []);
  const remaining = deadline ? Math.max(0, deadline - now) : 0;
  const clock = `${Math.floor(remaining / 60000)}:${String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0')}`;

  const chooseTask = (id: WritingTaskId) => {
    abort.current?.abort();
    router.setParams({ task: id });
    setMessage('');
    setFeedbackError('');
    setExamMode(false);
    setDeadline(null);
  };
  const submit = () => {
    if (words < minimum || new Set(answer.toLowerCase().match(/[a-zäöüß]+/g) ?? []).size < 5) {
      setMessage(
        `Write at least ${minimum} words, using several different words, before you submit.`,
      );
      return;
    }
    Keyboard.dismiss();
    setMessage('');
    setDeadline(null);
    saveWriting(taskId, answer, answer);
    recordWritingPractice(track);
  };
  const getFeedback = async () => {
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    setLoading(true);
    setFeedbackError('');
    try {
      const result = await requestWritingFeedback(taskId, answer, controller.signal);
      saveFeedback(taskId, result);
    } catch (error) {
      if (!controller.signal.aborted)
        setFeedbackError(
          // The phone's own words for a lost connection ("Failed to fetch") help nobody.
          !(error instanceof Error) || /fetch|network/i.test(error.message)
            ? 'No connection. Your text is saved. Try again in a moment.'
            : error.message,
        );
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  const footer = (
    <ActionBar>
      {!submitted ? (
        <PrimaryButton title="Submit my writing" disabled={!answer.trim()} onPress={submit} />
      ) : !feedback && isWritingFeedbackConfigured ? (
        <PrimaryButton
          title={loading ? 'Getting feedback…' : 'Get AI feedback'}
          icon="magic-wand"
          disabled={loading}
          onPress={() => void getFeedback()}
        />
      ) : (
        <PrimaryButton
          title="Try the next task"
          onPress={() => chooseTask(ids[(ids.indexOf(taskId) + 1) % ids.length])}
        />
      )}
    </ActionBar>
  );

  return (
    <AppScreen footer={footer} keyboardAware showNav={false}>
      <View style={styles.header}>
        <HeaderBack />
        {deadline ? (
          <Text
            accessibilityLabel={`Time left ${clock}`}
            style={[styles.clock, remaining === 0 && styles.clockDone]}
          >
            {clock}
          </Text>
        ) : null}
      </View>
      <View style={styles.body}>
        <Segmented
          onChange={chooseTask}
          options={ids.map((id) => ({ value: id, label: writingTasks[id].label }))}
          value={taskId}
        />

        <Text accessibilityRole="header" style={lessonText.title}>
          {task.title}
        </Text>
        <PaperPage>
          <Text style={paperText.body}>{task.prompt}</Text>
          {'promptHelp' in task && showHelp ? (
            <Text style={paperText.meaning}>{task.promptHelp}</Text>
          ) : null}
        </PaperPage>
        {'promptHelp' in task ? (
          <TextButton
            expanded={showHelp}
            onPress={() => setShowHelp(!showHelp)}
            title={showHelp ? 'Hide English' : 'Show in English'}
          />
        ) : null}

        {taskId === 'chart' ? <CoffeeChart /> : null}

        {exam && !submitted ? (
          <Group>
            <GroupRow
              icon="timer"
              meta={`${exam.minutes} minutes, at least ${exam.minimum} words, as in the real test`}
              onSwitch={(next) => {
                setExamMode(next);
                setDeadline(next ? Date.now() + exam.minutes * 60_000 : null);
                setNow(Date.now());
              }}
              switchValue={examMode}
              title="Timed exam mode"
            />
          </Group>
        ) : null}

        <Field
          // The phone's autocorrect rewrites German (im → I'm) and exams have none.
          autoComplete="off"
          autoCorrect={false}
          disabled={loading}
          label="Writing response"
          maxLength={8000}
          multiline
          onChangeText={(value) => {
            saveWriting(taskId, value);
            setMessage('');
          }}
          placeholder={`Write in ${language}. Your draft saves itself.`}
          spellCheck={false}
          track={track}
          value={answer}
        />
        <Text
          accessibilityLiveRegion="polite"
          style={[lessonText.small, words >= minimum && { color: Palette.right }]}
        >
          {words} / {minimum} words
        </Text>
        {track !== 'EN' && !submitted ? (
          <Text style={lessonText.small}>{keyboardTip[track]}</Text>
        ) : null}
        {message ? (
          <Text accessibilityLiveRegion="polite" style={styles.warning}>
            {message}
          </Text>
        ) : null}
        {remaining === 0 && deadline ? (
          <Text accessibilityLiveRegion="polite" style={styles.warning}>
            Time is up. Finish your sentence and submit.
          </Text>
        ) : null}

        {!submitted ? (
          <TextButton
            onPress={() => router.push(`/conversation?track=${track}` as Href)}
            title="Answer by speaking instead"
          />
        ) : null}
        {submitted ? (
          <>
            {feedback ? null : (
              <Text accessibilityLiveRegion="polite" style={lessonText.lead}>
                Saved, {words} words. If you edit your text, you can submit it again.
              </Text>
            )}
            {loading ? (
              <View style={styles.checkRow}>
                <ActivityIndicator color={Palette.paper} />
                <Text style={lessonText.lead}>Reading your text carefully…</Text>
              </View>
            ) : null}
            {feedbackError ? (
              <Text accessibilityRole="alert" style={styles.warning}>
                {feedbackError}
              </Text>
            ) : null}
            {feedback ? <FeedbackView feedback={feedback} track={track} /> : null}
            {!isWritingFeedbackConfigured ? (
              <Text style={lessonText.small}>AI feedback is not available in this build.</Text>
            ) : null}
            {/* The fixed checks only stand in for feedback that did not come. */}
            {feedbackError || !isWritingFeedbackConfigured ? (
              <View style={styles.card}>
                <Text style={lessonText.line}>Quick checks</Text>
                {writingChecklist(answer, taskId, examMode).map((tip) => (
                  <View key={tip} style={styles.checkRow}>
                    <Icon
                      color={OnStage.textSecondary}
                      name="check-circle"
                      size={IconSize.button}
                    />
                    <Text style={[lessonText.lead, styles.grow]}>{tip}</Text>
                  </View>
                ))}
              </View>
            ) : null}
            <Folded
              note="One possible answer, not the only right one."
              text={task.example}
              title="Compare with a short example"
            />
          </>
        ) : null}
      </View>
    </AppScreen>
  );
}

/** The teacher's notes on the script (S25): the summary, what to fix, and a better version. */
function FeedbackView({ feedback, track }: { feedback: WritingFeedback; track: LanguageTrack }) {
  const [ratings, setRatings] = useState(false);
  return (
    <View style={styles.feedback}>
      <Eyebrow track={track}>AI feedback</Eyebrow>
      <Text style={lessonText.lead}>{feedback.summary}</Text>
      {feedback.corrections.length ? (
        <PaperPage>
          <Slug>Your text, with notes</Slug>
          {feedback.corrections.map((item) => (
            <View key={item.original}>
              <Text style={styles.original}>{item.original}</Text>
              <Text style={styles.corrected}>{item.corrected}</Text>
              <Text style={paperText.small}>{item.why}</Text>
            </View>
          ))}
        </PaperPage>
      ) : null}
      <InfoCard icon="flag" title="Next step">
        {feedback.nextStep}
      </InfoCard>
      <TextButton
        expanded={ratings}
        onPress={() => setRatings(!ratings)}
        title={ratings ? 'Hide the details' : 'Task, order, words and grammar'}
      />
      {ratings ? (
        <View style={styles.card}>
          {feedback.criteria.map((criterion) => (
            <View key={criterion.name}>
              <View style={styles.criterionTop}>
                <Text style={[lessonText.line, styles.grow]}>{criterion.name}</Text>
                <Text style={[lessonText.small, { color: ratingColor[criterion.rating] }]}>
                  {criterion.rating}
                </Text>
              </View>
              <Text style={lessonText.lead}>{criterion.comment}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <Folded
        note="Your ideas, a little above your level."
        text={feedback.improvedVersion}
        title="Improved version"
      />
      <Text style={lessonText.small}>AI feedback can be wrong. It is not a score or a level.</Text>
      <ReportContent
        excerpt={`${feedback.summary}\n${feedback.improvedVersion}`}
        surface="writing-feedback"
        track={track}
      />
    </View>
  );
}

/** A text that waits behind its title, so the learner compares only when they want to. */
function Folded({ title, text, note }: { title: string; text: string; note: string }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.feedback}>
      <TextButton expanded={open} onPress={() => setOpen(!open)} title={title} />
      {open ? (
        <PaperPage>
          <Text selectable style={paperText.body}>
            {text}
          </Text>
          <Text style={paperText.small}>{note}</Text>
        </PaperPage>
      ) : null}
    </View>
  );
}

function CoffeeChart() {
  const bars = [33, 49, 43, 63, 76, 34, 27];
  return (
    <View
      accessibilityLabel="Bar chart of coffee sold each day: Monday 33, Tuesday 49, Wednesday 43, Thursday 63, Friday 76, Saturday 34, Sunday 27"
      style={styles.chartCard}
    >
      <Text style={lessonText.small}>Coffee sold each day (cups)</Text>
      <View style={styles.chart}>
        {bars.map((value, index) => (
          <View key={index} style={styles.barColumn}>
            <Text style={styles.barLabel}>{value}</Text>
            <View style={[styles.bar, { height: value * 1.3 }, value === 76 && styles.barPeak]} />
            <Text style={styles.barLabel}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.wordChips}>
        {['rose', 'peaked at', 'fell sharply', 'about half', 'overall'].map((word) => (
          <Text key={word} style={styles.wordChip}>
            {word}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: space(14),
    paddingEnd: space(4),
    paddingStart: space(1),
  },
  clock: {
    color: OnStage.text,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  clockDone: { color: Palette.wrong },
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  warning: { ...StyleSheet.flatten(lessonText.lead), color: Palette.wrong },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(3),
    padding: space(4),
  },
  checkRow: { flexDirection: 'row', gap: space(3) },
  grow: { flex: 1 },
  feedback: { gap: space(4) },
  criterionTop: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  original: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    textDecorationLine: 'line-through',
  },
  corrected: {
    color: Paper.text,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  chartCard: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.xl,
    gap: space(3),
    padding: space(4),
  },
  chart: { alignItems: 'flex-end', flexDirection: 'row', gap: space(2), height: 130 },
  barColumn: { alignItems: 'center', flex: 1, justifyContent: 'flex-end' },
  bar: {
    backgroundColor: Palette.field,
    borderRadius: Radius.sm,
    marginVertical: space(1),
    width: '100%',
  },
  barPeak: { backgroundColor: Palette.paper },
  barLabel: {
    color: OnStage.textFaint,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.caption,
  },
  wordChips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  wordChip: {
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    color: Palette.paper,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.caption,
    overflow: 'hidden',
    paddingHorizontal: space(2),
    paddingVertical: space(2),
  },
});
