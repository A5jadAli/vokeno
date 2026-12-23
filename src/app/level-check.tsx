import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { PaperPage, RecordLight, ScriptLine, Slug, TextButton } from '@/components/film';
import { LanguageSwitch } from '@/components/language-switch';
import { ListenControls } from '@/components/lesson-audio-button';
import { FlowNotice, lessonText, StepName } from '@/components/lesson-ui';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import { Palette, space } from '@/constants/theme';
import { levelCheckSentences } from '@/features/audio/spoken-texts';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import { useSelectedLanguage } from '@/features/language/selection';
import { hasPlacement } from '@/features/placement/items';

/** The start of the spoken check (S28): one sentence to warm up on, then the coach. */
export default function LevelCheckScreen() {
  const router = useRouter();
  const [track, setTrack] = useSelectedLanguage();
  const { sentence } = levelCheckSentences[track];
  const speech = useLessonAudio(track);
  return (
    <ScreenTrack track={track}>
      <AppScreen
        backgroundColor={Palette.black}
        footer={
          <View style={styles.footer}>
            <RecordLight
              label="Start spoken level check"
              live={false}
              onPress={() => {
                speech.stop();
                router.push(`/conversation?track=${track}&practice=diagnostic`);
              }}
            />
            <Text style={lessonText.lead}>Tap to start your spoken check</Text>
            <Text style={[lessonText.small, styles.centered]}>
              Microphone access is requested only after you tap.
            </Text>
            {track !== 'ES' && hasPlacement(track) ? (
              <TextButton
                onPress={() => router.push('/placement' as Href)}
                title="Prefer not to speak? Take the written check"
              />
            ) : null}
          </View>
        }
        showNav={false}
      >
        <View style={styles.bar}>
          <HeaderBack variant="close" />
        </View>
        <View style={styles.body}>
          <LanguageSwitch onChange={setTrack} track={track} />
          <FlowNotice>{speech.error}</FlowNotice>
          <StepName>About 2 minutes</StepName>
          <PaperPage>
            <Slug>Read this aloud</Slug>
            <ScriptLine now>{sentence}</ScriptLine>
          </PaperPage>
          <ListenControls speech={speech} text={sentence} />
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

const styles = StyleSheet.create({
  bar: { justifyContent: 'center', minHeight: space(14), paddingStart: space(1) },
  body: { alignItems: 'stretch', gap: space(4), padding: space(4), paddingTop: space(12) },
  footer: { alignItems: 'center', gap: space(2), padding: space(4) },
  centered: { textAlign: 'center' },
});
