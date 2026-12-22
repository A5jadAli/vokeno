import { createContext, useContext, type PropsWithChildren } from 'react';

import type { LanguageTrack } from '@/features/language/config';

/**
 * The language a screen is about. Its grade colours the eyebrows, selection and progress inside
 * (docs/design-system.md). Outside a wrapper those marks are paper.
 */
const TrackContext = createContext<LanguageTrack | null>(null);

export function ScreenTrack({ track, children }: PropsWithChildren<{ track: LanguageTrack }>) {
  return <TrackContext.Provider value={track}>{children}</TrackContext.Provider>;
}

export const useScreenTrack = () => useContext(TrackContext);
