import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { Option, Row } from '@/components/film';
import { LanguageSwitch } from '@/components/language-switch';
import { ActionBar, lessonText, PrimaryButton } from '@/components/lesson-ui';
import { Page, PageSection } from '@/components/page';
import { space } from '@/constants/theme';
import { speakingGoalCopy, type SpeakingGoal, useCoachingStore } from '@/features/coaching/store';
import { useSelectedLanguage } from '@/features/language/selection';
import {
  englishGoalLabels,
  englishReferenceLabel,
  englishReferences,
} from '../../supabase/functions/_shared/english-reference';

const goals = Object.keys(speakingGoalCopy) as SpeakingGoal[];

export default function AccentScreen() {
  const router = useRouter();
  const [track, setTrack] = useSelectedLanguage();
  const preferences = useCoachingStore((state) => state.preferences);
  const hasHydrated = useCoachingStore((state) => state.hasHydrated);
  const setGoal = useCoachingStore((state) => state.setGoal);
  const setEnglishReference = useCoachingStore((state) => state.setEnglishReference);

  if (!hasHydrated)
    return (
      <Page title="Speaking profile">
        <Text accessibilityLiveRegion="polite" style={lessonText.lead}>
          Loading speaking profile…
        </Text>
      </Page>
    );

  return (
    <ScreenTrack track={track}>
      <Page
        footer={
          <ActionBar>
            <PrimaryButton
              onPress={() => router.push(`/conversation?track=${track}&practice=diagnostic`)}
              title="Try a short speaking check"
            />
          </ActionBar>
        }
        lead="Being understood is the goal, not losing your accent."
        title="Speaking profile"
      >
        <LanguageSwitch onChange={setTrack} track={track} />
        <PageSection title="Your model">
          {track === 'EN' ? (
            <View accessibilityRole="radiogroup" style={styles.group}>
              {englishReferences.map((reference) => (
                <AnswerChoice
                  key={reference}
                  label={englishReferenceLabel[reference]}
                  onPress={() => setEnglishReference(reference)}
                  selected={preferences.EN.reference === reference}
                />
              ))}
            </View>
          ) : (
            <Text style={lessonText.lead}>
              {track === 'DE'
                ? 'Standard German from Germany, with the short forms people use every day.'
                : track === 'JA'
                  ? 'Standard Japanese from Tokyo: polite to speak, and casual to understand.'
                  : 'Clear everyday speech from Mexico, with notes about other common varieties.'}
            </Text>
          )}
        </PageSection>
        <PageSection title="What are you preparing for?">
          {track === 'EN' ? (
            <Row
              meta="Change your learning goal"
              onPress={() => router.push('/learning-plan?track=EN' as Href)}
              title={englishGoalLabels[preferences.EN.studyGoal ?? preferences.EN.goal]}
            />
          ) : (
            <View accessibilityRole="radiogroup" style={styles.group}>
              {goals.map((goal) => (
                <Option
                  key={goal}
                  label={speakingGoalCopy[goal].label}
                  meta={speakingGoalCopy[goal].description}
                  onPress={() => setGoal(track, goal)}
                  state={preferences[track].goal === goal ? 'selected' : 'idle'}
                  track={track}
                />
              ))}
            </View>
          )}
        </PageSection>
        <Text style={lessonText.small}>
          The coach’s feedback is a guide, not a certified assessment.
        </Text>
      </Page>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({ group: { gap: space(3) } });
