import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useMemo } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { useCoachingStore } from '@/features/coaching/store';
import { getTrackLessons } from '@/features/foundations/catalog';
import type { FoundationProgress } from '@/features/foundations/progress';
import type { LessonStep } from '@/features/foundations/types';

import { withVoiced } from './kana';
import { kanjiWords, type Reader, type ReadingHelp } from './text';

/** How much romaji to show. A setting of this phone, like the text size. */
export const useReadingHelp = create<{
  help: ReadingHelp;
  setHelp: (help: ReadingHelp) => void;
}>()(
  persist((set) => ({ help: 'fade', setHelp: (help) => set({ help }) }), {
    name: 'voka-reading-help',
    storage: createJSONStorage(() => AsyncStorage),
    partialize: ({ help }) => ({ help }),
  }),
);

/** What cards teach: characters, and the kanji words they were met in. */
const taughtKana = (steps: readonly LessonStep[]) =>
  steps.flatMap((step) =>
    step.kind === 'kana'
      ? step.items.flatMap((item) => [...item.kana, ...kanjiWords(item.word)])
      : [],
  );

// Every line on a screen asks, so the answer is kept for as long as the progress is the same.
const answers = new WeakMap<FoundationProgress, ReadonlySet<string>>();

/** The kana and kanji taught in the lessons this learner has finished. */
export function knownKana(progress: FoundationProgress): ReadonlySet<string> {
  const kept = answers.get(progress);
  if (kept) return kept;
  const known = new Set<string>();
  for (const lesson of getTrackLessons('JA')) {
    if (lesson.format !== 'steps' || !progress[lesson.id]?.attempts.length) continue;
    for (const char of taughtKana(lesson.steps)) known.add(char);
  }
  answers.set(progress, known);
  return known;
}

/** The steps of an open lesson already behind the learner: their kana counts as known at once. */
export const StepsDone = createContext<readonly LessonStep[]>([]);

export function useReader(): Reader {
  const done = useContext(StepsDone);
  const progress = useCoachingStore((state) => state.foundations);
  const help = useReadingHelp((state) => state.help);
  return useMemo(() => {
    return { help, known: withVoiced([...knownKana(progress), ...taughtKana(done)]) };
  }, [done, help, progress]);
}
