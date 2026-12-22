import { readFileSync } from 'node:fs';

import { expect, test } from '@playwright/test';

import { chooseLanguage, openTab } from './nav';

const appVersion = (JSON.parse(readFileSync('app.json', 'utf8')) as { expo: { version: string } })
  .expo.version;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Today has the same layout in every language and no horizontal overflow', async ({ page }) => {
  const overflow = () =>
    page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
  for (const name of ['English', 'German', 'Spanish'] as const) {
    await chooseLanguage(page, name);
    await expect(
      page.getByRole('button', { name: `Learning ${name}. Change language` }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: /^Play scene: / })).toBeVisible();
    await expect(page.getByText('This week', { exact: true })).toBeVisible();
    expect(await overflow()).toBe(false);
  }
  await chooseLanguage(page, 'German');
  await expect(page.getByText('Scene 1 · Part 1 of 5')).toBeVisible();
  await expect(page.getByText('Alex moves in and meets everyone.')).toBeVisible();
});

test('connects the four labelled destinations', async ({ page }) => {
  await chooseLanguage(page, 'English');
  for (const name of ['Today', 'Story', 'Practice', 'You'])
    await expect(page.getByRole('tab', { name, exact: true })).toBeVisible();

  await openTab(page, 'Story');
  await expect(page).toHaveURL(/\/sprint\?track=EN$/);
  await expect(page.getByText('You are here')).toBeVisible();

  await openTab(page, 'Practice');
  await expect(page).toHaveURL(/\/practice\?track=EN$/);
  await expect(page.getByRole('button', { name: /^Talk\. / })).toBeVisible();

  await openTab(page, 'You');
  await expect(page).toHaveURL(/\/progress\?track=EN$/);
  await expect(page.getByRole('button', { name: /^Learning English\./ })).toBeVisible();

  // Old links to Profile land on You.
  await page.goto('/profile');
  await expect(page).toHaveURL(/\/progress$/);
});

test('the live coach fills the screen and both back paths return to Practice', async ({ page }) => {
  await chooseLanguage(page, 'German');
  await openTab(page, 'Practice');
  await page.getByRole('button', { name: /^Talk\. / }).click();
  await expect(page).toHaveURL(/\/conversation\?track=DE/);
  await expect(page.getByRole('button', { name: 'Start live conversation' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/practice\?track=DE$/);

  await page.getByRole('button', { name: /^Talk\. / }).click();
  await page.getByLabel('Go back').click();
  await expect(page).toHaveURL(/\/practice\?track=DE$/);
});

test('opens the live coach and recovers safely when live audio is unavailable', async ({
  page,
}) => {
  await page.goto('/conversation?track=EN');
  await expect(page.getByRole('heading', { name: /English/ })).toBeVisible();
  // Before a call: the line and Start, with the small print behind "About this call".
  await expect(page.getByText('Live captions', { exact: true })).toHaveCount(0);
  await page.getByLabel('About this call').click();
  await expect(page.getByText('Up to five minutes.', { exact: true })).toBeVisible();
  // Back on Android, Escape on the web: the sheet closes either way.
  await page.keyboard.press('Escape');
  await expect(page.getByText('Up to five minutes.', { exact: true })).toHaveCount(0);

  await page.getByLabel('Start live conversation').click();
  await expect(page.getByText('Connection needs attention')).toBeVisible();
  await expect(page.getByText('Try again', { exact: true })).toBeVisible();

  await page.getByRole('tab', { name: 'German' }).click();
  await expect(page.getByRole('heading', { name: 'Everyday German' })).toBeVisible();
});

test('runs the listening warm-up and continues to the detailed lesson', async ({ page }) => {
  await page.goto('/listening?track=EN');
  await page.getByText('Start with a short warm-up', { exact: true }).click();
  await expect(page).toHaveURL(/\/activity\/listen$/);
  await page.getByLabel('Show transcript').click();
  await expect(page.getByText('Let’s meet outside the station at half past three.')).toBeVisible();
  await expect(page.getByLabel('Check answer')).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('radio', { name: 'Outside the station' }).click();
  await page.getByText('Check', { exact: true }).click();
  await expect(page.getByText('Correct. They will meet outside the station.')).toBeVisible();
  await page.getByText('Continue', { exact: true }).click();

  await expect(page).toHaveURL(/\/lesson\/coffee-run$/);
  await page.getByRole('radio', { name: 'An extra espresso shot' }).click();
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await page.getByRole('button', { name: 'More listening', exact: true }).click();
  await expect(page).toHaveURL(/\/listening\?track=EN$/);
});

test('opens the spoken check, honest empty result and real account form', async ({ page }) => {
  await page.goto('/level-check?track=EN');
  await expect(page.getByText('The bus to the city leaves every twenty minutes.')).toBeVisible();
  await page.getByLabel('Start spoken level check').click();
  await expect(page.getByText('Level check').last()).toBeVisible();

  await page.goto('/assessment-result');
  await expect(page.getByText('No result yet')).toBeVisible();
  await expect(page.getByLabel('Start spoken level check')).toBeVisible();

  await page.goto('/progress');
  await page.getByRole('button', { name: /^Sign in,/ }).click();
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.getByRole('button', { name: 'Create an account' }).click();
  await expect(page.getByPlaceholder('First and last name')).toBeVisible();
  await expect(page.getByLabel('At least 8 characters: not met')).toBeVisible();
  await expect(page.getByLabel('Upper- and lowercase letters: not met')).toBeVisible();
  await expect(page.getByLabel('One number: not met')).toBeVisible();
  await expect(page.getByLabel('One symbol, such as ! ? # @: not met')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Terms' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Privacy policy' })).toBeVisible();
  await page.getByPlaceholder('Create a strong password').fill('voka2026');
  await expect(page.getByLabel('At least 8 characters: met')).toBeVisible();
  await expect(page.getByLabel('One number: met')).toBeVisible();
  await expect(page.getByLabel('Upper- and lowercase letters: not met')).toBeVisible();
  await page.getByPlaceholder('Create a strong password').fill('Voka2026!');
  await expect(page.getByLabel('Upper- and lowercase letters: met')).toBeVisible();
  await expect(page.getByLabel('One symbol, such as ! ? # @: met')).toBeVisible();
  await page.getByLabel('Show password').click();
  await expect(page.getByLabel('Hide password')).toBeVisible();
});

