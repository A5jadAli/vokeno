import { StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';

import { PressableFace } from './press';

// The four buttons (§5). Text wraps rather than shrinking, so the phone's text size is kept.

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  /** An optional icon at 20 before the title. */
  icon?: IconName;
  /** Spoken in place of the title when the title alone is unclear. */
  accessibilityLabel?: string;
  testID?: string;
};

/** The main action: paper face, black text, full width at the bottom, one per screen. */
export function PrimaryButton({
  title,
  onPress,
  disabled = false,
  busy = false,
  icon,
  accessibilityLabel,
  testID,
}: ButtonProps & { busy?: boolean }) {
  const ink = disabled ? Palette.faint : Palette.black;
  return (
    <PressableFace
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={busy ? { busy } : undefined}
      disabled={disabled}
      onPress={onPress}
      pressedFace={Palette.paperPressed}
      radius={Radius.pill}
      style={[styles.button, { backgroundColor: disabled ? Palette.edge : Palette.paper }]}
      testID={testID}
    >
      <ButtonLabel icon={icon} ink={ink} title={title} />
    </PressableFace>
  );
}

/** The quieter of two equal choices side by side: a paper outline, the same size. */
export function SecondaryButton({
  title,
  onPress,
  disabled = false,
  icon,
  accessibilityLabel,
  testID,
}: ButtonProps) {
  return (
    <PressableFace
      accessibilityLabel={accessibilityLabel ?? title}
      disabled={disabled}
      onPress={onPress}
      radius={Radius.pill}
      style={[
        styles.button,
        styles.secondary,
        { borderColor: disabled ? Palette.edge : OnStage.secondaryBorder },
      ]}
      testID={testID}
    >
      <ButtonLabel icon={icon} ink={disabled ? Palette.faint : OnStage.text} title={title} />
    </PressableFace>
  );
}

/** A quiet action under the main one, 48 high. */
export function TextButton({
  title,
  onPress,
  disabled = false,
  accessibilityLabel,
  testID,
}: Omit<ButtonProps, 'icon'>) {
  return (
    <PressableFace
      accessibilityLabel={accessibilityLabel ?? title}
      disabled={disabled}
      onPress={onPress}
      radius={Radius.pill}
      style={styles.textButton}
      testID={testID}
    >
      <Text style={[styles.label, { color: disabled ? Palette.faint : OnStage.textSecondary }]}>
        {title}
      </Text>
    </PressableFace>
  );
}

/**
 * A round icon button, 48, or 56 for the main play. Raised with a paper icon, or paper with a
 * black icon for play. It has no words, so a label is required.
 */
export function RoundButton({
  icon,
  label,
  onPress,
  large = false,
  paper = false,
  fill = false,
  disabled = false,
  testID,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  /** 56, for the main play. */
  large?: boolean;
  /** Paper face with a black icon, for play. */
  paper?: boolean;
  /** The icon's fill weight (play and pause), regular otherwise. */
  fill?: boolean;
  disabled?: boolean;
  testID?: string;
}) {
  const size = large ? space(14) : space(12);
  const ink = disabled ? Palette.faint : paper ? Palette.black : OnStage.text;
  return (
    <PressableFace
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      radius={Radius.pill}
      style={[
        styles.round,
        { width: size, height: size, backgroundColor: paper ? Palette.paper : Palette.raised },
      ]}
      testID={testID}
    >
      <Icon
        color={ink}
        name={icon}
        size={large ? IconSize.default : IconSize.button}
        weight={fill ? 'fill' : 'regular'}
      />
    </PressableFace>
  );
}

function ButtonLabel({ title, icon, ink }: { title: string; icon?: IconName; ink: string }) {
  return (
    <View style={styles.content}>
      {icon ? <Icon color={ink} name={icon} size={IconSize.button} /> : null}
      <Text style={[styles.label, { color: ink }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: space(14),
    paddingHorizontal: space(5),
  },
  secondary: { backgroundColor: 'transparent', borderWidth: Stroke.control },
  textButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: space(12),
  },
  round: { alignItems: 'center', borderRadius: Radius.pill, justifyContent: 'center' },
  content: { alignItems: 'center', flexDirection: 'row', gap: space(2), justifyContent: 'center' },
  label: {
    flexShrink: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    textAlign: 'center',
  },
});
