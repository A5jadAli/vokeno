export const languageTracks = ['EN', 'DE', 'ES', 'JA'] as const;
export type LanguageTrack = (typeof languageTracks)[number];

export const languageDetails: Record<
  LanguageTrack,
  { name: string; nativeName: string; speechLocale: string }
> = {
  EN: { name: 'English', nativeName: 'English', speechLocale: 'en-GB' },
  DE: { name: 'German', nativeName: 'Deutsch', speechLocale: 'de-DE' },
  ES: { name: 'Spanish', nativeName: 'Español', speechLocale: 'es-MX' },
  JA: { name: 'Japanese', nativeName: '日本語', speechLocale: 'ja-JP' },
};

export function isLanguageTrack(value: unknown): value is LanguageTrack {
  return typeof value === 'string' && languageTracks.some((track) => track === value);
}
