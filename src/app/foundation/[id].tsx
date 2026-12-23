import { type Href, Redirect, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { Icon } from '@/components/icon';
import { AnswerChoice } from '@/components/answer-choice';
import { AudioIconButton, ListenControls } from '@/components/lesson-audio-button';
import { ScreenTrack } from '@/components/accent-context';
import {
  answerInputProps,
  ActionBar,
  InfoCard,
  LessonTopBar,
  lessonText,
  PhraseCard,
  PrimaryButton,
  SectionLabel,
  TextButton,
  praise,
} from '@/components/lesson-ui';
import { SessionFooter } from '@/components/session-footer';
import { StepLessonPlayer } from '@/components/step-lesson';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import {
  FontSize,
  Grade,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
  IconSize,
} from '@/constants/theme';
import { useCoachingStore } from '@/features/coaching/store';
import {
  foundationLessons,
  gradeFoundationWriting,
  optionOrder,
  type ClassicLesson,
} from '@/features/foundations/catalog';
import {
  freshFoundationEntry,
  MAX_DRAFT_LENGTH,
  attemptLimit,
  type FoundationEntry,
} from '@/features/foundations/progress';
import { useLanguageSelection } from '@/features/language/selection';
import { languageDetails } from '@/features/language/config';
import { lessonLines } from '@/features/audio/inventory';
import { useLessonAudio, type LessonAudio } from '@/features/audio/use-lesson-audio';
import { REVIEW_INTERVALS, seedCards } from '@/features/review/schedule';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { wrongChoiceMessage } from '@/features/foundations/wrong-answer';
import { haptic } from '@/features/feedback/haptics';
import { levelLabel } from '@/features/foundations/level-status';
import { isPassLesson, usePassNeeded } from '@/features/pass/access';

const closeHint = {
  DE: 'Check endings, umlauts and spelling.',
  EN: 'Check the spelling and word endings.',
  ES: 'Check the spelling, ñ and word endings.',
  JA: 'Check the sounds and the particles.',
} as const;

export default function FoundationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = foundationLessons.find((item) => item.id === id);
  const passNeeded = usePassNeeded();
  if (!lesson)
    return (
      <AppScreen showNav={false}>
        <HeaderBack />
        <View style={styles.body}>
          <Text style={lessonText.title}>Scene not found</Text>
          <Text style={lessonText.lead}>Go back and choose a lesson from your learning path.</Text>
        </View>
      </AppScreen>
    );
  if (passNeeded && isPassLesson(lesson)) return <Redirect href={'/pass' as Href} />;
  return lesson.format === 'steps' ? (
    <StepLessonPlayer key={lesson.id} lesson={lesson} />
  ) : (
    <GuidedLesson key={lesson.id} lesson={lesson} />
  );
}

type Result = { tone: 'correct' | 'wrong' | 'close'; title: string; message?: string };

