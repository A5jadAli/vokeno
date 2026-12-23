import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Row, Thumb } from '@/components/film';
import { LanguageSwitch } from '@/components/language-switch';
import { Page } from '@/components/page';
import { space } from '@/constants/theme';
import { scenarioPicture } from '@/features/art/pictures';
import { contentLevel } from '@/features/foundations/level-status';
import type { LanguageTrack } from '@/features/language/config';
import { useSelectedLanguage } from '@/features/language/selection';
import { isLevelOpen } from '@/features/launch/open';
import { getScenarios } from '@/features/listening/scenarios';
import { useProgressStore } from '@/features/progress/store';

const openScenarios = (track: LanguageTrack) =>
  getScenarios(track).filter((item) => isLevelOpen(track, item.level));

export default function ListeningLibrary() {
  const router = useRouter();
  const [track, select] = useSelectedLanguage();
  const completed = useProgressStore((state) => state.completedScenarioIds);
  const scenarios = openScenarios(track);
  return (
    <Page lead="Listen first, then check what you understood." title="Listening">
      <LanguageSwitch
        offers={(value) => openScenarios(value).length > 0}
        onChange={select}
        track={track}
      />
      <View style={styles.list}>
        {track === 'EN' ? (
          <Row
            leading={<Thumb icon="target" kind="icon" />}
            meta="One sentence, one question"
            onPress={() => router.push('/activity/listen')}
            title="Start with a short warm-up"
          />
        ) : null}
        {scenarios.map((scenario) => {
          const still = scenarioPicture(scenario.id);
          const done = completed.includes(scenario.id);
          return (
            <Row
              key={scenario.id}
              leading={
                still ? (
                  <Thumb kind="wide" source={still.source} />
                ) : (
                  <Thumb icon="headphones" kind="icon" />
                )
              }
              meta={`${contentLevel(track, scenario.level)} · ${done ? 'Practised' : scenario.duration}`}
              onPress={() => router.push(`/lesson/${scenario.id}`)}
              title={scenario.title}
            />
          );
        })}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({ list: { gap: space(2.5) } });
