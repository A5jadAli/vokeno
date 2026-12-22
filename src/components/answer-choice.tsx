import { useEffect, useRef } from 'react';

import { useScreenTrack } from '@/components/accent-context';
import { Option } from '@/components/film';
import { answeredRight, useAnswerSound } from '@/features/feedback/answer';
import { haptic } from '@/features/feedback/haptics';

/** An answer to pick: the Film option, with the chime and haptic of a right or wrong pick. */
export function AnswerChoice({
  label,
  selected,
  result,
  disabled = false,
  onPress,
}: {
  label: string;
  selected: boolean;
  result?: 'correct' | 'incorrect';
  disabled?: boolean;
  onPress: () => void;
}) {
  useAnswerSound();
  const track = useScreenTrack() ?? 'DE';
  const previous = useRef(result);
  useEffect(() => {
    if (result === previous.current) return;
    previous.current = result;
    if (result === 'incorrect') haptic.wrong();
    if (result === 'correct') answeredRight();
  }, [result]);
  return (
    <Option
      disabled={disabled}
      label={label}
      onPress={() => {
        if (!selected) haptic.select();
        onPress();
      }}
      state={
        result === 'correct'
          ? 'right'
          : result === 'incorrect'
            ? 'wrong'
            : selected
              ? 'selected'
              : 'idle'
      }
      track={track}
    />
  );
}
