export const languageTracks = ['EN', 'DE', 'ES'] as const;
export type LanguageTrack = (typeof languageTracks)[number];

export const languageDetails: Record<
  LanguageTrack,
  { name: string; nativeName: string; speechLocale: string }
> = {
  EN: { name: 'English', nativeName: 'English', speechLocale: 'en-GB' },
  DE: { name: 'German', nativeName: 'Deutsch', speechLocale: 'de-DE' },
  ES: { name: 'Spanish', nativeName: 'Español', speechLocale: 'es-MX' },
};

export function isLanguageTrack(value: unknown): value is LanguageTrack {
  return typeof value === 'string' && languageTracks.some((track) => track === value);
}
