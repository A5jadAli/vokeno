import { type Href, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { TitleCard } from '@/components/film';
import { ActionBar, lessonText, PrimaryButton } from '@/components/lesson-ui';
import { AppScreen } from '@/components/voka-ui';
import { space } from '@/constants/theme';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <AppScreen
      footer={
        <ActionBar>
          <PrimaryButton onPress={() => router.replace('/' as Href)} title="Go to Today" />
        </ActionBar>
      }
      showNav={false}
    >
      <View style={styles.body}>
        <TitleCard center>Cut</TitleCard>
        <Text accessibilityRole="header" style={[lessonText.prompt, styles.center]}>
          This page isn’t here
        </Text>
        <Text style={[lessonText.lead, styles.center]}>
          The link may be old or mistyped. Your progress is safe.
        </Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  body: {
    alignItems: 'center',
    flex: 1,
    gap: space(3),
    justifyContent: 'center',
    padding: space(7),
  },
  center: { textAlign: 'center' },
});
