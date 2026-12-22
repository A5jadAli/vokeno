import { useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import {
  FontSize,
  Grade,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import type { LanguageTrack } from '@/features/language/config';

/**
 * A text field (§5): surface face, a 1.5 field ring, and a 2 grade ring while focused. On paper:
 * a white face with the field ring, and gradeDeep for focus. Disabled: an edge ring, faint text,
 * not editable. A label is required, since the placeholder disappears as you type.
 */
export function Field({
  label,
  track,
  onPaper = false,
  disabled = false,
  verdict,
  onFocus,
  onBlur,
  ...input
}: Omit<TextInputProps, 'style' | 'editable' | 'accessibilityLabel'> & {
  label: string;
  /** Without a language, focus is paper (sign in, reports). */
  track?: LanguageTrack;
  onPaper?: boolean;
  disabled?: boolean;
  /** A checked answer: its border says how it went, next to the words that say so. */
  verdict?: 'right' | 'wrong';
}) {
  const [focused, setFocused] = useState(false);
  const ring = verdict
    ? {
        borderColor: onPaper ? (verdict === 'right' ? Paper.right : Paper.wrong) : Palette[verdict],
        borderWidth: Stroke.ring,
      }
    : disabled
      ? { borderColor: Palette.edge, borderWidth: Stroke.control }
      : focused
        ? {
            borderColor: track ? Grade[track][onPaper ? 'gradeDeep' : 'grade'] : Palette.paper,
            borderWidth: Stroke.ring,
          }
        : { borderColor: Palette.field, borderWidth: Stroke.control };
  const ink = disabled && !verdict ? Palette.faint : onPaper ? Paper.text : OnStage.text;
  return (
    <TextInput
      {...input}
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      aria-disabled={disabled}
      editable={!disabled}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      placeholderTextColor={onPaper ? Paper.textSecondary : Palette.faint}
      style={[
        styles.field,
        { backgroundColor: onPaper ? Paper.fieldFace : Palette.surface, color: ink },
        ring,
        // The ring grows inward by half a point on focus; the padding gives it back, so the text
        // does not move.
        { padding: space(3.5) - (ring.borderWidth - Stroke.control) },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  field: {
    borderRadius: Radius.md,
    fontFamily: VokaFonts.body,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    minHeight: space(14),
  },
});
