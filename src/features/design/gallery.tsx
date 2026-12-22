import { StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import glyphs from '@/components/icon-glyphs.json';
import { Eyebrow } from '@/components/film';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import * as Theme from '@/constants/theme';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  Tracking,
  VokaFonts,
} from '@/constants/theme';
import { useTitleCardText } from '@/constants/title-card';

import { PartsSection } from './parts-gallery';

// Development only (guarded in _layout): every token in theme.ts, read from the file itself, so a
// change to the theme shows here with no edit. The Film parts (§5) are in parts-gallery.tsx. The
// page is the stage; tokens made for paper sit on a script panel, so each colour is seen on its
// own surface.

type Colours = Record<string, string>;

const isColour = (value: unknown) =>
  typeof value === 'string' && (value.startsWith('#') || value.startsWith('rgb'));
const isColours = (value: unknown): value is Colours =>
  typeof value === 'object' && value !== null && Object.values(value).every(isColour);

// Flat groups (Palette, OnStage) as they are; nested ones (Grade) one group per key.
const colourGroups = Object.entries(Theme as Record<string, unknown>).flatMap(
  ([group, value]): [string, Colours][] => {
    if (isColours(value)) return [[group, value]];
    if (typeof value === 'object' && value !== null && Object.values(value).every(isColours))
      return Object.entries(value).map(([key, colours]) => [`${group}.${key}`, colours]);
    return [];
  },
);

// Paper's roles, the script colours they come from, and gradeDeep are made for paper.
const paperNames = ['script', 'scriptInk', 'scriptGrey', 'gradeDeep'];
const onPaper = (group: string, name: string) => group === 'Paper' || paperNames.includes(name);

