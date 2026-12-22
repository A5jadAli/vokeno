import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PaperPage, paperText } from '@/components/film';
import { Page } from '@/components/page';
import { FontSize, LineHeight, Paper, space, VokaFonts } from '@/constants/theme';
import { documents } from '@/features/legal/documents';

/** Privacy and terms (S39): long reading, so it is on paper. */
export default function LegalScreen() {
  const { document } = useLocalSearchParams<{ document?: string }>();
  const page = document === 'terms' ? documents.terms : documents.privacy;
  return (
    <Page title={page.title}>
      <PaperPage style={styles.paper}>
        <Text style={paperText.small}>{page.intro}</Text>
        {page.sections.map(([heading, copy]) => (
          <View key={heading} style={styles.section}>
            <Text accessibilityRole="header" style={styles.heading}>
              {heading}
            </Text>
            <Text selectable style={paperText.body}>
              {copy}
            </Text>
          </View>
        ))}
      </PaperPage>
    </Page>
  );
}

const styles = StyleSheet.create({
  paper: { gap: space(5) },
  section: { gap: space(1.5) },
  heading: {
    color: Paper.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
});
