import createIconSet from '@expo/vector-icons/createIconSet';

import { IconSize } from '@/constants/theme';

import glyphs from './icon-glyphs.json';

// Phosphor (§5, Icons), regular and fill, from font files cut down to the icons in use. To add an
// icon: add its name to scripts/fonts/phosphor-icons.txt, run scripts/fonts/make-phosphor.sh and
// commit what it writes. Until react-native-svg arrives (1.12.0), a font keeps icons in updates.

export type IconName = keyof typeof glyphs.regular;

const Regular = createIconSet(
  glyphs.regular,
  'Phosphor',
  require('@/assets/fonts/phosphor/Phosphor.ttf'),
);
const Fill = createIconSet(
  glyphs.fill,
  'Phosphor-Fill',
  require('@/assets/fonts/phosphor/Phosphor-Fill.ttf'),
);

/** For useFonts in the root layout, so no icon draws before its font is ready. */
export const iconFonts = { ...Regular.font, ...Fill.font };

type IconProps = {
  name: IconName;
  color: string;
  /** Fill for the active tab and other chosen states; regular otherwise. */
  weight?: 'regular' | 'fill';
  size?: (typeof IconSize)[keyof typeof IconSize];
  /** Without a label the icon is decoration and screen readers skip it (aria-hidden covers web). */
  label?: string;
};

export function Icon({
  name,
  color,
  weight = 'regular',
  size = IconSize.default,
  label,
}: IconProps) {
  const Set = weight === 'fill' ? Fill : Regular;
  // An icon keeps its size when the phone's text is larger: it is a glyph in a font, so it would
  // otherwise grow with the text and spill out of round buttons and chips.
  return label ? (
    <Set
      accessibilityLabel={label}
      allowFontScaling={false}
      accessibilityRole="image"
      accessible
      color={color}
      name={name}
      size={size}
    />
  ) : (
    <Set
      accessibilityElementsHidden
      allowFontScaling={false}
      aria-hidden
      color={color}
      importantForAccessibility="no-hide-descendants"
      name={name}
      size={size}
    />
  );
}
