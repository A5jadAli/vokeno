import { StyleSheet, Text, View } from 'react-native';

import { Thumb } from '@/components/film';
import { Icon } from '@/components/icon';
import {
  FontSize,
  Frame,
  Grade,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import { frameFor } from '@/features/art/pictures';
import type { LanguageTrack } from '@/features/language/config';

/**
 * A scene's still in a list. Until a scene has approved art it is a black card with its number
 * (CR-4). What lies ahead is dimmed.
 */
export function SceneThumb({
  id,
  number,
  track,
  ahead = false,
}: {
  id: string;
  /** Left out for a checkpoint, which shows its flag. */
  number?: number;
  track: LanguageTrack;
  ahead?: boolean;
}) {
  const still = frameFor(id);
  return (
    <View style={ahead && styles.ahead}>
      {still ? (
        <Thumb kind="wide" source={still.source} />
      ) : (
        <View importantForAccessibility="no-hide-descendants" style={styles.card}>
          {number ? (
            <Text
              maxFontSizeMultiplier={1.2}
              style={[styles.number, { color: ahead ? OnStage.textFaint : Grade[track].grade }]}
            >
              {number}
            </Text>
          ) : (
            <Icon color={ahead ? OnStage.textFaint : Grade[track].grade} name="flag" />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  ahead: { opacity: Frame.ahead },
  card: {
    alignItems: 'center',
    backgroundColor: Palette.black,
    borderRadius: Radius.sm,
    height: space(13.5),
    justifyContent: 'center',
    width: space(24),
  },
  number: { fontFamily: VokaFonts.displayCondensed, fontSize: FontSize.display },
});
