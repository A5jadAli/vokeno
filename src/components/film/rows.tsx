import { Image, type ImageSource } from 'expo-image';
import { Children, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { Line } from '@/components/line';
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

import { written } from '@/features/japanese/text';

import { SwitchTrack } from './choices';
import { PressableFace } from './press';

// Rows and groups (§5). A row is one target from edge to edge; a group stacks rows on one surface
// with hairlines between them.

type ThumbProps =
  | { kind: 'still' | 'face' | 'wide'; source: ImageSource | number; icon?: never }
  | { kind: 'icon'; icon: IconName; source?: never };

/** A row's leading picture: a still, a face circle or an icon tile, all 48; or a wide still 96 × 54. */
export function Thumb(props: ThumbProps) {
  if (props.kind === 'icon')
    return (
      <View style={[styles.thumb, styles.iconTile]}>
        <Icon color={OnStage.text} name={props.icon} />
      </View>
    );
  return (
    <Image
      accessible={false}
      contentFit="cover"
      source={props.source}
      style={[
        styles.thumb,
        props.kind === 'face' && styles.face,
        props.kind === 'wide' && styles.wide,
      ]}
    />
  );
}

/** A tappable row: thumb, title and meta, a caret at the end. The whole row is the target. */
export function Row({
  title,
  meta,
  leading,
  onPress,
  accessibilityRole = 'button',
  testID,
}: {
  title: string;
  meta?: string;
  leading?: ReactNode;
  onPress: () => void;
  accessibilityRole?: 'button' | 'link';
  testID?: string;
}) {
  return (
    <PressableFace
      accessibilityLabel={meta ? `${title}, ${meta}` : title}
      accessibilityRole={accessibilityRole}
      onPress={onPress}
      radius={Radius.lg}
      style={styles.row}
      testID={testID}
    >
      {leading}
      <RowText meta={meta} title={title} titleStyle={styles.rowTitle} />
      <Icon color={Palette.faint} name="caret-right" size={IconSize.button} />
    </PressableFace>
  );
}

/** Rows on one surface, a hairline between each two. */
export function Group({ children, testID }: { children: ReactNode; testID?: string }) {
  const rows = Children.toArray(children);
  return (
    <View style={styles.group} testID={testID}>
      {rows.map((row, index) => (
        <View key={index} style={index < rows.length - 1 && styles.hairline}>
          {row}
        </View>
      ))}
    </View>
  );
}

/**
 * A row in a group: an optional icon, title and meta. With onPress it is a button with a caret;
 * with a switch the whole row is the switch, so its target is the row's full height.
 */
export function GroupRow({
  title,
  meta,
  icon,
  onPress,
  switchValue,
  onSwitch,
  testID,
}: {
  title: string;
  meta?: string;
  icon?: IconName;
  testID?: string;
} & (
  | { onPress?: () => void; switchValue?: never; onSwitch?: never }
  | { onPress?: never; switchValue: boolean; onSwitch: (value: boolean) => void }
)) {
  const content = (
    <>
      {icon ? <Icon color={OnStage.text} name={icon} /> : null}
      <RowText meta={meta} title={title} titleStyle={styles.groupTitle} />
    </>
  );
  const label = written(meta ? `${title}, ${meta}` : title);
  if (onSwitch)
    return (
      <PressableFace
        accessibilityLabel={label}
        accessibilityRole="switch"
        accessibilityState={{ checked: switchValue }}
        onPress={() => onSwitch(!switchValue)}
        radius={0}
        style={styles.groupRow}
        testID={testID}
      >
        {content}
        <SwitchTrack value={switchValue} />
      </PressableFace>
    );
  if (onPress)
    return (
      <PressableFace
        accessibilityLabel={label}
        onPress={onPress}
        radius={0}
        style={styles.groupRow}
        testID={testID}
      >
        {content}
        <Icon color={Palette.faint} name="caret-right" size={IconSize.button} />
      </PressableFace>
    );
  return (
    <View accessible accessibilityLabel={label} style={styles.groupRow} testID={testID}>
      {content}
    </View>
  );
}

function RowText({
  title,
  meta,
  titleStyle,
}: {
  title: string;
  meta?: string;
  titleStyle: object;
}) {
  return (
    <View style={styles.text}>
      <Line style={titleStyle}>{title}</Line>
      {meta ? <Text style={styles.meta}>{meta}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  thumb: { borderRadius: Radius.md, height: space(12), width: space(12) },
  iconTile: { alignItems: 'center', backgroundColor: Palette.raised, justifyContent: 'center' },
  face: { borderRadius: Radius.pill },
  wide: { borderRadius: Radius.sm, height: space(13.5), width: space(24) },
  row: {
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    gap: space(3),
    minHeight: space(16),
    paddingBottom: space(2),
    paddingEnd: space(3),
    paddingStart: space(2),
    paddingTop: space(2),
  },
  text: { flex: 1, minWidth: 0 },
  rowTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.rowTitle,
  },
  groupTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  meta: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  group: { backgroundColor: Palette.surface, borderRadius: Radius.lg, overflow: 'hidden' },
  hairline: { borderBottomColor: OnStage.hairline, borderBottomWidth: Stroke.hairline },
  groupRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(3),
    minHeight: space(14),
    paddingHorizontal: space(3.5),
    paddingVertical: space(2),
  },
});
