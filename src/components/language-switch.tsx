import { Segmented } from '@/components/film';
import { languageDetails, type LanguageTrack } from '@/features/language/config';
import { openLanguages } from '@/features/launch/open';

/**
 * The language of one screen, where it can differ. With one language to offer there is no choice.
 * `offers` leaves out the languages this screen has nothing for.
 */
export function LanguageSwitch({
  track,
  onChange,
  offers = () => true,
}: {
  track: LanguageTrack;
  onChange: (track: LanguageTrack) => void;
  offers?: (track: LanguageTrack) => boolean;
}) {
  const languages = openLanguages.filter(offers);
  if (languages.length < 2) return null;
  return (
    <Segmented
      onChange={onChange}
      options={languages.map((value) => ({ value, label: languageDetails[value].name }))}
      value={track}
    />
  );
}
