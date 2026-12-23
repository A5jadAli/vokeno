import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Line } from '@/components/line';
import Animated from 'react-native-reanimated';

import { Icon } from '@/components/icon';
import {
  FontSize,
  Grade,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import { written } from '@/features/japanese/text';
import type { LanguageTrack } from '@/features/language/config';

import { PressableFace } from './press';
import { useShake } from './shake';

// Parts you choose with (§5): the option, the build tile, the segmented control, the switch.

export type OptionState = 'idle' | 'selected' | 'right' | 'wrong';

/**
 * An answer to choose. Selected: the grade border, a 12% grade wash and the radio as a 6 px
 * grade ring. Right and wrong: their colour, wash and a ✓ or ✗ in place of the radio, and the
 * result in words in the label, never colour alone (a label, not a hint: many TalkBack users turn
 * hints off). A pick that turns wrong shakes once (never on first showing; with reduce motion it
 * doesn't move).
 */
export function Option({
  label,
  meta,
  state = 'idle',
  track,
  disabled = false,
  onPress,
  testID,
}: {
  label: string;
  /** A second line under the label, for settings and plans. */
  meta?: string;
  state?: OptionState;
  /** The language whose grade marks the choice; without one it is paper (settings, Plus). */
  track?: LanguageTrack;
  disabled?: boolean;
  onPress: () => void;
  testID?: string;
}) {
  const mark = track ? Grade[track].grade : Palette.paper;
  const spoken = written(label);
  const look = {
    idle: { border: Palette.edge, face: 'transparent' },
    selected: { border: mark, face: track ? Grade[track].wash : OnStage.pressed },
    right: { border: Palette.right, face: OnStage.rightWash },
    wrong: { border: Palette.wrong, face: OnStage.wrongWash },
  }[state];
  const { style: shakeStyle, shake } = useShake();
  const previous = useRef(state);
  useEffect(() => {
    if (state === 'wrong' && previous.current !== 'wrong') shake();
    previous.current = state;
  }, [state, shake]);
  return (
    <Animated.View style={shakeStyle}>
      <PressableFace
        accessibilityLabel={
          state === 'right'
            ? `${spoken}, correct answer`
            : state === 'wrong'
              ? `${spoken}, not quite`
              : meta
                ? `${spoken}. ${meta}`
                : spoken
        }
        accessibilityRole="radio"
        accessibilityState={{ checked: state !== 'idle' }}
        disabled={disabled}
        onPress={onPress}
        radius={Radius.md}
        style={[styles.option, { backgroundColor: look.face, borderColor: look.border }]}
        testID={testID}
      >
        <View style={styles.optionCopy}>
          <Line style={styles.optionText}>{label}</Line>
          {meta ? <Text style={styles.optionMeta}>{meta}</Text> : null}
        </View>
        {state === 'right' ? (
          <Icon color={Palette.right} name="check" size={IconSize.button} />
        ) : state === 'wrong' ? (
          <Icon color={Palette.wrong} name="x" size={IconSize.button} />
        ) : (
          <View
            style={[
              styles.radio,
              state === 'selected' && {
                borderColor: mark,
                borderWidth: Stroke.radioSelected,
              },
            ]}
          />
        )}
      </PressableFace>
    </Animated.View>
  );
}

/**
 * A word to build a line with. A used tile leaves its outline in place, keeps its width, and is
 * gone for the screen reader and for presses.
 */
export function Tile({
  label,
  used = false,
  onPress,
  accessibilityLabel = label,
  testID,
}: {
  label: string;
  used?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  testID?: string;
}) {
  if (used)
    return (
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.tile, styles.tileUsed]}
        testID={testID}
      >
        <View style={styles.hidden}>
          <Line style={styles.tileText}>{label}</Line>
        </View>
      </View>
    );
  return (
    <PressableFace
      accessibilityLabel={written(accessibilityLabel)}
      onPress={onPress}
      radius={Radius.sm}
      style={[styles.tile, { backgroundColor: Palette.raised }]}
      testID={testID}
    >
      <Line style={styles.tileText}>{label}</Line>
    </PressableFace>
  );
}