function GuidedLesson({ lesson }: { lesson: ClassicLesson }) {
  const router = useRouter();
  useAnswerSound();
  useFocusEffect(
    useCallback(() => {
      useLanguageSelection.getState().choose(lesson.track);
    }, [lesson.track]),
  );
  const languageName = languageDetails[lesson.track].name;
  const saved = useCoachingStore((state) => state.foundations[lesson.id]);
  const save = useCoachingStore((state) => state.saveFoundation);
  const entry = saved ?? freshFoundationEntry();
  const speech = useLessonAudio(lesson.track);
  const { prefetch } = speech;
  useEffect(() => prefetch(lessonLines(lesson)), [lesson, prefetch]);
  const [selected, setSelected] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [tried, setTried] = useState<Record<number, number[]>>({});

  const update = (change: Partial<FoundationEntry>) =>
    save(lesson.id, { ...entry, ...change, updatedAt: new Date().toISOString() });
  const resetTransient = () => {
    speech.stop();
    setSelected(null);
    setPinned(null);
    setResult(null);
    setShowHelp(false);
  };
  const advance = (step: number) => {
    resetTransient();
    useCoachingStore.getState().recordPractice('lesson', lesson.track);
    update({ step });
  };

  const checks = lesson.checks;
  const firstUnanswered = entry.answers.findIndex(
    (answer, index) => answer !== checks[index]?.answer,
  );
  const index = pinned ?? (firstUnanswered >= 0 ? firstUnanswered : entry.answers.length);
  const question = checks[index];
  // Back in a lesson whose checks are all answered: go straight on to writing rather than a
  // screen that only says so.
  const checksDone = entry.step === 1 && !question;
  useEffect(() => {
    if (checksDone) save(lesson.id, { ...entry, step: 2, updatedAt: new Date().toISOString() });
  }, [checksDone, entry, lesson.id, save]);
  const totalChecks = checks.length + 1;
  const lastAttempt = entry.attempts.at(-1);
  const correctNow = result?.tone === 'correct';
  const segments = checks.length + 3;
  const position =
    entry.step === 0
      ? 0.4
      : entry.step === 1
        ? 1 + index + (correctNow ? 1 : 0)
        : entry.step === 2
          ? 1 + checks.length + (correctNow ? 1 : 0)
          : entry.step === 3
            ? segments - 1
            : segments;

  const checkAnswer = () => {
    if (selected === null || !question) return;
    const correct = selected === question.answer;
    const answers = [...entry.answers];
    answers[index] = selected;
    const firstTry = [...entry.firstTry];
    if (firstTry[index] === undefined) firstTry[index] = correct;
    update({ answers, firstTry });
    if (correct) {
      setPinned(index);
      // What was heard goes in the sheet, so the screen above it stays still.
      const heard =
        question.audio && !question.explanation.toLowerCase().includes(question.audio.toLowerCase())
          ? `You heard “${question.audio}”. `
          : '';
      setResult({ tone: 'correct', title: praise(index), message: heard + question.explanation });
    } else {
      // The wrong pick stays marked and closed; another option is one tap away.
      setTried((list) => ({ ...list, [index]: [...(list[index] ?? []), selected] }));
      setSelected(null);
      setResult({
        tone: 'wrong',
        title: 'Not quite',
        message: wrongChoiceMessage(
          lesson.track,
          question.options[selected],
          question.audio ? 'Listen again, slowly if you like.' : '',
        ),
      });
    }
  };
  const checkWriting = () => {
    Keyboard.dismiss();
    const grade = gradeFoundationWriting(lesson, entry.draft);
    if (grade.status === 'correct' || grade.status === 'accents') {
      answeredRight();
      setResult({
        tone: 'correct',
        title: praise(lesson.checks.length),
        message:
          grade.status === 'accents'
            ? `Watch the accents: ${grade.expected}. ${lesson.writing.explanation}`
            : lesson.writing.explanation,
      });
      return;
    }
    haptic.wrong();
    update({ writingMistakes: entry.writingMistakes + 1 });
    setResult(
      grade.status === 'close'
        ? {
            tone: 'close',
            title: 'Very close',
            message: `One or two letters differ. ${closeHint[lesson.track]} ${lesson.writing.hint}`,
          }
        : { tone: 'wrong', title: 'Not yet', message: lesson.writing.hint },
    );
  };
  const complete = (spoken: boolean) => {
    resetTransient();
    useCoachingStore.getState().recordActivity(`lesson:${lesson.id}`, lesson.track);
    haptic.complete();
    update({
      step: 4,
      ...seedCards(lesson, entry),
      attempts: [
        ...entry.attempts,
        {
          at: new Date().toISOString(),
          correctFirstTry:
            entry.firstTry.filter(Boolean).length + (entry.writingMistakes === 0 ? 1 : 0),
          spoken,
        },
      ].slice(-attemptLimit(lesson)),
    });
  };
  const retry = () => {
    resetTransient();
    save(lesson.id, {
      ...freshFoundationEntry(),
      attempts: entry.attempts,
      cards: entry.cards,
      cardKeys: entry.cardKeys,
    });
  };

  let footer: ReactNode = null;
  if (entry.step === 0)
    footer = (
      <ActionBar>
        <PrimaryButton
          title="Practise these phrases"
          icon="arrow-right"
          onPress={() => advance(1)}
        />
      </ActionBar>
    );
  else if (entry.step === 1)
    footer = (
      <ActionBar feedback={result ?? undefined}>
        {!question ? (
          <PrimaryButton
            title="Continue"
            accessibilityLabel="Continue to writing"
            onPress={() => advance(2)}
          />
        ) : correctNow ? (
          <PrimaryButton
            title={index === checks.length - 1 ? 'Continue' : 'Next question'}
            accessibilityLabel={
              index === checks.length - 1 ? 'Continue to writing' : 'Next question'
            }
            onPress={() => {
              if (index === checks.length - 1) advance(2);
              else resetTransient();
            }}
          />
        ) : result && selected === null ? (
          // After a wrong pick: no dead button in the sheet, just what to do next.
          <Text style={styles.footerHint}>Pick another answer above.</Text>
        ) : (
          <PrimaryButton title="Check" disabled={selected === null} onPress={checkAnswer} />
        )}
      </ActionBar>
    );
  else if (entry.step === 2)
    footer = (
      <ActionBar feedback={result ?? undefined}>
        {correctNow ? (
          <PrimaryButton
            title="Continue"
            accessibilityLabel="Continue to speaking practice"
            onPress={() => advance(3)}
          />
        ) : (
          <PrimaryButton
            title="Check my phrase"
            disabled={!entry.draft.trim()}
            onPress={checkWriting}
          />
        )}
      </ActionBar>
    );
  else if (entry.step === 3)
    footer = (
      <ActionBar>
        <PrimaryButton title="I practised aloud" icon="check" onPress={() => complete(true)} />
        <TextButton title="Skip speaking for now" onPress={() => complete(false)} />
      </ActionBar>
    );
  else if (lastAttempt) footer = <SessionFooter track={lesson.track} />;

  return (
    <ScreenTrack track={lesson.track}>
      <AppScreen showNav={false} keyboardAware footer={footer} scrollKey={`${entry.step}-${index}`}>
        <LessonTopBar
          progress={position / segments}
          label={levelLabel(lesson.track, lesson.level)}
        />
        <View style={styles.body}>
          {speech.error ? (
            <Text accessibilityRole="alert" style={styles.alert}>
              {speech.error}
            </Text>
          ) : null}

          {entry.step === 0 ? (
            <>
              <Text style={lessonText.meta}>
                {languageName} · {levelLabel(lesson.track, lesson.level)} · {lesson.phrases.length}{' '}
                phrases
              </Text>
              <Text accessibilityRole="header" style={lessonText.title}>
                {lesson.title}
              </Text>
              <Text style={lessonText.lead}>{lesson.outcome}</Text>
              {lesson.reading ? (
                <ReadingCard
                  lesson={lesson}
                  speech={speech}
                  showTranslation={showTranslation}
                  onToggle={() => setShowTranslation(!showTranslation)}
                />
              ) : null}
              <SectionLabel>Key phrases</SectionLabel>
              <PhraseList lesson={lesson} speech={speech} />
              <InfoCard icon="lightbulb" title="How it works">
                {lesson.notice}
              </InfoCard>
              {lesson.pronunciation ? (
                <InfoCard icon="waveform" title="Sound and rhythm">
                  {lesson.pronunciation}
                </InfoCard>
              ) : null}
            </>
          ) : null}

          {entry.step === 1 ? (
            question ? (
              <>
                <Text style={lessonText.meta}>
                  Question {index + 1} of {checks.length}
                </Text>
                {lesson.reading && question.useReading && !question.audio ? (
                  <ReadingCard
                    lesson={lesson}
                    speech={speech}
                    showTranslation={showTranslation}
                    onToggle={() => setShowTranslation(!showTranslation)}
                  />
                ) : null}
                <Text accessibilityRole="header" style={lessonText.prompt}>
                  {question.prompt}
                </Text>
                {question.audio ? (
                  <ListenControls
                    label="Play the listening question"
                    speech={speech}
                    text={question.audio}
                  />
                ) : null}
                <View style={styles.options}>
                  {optionOrder(`${lesson.id}:${index}`, question.options.length).map((choice) => (
                    <AnswerChoice
                      key={question.options[choice]}
                      label={question.options[choice]}
                      selected={selected === choice}
                      result={
                        tried[index]?.includes(choice)
                          ? 'incorrect'
                          : correctNow && selected === choice
                            ? 'correct'
                            : undefined
                      }
                      disabled={correctNow || Boolean(tried[index]?.includes(choice))}
                      onPress={() => {
                        setSelected(choice);
                        setResult(null);
                      }}
                    />
                  ))}
                </View>
                <TextButton
                  title={showHelp ? 'Hide phrase help' : 'Show phrase help'}
                  onPress={() => setShowHelp(!showHelp)}
                />
                {showHelp ? <PhraseList lesson={lesson} speech={speech} /> : null}
              </>
            ) : null
          ) : null}

          {entry.step === 2 ? (
            <>
              <Text style={lessonText.meta}>Write it</Text>
              <Text accessibilityRole="header" style={lessonText.prompt}>
                {lesson.writing.prompt}
              </Text>
              <TextInput
                accessibilityLabel={`Your ${languageName} answer`}
                {...answerInputProps}
                autoCapitalize="sentences"
                maxLength={MAX_DRAFT_LENGTH}
                multiline
                placeholder={`Type in ${languageName}`}
                placeholderTextColor={OnStage.textFaint}
                style={[
                  styles.input,
                  result?.tone === 'correct' && { borderColor: Palette.right },
                  result?.tone === 'wrong' && { borderColor: Palette.wrong },
                ]}
                value={entry.draft}
                editable={!correctNow}
                // Back to the field: the verdict goes before the keyboard comes up, so it never
                // floats above the keyboard; its hint stays under the field below.
                onFocus={() => {
                  if (result && !correctNow) setResult(null);
                }}
                onChangeText={(draft) => {
                  setResult(null);
                  update({ draft });
                }}
              />
              {entry.writingMistakes > 0 && !result && !correctNow ? (
                <Text style={styles.retryHint}>{lesson.writing.hint}</Text>
              ) : null}
              <Text style={lessonText.small}>
                {lesson.track === 'DE'
                  ? 'Capitals and punctuation don’t count. No ß or umlauts? Type ss, ae, oe or ue.'
                  : lesson.track === 'ES'
                    ? 'Capitals and punctuation don’t count. Missing accents are fine; ñ counts.'
                    : 'Punctuation and capital letters are not marked. Your draft is saved.'}
              </Text>
              {/* Under the field, not in the result sheet, so it stays while the learner types. */}
              {entry.writingMistakes >= 2 && !correctNow ? (
                showAnswer ? (
                  <InfoCard icon="lightbulb" title="One possible answer">
                    {`${lesson.writing.accepted[0]}. Type it yourself to continue.`}
                  </InfoCard>
                ) : (
                  <TextButton
                    title="Show one possible answer"
                    onPress={() => setShowAnswer(true)}
                  />
                )
              ) : null}
              <TextButton
                title={showHelp ? 'Hide phrase help' : 'Show phrase help'}
                onPress={() => {
                  setShowHelp(!showHelp);
                  if (!showHelp) update({ writingMistakes: Math.max(entry.writingMistakes, 1) });
                }}
              />
              {showHelp ? <PhraseList lesson={lesson} speech={speech} /> : null}
            </>
          ) : null}

          {entry.step === 3 ? (
            <>
              <Text style={lessonText.meta}>Say it</Text>
              <Text accessibilityRole="header" style={lessonText.prompt}>
                Speak out loud
              </Text>
              <InfoCard icon="chat-circle" title="Your task">
                {lesson.speaking}
              </InfoCard>
              <Text style={lessonText.small}>Say each phrase, then play it to compare.</Text>
              <PhraseList lesson={lesson} speech={speech} />
              <TextButton
                title="Practise with the live coach"
                onPress={() => router.push(`/conversation?track=${lesson.track}` as Href)}
              />
            </>
          ) : null}

          {entry.step === 4 && lastAttempt ? (
            <>
              <View style={styles.celebrate}>
                <Animated.View
                  entering={ZoomIn.springify().damping(12)}
                  style={[styles.badge, { backgroundColor: Grade[lesson.track].grade }]}
                >
                  <Icon name="check" size={IconSize.default} color={Palette.black} />
                </Animated.View>
                <Text accessibilityRole="header" style={lessonText.title}>
                  Lesson complete
                </Text>
                <Text style={styles.score}>
                  {lastAttempt.correctFirstTry}/{totalChecks} answers right first time
                </Text>
              </View>
              <Animated.View entering={FadeInDown.delay(180).springify()} style={styles.stats}>
                <Stat label="Phrases" value={String(lesson.phrases.length)} />
                <Stat label="Speaking" value={lastAttempt.spoken ? 'Done' : 'Skipped'} />
                <Stat label="Review" value={`In ${REVIEW_INTERVALS[0]} day`} />
              </Animated.View>
              <Text style={lessonText.lead}>
                {lastAttempt.spoken
                  ? 'You also marked the speaking practice as done.'
                  : 'You skipped the speaking practice this time.'}{' '}
                Your lesson is saved, and its phrases are in your review queue. Scheduled review
                helps you remember them. This is practice evidence, not a language level.
              </Text>
              <TextButton title="Practise this lesson again" onPress={retry} />
              <TextButton
                title="Open the course"
                onPress={() => router.replace(`/sprint?track=${lesson.track}` as Href)}
              />
            </>
          ) : null}
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

function ReadingCard({
  lesson,
  speech,
  showTranslation,
  onToggle,
}: {
  lesson: ClassicLesson;
  speech: LessonAudio;
  showTranslation: boolean;
  onToggle: () => void;
}) {
  if (!lesson.reading) return null;
  return (
    <InfoCard icon="book-open" title="Read in context">
      <View style={styles.readingRow}>
        <Text selectable style={styles.readingText}>
          {lesson.reading.target}
        </Text>
        <AudioIconButton
          speech={speech}
          text={lesson.reading.spoken ?? lesson.reading.target}
          label="Listen to the short text"
          rate={0.82}
        />
      </View>
      {showTranslation ? <Text style={lessonText.small}>{lesson.reading.meaning}</Text> : null}
      <Pressable accessibilityRole="button" onPress={onToggle} style={styles.toggle}>
        <Icon
          name={showTranslation ? 'eye-slash' : 'translate'}
          size={IconSize.chip}
          color={Palette.paper}
        />
        <Text style={styles.toggleText}>
          {showTranslation ? 'Hide translation' : 'Show translation'}
        </Text>
      </Pressable>
    </InfoCard>
  );
}

function PhraseList({ lesson, speech }: { lesson: ClassicLesson; speech: LessonAudio }) {
  return (
    <View style={{ gap: space(2) }}>
      {lesson.phrases.map((phrase) => (
        <PhraseCard key={phrase.target} phrase={phrase} speech={speech} />
      ))}
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={lessonText.small}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  retryHint: {
    color: Palette.wrong,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  footerHint: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.label,
    paddingVertical: space(2),
    textAlign: 'center',
  },
  body: {
    gap: space(4),
    paddingBottom: space(8),
    paddingHorizontal: space(4),
    paddingTop: space(2),
  },
  alert: {
    backgroundColor: Palette.raised,
    borderRadius: Radius.md,
    color: Palette.paper,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    padding: space(3),
  },
  listenBlock: { alignItems: 'center', flexDirection: 'row', gap: space(4) },
  options: { gap: space(2) },
  input: {
    backgroundColor: Palette.surface,
    borderColor: OnStage.hairline,
    borderRadius: Radius.lg,
    borderWidth: 2,
    color: Palette.paper,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.heading,
    minHeight: 120,
    padding: space(4),
    textAlignVertical: 'top',
  },
  readingRow: { alignItems: 'flex-start', flexDirection: 'row', gap: space(3) },
  readingText: {
    color: Palette.paper,
    flex: 1,
    fontFamily: VokaFonts.bodyMedium,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  toggle: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: space(2),
    minHeight: 36,
    paddingHorizontal: space(3),
  },
  toggleText: {
    color: Palette.paper,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
  },
  celebrate: { alignItems: 'center', gap: space(2), paddingTop: space(4) },
  badge: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: 88,
    justifyContent: 'center',
    width: 88,
  },
  score: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
  },
  stats: { flexDirection: 'row', gap: space(2) },
  stat: {
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    flex: 1,
    gap: space(0.5),
    paddingVertical: space(4),
  },
  statValue: { color: Palette.paper, fontFamily: VokaFonts.bodyBold, fontSize: FontSize.heading },
});
