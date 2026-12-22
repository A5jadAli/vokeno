import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { BackButton, Eyebrow, HeroFrame, TitleCard } from '@/components/film';
import { ActionBar, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { LanguageList } from '@/components/tab-header';
import { AppScreen } from '@/components/voka-ui';
import { space } from '@/constants/theme';
import { languageStills, posterFor } from '@/features/art/pictures';
import { courseUnits } from '@/features/journey/course';
import { languageDetails } from '@/features/language/config';
import { useLanguageSelection } from '@/features/language/selection';
import { openLanguages } from '@/features/launch/open';
import { completeOnboarding } from '@/features/onboarding/storage';

/** First run: the welcome (S31), then one choice (S32), then how much you know (S33). */
export default function OnboardingScreen() {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const track = useLanguageSelection((state) => state.track);
  const choose = useLanguageSelection((state) => state.choose);
  const [choosing, setChoosing] = useState(false);

  const finish = async (destination: string) => {
    await completeOnboarding();
    router.replace(destination as Href);
  };

  if (!choosing) {
    const first = openLanguages[0];
    const picture = posterFor(courseUnits(first, {})[0]?.id) ?? languageStills[first];
    return (
      <AppScreen
        bleed
        footer={
          <ActionBar>
            <PrimaryButton onPress={() => setChoosing(true)} title="Choose a language" />
            <TextButton
              onPress={() => void finish('/auth?mode=sign-in')}
              title="I already have an account"
            />
          </ActionBar>
        }
        showNav={false}
      >
        <HeroFrame alt={picture.alt} height={height * 0.78} source={picture.source}>
          <Eyebrow>Vokeno</Eyebrow>
          <TitleCard>The language people really speak</TitleCard>
          <Text style={lessonText.lead}>
            Short scenes, a few minutes a day. Listen, answer and speak from the first one.
          </Text>
        </HeroFrame>
      </AppScreen>
    );
  }

  return (
    <AppScreen
      footer={
        <ActionBar>
          <PrimaryButton
            onPress={() => void finish('/learning-plan')}
            title={`Continue with ${languageDetails[track].name}`}
          />
          <Text style={[lessonText.small, styles.note]}>
            No account needed. Explanations are in English.
          </Text>
        </ActionBar>
      }
      showNav={false}
    >
      <View style={styles.bar}>
        <BackButton onPress={() => setChoosing(false)} />
      </View>
      <View style={styles.body}>
        <Text accessibilityRole="header" style={lessonText.title}>
          What do you want to learn?
        </Text>
        <LanguageList onChoose={choose} track={track} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  bar: { justifyContent: 'center', minHeight: space(14), paddingStart: space(1) },
  body: { gap: space(5), paddingBottom: space(6), paddingHorizontal: space(4) },
  note: { textAlign: 'center' },
});
