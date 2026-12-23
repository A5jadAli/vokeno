import { type Href, useFocusEffect, useRouter } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { Credits } from '@/components/credits';
import {
  CloseUp,
  Eyebrow,
  Field,
  Group,
  GroupRow,
  Letterbox,
  PaperPage,
  paperText,
  PressableFace,
  Row,
  Segmented,
  Thumb,
  Tile,
  TitleCard,
  WrongNote,
} from '@/components/film';
import { FormPractice } from '@/components/form-practice';
import { Icon } from '@/components/icon';
import { AudioIconButton, ListenControls } from '@/components/lesson-audio-button';
import {
  ActionBar,
  answerInputProps,
  FlowNotice,
  InfoCard,
  LessonTopBar,
  lessonText,
  praise,
  PrimaryButton,
  StepName,
  TextButton,
} from '@/components/lesson-ui';
import { Line } from '@/components/line';
import { ListeningPrompt } from '@/components/listening-prompt';
import { SessionFooter } from '@/components/session-footer';
import { SpeakingPractice, TakeBar } from '@/components/speaking-practice';
import { ScenePlayer, Toggle } from '@/components/scene-player';
import { AppScreen } from '@/components/voka-ui';
import {
  FontSize,
  Frame,
  Grade,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import { castIn, faceFor, frameFor } from '@/features/art/pictures';
import { lessonLines, stepLines } from '@/features/audio/inventory';
import { useLessonAudio, type LessonAudio } from '@/features/audio/use-lesson-audio';
import { useCoachingStore } from '@/features/coaching/store';
import { callMinutes, passOn, usePassStore } from '@/features/pass/access';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { haptic } from '@/features/feedback/haptics';
import {
  foundationLessons,
  gradeFoundationWriting,
  normaliseFoundationAnswer,
  optionOrder,
  type LessonStep,
  type StepLesson,
} from '@/features/foundations/catalog';
import { formFieldCorrect } from '@/features/foundations/form-practice';
import {
  attemptLimit,
  foundationDraftLimit,
  freshFoundationEntry,
  MAX_DRAFT_LENGTH,
  type FoundationEntry,
} from '@/features/foundations/progress';
import { isGradedStep, type Skill, unitName, usesRetake } from '@/features/foundations/types';
import { toKana } from '@/features/japanese/kana';
import { StepsDone, useReader } from '@/features/japanese/reader';
import {
  explain,
  explainStep,
  inline,
  isJapanese,
  quote,
  romaji,
  written,
  sameJapaneseWords,
} from '@/features/japanese/text';
import { heardMessage, wrongChoiceMessage } from '@/features/foundations/wrong-answer';
import { useHabits } from '@/features/habits/use-habits';
import { CHECKPOINT_PASS_MARK } from '@/features/journey/checkpoints';
import { lessonContext } from '@/features/journey/course';
import { languageDetails } from '@/features/language/config';
import { useLanguageSelection } from '@/features/language/selection';
import { seedCards } from '@/features/review/schedule';
import { getUnitCall } from '../../supabase/functions/_shared/unit-calls';

export type StepResult = { tone: 'correct' | 'wrong' | 'close'; title: string; message?: string };

const keyboardNote = {
  DE: 'Capitals and punctuation don’t count. No ß or umlauts? Type ss, ae, oe or ue.',
  EN: 'Punctuation and capital letters are not marked.',
  ES: 'Capitals and punctuation don’t count. Missing accents are fine; ñ counts.',
  JA: 'Type the sounds in English letters. No Japanese keyboard needed. Answer politely, with です and ます.',
} as const;

/** How each exercise works is said in the first three lessons only; after that it is known. */
const useNewHere = () =>
  useCoachingStore(
    (state) =>
      Object.values(state.foundations).filter((entry) => entry.attempts.length > 0).length < 3,
  );

/** A unit session: a short run of varied steps, saved after every step. */
export function StepLessonPlayer({ lesson }: { lesson: StepLesson }) {
  useAnswerSound();
  // Opens today's session before the lesson ends, also when it was opened straight from the welcome.
  useHabits(lesson.track);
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
  // Download this lesson's voices as soon as it opens, so every line starts at once.
  const { prefetch } = speech;
  useEffect(() => {
    // The current step's lines go first (below); the rest of the lesson follows.
    const timer = setTimeout(() => prefetch(lessonLines(lesson), 0), 400);
    return () => clearTimeout(timer);
  }, [lesson, prefetch]);
  const [result, setResult] = useState<StepResult | null>(null);
  // Bumped to reset the current step's local state (selection, tiles, pairs).
  const [attemptKey, setAttemptKey] = useState(0);
  const [ready, setReady] = useState<{ check: () => void } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  // A checkpoint alternates between two versions. While a run is open it keeps the version it
  // started with; once finished, the results describe the version just completed.
  const finishedRun = entry.step >= lesson.steps.length && entry.attempts.length > 0;
  const retakeRun = finishedRun
    ? Boolean(entry.attempts.at(-1)?.retake && lesson.retakeSteps)
    : usesRetake(lesson, entry.attempts);
  const steps = retakeRun ? lesson.retakeSteps! : lesson.steps;
  const index = Math.min(entry.step, steps.length);
  // Ready players for this step and the next, so their audio starts the moment it is tapped.
  useEffect(() => {
    const near = steps.slice(index, index + 2).flatMap((item) => stepLines(lesson.track, item));
    if (near.length) prefetch(near, near.length);
  }, [index, lesson.track, prefetch, steps]);
  const step = steps[index] as LessonStep | undefined;
  const graded = steps.filter(isGradedStep).length;
  const gradedIndex = steps.slice(0, index).filter(isGradedStep).length;
  const lastAttempt = entry.attempts.at(-1);
  const correctNow = result?.tone === 'correct';

  const update = (change: Partial<FoundationEntry>) =>
    save(lesson.id, { ...entry, ...change, updatedAt: new Date().toISOString() });
  const resetTransient = () => {
    speech.stop();
    setResult(null);
    setReady(null);
    setMistakes(0);
    setAttemptKey((key) => key + 1);
  };
  const markFirstTry = (correct: boolean) => {
    const latest = useCoachingStore.getState().foundations[lesson.id] ?? entry;
    if (latest.firstTry[gradedIndex] !== undefined) return;
    const firstTry = [...latest.firstTry];
    firstTry[gradedIndex] = correct;
    save(lesson.id, { ...latest, firstTry, updatedAt: new Date().toISOString() });
  };
  const finish = (spoken: boolean) => {
    resetTransient();
    useCoachingStore.getState().recordActivity(`lesson:${lesson.id}`, lesson.track);
    haptic.complete();
    update({
      step: steps.length,
      draft: '',
      ...seedCards(lesson, entry, undefined, useCoachingStore.getState().foundations),
      attempts: [
        ...entry.attempts,
        {
          at: new Date().toISOString(),
          correctFirstTry: entry.firstTry.slice(0, graded).filter(Boolean).length,
          spoken: spoken || entry.answers[0] === 1,
          ...(retakeRun ? { retake: true } : {}),
        },
      ].slice(-attemptLimit(lesson)),
    });
  };
  const advance = (spoke = false) => {
    if (index + 1 >= steps.length) return finish(spoke);
    resetTransient();
    useCoachingStore.getState().recordPractice('lesson', lesson.track);
    // In step lessons, answers[0] = 1 records that a speaking step was done aloud.
    update({ step: index + 1, draft: '', ...(spoke ? { answers: [1] } : {}) });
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
  const report = (correct: boolean, title: string, message: string, firstTry = correct) => {
    if (correct) {
      answeredRight();
      // A plain “Correct” becomes varied praise; after a retry it is plainer and still honest.
      const verdict =
        title !== 'Correct'
          ? title
          : firstTry && entry.firstTry[gradedIndex] !== false
            ? praise(index)
            : 'That’s it';
      setResult({ tone: 'correct', title: verdict, message });
    } else {
      haptic.wrong();
      setMistakes((count) => count + 1);
      setResult({ tone: 'wrong', title, message });
    }
    markFirstTry(firstTry);
  };

  let footer: ReactNode = null;
  if (!step && lastAttempt) footer = <SessionFooter track={lesson.track} />;
  else if (step?.kind === 'speak')
    footer = (
      <TakeBar
        key={`${index}-${attemptKey}`}
        onDone={() => advance(true)}
        onSkip={() => advance(false)}
        onStart={speech.stop}
      />
    );
  else if (step && !isGradedStep(step))
    footer = (
      <ActionBar>
        <PrimaryButton
          title={
            lesson.unit.checkpoint && index === 0
              ? 'Start checkpoint'
              : step.kind === 'rule'
                ? 'Got it'
                : 'Continue'
          }
          onPress={() => advance()}
        />
      </ActionBar>
    );
  else if (step)
    footer = (
      // A wrong pick is said under the options, so trying again is one tap (S12).
      <ActionBar
        feedback={step.kind === 'choose' && !correctNow ? undefined : (result ?? undefined)}
      >
        {correctNow ? (
          <PrimaryButton title="Continue" onPress={() => advance()} />
        ) : result && step.kind !== 'type' && step.kind !== 'form' && step.kind !== 'choose' ? (
          <PrimaryButton
            title="Try again"
            onPress={() => {
              setResult(null);
              setReady(null);
              setAttemptKey((key) => key + 1);
            }}
          />
        ) : step.kind === 'match' ? (
          <Text style={styles.footerHint}>Match every pair to continue.</Text>
        ) : (
          <PrimaryButton title="Check" disabled={!ready} onPress={() => ready?.check()} />
        )}
      </ActionBar>
    );

  const progress = step ? (index + (correctNow ? 1 : 0.4)) / steps.length : 1;

  // Who is on screen: the person the task names. Your own line may also answer whoever spoke last.
  const named =
    step?.kind === 'choose' || step?.kind === 'speak'
      ? castIn(lesson.track, step.prompt)
      : undefined;
  const lastSpeaker = steps
    .slice(0, index)
    .flatMap((item) => (item.kind === 'scene' ? item.lines : []))
    .map((line) => line.speaker)
    .filter((name) => name !== 'Alex' && faceFor(lesson.track, name))
    .at(-1);
  const face = named ?? (step?.kind === 'speak' ? lastSpeaker : undefined);
  const stepsDone = useMemo(() => steps.slice(0, index), [index, steps]);

  return (
    <ScreenTrack track={lesson.track}>
      <StepsDone value={stepsDone}>
        <AppScreen
          backgroundColor={step ? undefined : Palette.black}
          footer={footer}
          keyboardAware
          scrollKey={index}
          showNav={false}
        >
          {step ? (
            <LessonTopBar label={`${index + 1}/${steps.length}`} progress={progress} />
          ) : null}
          <View style={styles.body}>
            <FlowNotice>{speech.error}</FlowNotice>
            {index === 0 && step && step.kind !== 'scene' ? (
              <View style={styles.intro}>
                <StepName>{`${unitName(lesson.unit)} · ${lesson.session}`}</StepName>
                <Text accessibilityRole="header" style={lessonText.title}>
                  {lesson.title}
                </Text>
                <Text style={lessonText.lead}>{lesson.outcome}</Text>
              </View>
            ) : null}
            {step ? (
              <Animated.View entering={FadeIn.duration(180)} key={`${index}-${attemptKey}`}>
                <StepView
                  draft={entry.draft}
                  face={face}
                  languageName={languageName}
                  lesson={lesson}
                  mistakes={mistakes}
                  onDraft={(draft) => {
                    setResult(null);
                    update({ draft: draft.slice(0, foundationDraftLimit(lesson, index)) });
                  }}
                  onHelp={() => markFirstTry(false)}
                  opening={index === 0}
                  report={report}
                  result={result}
                  setReady={setReady}
                  setResult={setResult}
                  speech={speech}
                  step={step}
                />
              </Animated.View>
            ) : lastAttempt ? (
              <Complete
                correct={lastAttempt.correctFirstTry}
                graded={graded}
                lesson={lesson}
                onRetry={retry}
                results={
                  lesson.unit.checkpoint ? (
                    <CheckpointResults
                      firstTry={entry.firstTry}
                      spoken={lastAttempt.spoken}
                      steps={steps}
                    />
                  ) : null
                }
                spoken={lastAttempt.spoken && steps.some((item) => item.kind === 'speak')}
              />
            ) : null}
          </View>
        </AppScreen>
      </StepsDone>
    </ScreenTrack>
  );
}

type StepProps = {
  step: LessonStep;
  lesson: StepLesson;
  speech: LessonAudio;
  languageName: string;
  result: StepResult | null;
  mistakes: number;
  draft: string;
  onDraft: (draft: string) => void;
  setReady: (ready: { check: () => void } | null) => void;
  report: (correct: boolean, title: string, message: string, firstTry?: boolean) => void;
  onHelp: () => void;
  setResult: (result: StepResult | null) => void;
  /** The person to show beside a question, when their picture is ready. */
  face?: string;
  /** The lesson's first step: its frame carries the lesson's title. */
  opening?: boolean;
};

/** One step of a lesson; the review shows single steps with it too. */
export function StepView({ step: source, ...rest }: StepProps) {
  const reader = useReader();
  // Japanese inside the English gets its reading here, once for every kind of step.
  const step = useMemo(
    () => (rest.lesson.track === 'JA' ? explainStep(source, reader) : source),
    [reader, rest.lesson.track, source],
  );
  const props = { ...rest, step };
  switch (step.kind) {
    case 'scene':
      return <SceneStep {...props} step={step} />;
    case 'teach':
      return <TeachStep {...props} step={step} />;
    case 'kana':
      return <KanaStep {...props} step={step} />;
    case 'rule':
      return <RuleStep {...props} step={step} />;
    case 'choose':
      return <ChooseStep {...props} step={step} />;
    case 'build':
      return <BuildStep {...props} step={step} />;
    case 'type':
      return <TypeStep {...props} step={step} />;
    case 'match':
      return <MatchStep {...props} step={step} />;
    case 'speak':
      return (
        <SpeakingPractice
          face={props.face}
          place={props.lesson.unit.id}
          speech={props.speech}
          step={step}
          track={props.lesson.track}
        />
      );
    case 'form':
      return (
        <FormPractice
          step={step}
          track={props.lesson.track}
          draft={props.draft}
          onDraft={props.onDraft}
          setReady={props.setReady}
          report={props.report}
          onEdit={() => {
            if (props.result && props.result.tone !== 'correct') props.setResult(null);
          }}
          complete={props.result?.tone === 'correct'}
          speech={props.speech}
          onHelp={props.onHelp}
        />
      );
  }
}

type Of<K extends LessonStep['kind']> = Extract<LessonStep, { kind: K }>;

const timecode = (lesson: StepLesson, what: string) =>
  `${lesson.unit.checkpoint ? 'CP' : 'SC'} ${lesson.unit.checkpoint ?? lesson.unit.number} · ${what}`;

/** The scene (S7), with the careful and the everyday way of saying it when they differ. */
function SceneStep({ step, speech, lesson, opening }: StepProps & { step: Of<'scene'> }) {
  const hasReal = step.lines.some((line) => line.real);
  const [real, setReal] = useState(false);
  return (
    <View style={styles.stack}>
      <ScenePlayer
        cover={
          opening ? (
            <TitleCard center size="creditsTitle">
              {lesson.title}
            </TitleCard>
          ) : undefined
        }
        lines={step.lines.map((line) => ({
          speaker: line.speaker,
          text: real && line.real ? line.real : line.text,
          meaning: real && line.realMeaning ? line.realMeaning : line.meaning,
          changed: Boolean(real && line.real),
        }))}
        rate={real ? 0.92 : 0.8}
        speech={speech}
        still={frameFor(lesson.id) ?? frameFor(lesson.unit.id)}
        timecode={opening ? '' : timecode(lesson, 'Scene')}
        title={lesson.unit.title}
        track={lesson.track}
      >
        {/* The opening frame already carries the lesson's title. */}
        {opening ? null : (
          <Text accessibilityRole="header" style={lessonText.prompt}>
            {step.title}
          </Text>
        )}
        <Text style={lessonText.lead}>{step.intro}</Text>
        {hasReal ? (
          <Segmented
            onChange={(value) => {
              speech.stop();
              setReal(value === 'real');
            }}
            options={[
              { value: 'careful', label: 'Careful' },
              { value: 'real', label: 'As people say it' },
            ]}
            value={real ? 'real' : 'careful'}
          />
        ) : null}
      </ScenePlayer>
      {step.note ? (
        <InfoCard icon="lightbulb" title="Notice">
          {step.note}
        </InfoCard>
      ) : null}
    </View>
  );
}

/** New lines (S8) on one page: the line, its meaning, its sound. */
function TeachStep({ step, speech }: StepProps & { step: Of<'teach'> }) {
  const newHere = useNewHere();
  const [slow, setSlow] = useState(false);
  return (
    <View style={styles.stack}>
      <StepName>New lines</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.title}
      </Text>
      {newHere ? <Text style={lessonText.small}>Listen, then say each one aloud.</Text> : null}
      <PaperPage style={styles.lines}>
        {step.items.map((item, index) => (
          <View
            key={item.target}
            style={[styles.newLine, index < step.items.length - 1 && styles.paperRule]}
          >
            <View style={styles.flex}>
              <Line style={styles.target}>{item.target}</Line>
              <Text style={styles.paperMeaning}>{item.meaning}</Text>
              {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
            </View>
            <AudioIconButton
              label={`Hear: ${item.target}`}
              onPaper
              rate={slow ? 0.6 : 0.9}
              speech={speech}
              text={item.target}
            />
          </View>
        ))}
      </PaperPage>
      <View style={styles.start}>
        <Toggle label="Play the lines slowly" onPress={() => setSlow(!slow)} value={slow}>
          Slow
        </Toggle>
      </View>
    </View>
  );
}

/**
 * Characters to read (Japanese): the shape large, a picture for the memory, and a word the
 * learner has already said aloud. The romaji under other lines goes once a character is taught.
 */
function KanaStep({ step, speech }: StepProps & { step: Of<'kana'> }) {
  return (
    <View style={styles.stack}>
      <StepName>Read it</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.title}
      </Text>
      <PaperPage style={styles.lines}>
        {step.items.map((item, index) => (
          <View
            key={item.kana}
            style={[styles.newLine, index < step.items.length - 1 && styles.paperRule]}
          >
            <View style={styles.kanaCell}>
              <Text style={styles.kana}>{item.kana}</Text>
              <Text style={styles.kanaSound}>{item.sound}</Text>
            </View>
            <View style={styles.flex}>
              <Text style={paperText.body}>{item.hook}</Text>
              <Text style={styles.note}>
                {`${written(item.word)} (${romaji(item.word)}): ${item.meaning}`}
              </Text>
            </View>
            <AudioIconButton
              label={`Hear: ${item.word}`}
              onPaper
              speech={speech}
              text={item.word}
            />
          </View>
        ))}
      </PaperPage>
    </View>
  );
}

/** How it works (S9): the rule, its table and its examples on script paper. */
function RuleStep({ step, speech }: StepProps & { step: Of<'rule'> }) {
  return (
    <View style={styles.stack}>
      <StepName>How it works</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.title}
      </Text>
      <PaperPage>
        <Text style={paperText.body}>{step.body}</Text>
        {step.table ? (
          <View style={styles.table}>
            {step.table.map(([left, right]) => (
              <View key={left} style={styles.tableRow}>
                <View style={styles.flex}>
                  <Line style={paperText.meaning}>{left}</Line>
                </View>
                <View style={styles.flex}>
                  <Line style={paperText.strong}>{right}</Line>
                </View>
              </View>
            ))}
          </View>
        ) : null}
        {step.examples?.length ? (
          <View style={styles.examples}>
            {step.examples.map((example) => (
              <View key={example} style={styles.example}>
                <View style={styles.flex}>
                  <Line style={paperText.strong}>{example}</Line>
                </View>
                <AudioIconButton
                  label={`Hear: ${example}`}
                  onPaper
                  speech={speech}
                  text={example}
                />
              </View>
            ))}
          </View>
        ) : null}
      </PaperPage>
    </View>
  );
}

