import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { FoundationLesson } from '@/features/foundations/types';
import type { PassAccess } from './types';

// Part 1 of German A1 is free: the first five scenes and Checkpoint 1. The rest comes with the
// Pass. EXPO_PUBLIC_VOKA_PASS=1 turns that on; without it everything open is free, so a build made
// before the store is ready never shuts anyone out.

export const passOn = process.env.EXPO_PUBLIC_VOKA_PASS === '1';

const FREE_SCENES = 5;
const FREE_CHECKPOINTS = 1;

export type Known = Pick<PassAccess, 'owned' | 'secondsLeft' | 'freeCallUsed'>;
const nothing: Known = { owned: false, secondsLeft: 0, freeCallUsed: false };

/** The server's last answer, kept on this phone so the Pass also works offline. */
export const usePassStore = create<
  Known & { userId?: string; save: (user?: string, known?: Known) => void }
>()(
  persist(
    (set) => ({
      ...nothing,
      save: (userId, { owned, secondsLeft, freeCallUsed } = nothing) =>
        set({ userId, owned, secondsLeft, freeCallUsed }),
    }),
    { name: 'voka-pass', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

/** Whether German A1 beyond Part 1 is closed for this learner. */
export const usePassNeeded = () => usePassStore((state) => passOn && !state.owned);

export const isPassScene = (number: number) => number > FREE_SCENES;

export const isPassLesson = (lesson: FoundationLesson) =>
  lesson.track === 'DE' &&
  lesson.level === 'A1' &&
  lesson.format === 'steps' &&
  (lesson.unit.checkpoint
    ? lesson.unit.checkpoint > FREE_CHECKPOINTS
    : isPassScene(lesson.unit.number));

export const callMinutes = (seconds: number) => Math.floor(seconds / 60);
