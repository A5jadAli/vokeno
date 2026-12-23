import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Line } from '@/components/line';

import {
  FontSize,
  LineHeight,
  Paper,
  Radius,
  Shadow,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';

// Script paper (§3, §5): what you read, write or hold. Dark text on a warm page.

export function PaperPage({
  children,
  style,
  testID,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  return (
    <View style={[styles.page, style]} testID={testID}>
      {children}
    </View>
  );
}

/** A script page's slugline: where we are, or what the page is. */
export function Slug({ children }: { children: string }) {
  return <Text style={styles.slug}>{children}</Text>;
}

/** The name above a line, centred as in a screenplay. */
export function ScriptName({ children }: { children: string }) {
  return <Text style={styles.name}>{children}</Text>;
}

/** A line of the script; `now` is the one to say, with the dashed rule under it. */
export function ScriptLine({ children, now = false }: { children: string; now?: boolean }) {
  return now ? (
    <View style={styles.blank}>
      <Line style={[styles.line, styles.bold]}>{children}</Line>
    </View>
  ) : (
    <Line style={styles.line}>{children}</Line>
  );
}

/** Stage directions, in brackets. */
export function Directions({ children }: { children: string }) {
  return <Text style={styles.directions}>({children})</Text>;
}

export const paperText = StyleSheet.create({
  body: {
    color: Paper.text,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  strong: {
    color: Paper.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  line: {
    color: Paper.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.title,
    lineHeight: LineHeight.title,
  },
  meaning: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.bodyItalic,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  small: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});

const styles = StyleSheet.create({
  page: {
    backgroundColor: Paper.face,
    borderRadius: Radius.xs,
    boxShadow: Shadow.paper,
    gap: space(2),
    padding: space(4.5),
  },
  slug: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.eyebrow,
    textTransform: 'uppercase',
  },
  name: {
    color: Paper.text,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    marginTop: space(1),
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  line: {
    color: Paper.text,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    textAlign: 'center',
  },
  bold: { fontFamily: VokaFonts.scriptBold },
  blank: {
    borderBottomColor: Paper.rule,
    borderBottomWidth: Stroke.ring,
    borderStyle: 'dashed',
    marginHorizontal: space(4),
    paddingBottom: space(1),
  },
  directions: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    textAlign: 'center',
  },
});