/** Your choice (S10 to S12). */
function ChooseStep({
  step,
  lesson,
  speech,
  result,
  setResult,
  setReady,
  report,
  face,
}: StepProps & { step: Of<'choose'> }) {
  const [selected, setSelected] = useState<number | null>(null);
  // Wrong picks stay marked and closed; the others stay open, so trying again is one tap.
  const [tried, setTried] = useState<number[]>([]);
  const correctNow = result?.tone === 'correct';
  const choose = (choice: number) => {
    if (result && !correctNow) setResult(null);
    setSelected(choice);
    setReady({
      check: () => {
        const right = choice === step.answer;
        if (!right) {
          setTried((list) => [...list, choice]);
          setSelected(null);
          setReady(null);
        }
        report(
          right,
          right ? 'Correct' : 'Not quite',
          right
            ? // What was heard goes in the sheet, so the screen above it stays still.
              step.audio
              ? heardMessage(step.audio, step.explanation)
              : step.explanation
            : wrongChoiceMessage(
                lesson.track,
                step.options[choice],
                step.audio ? 'Listen again, slowly if you like.' : '',
              ),
        );
      },
    });
  };
  const reader = useReader();
  // A face only where there is room for it: nothing to read or play first, and few answers.
  const portrait =
    !step.context && !step.audio && step.options.length <= 3
      ? faceFor(lesson.track, face)
      : undefined;
  return (
    <View style={styles.stack}>
      {portrait ? (
        <View style={styles.wide}>
          <CloseUp alt={portrait.alt} height={Frame.closeUpSmall} source={portrait.source} />
        </View>
      ) : null}
      <StepName>{step.audio ? 'Listen' : 'Your choice'}</StepName>
      {step.context ? <Reading>{step.context}</Reading> : null}
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.prompt}
      </Text>
      {step.audio ? <ListenControls speech={speech} text={step.audio} /> : null}
      <View style={styles.options}>
        {optionOrder(`${lesson.id}:${step.prompt}`, step.options.length).map((choice) => (
          <AnswerChoice
            disabled={correctNow || tried.includes(choice)}
            key={step.options[choice]}
            label={step.options[choice]}
            onPress={() => choose(choice)}
            result={
              tried.includes(choice)
                ? 'incorrect'
                : correctNow && selected === choice
                  ? 'correct'
                  : undefined
            }
            selected={selected === choice}
          />
        ))}
      </View>
      {result?.tone === 'wrong' ? (
        <View accessibilityLiveRegion="polite">
          <WrongNote>
            {explain(`${result.title}. ${result.message ?? 'Pick another answer.'}`, reader)}
          </WrongNote>
        </View>
      ) : null}
    </View>
  );
}

