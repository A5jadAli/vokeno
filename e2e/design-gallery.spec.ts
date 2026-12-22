import { expect, test } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

// The design gallery is for development only: the production export must never show it.
test('the design gallery cannot be reached in the production export', async ({ page }) => {
  await page.goto('/design-gallery');
  await expect(page).not.toHaveURL(/design-gallery/);
  await expect(page.getByText('Design gallery')).toHaveCount(0);
});

// Unreachable is not enough: its code must not ship either. The web server exports dist afresh
// for every run (playwright.config.ts), so this reads the build under test.
test('the design gallery code is not in the production export', () => {
  const dist = path.join(__dirname, '..', 'dist');
  const scripts = readdirSync(dist, { recursive: true, encoding: 'utf8' }).filter((file) =>
    file.endsWith('.js'),
  );
  expect(scripts.length).toBeGreaterThan(0);
  const withGallery = scripts.filter((file) =>
    readFileSync(path.join(dist, file), 'utf8').includes('Design gallery'),
  );
  expect(withGallery).toEqual([]);
});
