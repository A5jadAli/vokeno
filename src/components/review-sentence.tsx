import { useState } from 'react';
import { View } from 'react-native';

import { ActionBar, LessonTopBar, praise, PrimaryButton } from '@/components/lesson-ui';
import { StepView, type StepResult } from '@/components/step-lesson';
import { AppScreen } from '@/components/voka-ui';
import { space } from '@/constants/theme';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { haptic } from '@/features/feedback/haptics';
import type { ReviewSentence } from '@/features/review/sentences';

/** One sentence from an earlier lesson, written or built again at the end of a review. */
export function ReviewSentenceStep({
  item,
  position,
  count,
  languageName,
  speech,
  onNext,
}: {
  item: ReviewSentence;
  position: number;
  count: number;
  languageName: string;
  speech: LessonAudio;
  onNext: () => void;
}) {
  useAnswerSound();
  const [result, setResult] = useState<StepResult | null>(null);
  const [ready, setReady] = useState<{ check: () => void } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [draft, setDraft] = useState('');
  const [attempt, setAttempt] = useState(0);
  const correct = result?.tone === 'correct';
  return (
    <AppScreen
      showNav={false}
      keyboardAware
      scrollKey={position}
      footer={
        <ActionBar feedback={result ?? undefined}>
          {correct ? (
            <PrimaryButton title="Continue" onPress={onNext} />
          ) : result && item.step.kind === 'build' ? (
            <PrimaryButton
              title="Try again"
              onPress={() => {
                setResult(null);
                setReady(null);
                setAttempt((value) => value + 1);
              }}
            />
          ) : (
            <PrimaryButton title="Check" disabled={!ready} onPress={() => ready?.check()} />
          )}
        </ActionBar>
      }
    >
      <LessonTopBar progress={position / count} label={`${position + 1}/${count}`} />
      <View style={{ gap: space(4), paddingHorizontal: space(4) }}>
        <StepView
          key={attempt}
          step={item.step}
          lesson={item.lesson}
          speech={speech}
          languageName={languageName}
          result={result}
          mistakes={mistakes}
          draft={draft}
          onDraft={(value) => {
            setResult(null);
            setDraft(value);
          }}
          setReady={setReady}
          setResult={setResult}
          onHelp={() => undefined}
          report={(right, _title, message) => {
            if (right) answeredRight();
            else {
              haptic.wrong();
              setMistakes((value) => value + 1);
            }
            setResult({
              tone: right ? 'correct' : 'wrong',
              title: right ? (mistakes ? 'That’s it' : praise(position)) : 'Not yet',
              message,
            });
          }}
        />
      </View>
    </AppScreen>
  );
}
