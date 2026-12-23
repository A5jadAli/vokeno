import { languageTracks, type LanguageTrack } from '@/features/language/config';

// What learners can open today. German A1 and Japanese A1 are finished; the other languages and
// the higher levels are in the app but not ready, so they show "Coming soon". Opening one is a
// change here only.
// EXPO_PUBLIC_VOKA_ALL_COURSES=1 opens everything, for the tests and for working on them.

const everything = process.env.EXPO_PUBLIC_VOKA_ALL_COURSES === '1';

const ready: Partial<Record<LanguageTrack, readonly string[]>> = { DE: ['A1'], JA: ['A1'] };

export const isLanguageOpen = (track: LanguageTrack) => everything || track in ready;

export const isLevelOpen = (track: LanguageTrack, level: string) =>
  everything || Boolean(ready[track]?.includes(level));

export const openLanguages = languageTracks.filter(isLanguageOpen);

/** Tools that only serve what is not open yet, such as the B1 mock, are left out of the lists. */
export const showsUnfinished = everything;
