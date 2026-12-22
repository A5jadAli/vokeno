import { useWindowDimensions } from 'react-native';

import { FontSize, LineHeight, TitleCardInset, Tracking, VokaFonts } from './theme';

type TitleCardSize = 'titleCard' | 'creditsTitle';

/**
 * The padding that keeps a title card's accents and tails inside its text view: the font size
 * times the inset in em, times the phone's font scale. Android scales the line height with the
 * font-size setting but not padding, so the padding has to scale itself.
 */
export function titleCardPadding(size: TitleCardSize, fontScale: number) {
  return {
    paddingTop: FontSize[size] * TitleCardInset.top * fontScale,
    paddingBottom: FontSize[size] * TitleCardInset.bottom * fontScale,
  };
}

/** The whole title-card text style (§4), following the font-size setting as it changes. */
export function useTitleCardText(size: TitleCardSize) {
  const { fontScale } = useWindowDimensions();
  return {
    fontFamily: VokaFonts.displayCondensed,
    fontSize: FontSize[size],
    lineHeight: LineHeight[size],
    letterSpacing: Tracking[size],
    textTransform: 'uppercase',
    ...titleCardPadding(size, fontScale),
  } as const;
}