/** A text to read before answering: a note, a sign, a message. */
function Reading({ children }: { children: string }) {
  return (
    <PaperPage>
      <Line selectable style={paperText.body}>
        {children}
      </Line>
    </PaperPage>
  );
}

const sentence = (words: string[]) => normaliseFoundationAnswer(words.join(' '));

function BuildStep({
  step,
  lesson,
  speech,
  result,
  mistakes,
  setReady,
  report,
}: StepProps & { step: Of<'build'> }) {
  const tiles = [...step.answer, ...(step.extra ?? [])];
  const order = optionOrder(`${lesson.id}:${step.prompt}:tiles`, tiles.length);
  const [picked, setPicked] = useState<number[]>([]);
  const locked = Boolean(result);
  const solution = step.answer.join(' ');
  const set = (next: number[]) => {
    setPicked(next);
    const words = next.map((tile) => tiles[tile]);
    setReady(
      next.length
        ? {
            check: () => {
              const answer = sentence(words);
              const correct = [solution, ...(step.also ?? [])].some(
                (option) =>
                  normaliseFoundationAnswer(option) === answer ||
                  (lesson.track === 'JA' && sameJapaneseWords(option, words.join(' '))),
              );
              report(
                correct,
                correct ? 'Correct' : 'Not quite',
                correct
                  ? step.explanation
                  : mistakes >= 1
                    ? `One right answer: ${isJapanese(solution) ? quote(solution) : solution}`
                    : 'Check the word order: where does the verb go?',
              );
              if (correct) void speech.play(words.join(' '), 0.85);
            },
          }
        : null,
    );
  };
  const still = frameFor(lesson.id) ?? frameFor(lesson.unit.id);
  return (
    <View style={styles.stack}>
      <View style={styles.wide}>
        <Letterbox dim source={still?.source} timecode={timecode(lesson, 'Subtitle')}>
          <View
            accessibilityLabel={
              picked.length
                ? `Your sentence: ${written(picked.map((tile) => tiles[tile]).join(' '))}`
                : 'Your sentence is empty'
            }
            style={[
              styles.answerLine,
              result?.tone === 'correct' && styles.answerRight,
              result?.tone === 'wrong' && styles.answerWrong,
            ]}
          >
            {picked.length ? (
              picked.map((tile) => (
                <Pressable
                  accessibilityLabel={`Remove ${written(tiles[tile])}`}
                  accessibilityRole="button"
                  disabled={locked}
                  hitSlop={{ top: space(2), bottom: space(2) }}
                  key={`picked-${tile}`}
                  onPress={() => set(picked.filter((item) => item !== tile))}
                  style={styles.pickedWord}
                >
                  <Line style={styles.pickedText}>{tiles[tile]}</Line>
                </Pressable>
              ))
            ) : (
              <Text style={styles.placeholder}>Tap the words in order</Text>
            )}
          </View>
        </Letterbox>
      </View>
      <StepName>Build the subtitle</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.prompt}
      </Text>
      <View style={styles.bank}>
        {order.map((tile) => (
          <Tile
            accessibilityLabel={`Add ${tiles[tile]}`}
            key={`bank-${tile}`}
            label={tiles[tile]}
            onPress={() => {
              if (!locked) set([...picked, tile]);
            }}
            used={picked.includes(tile)}
          />
        ))}
      </View>
    </View>
  );
}

