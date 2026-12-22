import { expect, test, type Page } from '@playwright/test';

const nobody = {
  config: { enabled: true, salesEnabled: true, environment: 'PRODUCTION', products: [] },
  owned: false,
  secondsLeft: 0,
  freeCallUsed: false,
};
const owner = { ...nobody, owned: true, secondsLeft: 2520 };
// The locks exist only in a build with the Pass switched on: npm run test:e2e:pass
const passOn = process.env.EXPO_PUBLIC_VOKA_PASS === '1';

async function signedIn(page: Page, status: () => unknown) {
  const expires = Math.floor(Date.now() / 1000) + 3600;
  const user = {
    id: '33333333-3333-4333-8333-333333333333',
    email: 'learner@example.test',
    aud: 'authenticated',
    role: 'authenticated',
    is_anonymous: false,
    created_at: new Date().toISOString(),
    app_metadata: {},
    user_metadata: { display_name: 'Test Learner' },
  };
  const token = [
    Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url'),
    Buffer.from(JSON.stringify({ sub: user.id, exp: expires, aud: 'authenticated' })).toString(
      'base64url',
    ),
    'synthetic-signature',
  ].join('.');
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (['localhost', '127.0.0.1'].includes(url.hostname)) return route.continue();
    if (url.pathname === '/auth/v1/token')
      return route.fulfill({
        json: {
          access_token: token,
          refresh_token: 'synthetic-refresh',
          expires_at: expires,
          expires_in: 3600,
          token_type: 'bearer',
          user,
        },
      });
    if (url.pathname === '/auth/v1/user') return route.fulfill({ json: user });
    if (url.pathname === '/rest/v1/user_learning_state') return route.fulfill({ json: null });
    if (url.pathname.endsWith('/subscription-status')) {
      const body = status();
      return route.fulfill({
        status: body ? 200 : 503,
        json: body ? { pass: body } : { error: 'Could not confirm your purchase. Try again.' },
      });
    }
    return route.abort();
  });
  await page.goto('/auth');
  await page.getByPlaceholder('you@example.com').fill(user.email);
  await page.getByPlaceholder('Your password').fill('synthetic test password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page).toHaveURL(/\/progress$/);
  await page.goto('/pass');
}

test('the website version points to the store instead of a dead button', async ({ page }) => {
  await signedIn(page, () => nobody);
  await expect(page.getByText(/This version of Vokeno cannot sell the Pass/)).toBeVisible();
  await expect(page.getByRole('button', { name: /Get the Pass|Not available/ })).toHaveCount(0);
  await expect(page.getByText(/[Uu]nlimited|US\$/)).toHaveCount(0);
  await page.getByRole('button', { name: 'Terms', exact: true }).click();
  await expect(page.getByText('The German A1 Pass', { exact: true })).toBeVisible();
});

test('an owner sees the call minutes left', async ({ page }, testInfo) => {
  await signedIn(page, () => owner);
  await expect(page.getByText('The whole film is yours.')).toBeVisible();
  await expect(page.getByText(/42 call minutes left/)).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('pass-owner.png'), fullPage: true });
});

test('a failed check can be tried again', async ({ page }) => {
  let healthy = false;
  await signedIn(page, () => (healthy ? owner : null));
  await expect(page.getByText('Could not confirm your purchase. Try again.')).toBeVisible();
  healthy = true;
  await page.getByRole('button', { name: 'Check again' }).click();
  await expect(page.getByText('The whole film is yours.')).toBeVisible();
});

test.describe('with the Pass switched on', () => {
  test.skip(!passOn, 'needs a build with EXPO_PUBLIC_VOKA_PASS=1');

  test('Part 1 is open to everyone, and the rest leads to the Pass', async ({ page }, testInfo) => {
    await page.route('**/*', (route) =>
      ['localhost', '127.0.0.1'].includes(new URL(route.request().url()).hostname)
        ? route.continue()
        : route.abort(),
    );
    await page.goto('/foundation/de-a1-u5-order');
    await expect(page).toHaveURL(/de-a1-u5-order$/);
    for (const closed of [
      '/foundation/de-a1-u6-shopping',
      '/foundation/de-a1-cp5-listening-reading',
      '/story/de-a1-story-6',
      '/activity/write?track=DE',
    ]) {
      await page.goto(closed);
      await expect(page, closed).toHaveURL(/\/pass$/);
    }
    await page.screenshot({ path: testInfo.outputPath('pass-guest.png'), fullPage: true });
    await page.goto('/story/de-a1-story-5');
    await expect(page).toHaveURL(/de-a1-story-5$/);
    await page.goto('/sprint');
    await page.getByRole('button', { name: 'Show all of A1' }).click();
    const locked = page.getByRole('button', { name: /Opens with the Pass/ });
    await expect(locked).toHaveCount(26);
    await page.screenshot({ path: testInfo.outputPath('pass-story.png'), fullPage: true });
    await locked.first().click();
    await expect(page).toHaveURL(/\/pass$/);
  });

  test('an owner meets no lock, also after a restart without a connection', async ({ page }) => {
    let online = true;
    await signedIn(page, () => (online ? owner : null));
    await expect(page.getByText('The whole film is yours.')).toBeVisible();
    online = false;
    await page.goto('/foundation/de-a1-u6-shopping');
    await expect(page).toHaveURL(/de-a1-u6-shopping$/);
    await page.goto('/story/de-a1-story-6');
    await expect(page).toHaveURL(/de-a1-story-6$/);
    await page.goto('/sprint?track=DE');
    await page.getByRole('button', { name: 'Show all of A1' }).click();
    await expect(page.getByRole('button', { name: /Opens with the Pass/ })).toHaveCount(0);
  });
});
