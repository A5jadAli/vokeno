import { type Href, useRouter } from 'expo-router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PaperPage, paperText } from '@/components/film';
import { AnswerChoice } from '@/components/answer-choice';
import { AudioIconButton, ListenControls } from '@/components/lesson-audio-button';
import { ScreenTrack } from '@/components/accent-context';
import {
  ActionBar,
  LessonTopBar,
  lessonText,
  PrimaryButton,
  praise,
  StepName,
} from '@/components/lesson-ui';
import { Line } from '@/components/line';
import { ReviewSentenceStep } from '@/components/review-sentence';
import { SessionFooter } from '@/components/session-footer';
import { AppScreen } from '@/components/voka-ui';
import { FontSize, LineHeight, Paper, space, Stroke, VokaFonts } from '@/constants/theme';
import { useCoachingStore } from '@/features/coaching/store';
import { freshFoundationEntry } from '@/features/foundations/progress';
import { useReader } from '@/features/japanese/reader';
import { explain, inline } from '@/features/japanese/text';
import { useSelectedLanguage } from '@/features/language/selection';
import { languageDetails } from '@/features/language/config';
import type { LanguageTrack } from '@/features/language/config';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import {
  buildReviewSession,
  dayNumber,
  gradeCard,
  reviewSummary,
  type ReviewItem,
} from '@/features/review/schedule';
import { reviewSentences } from '@/features/review/sentences';

export default function ReviewScreen() {
  const [track] = useSelectedLanguage();
  return (
    <ScreenTrack track={track}>
      <ReviewSession key={track} track={track} />
    </ScreenTrack>
  );
}