function TypeStep({
  step,
  lesson,
  languageName,
  result,
  draft,
  onDraft,
  setReady,
  setResult,
  mistakes,
  report,
  speech,
  onHelp,
}: StepProps & { step: Of<'type'> }) {
  const newHere = useNewHere();
  const reader = useReader();
  // Japanese is typed in English letters; the kana it makes is shown as they go.
  const preview = lesson.track === 'JA' && !step.answerKind ? toKana(draft) : '';
  const correctNow = result?.tone === 'correct';
  const [showAnswer, setShowAnswer] = useState(false);
  const check = (value: string) => {
    Keyboard.dismiss();
    const grade = step.answerKind
      ? {
          status: formFieldCorrect(
            { kind: step.answerKind, accepted: step.accepted, label: '', hint: '' },
            value,
          )
            ? ('correct' as const)
            : ('wrong' as const),
        }
      : gradeFoundationWriting(
          { track: lesson.track, writing: { accepted: step.accepted } },
          value,
        );
    if (grade.status === 'correct' || grade.status === 'accents')
      return report(
        true,
        'Correct',
        grade.status === 'accents'
          ? `Watch the accents: ${grade.expected}. ${step.explanation}`
          : step.explanation,
      );
    if (grade.status === 'long-vowels')
      return report(
        true,
        'Correct',
        `Hold the long sound: ${quote(grade.expected)}. ${step.explanation}`,
      );
    if (grade.status === 'close') {
      haptic.wrong();
      setResult({
        tone: 'close',
        title: 'Very close',
        message: `One or two letters differ. ${step.hint}`,
      });
      return;
    }
    report(false, 'Not yet', step.hint);
  };
  // A draft restored after leaving the lesson can be checked straight away.
  useEffect(() => {
    if (draft.trim()) setReady({ check: () => check(draft) });
    // Only on mount: later changes go through onChangeText.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View style={styles.stack}>
      <StepName>{step.audio ? 'Write what you hear' : 'Write it'}</StepName>
      {step.context ? <Reading>{step.context}</Reading> : null}
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.prompt}
      </Text>
      {step.audio ? (
        <ListeningPrompt complete={correctNow} onHelp={onHelp} speech={speech} text={step.audio} />
      ) : null}
      <Field
        label={`Your ${languageName} answer`}
        {...answerInputProps}
        autoCapitalize={step.answerKind ? 'none' : 'sentences'}
        disabled={correctNow}
        maxLength={MAX_DRAFT_LENGTH}
        multiline
        onChangeText={(value) => {
          // A new attempt: the last verdict goes, so no sheet waits above the keyboard.
          if (result && !correctNow) setResult(null);
          onDraft(value);
          setReady(value.trim() ? { check: () => check(value) } : null);
        }}
        // Back to the field: the verdict goes before the keyboard comes up, so it never floats
        // above the keyboard; its hint stays under the field below.
        onFocus={() => {
          if (result && !correctNow) setResult(null);
        }}
        placeholder={
          lesson.track === 'JA' ? 'Type it, like “konnichiwa”' : `Type in ${languageName}`
        }
        track={lesson.track}
        value={draft}
        verdict={correctNow ? 'right' : result?.tone === 'wrong' ? 'wrong' : undefined}
      />
      {isJapanese(preview) && preview !== draft ? (
        <Text accessibilityLabel={`In kana: ${preview}`} style={lessonText.line}>
          {preview}
        </Text>
      ) : null}
      {mistakes > 0 && !result && !correctNow ? (
        <Text style={lessonText.lead}>{step.hint}</Text>
      ) : null}
      {newHere ? <Text style={lessonText.small}>{keyboardNote[lesson.track]}</Text> : null}
      {/* The answer is shown here, under the field, not in the result sheet: the learner keeps
          typing, and a sheet would sit above the keyboard in the middle of the screen. */}
      {mistakes >= 2 && !correctNow ? (
        showAnswer ? (
          <InfoCard icon="lightbulb" title="One possible answer">
            {`${inline(step.accepted[0], reader)} Type it yourself to continue.`}
          </InfoCard>
        ) : (
          <TextButton onPress={() => setShowAnswer(true)} title="Show one possible answer" />
        )
      ) : null}
    </View>
  );
}

