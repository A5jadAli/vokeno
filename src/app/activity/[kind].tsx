import { type Href, Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { PaperPage, paperText } from '@/components/film';
import { ListenControls } from '@/components/lesson-audio-button';
import {
  ActionBar,
  FlowNotice,
  LessonTopBar,
  lessonText,
  PrimaryButton,
  StepName,
  TextButton,
} from '@/components/lesson-ui';
import { AppScreen } from '@/components/voka-ui';
import { WritingActivity } from '@/components/writing-activity';
import { space } from '@/constants/theme';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import { listeningWarmUpSample } from '@/features/audio/spoken-texts';
import { useSelectedLanguage } from '@/features/language/selection';
import { usePassNeeded } from '@/features/pass/access';
import { useCoachingStore } from '@/features/coaching/store';

export default function ActivityScreen() {
  const { kind } = useLocalSearchParams<{ kind: string }>();
  const [track] = useSelectedLanguage();
  const passNeeded = usePassNeeded();
  if (kind === 'write')
    return passNeeded && track === 'DE' ? <Redirect href={'/pass' as Href} /> : <WritingActivity />;
  // English listening drills only; Spanish and German listening lives in the dialogue library.
  if (track === 'ES') return <Redirect href={'/listening?track=ES' as Href} />;
  if (kind === 'listen') return <ListeningActivity />;
  return <Redirect href={`/conversation?track=${track}`} />;
}

function ListeningActivity() {
  const speech = useLessonAudio('EN');
  const [selected, setSelected] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const [feedback, setFeedback] = useState('');
  const router = useRouter();
  const sample = listeningWarmUpSample;
  const footer = (
    <ActionBar>
      <PrimaryButton
        title={feedback && selected === 1 ? 'Continue' : 'Check'}
        accessibilityLabel={feedback && selected === 1 ? 'Continue' : 'Check answer'}
        disabled={selected === null}
        onPress={() => {
          if (feedback && selected === 1) {
            router.push('/lesson/coffee-run');
            return;
          }
          if (selected === 1) useCoachingStore.getState().recordPractice('listening', 'EN');
          setFeedback(
            selected === 1
              ? 'Correct. They will meet outside the station.'
              : 'Not quite. Replay it slowly and listen for the place.',
          );
        }}
      />
    </ActionBar>
  );
  return (
    <ScreenTrack track="EN">
      <AppScreen footer={footer} showNav={false}>
        <LessonTopBar progress={feedback && selected === 1 ? 1 : 0} />
        <View style={styles.body}>
          <FlowNotice>{speech.error}</FlowNotice>
          <StepName>Listen</StepName>
          <Text accessibilityRole="header" style={lessonText.prompt}>
            Where will they meet?
          </Text>
          <ListenControls label="Play listening sample" speech={speech} text={sample} />
          <View style={styles.options}>
            {['At the library', 'Outside the station', 'In the café'].map((answer, index) => (
              <AnswerChoice
                disabled={Boolean(feedback && selected === 1)}
                key={answer}
                label={answer}
                onPress={() => {
                  setSelected(index);
                  setFeedback('');
                }}
                result={
                  feedback && selected === index
                    ? selected === 1
                      ? 'correct'
                      : 'incorrect'
                    : undefined
                }
                selected={selected === index}
              />
            ))}
          </View>
          {feedback ? (
            <Text accessibilityLiveRegion="polite" style={lessonText.lead}>
              {feedback}
            </Text>
          ) : null}
          <TextButton
            expanded={showText}
            onPress={() => setShowText((value) => !value)}
            title={showText ? 'Hide transcript' : 'Show transcript'}
          />
          {showText ? (
            <PaperPage>
              <Text style={paperText.body}>{sample}</Text>
            </PaperPage>
          ) : null}
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  options: { gap: space(3) },
});
