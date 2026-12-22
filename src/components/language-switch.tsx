import { Segmented } from '@/components/film';
import { languageDetails, type LanguageTrack } from '@/features/language/config';
import { openLanguages } from '@/features/launch/open';

/** The language of one screen, where it can differ. With one open language there is no choice. */
export function LanguageSwitch({
  track,
  onChange,
}: {
  track: LanguageTrack;
  onChange: (track: LanguageTrack) => void;
}) {
  if (openLanguages.length < 2) return null;
  return (
    <Segmented
      onChange={onChange}
      options={openLanguages.map((value) => ({ value, label: languageDetails[value].name }))}
      value={track}
    />
  );
}
