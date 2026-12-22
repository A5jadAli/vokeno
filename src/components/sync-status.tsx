import { StyleSheet, Text, View } from 'react-native';

import { lessonText, TextButton } from '@/components/lesson-ui';
import { space } from '@/constants/theme';
import { syncStatusCopy, useSyncStatus } from '@/features/sync/status';

export function SyncStatusNotice() {
  const { status, retry } = useSyncStatus();
  return (
    <View style={styles.notice}>
      <Text accessibilityLiveRegion="polite" style={lessonText.small}>
        {syncStatusCopy[status]}
      </Text>
      {status === 'offline' ? <TextButton onPress={retry} title="Retry cloud sync" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({ notice: { alignItems: 'flex-start', gap: space(1) } });