function MatchStep({ step, lesson, report }: StepProps & { step: Of<'match'> }) {
  const newHere = useNewHere();
  const left = optionOrder(`${lesson.id}:${step.prompt}:left`, step.pairs.length);
  const right = optionOrder(`${lesson.id}:${step.prompt}:right`, step.pairs.length);
  const [matched, setMatched] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const [slips, setSlips] = useState(0);
  const pick = (pair: number, side: 'left' | 'right') => {
    if (side === 'left') {
      setActive(pair);
      setWrong(null);
      return;
    }
    if (active === null) return;
    if (pair === active) {
      haptic.correct();
      const done = [...matched, pair];
      setMatched(done);
      setActive(null);
      if (done.length === step.pairs.length)
        report(
          true,
          'All matched',
          slips === 0
            ? 'Every pair right first time.'
            : `Done, with ${slips} slip${slips === 1 ? '' : 's'} on the way. These words come back in review.`,
          slips === 0,
        );
    } else {
      haptic.wrong();
      setWrong(pair);
      setSlips((count) => count + 1);
    }
  };
  const cell = (pair: number, side: 'left' | 'right') => {
    const isMatched = matched.includes(pair);
    const isActive = side === 'left' && active === pair;
    const isWrong = side === 'right' && wrong === pair;
    const label = step.pairs[pair][side === 'left' ? 0 : 1];
    return (
      <PressableFace
        accessibilityLabel={written(isMatched ? `${label}, matched` : label)}
        accessibilityState={{ selected: isActive }}
        disabled={isMatched}
        key={`${side}-${pair}`}
        onPress={() => pick(pair, side)}
        radius={Radius.md}
        style={[
          styles.matchCell,
          isActive && {
            backgroundColor: Grade[lesson.track].wash,
            borderColor: Grade[lesson.track].grade,
          },
          isWrong && styles.matchWrong,
          isMatched && styles.matchDone,
        ]}
      >
        <Line style={[styles.matchText, isMatched && styles.matchDoneText]}>{label}</Line>
      </PressableFace>
    );
  };
  return (
    <View style={styles.stack}>
      <StepName>Match</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.prompt}
      </Text>
      {newHere ? (
        <Text style={lessonText.small}>
          Tap a {languageDetails[lesson.track].name} phrase, then its meaning.
        </Text>
      ) : null}
      {/* One row per pair, so both sides keep the same height when a label wraps. */}
      <View style={styles.matchGrid}>
        {left.map((pair, row) => (
          <View key={pair} style={styles.matchRow}>
            <View style={styles.flex}>{cell(pair, 'left')}</View>
            <View style={styles.flex}>{cell(right[row], 'right')}</View>
          </View>
        ))}
      </View>
    </View>
  );
}

