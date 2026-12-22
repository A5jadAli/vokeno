// Screenshots one Film screen's mock and the app at the same size, for comparing by eye.
//
//   node scripts/design-compare.mjs <S#> <app-route> [--out dir] [--base url]
//
// Saves mock-S#.png, app-S#.png, side-S#.png (mock left, app right) and overlay-S#.png (the app
// at 50% over the mock, so drift of 4 dp or more shows). Both shots are 360 × 732 dp at 2x: the
// mock without its 28 dp status bar, since the web app has none. Images only, no scoring.
// Start the app first: `npm run qa:web:serve` (port 4173), or `npm run qa:web:serve:dev`
// (port 4174, with --base http://127.0.0.1:4174) for development-only routes such as the gallery.
// The spec loads its fonts from Google Fonts, so this needs the network: without them it stops
// rather than save a mock in fallback fonts.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const spec = path.join(root, 'docs/design/foundation-2.0/index.html');
const WIDTH = 360;
const HEIGHT = 760;
const STATUS_BAR = 28;
const SCALE = 2;
const SPEC_FONTS = ['Bricolage Grotesque', 'Plus Jakarta Sans', 'Courier Prime'];

function parseArgs(argv) {
  const options = { out: 'artifacts/redesign/compare', base: 'http://127.0.0.1:4173' };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' || argv[i] === '--base') options[argv[i].slice(2)] = argv[++i];
    else rest.push(argv[i]);
  }
  const [screen, route] = rest;
  if (!/^S\d{1,2}$/.test(screen ?? '') || !route?.startsWith('/') || rest.length !== 2) {
    console.error(
      'Usage: node scripts/design-compare.mjs <S#> <app-route> [--out dir] [--base url]',
    );
    console.error(
      'Example: node scripts/design-compare.mjs S1 "/?track=ES" --out artifacts/redesign/m1',
    );
    process.exit(2);
  }
  return { ...options, screen, route };
}

async function shootMock(browser, screen) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: SCALE,
    reducedMotion: 'reduce',
  });
  await page.goto(pathToFileURL(spec).href, { waitUntil: 'networkidle' });
  const phone = page
    .locator('#screens figure')
    .filter({ has: page.locator('.route', { hasText: new RegExp(`^${screen} ·`) }) })
    .locator('.ph');
  if ((await phone.count()) !== 1) throw new Error(`${screen} is not in the spec's catalogue.`);
  // The phone's rounded corners and ring are device chrome; the app's screenshot is square.
  await phone.evaluate((el) => {
    el.style.borderRadius = '0';
    el.style.boxShadow = 'none';
    for (const video of el.querySelectorAll('video')) {
      video.pause();
      video.currentTime = 0;
    }
  });
  await phone.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  // document.fonts.check() is true for fallback fonts too, so ask for a loaded face of each family.
  const missing = await page.evaluate((families) => {
    const loaded = new Set(
      [...document.fonts]
        .filter((face) => face.status === 'loaded')
        .map((face) => face.family.replace(/["']/g, '')),
    );
    return families.filter((family) => !loaded.has(family));
  }, SPEC_FONTS);
  if (missing.length > 0)
    throw new Error(`Spec fonts did not load (needs the network): ${missing.join(', ')}.`);
  const box = await phone.boundingBox();
  if (Math.round(box.width) !== WIDTH || Math.round(box.height) !== HEIGHT)
    throw new Error(
      `${screen} mock is ${box.width} × ${box.height}, expected ${WIDTH} × ${HEIGHT}.`,
    );
  const shot = await page.screenshot({
    clip: { x: box.x, y: box.y + STATUS_BAR, width: WIDTH, height: HEIGHT - STATUS_BAR },
  });
  await page.close();
  return shot;
}

async function shootApp(browser, base, route) {
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT - STATUS_BAR },
    deviceScaleFactor: SCALE,
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  // Screens other than first run assume first run is done, as on a returning learner's phone.
  if (!route.startsWith('/onboarding'))
    await context.addInitScript(() =>
      window.localStorage.setItem('@voka/onboarding-complete', 'true'),
    );
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  try {
    await page.goto(new URL(route, base).href, { waitUntil: 'networkidle' });
  } catch (error) {
    if (String(error).includes('ERR_CONNECTION_REFUSED'))
      throw new Error(`Nothing is serving ${base}. Start npm run qa:web:serve (or :dev) first.`);
    throw error;
  }
  // A development bundle draws its first text about half a second after networkidle.
  await page.waitForFunction(() => document.body.innerText.trim().length > 0, null, {
    timeout: 15_000,
  });
  await page.evaluate(() => document.fonts.ready);
  // Saved state (first run, progress) is read from storage after the first render, which
  // networkidle does not wait for; half a second lets that render settle.
  await page.waitForTimeout(500);
  for (const error of errors) console.warn(`App page error: ${error}`);
  const shot = await page.screenshot();
  await context.close();
  return shot;
}

/** Lays two same-size images out with Playwright, so no image library is needed. */
async function compose(browser, html) {
  const page = await browser.newPage({ viewport: { width: 100, height: 100 } });
  await page.setContent(html);
  await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
  const shot = await page.locator('#frame').screenshot();
  await page.close();
  return shot;
}

const dataUrl = (png) => `data:image/png;base64,${png.toString('base64')}`;
const w = WIDTH * SCALE;
const h = (HEIGHT - STATUS_BAR) * SCALE;
const framePage = (body) =>
  `<body style="margin:0;background:#fff;font:600 20px system-ui"><div id="frame" style="display:inline-flex;gap:16px;padding:16px">${body}</div></body>`;

const { screen, route, out, base } = parseArgs(process.argv.slice(2));
const browser = await chromium.launch();
try {
  const mock = await shootMock(browser, screen);
  const app = await shootApp(browser, base, route);
  const label = (text, png) =>
    `<figure style="margin:0;display:flex;flex-direction:column;gap:8px"><span>${text}</span><img src="${dataUrl(png)}" width="${w}" height="${h}"></figure>`;
  const side = await compose(
    browser,
    framePage(label(`Mock ${screen}`, mock) + label(`App ${route}`, app)),
  );
  const overlay = await compose(
    browser,
    framePage(
      `<div style="position:relative;width:${w}px;height:${h}px"><img src="${dataUrl(mock)}" style="position:absolute;inset:0"><img src="${dataUrl(app)}" style="position:absolute;inset:0;opacity:0.5"></div>`,
    ),
  );
  const dir = path.resolve(root, out);
  await mkdir(dir, { recursive: true });
  const files = { mock, app, side, overlay };
  for (const [name, png] of Object.entries(files))
    await writeFile(path.join(dir, `${name}-${screen}.png`), png);
  console.log(
    `Saved ${Object.keys(files)
      .map((name) => `${name}-${screen}.png`)
      .join(', ')} in ${path.relative(root, dir)}`,
  );
} catch (error) {
  console.error(error.message ?? error);
  process.exitCode = 1;
} finally {
  await browser.close();
}
