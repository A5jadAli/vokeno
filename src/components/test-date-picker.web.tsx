import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { FontSize, Palette, Radius, space, VokaFonts, IconSize } from '@/constants/theme';

export function TestDatePicker({
  minimumDate,
  onChange,
  value,
}: {
  minimumDate: Date;
  onChange: (date: Date, dismissed: boolean) => void;
  value: Date;
}) {
  const move = (days: number) => {
    const next = new Date(value);
    next.setDate(next.getDate() + days);
    if (next >= minimumDate) onChange(next, false);
  };
  return (
    <View style={styles.row}>
      <Pressable accessibilityLabel="Previous day" onPress={() => move(-1)} style={styles.button}>
        <Icon color={Palette.black} name="caret-left" size={IconSize.default} />
      </Pressable>
      <Text style={styles.date}>
        {new Intl.DateTimeFormat(undefined, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(value)}
      </Text>
      <Pressable accessibilityLabel="Next day" onPress={() => move(1)} style={styles.button}>
        <Icon color={Palette.black} name="caret-right" size={IconSize.default} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: space(2), justifyContent: 'center' },
  button: {
    alignItems: 'center',
    borderColor: Palette.edge,
    borderRadius: Radius.pill,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  date: {
    color: Palette.black,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    minWidth: 170,
    textAlign: 'center',
  },
});