/** The credits (S18): who played, your lines, how it went, and what comes back tomorrow. */
function Complete({
  lesson,
  graded,
  correct,
  spoken,
  onRetry,
  results,
}: {
  lesson: StepLesson;
  graded: number;
  correct: number;
  spoken: boolean;
  onRetry: () => void;
  /** A checkpoint's results by skill, shown under the credits. */
  results?: ReactNode;
}) {
  const progress = useCoachingStore((state) => state.foundations);
  const unit = lessonContext(lesson.track, progress, lesson.id)?.unit;
  const cast = [
    ...new Set(
      lesson.steps.flatMap((step) =>
        step.kind === 'scene' ? step.lines.map((line) => line.speaker) : [],
      ),
    ),
  ].slice(0, 3);
  // Single characters are cards too, but not lines; a session of numbers has only what it said.
  const taught = lesson.steps.flatMap((step) =>
    step.kind === 'teach' ? step.items.map((item) => item.target) : [],
  );
  const said = lesson.steps.flatMap((step) => (step.kind === 'speak' ? step.lines : []));
  const lines = (taught.length ? taught : said).slice(0, 3);
  return (
    <>
      <Credits
        cast={cast}
        lines={lines}
        notes={[
          `${correct} of ${graded} right first time`,
          ...(unit && unit.lessons.length > 1
            ? [
                unit.done === unit.lessons.length
                  ? `${unitName(lesson.unit)} is complete`
                  : `${unit.done} of ${unit.lessons.length} parts of ${unitName(lesson.unit).toLowerCase()}`,
              ]
            : []),
          ...(lesson.phrases.length ? ['These lines come back for review tomorrow'] : []),
        ]}
        spoken={spoken}
        title={lesson.title}
        track={lesson.track}
      />
      {results}
      {lesson.session === 'Exam task' || lesson.session === 'Use it yourself' ? (
        <UnitCallInvite lesson={lesson} />
      ) : null}
      <TextButton onPress={onRetry} title="Play it again" />
    </>
  );
}

