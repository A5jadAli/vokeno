import { type Href, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { PaperPage } from '@/components/film';
import { AudioIconButton } from '@/components/lesson-audio-button';
import {
  ActionBar,
  FlowNotice,
  LessonTopBar,
  lessonText,
  praise,
  PrimaryButton,
  StepName,
} from '@/components/lesson-ui';
import { SessionFooter } from '@/components/session-footer';
import { AppScreen } from '@/components/voka-ui';
import { FontSize, LineHeight, Paper, space, VokaFonts } from '@/constants/theme';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import { useCoachingStore } from '@/features/coaching/store';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { haptic } from '@/features/feedback/haptics';
import { getTrackLessons } from '@/features/foundations/catalog';
import { type Article, articles, nounRound, nounsIn } from '@/features/foundations/nouns';
import { dayNumberOf, localDay } from '@/features/habits/practice-log';
import { isFinished } from '@/features/journey/course';

/** Ten nouns from the scenes played so far: which article belongs to each (S26). */
export default function VocabularyScreen() {
  const router = useRouter();
  const speech = useLessonAudio('DE');
  const progress = useCoachingStore((state) => state.foundations);
  // Fixed when the screen opens, so a word never changes while the learner is answering.
  const [round] = useState(() => {
    const lessons = getTrackLessons('DE');
    const played = nounsIn(lessons.filter((lesson) => isFinished(progress[lesson.id])));
    // Before the first scenes are played there is nothing to draw from: use what they teach.
    const nouns = played.length >= 5 ? played : nounsIn(lessons).slice(0, 10);
    return nounRound(nouns, dayNumberOf(localDay(Date.now())));
  });
  const [queue, setQueue] = useState(round);
  const [position, setPosition] = useState(0);
  const [picked, setPicked] = useState<Article | null>(null);
  const [firstTry, setFirstTry] = useState(0);
  useAnswerSound();
  const noun = queue[position];
  const right = noun && picked === noun.article;
  const seen = useMemo(() => new Set(queue.slice(0, position)), [queue, position]);

  const pick = (article: Article) => {
    setPicked(article);
    if (article === noun.article) {
      answeredRight();
      if (!seen.has(noun)) setFirstTry(firstTry + 1);
    } else {
      haptic.wrong();
      // It comes back at the end of the round, until it is known.
      setQueue([...queue, noun]);
    }
    useCoachingStore.getState().recordPractice('review', 'DE');
    void speech.play(noun.taught);
  };

  if (!noun)
    return (
      <ScreenTrack track="DE">
        <AppScreen
          footer={
            <SessionFooter
              secondary={{
                title: 'Back to Practice',
                onPress: () => router.replace('/practice' as Href),
              }}
              track="DE"
            />
          }
          showNav={false}
        >
          <LessonTopBar progress={1} />
          <View style={styles.end}>
            <Text accessibilityRole="header" style={lessonText.title}>
              Round finished
            </Text>
            <Text style={[lessonText.lead, styles.centered]}>
              {firstTry} of {round.length} right first time. New nouns come from the scenes you
              play.
            </Text>
          </View>
        </AppScreen>
      </ScreenTrack>
    );

  return (
    <ScreenTrack track="DE">
      <AppScreen
        footer={
          picked ? (
            <ActionBar
              feedback={
                right
                  ? { tone: 'correct', title: praise(position) }
                  : { tone: 'wrong', title: `It is ${noun.article} ${noun.word}` }
              }
            >
              <PrimaryButton
                onPress={() => {
                  speech.stop();
                  setPicked(null);
                  setPosition(position + 1);
                }}
                title="Continue"
              />
            </ActionBar>
          ) : undefined
        }
        scrollKey={position}
        showNav={false}
      >
        <LessonTopBar
          label={`${position + 1}/${queue.length}`}
          progress={position / queue.length}
        />
        <View style={styles.body}>
          <FlowNotice>{speech.error}</FlowNotice>
          <StepName>der, die or das?</StepName>
          <Animated.View entering={FadeIn.duration(180)} key={position}>
            <PaperPage style={styles.card}>
              <Text accessibilityRole="header" style={styles.word}>
                {picked ? `${noun.article} ${noun.word}` : noun.word}
              </Text>
              <Text style={styles.meaning}>{noun.meaning}</Text>
              {picked ? (
                <AudioIconButton
                  label={`Hear: ${noun.taught}`}
                  onPaper
                  speech={speech}
                  text={noun.taught}
                />
              ) : null}
            </PaperPage>
          </Animated.View>
          <View style={styles.options}>
            {articles.map((article) => (
              <AnswerChoice
                disabled={Boolean(picked)}
                key={article}
                label={article}
                onPress={() => pick(article)}
                result={picked === article ? (right ? 'correct' : 'incorrect') : undefined}
                selected={picked === article}
              />
            ))}
          </View>
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(6), paddingHorizontal: space(4) },
  card: {
    alignItems: 'center',
    gap: space(2),
    justifyContent: 'center',
    minHeight: space(44),
  },
  word: {
    color: Paper.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.display,
    lineHeight: LineHeight.display,
    textAlign: 'center',
  },
  meaning: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.bodyItalic,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
    textAlign: 'center',
  },
  options: { gap: space(2.5) },
  end: { alignItems: 'center', gap: space(3), padding: space(8), paddingTop: space(24) },
  centered: { textAlign: 'center' },
});
