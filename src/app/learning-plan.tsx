import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { AnswerChoice } from '@/components/answer-choice';
import { Eyebrow } from '@/components/film';
import { LanguageSwitch } from '@/components/language-switch';
import { ActionBar, InfoCard, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { Page, PageSection } from '@/components/page';
import { space } from '@/constants/theme';
import { learningRecommendation } from '@/features/coaching/recommendation';
import { useCoachingStore, type StartingAbility, type StudyGoal } from '@/features/coaching/store';
import { foundationLessons } from '@/features/foundations/catalog';
import { lessonIdFromHref } from '@/features/journey/course';
import { useSelectedLanguage } from '@/features/language/selection';
import { languageDetails } from '@/features/language/config';
import { hasPlacement } from '@/features/placement/items';
import {
  englishReferenceLabel,
  englishReferences,
} from '../../supabase/functions/_shared/english-reference';

/** Choose where to start: how much you know decides your first lesson. */
export default function LearningPlanScreen() {
  const router = useRouter();
  const [track, setTrack] = useSelectedLanguage();
  const preferences = useCoachingStore((state) => state.preferences[track]);
  const setChoices = useCoachingStore((state) => state.setLearningChoices);
  const englishReference = useCoachingStore((state) => state.preferences.EN.reference);
  const setEnglishReference = useCoachingStore((state) => state.setEnglishReference);
  // English is for people who know the basics, so that is where its choices start.
  const ability = preferences.ability ?? (track === 'EN' ? 'basics' : 'new');
  const goal = preferences.studyGoal ?? 'everyday';
  const language = languageDetails[track].name;
  const next = learningRecommendation(track, ability, goal);
  const lessonId = lessonIdFromHref(next.href);
  const isLesson = foundationLessons.some((item) => item.id === lessonId);
  const abilities: [StartingAbility, string][] =
    track === 'EN'
      ? [
          ['basics', 'I know basic English'],
          ['conversational', 'I can already have a simple conversation'],
          ['new', 'I am new to English'],
        ]
      : [
          ['new', `I am new to ${language}`],
          ['basics', 'I know some words and short phrases'],
          ['conversational', 'I can already have a simple conversation'],
        ];
  const goals: [StudyGoal, string][] = [
    ['everyday', 'Everyday life'],
    ['work-study', 'Work and study'],
    ...(track === 'EN'
      ? ([
          ['interviews', 'Job interviews'],
          ['meetings', 'Meetings and teamwork'],
          ['presentations', 'Presentations'],
          ['ielts-academic', 'IELTS Academic'],
          ['ielts-general', 'IELTS General Training'],
        ] as [StudyGoal, string][])
      : []),
  ];
  const start = () => {
    // Confirming saves the starting point, so Today and Course agree on it.
    useCoachingStore.getState().setStartAt(track, lessonId);
    router.replace(next.href as Href);
  };
  return (
    <ScreenTrack track={track}>
      <Page
        footer={
          <ActionBar>
            <PrimaryButton
              accessibilityLabel={`Start: ${next.title}`}
              onPress={start}
              title={isLesson ? 'Start the first scene' : 'Start practice'}
            />
            {hasPlacement(track) ? (
              <TextButton
                onPress={() => router.push(`/placement?track=${track}` as Href)}
                title="Not sure? Take the 5-minute check"
              />
            ) : null}
          </ActionBar>
        }
        title={`How much ${language} do you know?`}
      >
        <LanguageSwitch onChange={setTrack} track={track} />
        <View accessibilityRole="radiogroup" style={styles.group}>
          {abilities.map(([value, label]) => (
            <AnswerChoice
              key={value}
              label={label}
              onPress={() => setChoices(track, value, goal)}
              selected={ability === value}
            />
          ))}
        </View>
        {track === 'EN' && ability === 'new' ? (
          <InfoCard icon="info" title="This course needs basic English">
            Lessons are explained in English. Three short warm-up scenes check your basics: meet
            someone, share a little about yourself and order a drink. The course itself starts at
            A2.
          </InfoCard>
        ) : null}
        <View style={styles.start}>
          <Eyebrow>You start with</Eyebrow>
          <Text style={lessonText.prompt}>{next.title}</Text>
          <Text style={lessonText.lead}>{next.why}</Text>
        </View>
        {/* English has separate routes by purpose; the other courses are one route for all. */}
        {track === 'EN' ? (
          <>
            <PageSection title="What is it for? (optional)">
              <View accessibilityRole="radiogroup" style={styles.group}>
                {goals.map(([value, label]) => (
                  <AnswerChoice
                    key={value}
                    label={label}
                    onPress={() => setChoices(track, ability, value)}
                    selected={goal === value}
                  />
                ))}
              </View>
            </PageSection>
            <PageSection title="Your speaking model">
              <View accessibilityRole="radiogroup" style={styles.group}>
                {englishReferences.map((reference) => (
                  <AnswerChoice
                    key={reference}
                    label={englishReferenceLabel[reference]}
                    onPress={() => setEnglishReference(reference)}
                    selected={englishReference === reference}
                  />
                ))}
              </View>
              <Text style={lessonText.small}>
                Both are valid. Scene speakers keep their own accents.
              </Text>
            </PageSection>
          </>
        ) : null}
      </Page>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  group: { gap: space(3) },
  start: { gap: space(1.5) },
});
