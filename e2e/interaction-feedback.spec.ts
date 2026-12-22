import { expect, test, type Locator } from '@playwright/test';

import { Palette } from '../src/constants/theme';

const rgb = (hex: string) =>
  `rgb(${[1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)).join(', ')})`;
const rightColour = rgb(Palette.right);
const wrongColour = rgb(Palette.wrong);

test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) =>
    ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
      ? route.continue()
      : route.abort(),
  );
  // Controlled speech events exercise a slow device without sending or playing audio.
  await page.addInitScript(() => {
    const utterances: SpeechSynthesisUtterance[] = [];
    // Native browser setters only accept real SpeechSynthesisVoice objects.
    // Allow our synthetic voices while keeping real start/end event dispatch.
    Object.defineProperty(SpeechSynthesisUtterance.prototype, 'voice', {
      get: () => null,
      set: () => undefined,
    });
    Object.defineProperties(window.speechSynthesis, {
      getVoices: {
        value: () => [
          {
            voiceURI: 'test-de',
            lang: 'de-DE',
            name: 'German',
            localService: true,
            default: false,
          },
          {
            voiceURI: 'test-en',
            lang: 'en-GB',
            name: 'English',
            localService: true,
            default: true,
          },
        ],
      },
      speak: {
        value: (utterance: SpeechSynthesisUtterance) => {
          utterances.push(utterance);
        },
      },
      cancel: { value: () => undefined },
    });
    Object.assign(window, {
      testSpeechEvent: (event: string, index = utterances.length - 1) =>
        utterances[index]?.dispatchEvent(new Event(event)),
      testSpeechCalls: () => utterances.map((item) => ({ text: item.text, rate: item.rate })),
    });
  });
});

declare global {
  interface Window {
    testSpeechEvent: (event: string, index?: number) => void;
    testSpeechCalls: () => { text: string; rate: number }[];
  }
}

async function expectSameBounds(
  target: Locator,
  before: NonNullable<Awaited<ReturnType<Locator['boundingBox']>>>,
) {
  const after = await target.boundingBox();
  expect(after).not.toBeNull();
  for (const key of ['x', 'y', 'width', 'height'] as const)
    expect(Math.abs(after![key] - before[key])).toBeLessThan(1);
}

test('German phrase controls stay still during preparation, playback, cancellation and replay', async ({
  page,
}) => {
  await page.goto('/foundation/greetings');
  const audio = page.getByRole('button', { name: 'Hear: Hallo!', exact: true });
  await audio.scrollIntoViewIfNeeded();
  const before = (await audio.boundingBox())!;
  await audio.click();
  await expect(audio).toHaveAttribute('aria-busy', 'true');
  await expectSameBounds(audio, before);
  await expect.poll(() => page.evaluate(() => window.testSpeechCalls().length)).toBe(1);
  await page.evaluate(() => window.testSpeechEvent('start'));
  await expect(audio).toHaveAttribute('aria-selected', 'true');
  await expect(audio).toHaveAttribute('aria-busy', 'false');
  await expectSameBounds(audio, before);
  await audio.click();
  await expect(audio).toHaveAttribute('aria-selected', 'false');
  await expectSameBounds(audio, before);
  await audio.click();
  await expect(audio).toHaveAttribute('aria-busy', 'true');
  await expect.poll(() => page.evaluate(() => window.testSpeechCalls().length)).toBe(2);
  await audio.click();
  await page.evaluate(() => window.testSpeechEvent('start'));
  await expect(audio).toHaveAttribute('aria-selected', 'false');
  await expectSameBounds(audio, before);
});

test('German meaning checks mark the chosen answer and preserve correct feedback', async ({
  page,
}) => {
  await page.goto('/foundation/greetings');
  await page.getByRole('button', { name: 'Practise these phrases' }).click();
  const wrong = page.getByRole('radio', { name: /^Auf Wiedersehen!/ });
  await wrong.click();
  await expect(wrong).toBeChecked();
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await expect(wrong).toHaveCSS('border-color', wrongColour);
  // The wrong pick stays marked and closed; another answer is one tap away, no "Try again".
  await expect(wrong).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Try again' })).toHaveCount(0);
  const right = page.getByRole('radio', { name: /^Guten Tag!/ });
  await right.click();
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await expect(right).toBeChecked();
  await expect(right).toHaveCSS('border-color', rightColour);
  await expect(right).toBeDisabled();
  await page.getByRole('button', { name: 'Next question' }).click();
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
});

test('a dialogue plays, stops and slows down, and listening does not erase a checked answer', async ({
  page,
}) => {
  await page.goto('/lesson/coffee-run');
  await page.getByRole('button', { name: 'Play the whole scene' }).click();
  await expect.poll(() => page.evaluate(() => window.testSpeechCalls().length)).toBeGreaterThan(0);
  await page.evaluate(() => window.testSpeechEvent('start', 0));
  await page.getByRole('button', { name: 'Stop the scene' }).click();
  await page.getByRole('switch', { name: /slow/i }).click();
  const before = await page.evaluate(() => window.testSpeechCalls().length);
  await page.getByRole('button', { name: 'Play the whole scene' }).click();
  await expect
    .poll(() => page.evaluate(() => window.testSpeechCalls().length))
    .toBeGreaterThan(before);
  expect(await page.evaluate(() => window.testSpeechCalls().at(-1)!.rate)).toBeLessThan(0.75);
  await page.getByRole('button', { name: 'Stop the scene' }).click();
  const correct = page.getByRole('radio', { name: 'An extra espresso shot' });
  await correct.click();
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await expect(correct).toHaveCSS('border-color', rightColour);
  await page.getByRole('button', { name: 'Play the whole scene' }).click();
  await expect(page.getByRole('button', { name: 'More listening', exact: true })).toBeVisible();
  await expect(correct).toBeChecked();
});

test('the noun drill asks for der, die or das, corrects a miss and brings it back', async ({
  page,
}) => {
  await page.goto('/vocabulary');
  await expect(page.getByText('1/10', { exact: true })).toBeVisible();
  let misses = 0;
  for (let card = 0; card < 40; card++) {
    if (await page.getByText('Round finished').isVisible()) break;
    // Always der: right for some nouns; the others come back until they are known.
    const miss = page.getByText(/^It is (die|das) /);
    await page.getByRole('radio', { name: misses < 3 ? 'der' : 'die', exact: true }).click();
    if (await miss.isVisible()) misses += 1;
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    if (misses >= 3) break;
  }
  expect(misses).toBeGreaterThan(0);
  await expect(page.getByText(/^\d+\/1[1-9]$/)).toBeVisible();
});
