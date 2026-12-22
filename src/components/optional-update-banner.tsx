import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { lessonText, TextButton } from '@/components/lesson-ui';
import { OnStage, Palette, Radius, space } from '@/constants/theme';
import { downloadAvailableUpdate, restartWithDownloadedUpdate } from '@/features/updates/ota';

const UPDATE_SNOOZE_KEY = '@voka/update-snoozed-until';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function OptionalUpdateBanner() {
  const insets = useSafeAreaInsets();
  const [otaReady, setOtaReady] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    async function checkForUpdate() {
      try {
        const snoozedUntil = Number(await AsyncStorage.getItem(UPDATE_SNOOZE_KEY));
        if (Number.isFinite(snoozedUntil) && snoozedUntil > Date.now()) return;

        const ota = await downloadAvailableUpdate();
        if (ota.kind === 'ready') {
          setOtaReady(true);
        }
      } catch {
        // Update checks must never interrupt normal app use.
      }
    }

    void checkForUpdate();
  }, []);

  if (!otaReady || Platform.OS === 'web') return null;

  const dismiss = async () => {
    await AsyncStorage.setItem(UPDATE_SNOOZE_KEY, String(Date.now() + ONE_DAY_MS));
    setOtaReady(false);
  };

  return (
    <View pointerEvents="box-none" style={[styles.layer, { top: insets.top + space(2) }]}>
      <View accessibilityLiveRegion="polite" style={styles.banner}>
        <Icon color={OnStage.text} name="arrow-counter-clockwise" />
        <View style={styles.copy}>
          <Text style={lessonText.line}>A new version is ready</Text>
          <Text style={lessonText.small}>Restart to use it</Text>
        </View>
        <TextButton onPress={() => void dismiss()} title="Later" />
        <TextButton onPress={() => void restartWithDownloadedUpdate()} title="Restart" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { end: space(3), position: 'absolute', start: space(3), zIndex: 100 },
  banner: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    gap: space(2),
    paddingStart: space(4),
    paddingVertical: space(2),
  },
  copy: { flex: 1 },
});
