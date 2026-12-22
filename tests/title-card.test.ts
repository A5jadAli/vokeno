import { describe, expect, it } from '@jest/globals';

import { FontSize, TitleCardInset } from '@/constants/theme';
import { titleCardPadding } from '@/constants/title-card';

// Title cards pad their text so accents and tails are not cut on Android; the padding follows the
// phone's font-size setting, because Android scales the line height with it but not padding.

describe('title-card padding', () => {
  it.each<['titleCard' | 'creditsTitle', number]>([
    ['titleCard', 1],
    ['titleCard', 1.3],
    ['titleCard', 2],
    ['creditsTitle', 1],
    ['creditsTitle', 1.3],
    ['creditsTitle', 2],
  ])('%s at font scale %s is size × em × scale', (size, fontScale) => {
    const padding = titleCardPadding(size, fontScale);
    expect(padding.paddingTop).toBeCloseTo(FontSize[size] * 0.07 * fontScale, 6);
    expect(padding.paddingBottom).toBeCloseTo(FontSize[size] * 0.01 * fontScale, 6);
  });

  it('uses the decided insets: 0.07em above, 0.01em below', () => {
    expect(TitleCardInset).toEqual({ top: 0.07, bottom: 0.01 });
  });
});
