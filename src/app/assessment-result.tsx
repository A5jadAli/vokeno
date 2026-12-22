import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ScreenTrack } from '@/components/accent-context';
import { Eyebrow, TitleCard } from '@/components/film';
import { Icon, type IconName } from '@/components/icon';
import { ActionBar, lessonText, PrimaryButton } from '@/components/lesson-ui';
import { ReportContent } from '@/components/report-content';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import { Grade, IconSize, Palette, Radius, space } from '@/constants/theme';
import { useAssessmentStore } from '@/features/assessment/store';
import { languageDetails } from '@/features/language/config';
import { useSelectedLanguage } from '@/features/language/selection';

/** What the last spoken check heard (S29). It is an estimate, and says so. */
export default function AssessmentResultScreen() {
  const router = useRouter();
  const [track] = useSelectedLanguage();
  const assessment = useAssessmentStore((state) => state.assessments[track]);
  const hasHydrated = useAssessmentStore((state) => state.hasHydrated);
  return (
    <ScreenTrack track={track}>
      <AppScreen
        backgroundColor={Palette.black}
        footer={
          hasHydrated ? (
            <ActionBar>
              <PrimaryButton
                accessibilityLabel={
                  assessment ? 'Retake spoken level check' : 'Start spoken level check'
                }
                icon="microphone"
                onPress={() => router.replace('/level-check')}
                title={assessment ? 'Take it again' : 'Start spoken check'}
              />
            </ActionBar>
          ) : undefined
        }
        showNav={false}
      >
        <View style={styles.bar}>
          <HeaderBack variant="close" />
        </View>
        <View style={styles.body}>
          {!hasHydrated ? (
            <Text accessibilityLiveRegion="polite" style={lessonText.lead}>
              Loading your result…
            </Text>
          ) : assessment ? (
            <>
              <View style={styles.center}>
                <Eyebrow>{`${languageDetails[track].name} · your spoken range`}</Eyebrow>
                <TitleCard center>{assessment.estimatedLevel}</TitleCard>
                <Text style={[lessonText.small, styles.centered]}>
                  {`From ${assessment.evidenceTurnCount} answers, ${assessment.confidence} confidence. Speaking only. It is not a certified level and does not score pronunciation.`}
                </Text>
              </View>
              <Text style={lessonText.lead}>{assessment.summary}</Text>
              <ResultList
                color={Palette.right}
                icon="check"
                items={assessment.strengths}
                title="Strengths"
              />
              <ResultList
                color={Grade[track].grade}
                icon="target"
                items={assessment.priorities}
                title="Next priorities"
              />
              <ReportContent excerpt={assessment.summary} surface="assessment" track={track} />
            </>
          ) : (
            <View style={styles.center}>
              <Text accessibilityRole="header" style={[lessonText.title, styles.centered]}>
                No result yet
              </Text>
              <Text style={[lessonText.lead, styles.centered]}>
                A level appears after a real conversation with the coach.
              </Text>
            </View>
          )}
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

function ResultList({
  icon,
  items,
  title,
  color,
}: {
  color: string;
  icon: IconName;
  items: string[];
  title: string;
}) {
  if (!items.length) return null;
  return (
    <View style={styles.card}>
      <Text style={lessonText.line}>{title}</Text>
      {items.map((item) => (
        <View key={item} style={styles.row}>
          <Icon color={color} name={icon} size={IconSize.button} />
          <Text style={[lessonText.lead, styles.grow]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { justifyContent: 'center', minHeight: space(14), paddingStart: space(1) },
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  center: { alignItems: 'center', gap: space(3), paddingTop: space(6) },
  centered: { textAlign: 'center' },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2),
    padding: space(4),
  },
  row: { flexDirection: 'row', gap: space(3) },
  grow: { flex: 1 },
});