function ReviewSession({ track }: { track: LanguageTrack }) {
  const router = useRouter();
  const progress = useCoachingStore((state) => state.foundations);
  const save = useCoachingStore((state) => state.saveFoundation);
  const speech = useLessonAudio(track);
  const language = languageDetails[track].name;
  const reader = useReader();
  // Build once so grading does not reshuffle the running session.
  const [queue, setQueue] = useState<ReviewItem[]>(() => buildReviewSession(progress, track));
  const [total] = useState(queue.length);
  // Sentences from earlier lessons follow the cards; with no cards due there is no session.
  const [sentences] = useState(() => (total ? reviewSentences(progress, track) : []));
  const [sentencesDone, setSentencesDone] = useState(0);
  const { prefetch } = speech;
  useEffect(() => prefetch(queue.map((entry) => ({ text: entry.target }))), [prefetch, queue]);
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [outcome, setOutcome] = useState<'correct' | 'wrong' | null>(null);
  const graded = useRef(new Set<string>());
  const [remembered, setRemembered] = useState(0);
  const item = queue[position];
  // Today's review is done when the session is finished, not when the first card is answered.
  const sentence = item ? undefined : sentences[sentencesDone];
  const finished = total > 0 && !item && !sentence;
  useEffect(() => {
    if (finished) useCoachingStore.getState().recordActivity(`review:${track}`, track);
  }, [finished, track]);

  const grade = (correct: boolean) => {
    // Only the first attempt in a session moves the card; retries are for learning.
    if (!graded.current.has(item.key)) {
      graded.current.add(item.key);
      useCoachingStore.getState().recordPractice('review', track);
      const entry =
        useCoachingStore.getState().foundations[item.lessonId] ?? freshFoundationEntry();
      save(item.lessonId, gradeCard(entry, item.phraseIndex, correct, dayNumber()));
      if (correct) setRemembered((value) => value + 1);
    }
    if (!correct) setQueue((items) => [...items, { ...item, kind: 'recall' }]);
  };
  const nextItem = () => {
    speech.stop();
    setSelected(null);
    setRevealed(false);
    setOutcome(null);
    setPosition(position + 1);
  };

  if (sentence)
    return (
      <ReviewSentenceStep
        key={sentence.key}
        item={sentence}
        position={queue.length + sentencesDone}
        count={queue.length + sentences.length}
        languageName={language}
        speech={speech}
        onNext={() => {
          speech.stop();
          setSentencesDone(sentencesDone + 1);
        }}
      />
    );

  if (!total || !item) {
    const summary = reviewSummary(useCoachingStore.getState().foundations, track);
    return (
      <AppScreen
        showNav={false}
        footer={
          total ? (
            <SessionFooter track={track} />
          ) : (
            <ActionBar>
              <PrimaryButton
                title={summary.learning ? 'Back to Today' : 'Go to your next scene'}
                onPress={() => router.replace(`/?track=${track}` as Href)}
              />
            </ActionBar>
          )
        }
      >
        {/* A finished session shows its full bar; with nothing to review there is no bar. */}
        <LessonTopBar progress={total ? 1 : undefined} />
        <View style={styles.end}>
          <Text accessibilityRole="header" style={[lessonText.title, styles.centered]}>
            {total
              ? 'Review complete'
              : summary.learning
                ? 'All caught up'
                : 'Nothing to review yet'}
          </Text>
          <Text style={[lessonText.lead, styles.centered]}>
            {total
              ? `You remembered ${remembered} of ${total} phrases first time. Missed ones come back tomorrow.`
              : summary.learning
                ? `No phrases are due. ${summary.nextInDays === 1 ? 'The next ones come back tomorrow.' : `The next ones come back in ${summary.nextInDays} days.`}`
                : 'Play a scene and its lines appear here the next day.'}
          </Text>
          {summary.learning ? (
            <Text style={[lessonText.small, styles.centered]}>
              {`${summary.learning} in review · ${summary.strong} strong`}
            </Text>
          ) : null}
        </View>
      </AppScreen>
    );
  }

  const objective = item.kind !== 'recall';
  const correct = objective && selected === item.answer;
  const footer = objective ? (
    <ActionBar
      feedback={
        outcome
          ? outcome === 'correct'
            ? {
                tone: 'correct',
                title: praise(position),
                message: `${inline(item.target, reader)} means “${item.meaning}”`,
              }
            : {
                tone: 'wrong',
                title: 'Not quite',
                message: `${inline(item.target, reader)} means “${item.meaning}”`,
              }
          : undefined
      }
    >
      {outcome ? (
        <PrimaryButton title="Continue" onPress={nextItem} />
      ) : (
        <PrimaryButton
          title="Check"
          disabled={selected === null}
          onPress={() => {
            setOutcome(correct ? 'correct' : 'wrong');
            grade(correct);
          }}
        />
      )}
    </ActionBar>
  ) : (
    <ActionBar>
      {revealed ? (
        <View style={styles.selfGrade}>
          <View style={styles.grow}>
            <PrimaryButton
              tone="secondary"
              icon="x"
              title="Not yet"
              onPress={() => {
                grade(false);
                nextItem();
              }}
            />
          </View>
          <View style={styles.grow}>
            <PrimaryButton
              icon="check"
              title="I knew it"
              onPress={() => {
                grade(true);
                nextItem();
              }}
            />
          </View>
        </View>
      ) : (
        <PrimaryButton title="Show answer" onPress={() => setRevealed(true)} />
      )}
    </ActionBar>
  );

  return (
    <AppScreen showNav={false} footer={footer} scrollKey={position}>
      <LessonTopBar
        progress={position / (queue.length + sentences.length)}
        label={`${position + 1}/${queue.length + sentences.length}`}
      />
      <View style={styles.body}>
        <StepName>
          {item.kind === 'choose'
            ? 'Which line means this?'
            : item.kind === 'listen'
              ? 'What does it mean?'
              : 'Do you remember?'}
        </StepName>
        {item.kind === 'choose' ? <Card meaning={item.meaning} use={item.use} /> : null}
        {item.kind === 'listen' ? (
          <ListenControls label="Play the phrase" speech={speech} text={item.target} />
        ) : null}
        {objective ? (
          <View style={styles.options}>
            {item.options.map((option, index) => (
              <AnswerChoice
                key={option}
                label={option}
                selected={selected === index}
                result={
                  outcome && selected === index
                    ? outcome === 'correct'
                      ? 'correct'
                      : 'incorrect'
                    : undefined
                }
                disabled={Boolean(outcome)}
                onPress={() => setSelected(index)}
              />
            ))}
          </View>
        ) : (
          <>
            <Card meaning={item.meaning} use={item.use}>
              {revealed ? (
                <View style={styles.answer}>
                  <View style={styles.grow}>
                    <Line selectable style={paperText.strong}>
                      {item.target}
                    </Line>
                  </View>
                  <AudioIconButton
                    label="Hear the answer"
                    onPaper
                    speech={speech}
                    text={item.target}
                  />
                </View>
              ) : null}
            </Card>
            <Text style={[lessonText.small, styles.centered]}>
              {revealed
                ? 'Be honest: it only decides when it comes back.'
                : `Say it in ${language} first.`}
            </Text>
          </>
        )}
        {speech.error ? (
          <Text accessibilityRole="alert" style={lessonText.small}>
            {speech.error}
          </Text>
        ) : null}
      </View>
    </AppScreen>
  );
}

/** What to say, on a card: the meaning, when it is used and, once shown, the line. */
function Card({ meaning, use, children }: { meaning: string; use: string; children?: ReactNode }) {
  const reader = useReader();
  return (
    <PaperPage style={styles.card}>
      <Text accessibilityRole="header" style={styles.meaning}>
        {meaning}
      </Text>
      {use ? <Text style={[paperText.small, styles.centered]}>{explain(use, reader)}</Text> : null}
      {children}
    </PaperPage>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  end: { alignItems: 'center', gap: space(3), padding: space(8), paddingTop: space(24) },
  centered: { textAlign: 'center' },
  options: { gap: space(3) },
  card: { gap: space(2), justifyContent: 'center', minHeight: space(36) },
  meaning: {
    color: Paper.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.title,
    lineHeight: LineHeight.title,
    textAlign: 'center',
  },
  answer: {
    alignItems: 'center',
    borderTopColor: Paper.hairline,
    borderTopWidth: Stroke.hairline,
    flexDirection: 'row',
    gap: space(3),
    marginTop: space(2),
    paddingTop: space(3),
  },
  grow: { flex: 1 },
  selfGrade: { flexDirection: 'row', gap: space(3) },
});
