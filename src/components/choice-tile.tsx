import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { PressableFace, Still } from '@/components/film';
import {
  FontSize,
  Frame,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import type { Picture } from '@/features/art/pictures';

/** One big thing to do (S5): a wide still with its name and one short line on it. */
export function ChoiceTile({
  title,
  meta,
  picture,
  portrait = false,
  onPress,
}: {
  title: string;
  meta: string;
  picture?: Picture;
  /** A close-up of a person, cut so the face stays in the frame. */
  portrait?: boolean;
  onPress: () => void;
}) {
  return (
    <PressableFace
      accessibilityLabel={`${title}. ${meta}`}
      onPress={onPress}
      radius={Radius.lg}
      style={styles.tile}
    >
      {picture ? (
        <Still
          position={portrait ? { left: '50%', top: Frame.faceTop } : undefined}
          source={picture.source}
        />
      ) : null}
      <LinearGradient
        colors={Frame.letterboxShade.colors}
        locations={Frame.letterboxShade.stops}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{meta}</Text>
      </View>
    </PressableFace>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    justifyContent: 'flex-end',
    minHeight: space(44),
    overflow: 'hidden',
  },
  copy: { padding: space(4) },
  title: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.title,
    lineHeight: LineHeight.title,
  },
  meta: {
    color: OnStage.textOverFrame,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});