// Each §4 role in its own face; title cards through their helper. Script and slugline are read on
// paper.
type TypeRole = {
  role: string;
  size: keyof typeof FontSize;
  font: (typeof VokaFonts)[keyof typeof VokaFonts];
  tracking?: keyof typeof Tracking;
  upper?: boolean;
  dim?: boolean;
  paper?: boolean;
};
const typeRoles: TypeRole[] = [
  { role: 'Screen title', size: 'display', font: VokaFonts.displayExtraBold, tracking: 'display' },
  { role: 'Step heading', size: 'title', font: VokaFonts.displayExtraBold, tracking: 'title' },
  { role: 'Line', size: 'title', font: VokaFonts.bodyBold },
  { role: 'Subtitle', size: 'subtitle', font: VokaFonts.bodyBold },
  { role: 'Meaning', size: 'body', font: VokaFonts.bodyItalic, dim: true },
  { role: 'Heading', size: 'heading', font: VokaFonts.body },
  { role: 'Body', size: 'body', font: VokaFonts.body },
  { role: 'Label', size: 'label', font: VokaFonts.body },
  { role: 'Caption', size: 'caption', font: VokaFonts.body },
  { role: 'Eyebrow', size: 'eyebrow', font: VokaFonts.bodyBold, tracking: 'eyebrow', upper: true },
  { role: 'Script', size: 'body', font: VokaFonts.script, paper: true },
  { role: 'Slugline', size: 'eyebrow', font: VokaFonts.scriptBold, paper: true },
];
const iconNames = Object.keys(glyphs.regular) as IconName[];
const iconSizes = Object.values(IconSize);
const radii = Object.entries(Radius);
const spaceSteps = [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export default function DesignGalleryScreen() {
  return (
    <AppScreen backgroundColor={Palette.stage} showNav={false}>
      <View style={styles.header}>
        <HeaderBack />
        <Eyebrow>Development only</Eyebrow>
      </View>
      <View style={styles.body}>
        <Text accessibilityRole="header" style={styles.title}>
          Design gallery
        </Text>

        <Section title="Colours">
          {colourGroups.map(([group, colours]) => {
            const entries = Object.entries(colours);
            const stage = entries.filter(([name]) => !onPaper(group, name));
            const paper = entries.filter(([name]) => onPaper(group, name));
            return (
              <View key={group} style={styles.group}>
                <Text style={styles.groupName}>{group}</Text>
                {stage.map(([name, value]) => (
                  <Swatch key={name} name={name} value={value} />
                ))}
                {paper.length > 0 ? (
                  <View style={[styles.group, styles.paperPanel]}>
                    {paper.map(([name, value]) => (
                      <Swatch key={name} name={name} onPaper value={value} />
                    ))}
                  </View>
                ) : null}
              </View>
            );
          })}
        </Section>

        <Section title="Type">
          <TitleCardSample role="Title card" size="titleCard" />
          <TitleCardSample role="Credits title" size="creditsTitle" />
          {typeRoles
            .filter((role) => !role.paper)
            .map((role) => (
              <TypeSample key={role.role} {...role} />
            ))}
          <View style={[styles.group, styles.paperPanel]}>
            {typeRoles
              .filter((role) => role.paper)
              .map((role) => (
                <TypeSample key={role.role} {...role} />
              ))}
          </View>
        </Section>

        <Section title="Icons">
          {(['regular', 'fill'] as const).map((weight) => (
            <View key={weight} style={styles.group}>
              <Text style={styles.groupName}>{weight}</Text>
              {iconNames.map((name) => (
                <View key={name} style={styles.row}>
                  {iconSizes.map((size) => (
                    <Icon color={OnStage.text} key={size} name={name} size={size} weight={weight} />
                  ))}
                  <Text style={styles.name}>{name}</Text>
                </View>
              ))}
            </View>
          ))}
          <Text style={styles.value}>Sizes {iconSizes.join(', ')}</Text>
        </Section>

        <Section title="Radii">
          {radii.map(([name, value]) => (
            <View key={name} style={styles.row}>
              <View style={[styles.swatch, styles.radiusBox, { borderRadius: value }]} />
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          ))}
        </Section>

        <PartsSection />

        <Section title="Spacing">
          {spaceSteps.map((steps) => (
            <View key={steps} style={styles.row}>
              <View style={styles.spaceTrack}>
                <View style={[styles.spaceBar, { width: space(steps) }]} />
              </View>
              <Text style={styles.name}>space({steps})</Text>
              <Text style={styles.value}>{space(steps)}</Text>
            </View>
          ))}
        </Section>
      </View>
    </AppScreen>
  );
}

function TitleCardSample({ role, size }: { role: string; size: 'titleCard' | 'creditsTitle' }) {
  const text = useTitleCardText(size);
  return (
    <View style={styles.group}>
      <Text style={styles.value}>
        {role} · {size} {FontSize[size]} / {LineHeight[size as keyof typeof LineHeight]}, tracking{' '}
        {Tracking[size]}, padding {text.paddingTop} / {text.paddingBottom}
      </Text>
      <Text style={[styles.sample, text]}>Sample text</Text>
    </View>
  );
}

function TypeSample({ role, size, font, tracking, upper, dim, paper }: TypeRole) {
  return (
    <View style={styles.group}>
      <Text style={[styles.value, paper && styles.valueOnPaper]}>
        {role} · {size} {FontSize[size]} / {LineHeight[size as keyof typeof LineHeight]}
        {tracking ? `, tracking ${Tracking[tracking]}` : ''}
      </Text>
      <Text
        style={[
          styles.sample,
          {
            fontFamily: font,
            fontSize: FontSize[size],
            lineHeight: LineHeight[size as keyof typeof LineHeight],
          },
          tracking && { letterSpacing: Tracking[tracking] },
          upper && styles.upper,
          dim && styles.dim,
          paper && styles.nameOnPaper,
        ]}
      >
        Sample text
      </Text>
    </View>
  );
}

function Swatch({ name, onPaper, value }: { name: string; onPaper?: boolean; value: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.swatch, { backgroundColor: value }]} />
      <Text style={[styles.name, onPaper && styles.nameOnPaper]}>{name}</Text>
      <Text style={[styles.value, onPaper && styles.valueOnPaper]}>{value}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(4),
    paddingHorizontal: space(4),
    paddingTop: space(2),
  },
  body: { gap: space(8), padding: space(4) },
  title: {
    color: OnStage.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.display,
    lineHeight: LineHeight.display,
  },
  section: { gap: space(3) },
  sectionTitle: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.heading,
    lineHeight: LineHeight.heading,
  },
  group: { gap: space(2) },
  groupName: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  paperPanel: { backgroundColor: Paper.face, borderRadius: Radius.xs, padding: space(4) },
  row: { alignItems: 'center', flexDirection: 'row', gap: space(3) },
  swatch: {
    borderColor: Palette.edge,
    borderRadius: Radius.sm,
    borderWidth: 1,
    height: space(10),
    width: space(10),
  },
  radiusBox: { backgroundColor: Palette.raised },
  name: {
    color: OnStage.text,
    flex: 1,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  nameOnPaper: { color: Paper.text },
  value: {
    color: OnStage.textFaint,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
  },
  valueOnPaper: { color: Paper.textSecondary },
  sample: { color: OnStage.text, fontFamily: VokaFonts.body },
  upper: { textTransform: 'uppercase' },
  dim: { color: OnStage.textSecondary },
  spaceTrack: { width: space(12) },
  spaceBar: { backgroundColor: OnStage.text, height: space(2) },
});
