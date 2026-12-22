import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BackButton, Eyebrow } from '@/components/film';
import { lessonText } from '@/components/lesson-ui';
import { AppScreen } from '@/components/voka-ui';
import { space } from '@/constants/theme';

/** A page you open and come back from (§5, back bar): the arrow, the title, then its sections. */
export function Page({
  title,
  lead,
  footer,
  close = false,
  keyboardAware,
  children,
}: {
  title: string;
  lead?: string;
  footer?: ReactNode;
  close?: boolean;
  keyboardAware?: boolean;
  children: ReactNode;
}) {
  return (
    <AppScreen footer={footer} keyboardAware={keyboardAware} showNav={false}>
      <View style={styles.bar}>
        <BackButton variant={close ? 'close' : 'back'} />
      </View>
      <View style={styles.page}>
        <View style={styles.head}>
          <Text accessibilityRole="header" style={lessonText.title}>
            {title}
          </Text>
          {lead ? <Text style={lessonText.lead}>{lead}</Text> : null}
        </View>
        {children}
      </View>
    </AppScreen>
  );
}

/** A named part of a page. */
export function PageSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Eyebrow>{title}</Eyebrow>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { justifyContent: 'center', minHeight: space(14), paddingStart: space(1) },
  page: { gap: space(5), paddingBottom: space(8), paddingHorizontal: space(4) },
  head: { gap: space(2) },
  section: { gap: space(2.5) },
});
