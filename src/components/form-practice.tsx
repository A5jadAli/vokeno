import { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';

import { Field, PaperPage, paperText } from '@/components/film';
import { Icon } from '@/components/icon';
import { answerInputProps, lessonText, StepName } from '@/components/lesson-ui';
import { IconSize, Paper, space, VokaFonts } from '@/constants/theme';
import type { LanguageTrack } from '@/features/language/config';
import { ListeningPrompt } from '@/components/listening-prompt';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import {
  cleanFormValue,
  formFieldCorrect,
  MAX_FORM_FIELD_LENGTH,
  readFormDraft,
  writeFormDraft,
  type FormStep,
} from '@/features/foundations/form-practice';

export function FormPractice({
  step,
  draft,
  onDraft,
  setReady,
  report,
  onEdit,
  complete,
  speech,
  onHelp,
  track,
}: {
  step: FormStep;
  track: LanguageTrack;
  draft: string;
  onDraft: (draft: string) => void;
  setReady: (ready: { check: () => void } | null) => void;
  report: (correct: boolean, title: string, message: string) => void;
  /** The learner changed a field after a check: the last verdict no longer applies. */
  onEdit?: () => void;
  complete: boolean;
  speech: LessonAudio;
  onHelp: () => void;
}) {
  const values = readFormDraft(draft, step.fields.length);
  const [checked, setChecked] = useState<boolean[] | null>(null);
  const check = (answers: string[]) => {
    const results = step.fields.map((field, index) => formFieldCorrect(field, answers[index]));
    setChecked(results);
    const correct = results.every(Boolean);
    // The keyboard closes either way, so the result sheet sits at the bottom, not above it.
    // The marked fields carry their own hints; tapping one starts the next attempt.
    Keyboard.dismiss();
    report(
      correct,
      correct ? 'Correct' : 'Check the marked fields',
      correct
        ? step.explanation
        : `Check ${step.fields
            .filter((_, index) => !results[index])
            .map((field) => field.label)
            .join(', ')}. Your other entries are kept.`,
    );
  };
  useEffect(() => {
    setReady({ check: () => check(values) });
    // Restore the saved form immediately. Edits refresh the action with their new values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View style={styles.stack}>
      <StepName>Fill in the form</StepName>
      <Text accessibilityRole="header" style={lessonText.prompt}>
        {step.prompt}
      </Text>
      <Text selectable style={lessonText.lead}>
        {step.context}
      </Text>
      {step.audio ? (
        <ListeningPrompt complete={complete} onHelp={onHelp} speech={speech} text={step.audio} />
      ) : null}
      <PaperPage style={styles.form}>
        {step.fields.map((field, index) => {
          const verdict = checked?.[index];
          return (
            <View key={field.label} style={styles.field}>
              <Text style={paperText.strong}>{field.label}</Text>
              <Field
                label={field.label}
                {...answerInputProps}
                accessibilityHint={field.hint}
                autoCapitalize="none"
                disabled={complete}
                maxLength={MAX_FORM_FIELD_LENGTH}
                onChangeText={(value) => {
                  const next = values.map((previous, i) =>
                    i === index ? cleanFormValue(value) : previous,
                  );
                  onDraft(writeFormDraft(next));
                  setChecked(null);
                  onEdit?.();
                  setReady({ check: () => check(next) });
                }}
                onFocus={onEdit}
                onPaper
                track={track}
                value={values[index]}
                verdict={verdict === undefined ? undefined : verdict ? 'right' : 'wrong'}
              />
              {verdict === undefined ? null : (
                <View accessibilityLiveRegion="polite" style={styles.verdict}>
                  <Icon
                    color={verdict ? Paper.right : Paper.wrong}
                    name={verdict ? 'check' : 'x'}
                    size={IconSize.chip}
                  />
                  <Text style={[styles.hint, { color: verdict ? Paper.right : Paper.wrong }]}>
                    {verdict ? 'Correct' : field.hint}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </PaperPage>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space(3) },
  form: { gap: space(4) },
  field: { gap: space(1.5) },
  verdict: { flexDirection: 'row', gap: space(1.5) },
  hint: { ...StyleSheet.flatten(paperText.small), flex: 1, fontFamily: VokaFonts.bodySemiBold },
});