/**
 * Two to four choices in a pill. The chosen one is paper with black text. Each segment is 40
 * high; the track's 4 above and below make its target 48.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  testID,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  testID?: string;
}) {
  return (
    <View accessibilityRole="tablist" style={styles.segmented} testID={testID}>
      {options.map((option) => {
        const chosen = option.value === value;
        return (
          <PressableFace
            accessibilityLabel={option.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: chosen }}
            hitSlop={{ top: space(1), bottom: space(1) }}
            key={option.value}
            onPress={() => onChange(option.value)}
            pressedFace={chosen ? Palette.paperPressed : undefined}
            radius={Radius.pill}
            style={[styles.segment, chosen && { backgroundColor: Palette.paper }]}
            testID={testID ? `${testID}-${option.value}` : undefined}
            wrapperStyle={styles.segmentWrapper}
          >
            <Text
              style={[
                styles.segmentText,
                { color: chosen ? Palette.black : OnStage.textSecondary },
              ]}
            >
              {option.label}
            </Text>
          </PressableFace>
        );
      })}
    </View>
  );
}

/** The switch's drawing, 52 × 32. State shown by the knob: on is paper with a black knob at the end. */
export function SwitchTrack({ value }: { value: boolean }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.track, value ? styles.trackOn : styles.trackOff]}
    >
      <View style={[styles.knob, value ? styles.knobOn : styles.knobOff]} />
    </View>
  );
}

/**
 * A switch on its own. In a list, use GroupRow's switch instead, so the whole row is the target.
 * Alone, it reaches 48 high with 8 above and below.
 */
export function Switch({
  value,
  onValueChange,
  label,
  testID,
}: {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label: string;
  testID?: string;
}) {
  // §5 lists no pressed state for the switch: the knob moving is the answer to the tap.
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      aria-checked={value}
      hitSlop={{ top: space(2), bottom: space(2) }}
      onPress={() => onValueChange(!value)}
      style={styles.switchFace}
      testID={testID}
    >
      <SwitchTrack value={value} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    alignItems: 'center',
    borderRadius: Radius.md,
    borderWidth: Stroke.control,
    flexDirection: 'row',
    gap: space(2.5),
    justifyContent: 'space-between',
    minHeight: space(14),
    paddingHorizontal: space(3.5),
    paddingVertical: space(3),
  },
  optionCopy: { flex: 1 },
  optionMeta: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  optionText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  radio: {
    borderColor: Palette.field,
    borderRadius: Radius.pill,
    borderWidth: Stroke.ring,
    height: space(5),
    width: space(5),
  },
  tile: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    // Always there, so a used tile's empty slot keeps its width and the row does not wrap.
    borderColor: 'transparent',
    borderRadius: Radius.sm,
    borderWidth: Stroke.control,
    justifyContent: 'center',
    minHeight: space(12),
    paddingHorizontal: space(3.5),
  },
  tileUsed: { borderColor: Palette.edge },
  tileText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  hidden: { opacity: 0 },
  segmented: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: space(1),
    padding: space(1),
  },
  segmentWrapper: { flex: 1 },
  segment: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: space(10),
    paddingHorizontal: space(2),
  },
  segmentText: {
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    textAlign: 'center',
  },
  switchFace: { borderRadius: Radius.pill },
  track: { borderRadius: Radius.pill, height: space(8), width: space(13) },
  trackOn: { backgroundColor: Palette.paper },
  trackOff: {
    backgroundColor: Palette.raised,
    borderColor: Palette.field,
    borderWidth: Stroke.ring,
  },
  knob: { borderRadius: Radius.pill, position: 'absolute' },
  knobOn: {
    backgroundColor: Palette.black,
    end: space(1),
    height: space(6),
    top: space(1),
    width: space(6),
  },
  // Inside a 2 ring, so 6 from the track's edge is 4 from the border's inside.
  knobOff: {
    backgroundColor: Palette.field,
    height: space(5),
    start: space(1),
    top: space(1),
    width: space(5),
  },
});
