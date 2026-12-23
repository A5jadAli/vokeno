import { expect, test } from '@playwright/test';
import { listeningScenarios } from '../src/features/listening/scenarios';
import { chooseLanguage, openTab } from './nav';

test('German stays selected across every tab and a reload', async ({ page }) => {
  await page.goto('/');
  await chooseLanguage(page, 'German');
  await openTab(page, 'Practice');
  await expect(page).toHaveURL(/\/practice\?track=DE$/);
  await expect(page.getByRole('heading', { name: 'Practice' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Talk\. / })).toBeVisible();
  await openTab(page, 'Story');
  await expect(page).toHaveURL(/\/sprint\?track=DE$/);
  await expect(page.getByRole('button', { name: /^Scene 1 · Hallo!/ })).toBeVisible();
  await openTab(page, 'Today');
  await page.reload();
  await expect(page.getByRole('button', { name: /^Learning German\./ })).toBeVisible();
  await openTab(page, 'You');
  await expect(page.getByRole('button', { name: /^Learning German\./ })).toBeVisible();
  await openTab(page, 'Today');
  await page.getByRole('button', { name: /^Play scene: Hallo, Tschüss/ }).click();
  await expect(page).toHaveURL(/\/foundation\/de-a1-u1-hallo$/);
});

test('Spanish shows a first step, persists across reload, and has its own placement check', async ({
  page,
}) => {
  await page.goto('/');
  await chooseLanguage(page, 'Spanish');
  await page.reload();
  await expect(page.getByRole('button', { name: /^Learning Spanish\./ })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Play scene: / })).toBeVisible();
  await page.goto('/placement?track=ES');
  await expect(page).toHaveURL(/\/placement\?track=ES$/);
  await expect(page.getByRole('heading', { name: 'Where should I start?' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Spanish' })).toHaveAttribute('aria-selected', 'true');
});

test('a first practice starts the streak without claiming today’s lesson is done', async ({
  page,
}) => {
  await page.goto('/');
  await chooseLanguage(page, 'Spanish');
  await expect(page.getByRole('button', { name: /in a row/ })).toHaveCount(0);

  const dialogue = listeningScenarios.find((scenario) => scenario.id === 'es-first-meeting')!;
  await page.goto(`/lesson/${dialogue.id}`);
  await page
    .getByRole('radio', { name: dialogue.question.options[dialogue.question.correctIndex] })
    .click();
  await page.getByRole('button', { name: 'Check', exact: true }).click();

  await page.goto('/');
  await expect(page.getByRole('button', { name: /^1 day in a row/ })).toBeVisible();
  // Listening is not today's lesson: the lesson is still the next thing to do.
  await expect(page.getByRole('button', { name: /^Play scene: / })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: /^1 day in a row/ })).toBeVisible();
  await expect(page.getByLabel(/: practised$/)).toHaveCount(1);
});

test('all authored listening lessons are discoverable and open in the correct language', async ({
  page,
}) => {
  // A long walk through many screens.
  test.setTimeout(60_000);
  for (const track of ['EN', 'DE', 'ES'] as const) {
    await page.goto(`/practice?track=${track}`);
    await page.getByRole('button', { name: 'More practice' }).click();
    await page.getByRole('button', { name: 'Listening', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/listening\\?track=${track}$`));
    for (const scenario of listeningScenarios.filter((entry) => entry.track === track)) {
      await page
        .getByRole('button', { name: new RegExp(`^${scenario.title.replace(/[.?]/g, '\\$&')}, `) })
        .click();
      await expect(page.getByText(scenario.question.prompt, { exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'Close', exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/listening\\?track=${track}$`));
    }
  }
});

test('Japanese, which has no level check, never sends a learner to an empty one', async ({
  page,
}) => {
  await page.goto('/learning-plan?track=JA');
  await expect(page.getByText('Scene 1: Hajimemashite')).toBeVisible();
  await expect(page.getByRole('button', { name: /5-minute check/ })).toHaveCount(0);
  await page.goto('/placement?track=JA');
  await expect(page.getByText('Scene 1: Hajimemashite')).toBeVisible();
});
