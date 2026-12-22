import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { PaperPage, paperText, WrongNote } from '@/components/film';
import {
  ActionBar,
  FlowNotice,
  LessonTopBar,
  lessonText,
  PrimaryButton,
  StepName,
} from '@/components/lesson-ui';
import { ScenePlayer } from '@/components/scene-player';
import { SessionFooter } from '@/components/session-footer';
import { AppScreen } from '@/components/voka-ui';
import { Paper, space, Stroke } from '@/constants/theme';
import { scenarioPicture } from '@/features/art/pictures';
import { scenarioLines } from '@/features/audio/inventory';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import { useCoachingStore } from '@/features/coaching/store';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { haptic } from '@/features/feedback/haptics';
import { optionOrder } from '@/features/foundations/catalog';
import { contentLevel } from '@/features/foundations/level-status';
import { getScenario } from '@/features/listening/scenarios';
import { useProgressStore } from '@/features/progress/store';

/** A listening dialogue: hear it first, answer, then read it. */
export default function ListeningLessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const scenario = useMemo(() => getScenario(id), [id]);
  const { track, question } = scenario;
  const speech = useLessonAudio(track);
  const { prefetch } = speech;
  useEffect(() => prefetch(scenarioLines(scenario)), [prefetch, scenario]);
  useAnswerSound();
  // Listen first: the phrases are the audio's words, so they wait for the first play.
  const [heard, setHeard] = useState(false);
  const [selected, setSelected] = useState<number>();
  const [tried, setTried] = useState<number[]>([]);
  const [correct, setCorrect] = useState(false);
  const completeScenario = useProgressStore((state) => state.completeScenario);

  const check = () => {
    if (selected === undefined) return;
    if (selected !== question.correctIndex) {
      haptic.wrong();
      setTried([...tried, selected]);
      setSelected(undefined);
      return;
    }
    answeredRight();
    setCorrect(true);
    completeScenario(scenario.id);
    useCoachingStore.getState().recordActivity(`listening:${scenario.id}`, track);
  };

  return (
    <ScreenTrack track={track}>
      <AppScreen
        footer={
          correct ? (
            <SessionFooter
              secondary={{
                title: 'More listening',
                onPress: () => router.replace(`/listening?track=${track}` as Href),
              }}
              track={track}
            />
          ) : (
            <ActionBar>
              <PrimaryButton disabled={selected === undefined} onPress={check} title="Check" />
            </ActionBar>
          )
        }
        showNav={false}
      >
        <LessonTopBar />
        <View style={styles.body}>
          <FlowNotice>{speech.error}</FlowNotice>
          <ScenePlayer
            lines={scenario.lines.map((line) => ({
              speaker: line.speaker,
              text: line.text,
              meaning: line.translation,
            }))}
            listenFirst
            onPlayed={() => setHeard(true)}
            rate={0.94}
            speech={speech}
            still={scenarioPicture(scenario.id)}
            timecode={`Listening · ${contentLevel(track, scenario.level)}`}
            title={scenario.title}
            track={track}
          >
            <Text accessibilityRole="header" style={lessonText.title}>
              {scenario.title}
            </Text>
            <Text style={lessonText.lead}>{scenario.context}</Text>
          </ScenePlayer>

          <StepName>Your choice</StepName>
          <Text accessibilityRole="header" style={lessonText.prompt}>
            {question.prompt}
          </Text>
          <View style={styles.options}>
            {optionOrder(scenario.id, question.options.length).map((index) => (
              <AnswerChoice
                disabled={correct || tried.includes(index)}
                key={question.options[index]}
                label={question.options[index]}
                onPress={() => setSelected(index)}
                result={
                  tried.includes(index)
                    ? 'incorrect'
                    : correct && selected === index
                      ? 'correct'
                      : undefined
                }
                selected={selected === index}
              />
            ))}
          </View>
          {tried.length && !correct ? (
            <View accessibilityLiveRegion="polite">
              <WrongNote>Not quite. Play it again slowly, then pick another answer.</WrongNote>
            </View>
          ) : null}

          {heard ? (
            <>
              <StepName>Listen for these</StepName>
              <PaperPage style={styles.phrases}>
                {scenario.phrases.map((phrase, index) => (
                  <View key={phrase.heard} style={[styles.phrase, index > 0 && styles.rule]}>
                    <Text style={paperText.strong}>{phrase.heard}</Text>
                    {phrase.plain ? (
                      <Text style={paperText.small}>Same as: {phrase.plain}</Text>
                    ) : null}
                    <Text style={paperText.meaning}>{phrase.meaning}</Text>
                  </View>
                ))}
              </PaperPage>
            </>
          ) : null}
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(6), paddingHorizontal: space(4) },
  options: { gap: space(3) },
  phrases: { gap: 0, paddingVertical: space(1.5) },
  phrase: { paddingVertical: space(2.5) },
  rule: { borderTopColor: Paper.hairline, borderTopWidth: Stroke.hairline },
});
