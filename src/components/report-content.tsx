import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Field, PressableFace, Sheet } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText, PrimaryButton } from '@/components/lesson-ui';
import { RadioRow } from '@/components/radio-row';
import { IconSize, OnStage, Palette, Radius, space } from '@/constants/theme';
import type { LanguageTrack } from '@/features/language/config';
import {
  REPORT_REASONS,
  reportAiContent,
  type ReportReason,
  type ReportSurface,
} from '@/features/safety/report';

/** "Report" control for AI-generated content, opening a bottom sheet. */
export function ReportContent({
  surface,
  excerpt,
  track,
}: {
  surface: ReportSurface;
  excerpt?: string;
  track?: LanguageTrack;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const close = () => {
    setOpen(false);
    setReason(null);
    setDetails('');
    setState('idle');
    setError('');
  };
  const send = async () => {
    if (!reason) return;
    setState('sending');
    setError('');
    try {
      await reportAiContent({ surface, reason, details, excerpt, track });
      setState('sent');
    } catch (reportError) {
      setState('idle');
      setError(
        reportError instanceof Error ? reportError.message : 'The report could not be sent.',
      );
    }
  };
  return (
    <>
      <PressableFace
        accessibilityLabel="Report AI response"
        onPress={() => setOpen(true)}
        radius={Radius.pill}
        style={styles.trigger}
      >
        <Icon color={OnStage.textSecondary} name="flag" size={IconSize.chip} />
        <Text style={lessonText.small}>Report</Text>
      </PressableFace>
      <Sheet closeLabel="Close report" onClose={close} visible={open}>
        <View style={styles.sheet}>
          {state === 'sent' ? (
            <>
              <Text accessibilityRole="header" style={lessonText.prompt}>
                Thanks for reporting
              </Text>
              <Text style={lessonText.lead}>
                We review every report and use it to improve Vokeno’s AI coach.
              </Text>
              <PrimaryButton onPress={close} title="Done" />
            </>
          ) : (
            <>
              <Text accessibilityRole="header" style={lessonText.prompt}>
                Report this AI response
              </Text>
              <View accessibilityRole="radiogroup" style={styles.reasons}>
                {REPORT_REASONS.map((item) => (
                  <RadioRow
                    key={item.key}
                    label={item.label}
                    onPress={() => setReason(item.key)}
                    selected={reason === item.key}
                  />
                ))}
              </View>
              <Field
                label="Report details"
                maxLength={500}
                multiline
                onChangeText={setDetails}
                placeholder="Add details (optional)"
                value={details}
              />
              {error ? (
                <Text accessibilityRole="alert" style={styles.error}>
                  {error}
                </Text>
              ) : null}
              <PrimaryButton
                busy={state === 'sending'}
                disabled={!reason || state === 'sending'}
                onPress={() => void send()}
                title="Send report"
              />
            </>
          )}
        </View>
      </Sheet>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: space(1.5),
    minHeight: space(12),
    paddingHorizontal: space(3),
  },
  sheet: { gap: space(4) },
  reasons: { gap: space(2.5) },
  error: { ...StyleSheet.flatten(lessonText.lead), color: Palette.wrong },
});