/** After a unit's last session: talk it through with the unit's character for three minutes. */
function UnitCallInvite({ lesson }: { lesson: StepLesson }) {
  const router = useRouter();
  const used = useCoachingStore((state) => state.usedUnitCalls);
  const { owned, secondsLeft, freeCallUsed } = usePassStore();
  const call = getUnitCall(lesson.unit.id);
  if (!call || call.track !== lesson.track) return null;
  const face = faceFor(lesson.track, call.character);
  return (
    <Row
      leading={
        face ? <Thumb kind="face" source={face.source} /> : <Thumb icon="phone" kind="icon" />
      }
      meta={
        owned
          ? `A three-minute call. You have ${callMinutes(secondsLeft)} minutes left`
          : passOn
            ? freeCallUsed
              ? 'More calls come with the Pass'
              : 'A three-minute call. Your first one is free'
            : used.includes(call.id)
              ? 'You have had the call for this scene'
              : 'A three-minute call. The first one is free'
      }
      onPress={() => router.push(`/conversation?track=${lesson.track}&call=${call.id}` as Href)}
      title={`Talk it through with ${call.character}`}
    />
  );
}

const skillNames: Record<Skill, string> = {
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

/**
 * A checkpoint's results, one line per skill, then the lessons that would help most. Speaking is
 * self-practice here, so it is never scored. Nothing is locked: the next unit stays open.
 */
function CheckpointResults({
  steps,
  firstTry,
  spoken,
}: {
  steps: LessonStep[];
  firstTry: boolean[];
  spoken: boolean;
}) {
  const router = useRouter();
  const marked = steps.filter(isGradedStep);
  const tally = new Map<Skill, { right: number; total: number }>();
  const revisit: string[] = [];
  marked.forEach((step, index) => {
    const right = firstTry[index] === true;
    if (step.skill) {
      const entry = tally.get(step.skill) ?? { right: 0, total: 0 };
      tally.set(step.skill, { right: entry.right + Number(right), total: entry.total + 1 });
    }
    if (!right && step.revisit && !revisit.includes(step.revisit)) revisit.push(step.revisit);
  });
  // The same pass mark as the course uses for level claims (journey/checkpoints).
  const rightFirstTime = marked.filter((_, index) => firstTry[index] === true).length;
  const passed =
    marked.length > 0 &&
    rightFirstTime / marked.length >= CHECKPOINT_PASS_MARK &&
    (spoken || !steps.some((step) => step.kind === 'speak'));
  const lessons = revisit
    .map((id) => foundationLessons.find((item) => item.id === id))
    .filter((item): item is StepLesson => Boolean(item && item.format === 'steps'))
    .slice(0, 3);
  return (
    <View style={styles.stack}>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {passed ? 'Checkpoint passed' : 'Not passed yet'}
      </Text>
      <Text style={lessonText.lead}>
        {passed
          ? 'It counts towards the level, and the scenes before it are covered.'
          : `To pass: ${Math.round(CHECKPOINT_PASS_MARK * 100)}% right first time, and the speaking task said aloud. The next scene is open either way.`}
      </Text>
      <View accessibilityLabel="Results by skill" style={styles.results}>
        {(['reading', 'listening', 'writing', 'speaking'] as const).map((skill) => {
          const entry = tally.get(skill);
          const value =
            skill === 'speaking'
              ? spoken
                ? 'Practised, not scored'
                : 'Not practised yet'
              : entry
                ? `${entry.right} of ${entry.total}`
                : 'Not checked';
          const strong = entry && entry.right === entry.total;
          return (
            <View key={skill} style={styles.resultRow}>
              <Icon
                color={strong ? Palette.right : OnStage.textSecondary}
                name={skill === 'speaking' ? 'microphone' : strong ? 'check-circle' : 'circle-half'}
                size={IconSize.button}
              />
              <Text style={styles.resultSkill}>{skillNames[skill]}</Text>
              <Text style={lessonText.lead}>{value}</Text>
            </View>
          );
        })}
      </View>
      {lessons.length ? (
        <>
          <Eyebrow>Practise next</Eyebrow>
          <Group>
            {lessons.map((item) => (
              <GroupRow
                key={item.id}
                meta={`${unitName(item.unit)} · ${item.session}`}
                onPress={() => router.push(`/foundation/${item.id}` as Href)}
                title={item.title}
              />
            ))}
          </Group>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(6), paddingHorizontal: space(4) },
  // A frame runs from edge to edge: it undoes the page's margin.
  wide: { marginHorizontal: -space(4) },
  stack: { gap: space(3) },
  start: { alignItems: 'flex-start' },
  flex: { flex: 1 },
  intro: { gap: space(2), paddingBottom: space(2) },
  footerHint: {
    ...StyleSheet.flatten(lessonText.lead),
    paddingVertical: space(4),
    textAlign: 'center',
  },
  lines: { gap: 0, paddingVertical: space(1.5) },
  newLine: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(3),
    paddingVertical: space(3),
  },
  paperRule: { borderBottomColor: Paper.hairline, borderBottomWidth: Stroke.hairline },
  target: {
    color: Paper.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.subtitle,
    lineHeight: LineHeight.subtitle,
  },
  paperMeaning: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.bodyItalic,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  note: { ...StyleSheet.flatten(paperText.small), marginTop: space(1) },
  kanaCell: { alignItems: 'center', minWidth: space(14) },
  kana: {
    color: Paper.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.display,
    lineHeight: LineHeight.display,
  },
  kanaSound: { ...StyleSheet.flatten(paperText.small), fontFamily: VokaFonts.bodyBold },
  table: { gap: space(1), paddingVertical: space(1) },
  tableRow: { flexDirection: 'row', gap: space(3) },
  examples: {
    borderTopColor: Paper.hairline,
    borderTopWidth: Stroke.hairline,
    gap: space(1.5),
    marginTop: space(1),
    paddingTop: space(3),
  },
  example: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  options: { gap: space(3) },
  answerLine: {
    alignSelf: 'center',
    borderBottomColor: OnStage.text,
    borderBottomWidth: Stroke.ring,
    borderStyle: 'dashed',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space(1),
    justifyContent: 'center',
    minHeight: space(9),
    minWidth: '60%',
    paddingBottom: space(1),
  },
  answerRight: { borderBottomColor: Palette.right, borderStyle: 'solid' },
  answerWrong: { borderBottomColor: Palette.wrong, borderStyle: 'solid' },
  pickedWord: {
    backgroundColor: Frame.subtitleBox,
    borderRadius: Radius.xs,
    paddingHorizontal: space(1.5),
    paddingVertical: space(0.5),
  },
  pickedText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.subtitle,
    lineHeight: LineHeight.subtitle,
  },
  placeholder: { ...StyleSheet.flatten(lessonText.lead), color: Frame.subtitleQuiet },
  bank: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  matchGrid: { gap: space(2.5) },
  matchRow: { flexDirection: 'row', gap: space(2.5) },
  matchCell: {
    alignItems: 'center',
    borderColor: Palette.edge,
    borderRadius: Radius.md,
    borderWidth: Stroke.control,
    justifyContent: 'center',
    minHeight: space(14),
    paddingHorizontal: space(2.5),
    paddingVertical: space(2),
  },
  matchWrong: { backgroundColor: OnStage.wrongWash, borderColor: Palette.wrong },
  matchDone: { backgroundColor: OnStage.rightWash, borderColor: Palette.right },
  matchText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.rowTitle,
    textAlign: 'center',
  },
  matchDoneText: { color: Palette.right },
  results: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(3),
    padding: space(4),
  },
  resultRow: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  resultSkill: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.text, flex: 1 },
});
