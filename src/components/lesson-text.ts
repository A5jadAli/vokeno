import { StyleSheet } from 'react-native';

import { FontSize, LineHeight, OnStage, Tracking, VokaFonts } from '@/constants/theme';

/** The text roles of a flow or page (§4), on the stage. */
export const lessonTextStyles = StyleSheet.create({
  /** Page titles. */
  title: {
    color: OnStage.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.display,
    letterSpacing: Tracking.display,
    lineHeight: LineHeight.display,
  },
  /** The question or instruction of a step. */
  prompt: {
    color: OnStage.text,
    fontFamily: VokaFonts.displayExtraBold,
    fontSize: FontSize.title,
    letterSpacing: Tracking.title,
    lineHeight: LineHeight.title,
  },
  lead: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  /** A line in the language being learned. */
  line: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.subtitle,
    lineHeight: LineHeight.subtitle,
  },
  meaning: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.bodyItalic,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  meta: {
    color: OnStage.textFaint,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  small: {
    color: OnStage.textSecondary,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
});