test('You leads to the coach’s tone, the version and password recovery', async ({ page }) => {
  await page.goto('/progress');
  await page.getByRole('button', { name: 'Settings' }).click();
  const kind = page.getByRole('radio', { name: /^Kind/ });
  await kind.click();
  await expect(kind).toBeChecked();
  await expect(
    page.getByRole('button', {
      name: new RegExp(`^Check for updates, Version ${appVersion.replaceAll('.', '\\.')}`),
    }),
  ).toBeVisible();

  await page.goto('/auth');
  await page.getByRole('button', { name: 'Forgot password?' }).click();
  await expect(page.getByRole('heading', { name: 'Reset your password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Send reset link' })).toBeVisible();
});

test('sets, displays and removes a goal date', async ({ page }) => {
  await chooseLanguage(page, 'German');
  await openTab(page, 'You');
  await page.getByRole('button', { name: 'Goal date, Not set' }).click();
  await expect(page.getByRole('heading', { name: 'Which level, and by when?' })).toBeVisible();
  await page.getByLabel('Next day').click();
  await page.getByRole('button', { name: 'Save goal' }).click();

  const goal = page.getByRole('button', { name: /^Goal date, (?!Not set)/ });
  await expect(goal).toBeVisible();

  // Today shows the plan towards the date.
  await page.goto('/');
  await expect(page.getByText(/^[ABC]\d by /)).toBeVisible();

  await page.goto('/progress');
  await goal.click();
  await page.getByRole('button', { name: 'Remove goal' }).click();
  await page.goto('/progress');
  await expect(page.getByRole('button', { name: 'Goal date, Not set' })).toBeVisible();
});

test('settings open the privacy policy', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('button', { name: /^Privacy policy/ }).click();
  await expect(page.getByText('What Vokeno processes')).toBeVisible();
});

test('configures a speaking goal and opens a focused German curriculum unit', async ({ page }) => {
  await page.goto('/accent?track=DE');
  await expect(page.getByText(/^Standard German from Germany/)).toBeVisible();
  const goal = page.getByRole('radio', { name: /^Work & study/ });
  await goal.click();
  await expect(goal).toBeChecked();

  await page.goto('/practice?track=DE');
  await page.getByRole('button', { name: 'More practice' }).click();
  await page.getByRole('button', { name: 'Conversations', exact: true }).click();
  await expect(page).toHaveURL(/\/conversations\?track=DE$/);
  await expect(page.getByRole('heading', { name: 'Conversations' })).toBeVisible();
  await page.getByRole('button', { name: /^Am Telefon,/ }).click();
  await expect(page.getByRole('heading', { name: 'Am Telefon' })).toBeVisible();
  await expect(page.getByText('Kommt drauf an.')).toBeVisible();
});

test('uses a safe fallback when a lesson id is unknown', async ({ page }) => {
  await page.goto('/lesson/not-a-real-lesson');
  await expect(page.getByRole('heading', { name: 'Coffee on the go' }).last()).toBeVisible();
  await expect(page.getByText('What extra does the barista offer?')).toBeVisible();
});

test('first run asks for a language, then how much you know', async ({ page }) => {
  await page.goto('/onboarding');
  await page.getByRole('button', { name: 'Choose a language' }).click();
  await expect(page.getByText(/basic English/)).toBeVisible();
  await page.getByRole('radio', { name: /^German\./ }).click();
  await page.getByRole('button', { name: 'Continue with German' }).click();
  await expect(page).toHaveURL(/\/learning-plan$/);
  await expect(page.getByRole('heading', { name: 'How much German do you know?' })).toBeVisible();
  await expect(page.getByText('You start with')).toBeVisible();
});

test('validates writing, records it and gives a clear next action', async ({ page }) => {
  await page.goto('/activity/write?track=EN');
  const box = page.getByRole('textbox', { name: 'Writing response', exact: true });
  await box.fill('jkhajkhjhjhjh');
  await page.getByRole('button', { name: 'Submit my writing' }).click();
  await expect(page.getByText(/^Write at least 12 words/)).toBeVisible();

  await box.fill('Coffee sales rose during the week and Friday was the busiest day overall.');
  await page.getByRole('button', { name: 'Submit my writing' }).click();
  await expect(page.getByText(/^Saved, \d+ words\./)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Get AI feedback' })).toBeVisible();
  await page.goto('/progress?track=EN');
  await expect(page.getByText('1 day in a row')).toBeVisible();
});
