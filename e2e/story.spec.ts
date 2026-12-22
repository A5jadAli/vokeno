import { expect, test } from '@playwright/test';

import { chooseLanguage, openTab } from './nav';

test('a German learner plays an episode by speaking, with one small fix and an ending', async ({
  page,
}) => {
  await page.goto('/');
  await chooseLanguage(page, 'German');
  await openTab(page, 'Practice');
  await page.getByRole('button', { name: 'More practice' }).click();
  await page.getByRole('button', { name: 'All story episodes' }).click();
  await page.getByRole('button', { name: /^Episode 5\. Zwei Kaffee, bitte/ }).click();
  await page.getByRole('button', { name: 'Start', exact: true }).click();

  // Listening comes first; the words are one tap away.
  await expect(page.getByText('Hallo ihr zwei! Was darf es sein?')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show the words' }).click();
  await expect(page.getByText('Hallo ihr zwei! Was darf es sein?')).toBeVisible();

  const say = async (line: string) => {
    await page.getByRole('button', { name: 'I said it aloud' }).click();
    await page.getByRole('button', { name: line, exact: true }).click();
  };
  const goOn = () => page.getByRole('button', { name: 'Continue', exact: true }).click();
  await say('Ich hätte gern ein Kaffee.');
  await expect(page.getByText('One small fix')).toBeVisible();
  await page.getByRole('button', { name: 'I said it again' }).click();
  await goOn();
  for (const line of [
    'Ja, bitte.',
    'Ich nehme ein Stück Kuchen.',
    'Entschuldigung, das ist nicht richtig.',
    'Zusammen, bitte.',
  ]) {
    await say(line);
    await goOn();
  }
  await expect(page.getByRole('heading', { name: 'Stimmt so!' })).toBeVisible();
  await expect(page.getByText('You said 5 lines aloud')).toBeVisible();
  await expect(page.getByText('Ich hätte gern einen Kaffee, bitte.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play again, choose differently' })).toBeVisible();
});

test('other languages show no story they do not have', async ({ page }) => {
  await page.goto('/');
  await chooseLanguage(page, 'Spanish');
  await openTab(page, 'Practice');
  await expect(page.getByRole('button', { name: /^Talk\. / })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Story\. / })).toHaveCount(0);
});
