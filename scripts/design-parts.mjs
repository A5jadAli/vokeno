// Measures each Film part (§5) in the gallery against the same part in a spec mock, from the
// computed styles in Chromium: size, padding, radius, border or inset ring, face, and text colour,
// size, line height and weight. Prints both values with ✓ or ✗ and saves each pair as crops.
//
//   node scripts/design-parts.mjs [--base url] [--out dir]
//
// Start the development export first: `npm run qa:web:serve:dev` (port 4174, the default base).
// Pass: sizes within 0.5 px, colours exact. The notice and the status chip have no mock; they are
// checked against the §5 numbers. The spec loads its fonts from Google Fonts, so this needs the
// network. Images and a JSON report go to --out (default artifacts/redesign/parts).
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const spec = path.join(root, 'docs/design/foundation-2.0/index.html');
const args = process.argv.slice(2);
const option = (name, fallback) =>
  args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback;
const base = option('base', 'http://127.0.0.1:4174');
const out = path.resolve(root, option('out', 'artifacts/redesign/parts'));

const BOX = ['height', 'padding', 'radius', 'ring', 'face'];
const FIXED = ['width', ...BOX];
const TEXT = ['color', 'fontSize', 'lineHeight', 'fontWeight'];
// The app's text is the first Text inside a part that the screen reader hears; React Native Web
// renders Text as dir="auto", and icons (font glyphs) are aria-hidden.
const appText = (id) => `[data-testid="${id}"] [dir="auto"]:not([aria-hidden="true"])`;
const id = (testID, inner = '') => `[data-testid="${testID}"]${inner}`;

/**
 * Each check: a mock element (screen and selector, or §5 numbers) and the gallery element, and the
 * properties to compare. `focus` focuses the app element first.
 */
const CHECKS = [
  ['Primary', 'S10', '.btn', id('part-primary'), BOX],
  ['Primary text', 'S10', '.btn', appText('part-primary'), TEXT],
  ['Primary disabled', 'S12', '.btn.off', id('part-primary-disabled'), BOX],
  ['Primary disabled text', 'S12', '.btn.off', appText('part-primary-disabled'), TEXT],
  [
    'Primary icon',
    'S1',
    '.btn .ic',
    id('part-primary-icon', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  ['Secondary', 'S3', '.btn.sec', id('part-secondary'), BOX],
  ['Secondary text', 'S3', '.btn.sec', appText('part-secondary'), TEXT],
  ['Text button', 'S18', '.tbtn', id('part-text'), ['height', 'face']],
  ['Text button text', 'S18', '.tbtn', appText('part-text'), TEXT],
  ['Round', 'S23', '.round', id('part-round'), FIXED],
  [
    'Round icon',
    'S23',
    '.round .ic',
    id('part-round', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  ['Round paper', 'S14', '.round.p', id('part-round-paper'), FIXED],
  ['Round 56 paper', 'S23', '.round.p.l', id('part-round-large'), FIXED],
  [
    'Round 56 icon',
    'S23',
    '.round.p.l .ic',
    id('part-round-large', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  ['Level pill', 'S4', '.lvl', id('part-level'), ['height', 'padding', 'radius', 'face']],
  ['Level pill text', 'S4', '.lvl', appText('part-level'), TEXT],
  ['Row', 'S2', '.row', id('part-row'), BOX],
  ['Row thumb', 'S2', '.row .thumb', id('part-row', ' > div:nth-child(2)'), FIXED],
  ['Row title', 'S8', '.row .tx b', appText('part-row'), TEXT],
  [
    'Row meta',
    'S8',
    '.row .tx span',
    id('part-row', ' [dir="auto"]:not([aria-hidden="true"]) ~ [dir="auto"]'),
    TEXT,
  ],
  [
    'Wide thumb',
    'S4',
    '.thumb.wide',
    id('part-row-wide', ' > div:nth-child(2)'),
    ['width', 'height', 'radius'],
  ],
  ['Group', 'S38', '.group', id('part-group'), ['radius', 'face']],
  ['Group row', 'S5', '.group > div', id('part-group-row'), ['height', 'padding']],
  ['Group hairline', 'S5', '.group > div', id('part-group', ' > div:first-child'), ['hairline']],
  ['Option', 'S10', '.opt:not(.sel)', id('part-option'), BOX],
  ['Option text', 'S10', '.opt:not(.sel) span', appText('part-option'), TEXT],
  ['Option radio', 'S10', '.opt:not(.sel) .r', id('part-option', ' > div:last-child'), FIXED],
  ['Option selected', 'S10', '.opt.sel', id('part-option-selected'), BOX],
  [
    'Option selected radio',
    'S10',
    '.opt.sel .r',
    id('part-option-selected', ' > div:last-child'),
    FIXED,
  ],
  ['Option right', 'S11', '.opt.ok', id('part-option-right'), BOX],
  [
    'Option right mark',
    'S11',
    '.opt.ok .mk',
    id('part-option-right', ' > div:last-child'),
    ['iconSize', 'color'],
  ],
  ['Option wrong', 'S12', '.opt.no', id('part-option-wrong'), BOX],
  [
    'Option wrong mark',
    'S12',
    '.opt.no .mk',
    id('part-option-wrong', ' > div:last-child'),
    ['iconSize', 'color'],
  ],
  ['Tile', 'S13', '.chip:not(.used)', id('part-tile'), BOX],
  ['Tile text', 'S13', '.chip:not(.used)', appText('part-tile'), TEXT],
  ['Tile used', 'S13', '.chip.used', id('part-tile-used'), BOX],
  ['Field', 'S35', '.field', id('part-field'), BOX],
  ['Field focused', 'S14', '.field.on', id('part-field'), ['ring'], { focus: true }],
  ['Segmented', 'S23', '.seg', id('part-seg'), ['padding', 'radius', 'face']],
  ['Segment chosen', 'S23', '.seg .on', id('part-seg-one'), ['height', 'radius', 'face']],
  ['Segment chosen text', 'S23', '.seg .on', appText('part-seg-one'), TEXT],
  ['Segment', 'S23', '.seg span:not(.on)', id('part-seg-two'), ['height', 'face']],
  ['Segment text', 'S23', '.seg span:not(.on)', appText('part-seg-two'), TEXT],
  ['Switch on', 'S38', '.sw-on', id('part-switch-on', ' > div'), FIXED],
  ['Switch on knob', 'S38', '.sw-on::after', id('part-switch-on', ' > div > div'), ['knob']],
  ['Switch off', 'S38', '.sw-off', id('part-switch-off', ' > div'), FIXED],
  ['Switch off knob', 'S38', '.sw-off::after', id('part-switch-off', ' > div > div'), ['knob']],
  ['Scrubber', 'S10', '.scrub', id('part-scrubber'), ['height', 'radius', 'face']],
  ['Scrubber fill', 'S10', '.scrub i', id('part-scrubber', ' > div'), ['radius', 'face']],
  // The track's width differs (the mock's is beside a close button), so the knob is placed by
  // its top and end only.
  ['Scrubber knob', 'S10', '.scrub i::after', id('part-scrubber', ' > div > div'), ['knobEnd']],
  ['Week lit', 'S2', '.week .lit i', id('part-week-done'), FIXED],
  [
    'Week lit flame',
    'S2',
    '.week .lit i .ic',
    id('part-week-done', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  [
    'Week today',
    'S2',
    '.week .now i',
    id('part-week-today'),
    ['width', 'height', 'face', 'outerRing'],
  ],
  ['Week coming up', 'S2', '.week div:not(.lit):not(.now) i', id('part-week-future'), FIXED],
  // A rest day and a missed day are in no mock; §5 (2.0.7) gives their looks.
  [
    'Week rest',
    '§5',
    { width: '32', height: '32', radius: 'pill', ring: 'none', face: 'rgb(42,40,38)' },
    id('part-week-rest'),
    ['width', 'height', 'radius', 'ring', 'face'],
  ],
  [
    'Week rest moon',
    '§5',
    { iconSize: '16', color: 'rgb(184,179,170)' },
    id('part-week-rest', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  [
    'Week missed',
    '§5',
    { width: '32', height: '32', radius: 'pill', ring: '1 rgb(58,55,51)', face: 'none' },
    id('part-week-missed'),
    ['width', 'height', 'radius', 'ring', 'face'],
  ],
  [
    'Week missed initial',
    '§5',
    { color: 'rgb(154,149,142)', fontSize: '12' },
    id('part-week-missed', ' [dir="auto"]'),
    ['color', 'fontSize'],
  ],
  [
    'Week label',
    'S2',
    '.week div:not(.lit):not(.now)',
    id('part-week-future', ' + [dir="auto"]'),
    ['color', 'fontSize'],
  ],
  [
    'Notice',
    '§5',
    { height: '44', padding: '12 12 12 12', radius: '12', ring: 'none', face: 'rgb(30,29,27)' },
    id('part-notice'),
    BOX,
  ],
  [
    'Notice text',
    '§5',
    { color: 'rgb(250,248,242)', fontSize: '14', lineHeight: '20', fontWeight: '400' },
    appText('part-notice'),
    TEXT,
  ],
  [
    'Status chip',
    '§5',
    { height: '24', radius: '6', face: 'rgb(42,40,38)' },
    id('part-status'),
    ['height', 'radius', 'face'],
  ],
  [
    'Status chip text',
    '§5',
    { color: 'rgb(184,179,170)', fontSize: '12', fontWeight: '700' },
    appText('part-status'),
    ['color', 'fontSize', 'fontWeight'],
  ],
  // M4: the sheet (S42) and the result sheet (S11), the Almost sheet (§3, §5) and the wrong note (S12).
  ['Sheet', 'S42', '.sheet', id('part-sheet'), ['padding', 'radius', 'face', 'gap']],
  [
    'Sheet handle',
    'S42',
    '.sheet .handle',
    id('part-sheet', ' > div:first-child'),
    [...FIXED, 'offsetTop'],
  ],
  // §5 says black 60%; the mock's CSS draws #000 at 60%. See the handoff's question.
  ['Scrim', '§5', { face: 'rgba(11,10,10,0.6)' }, id('part-scrim'), ['face']],
  ['Result sheet', 'S11', '.sheet', id('part-result-right'), ['padding', 'radius', 'face', 'gap']],
  [
    'Result verdict row',
    'S11',
    '.verdict',
    id('part-result-right', ' > div:first-child > div:first-child'),
    ['gap'],
  ],
  [
    'Result badge',
    'S11',
    '.badge.ok',
    id('part-result-right', ' > div:first-child > div:first-child > div:first-child'),
    FIXED,
  ],
  [
    'Result badge mark',
    'S11',
    '.badge.ok .ic',
    id('part-result-right', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  ['Result verdict', 'S11', '.verdict .h18', id('part-result-right', ' [role="heading"]'), TEXT],
  [
    'Result reason',
    'S11',
    '.sheet p.b16',
    id('part-result-right', ' > div:first-child > [dir="auto"]'),
    TEXT,
  ],
  [
    'Result button',
    'S11',
    '.sheet .btn',
    id('part-result-right', ' > div:nth-child(2)'),
    ['spaceAbove'],
  ],
  [
    'Almost badge',
    '§5',
    { width: '28', height: '28', radius: 'pill', face: 'rgb(134,129,123)' },
    id('part-result-near', ' > div:first-child > div:first-child > div:first-child'),
    ['width', 'height', 'radius', 'face'],
  ],
  [
    'Almost mark',
    '§5',
    { iconSize: '16', color: 'rgb(11,10,10)' },
    id('part-result-near', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
  [
    'Almost verdict',
    '§5',
    { color: 'rgb(250,248,242)', fontSize: '18', lineHeight: '24', fontWeight: '700' },
    id('part-result-near', ' [role="heading"]'),
    TEXT,
  ],
  [
    'Almost sheet',
    '§5',
    { face: 'rgb(30,29,27)', ring: 'none' },
    id('part-result-near'),
    ['face', 'ring'],
  ],
  ['Wrong note', 'S12', 'p.l14', id('part-wrong-note'), ['gap']],
  ['Wrong note text', 'S12', 'p.l14', appText('part-wrong-note'), TEXT],
  [
    'Wrong note mark',
    'S12',
    'p.l14 .ic',
    id('part-wrong-note', ' [aria-hidden="true"]'),
    ['iconSize', 'color'],
  ],
];

/** Reads the properties of an element (or its ::after) as normalised strings. Runs in the page. */
function measure([selector, props, pseudo]) {
  const el = document.querySelector(selector);
  if (!el) return { missing: selector };
  const s = getComputedStyle(el, pseudo || null);
  const rect = el.getBoundingClientRect();
  const px = (v) => String(Math.round(parseFloat(v) * 100) / 100);
  const colour = (c) => {
    if (!c || c === 'none') return 'none';
    const probe = document.createElement('canvas').getContext('2d');
    // color(srgb …) from color-mix and rgb()/rgba() all come back as rgba() via a canvas.
    const m = c.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
    if (m) {
      const [r, g, b] = [m[1], m[2], m[3]].map((v) => Math.round(parseFloat(v) * 255));
      const a = m[4] === undefined ? 1 : Math.round(parseFloat(m[4]) * 100) / 100;
      return a === 1 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a})`;
    }
    probe.fillStyle = c;
    const v = probe.fillStyle;
    if (v.startsWith('#')) {
      const n = parseInt(v.slice(1), 16);
      return `rgb(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255})`;
    }
    const p = v.match(/[\d.]+/g).map(Number);
    return p[3] === undefined || p[3] === 1
      ? `rgb(${p[0]},${p[1]},${p[2]})`
      : `rgba(${p[0]},${p[1]},${p[2]},${Math.round(p[3] * 100) / 100})`;
  };
  // Chromium reports a border's width rounded down to whole CSS pixels (1.5 → 1), but a
  // box-shadow's spread exactly. The mock draws some rings as inset shadows and the app as
  // borders, so both are rounded down the same way before they are compared.
  const width = (v) => String(Math.floor(parseFloat(v)));
  const insetRing = () => {
    const m = (s.boxShadow || '').match(
      /(rgba?\([^)]*\)|color\([^)]*\)) 0px 0px 0px ([\d.]+)px inset/,
    );
    if (m) return `${width(m[2])} ${colour(m[1])}`;
    if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none')
      return `${width(s.borderTopWidth)} ${colour(s.borderTopColor)}`;
    return 'none';
  };
  const values = {};
  for (const prop of props) {
    if (prop === 'width') values.width = px(pseudo ? s.width : rect.width);
    if (prop === 'height') values.height = px(pseudo ? s.height : rect.height);
    if (prop === 'padding')
      values.padding = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft]
        .map(px)
        .join(' ');
    if (prop === 'radius') {
      const r = parseFloat(s.borderTopLeftRadius);
      // A pill is any radius of at least half the height.
      values.radius = r >= rect.height / 2 - 0.5 && r > 0 ? 'pill' : px(r);
    }
    if (prop === 'ring') values.ring = insetRing();
    if (prop === 'face')
      values.face = colour(s.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'none' : s.backgroundColor);
    if (prop === 'color') values.color = colour(s.color);
    if (prop === 'fontSize') values.fontSize = px(s.fontSize);
    if (prop === 'lineHeight')
      values.lineHeight = s.lineHeight === 'normal' ? 'normal' : px(s.lineHeight);
    // React Native Web names the weight in the family (PlusJakartaSans_700Bold), not font-weight.
    if (prop === 'fontWeight')
      values.fontWeight = s.fontFamily.match(/_(\d{3})/)?.[1] ?? s.fontWeight;
    // An icon is an svg in the mock and a font glyph in the app: compare its drawn size.
    if (prop === 'iconSize')
      values.iconSize = el.tagName === 'svg' ? px(rect.width) : px(s.fontSize);
    if (prop === 'hairline')
      values.hairline = `${width(s.borderBottomWidth)} ${colour(s.borderBottomColor)}`;
    if (prop === 'knob' || prop === 'knobEnd') {
      values.knob = `${px(s.width)}×${px(s.height)} ${colour(s.backgroundColor)}`;
      // Offsets from the track's outer edge. The mock's ::after is placed from its track's
      // padding box, and its rings are shadows, so its offsets are already from the outer edge;
      // the app's knob is a view, so its offsets come from the two boxes.
      let at;
      if (pseudo)
        at = { top: parseFloat(s.top), right: parseFloat(s.right), left: parseFloat(s.left) };
      else {
        const track = el.parentElement.getBoundingClientRect();
        at = {
          top: rect.top - track.top,
          right: track.right - rect.right,
          left: rect.left - track.left,
        };
      }
      const sides = prop === 'knobEnd' ? ['top', 'right'] : ['top', 'right', 'left'];
      values.knobAt = sides.map((k) => `${k} ${px(at[k])}`).join(', ');
    }
    if (prop === 'gap') values.gap = px(s.rowGap === 'normal' ? s.gap : s.rowGap);
    // Space between this element and the one before it, such as the result sheet's button.
    if (prop === 'spaceAbove')
      values.spaceAbove = px(rect.top - el.previousElementSibling.getBoundingClientRect().bottom);
    // Distance from its parent's top edge, such as the sheet's handle in the padding.
    if (prop === 'offsetTop')
      values.offsetTop = px(rect.top - el.parentElement.getBoundingClientRect().top);
    if (prop === 'outerRing') {
      // The mock: an outset box-shadow; the app: an absolute ring view inside the circle.
      const m = (s.boxShadow || '').match(/(rgba?\([^)]*\)) 0px 0px 0px ([\d.]+)px$/);
      if (m)
        values.outerRing = `${px(rect.width + 2 * parseFloat(m[2]))} ${px(m[2])} ${colour(m[1])}`;
      else {
        const ring = el.querySelector(':scope > div');
        if (ring) {
          const rs = getComputedStyle(ring);
          values.outerRing = `${px(ring.getBoundingClientRect().width)} ${px(rs.borderTopWidth)} ${colour(rs.borderTopColor)}`;
        } else values.outerRing = 'none';
      }
    }
  }
  return values;
}

/** Equal within the tolerances: colours exact, sizes within 0.5 px. */
function equal(prop, mockValue, appValue) {
  if (mockValue === appValue) return true;
  const numbers = (v) =>
    String(v)
      .match(/-?[\d.]+/g)
      ?.map(Number) ?? [];
  const words = (v) => String(v).replace(/-?[\d.]+/g, '#');
  if (words(mockValue) !== words(appValue)) return false;
  // Colours are rounded to 8 bits and alpha to 0.01 already, so they must match exactly.
  if (/rgb/.test(String(mockValue))) return false;
  return numbers(mockValue).every((n, i) => Math.abs(n - numbers(appValue)[i]) <= 0.5);
}

const browser = await chromium.launch();
const results = [];
try {
  const mock = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
  });
  await mock.goto(pathToFileURL(spec).href, { waitUntil: 'networkidle' });
  await mock.evaluate(() => document.fonts.ready);
  const app = await browser.newPage({
    viewport: { width: 360, height: 760 },
    deviceScaleFactor: 2,
  });
  try {
    await app.goto(new URL('/design-gallery', base).href, { waitUntil: 'networkidle' });
  } catch (error) {
    if (String(error).includes('ERR_CONNECTION_REFUSED'))
      throw new Error(`Nothing is serving ${base}. Start npm run qa:web:serve:dev first.`);
    throw error;
  }
  await app.waitForFunction(() => document.body.innerText.includes('Parts'), null, {
    timeout: 30_000,
  });
  await app.evaluate(() => document.fonts.ready);
  await mkdir(out, { recursive: true });

  for (const [name, screen, mockSelector, appSelector, props, flags = {}] of CHECKS) {
    let mockValues;
    let mockShot = null;
    if (screen === '§5') mockValues = mockSelector;
    else {
      const [selector, pseudo] = mockSelector.split('::');
      const handle = await mock.evaluateHandle(
        ([scr, sel]) => {
          const fig = [...document.querySelectorAll('#screens figure')].find((f) =>
            f.querySelector('.route')?.textContent.startsWith(`${scr} ·`),
          );
          const el = fig?.querySelector(sel);
          if (el) el.setAttribute('data-part-probe', '');
          return el;
        },
        [screen, selector],
      );
      if (!(await handle.evaluate((el) => !!el)))
        throw new Error(`${name}: ${selector} is not in ${screen}.`);
      mockValues = await mock.evaluate(measure, [
        '[data-part-probe]',
        props,
        pseudo ? `::${pseudo}` : null,
      ]);
      const box = await handle.asElement().boundingBox();
      if (box && box.width > 0) {
        await handle.asElement().scrollIntoViewIfNeeded();
        mockShot = await handle.asElement().screenshot();
      }
      await mock.evaluate(() =>
        document.querySelector('[data-part-probe]')?.removeAttribute('data-part-probe'),
      );
    }
    if (flags.focus) await app.focus(appSelector);
    const appValues = await app.evaluate(measure, [appSelector, props, null]);
    if (flags.focus) await app.evaluate(() => document.activeElement?.blur());
    if (appValues.missing) throw new Error(`${name}: ${appValues.missing} is not in the gallery.`);
    const appHandle = await app.$(appSelector);
    await appHandle.scrollIntoViewIfNeeded();
    const appShot = await appHandle.screenshot().catch(() => null);
    const rows = Object.keys({ ...mockValues, ...appValues })
      .filter((key) => key in appValues)
      .map((key) => ({
        prop: key,
        mock: mockValues[key] ?? '(not given)',
        app: appValues[key],
        ok: key in mockValues ? equal(key, mockValues[key], appValues[key]) : true,
      }));
    results.push({ name, screen, rows });
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (mockShot) await writeFile(path.join(out, `${slug}-mock.png`), mockShot);
    if (appShot) await writeFile(path.join(out, `${slug}-app.png`), appShot);
  }
} catch (error) {
  console.error(error.message ?? error);
  process.exitCode = 1;
} finally {
  await browser.close();
}

let failed = 0;
for (const { name, screen, rows } of results) {
  console.log(`\n${name} (${screen})`);
  for (const { prop, mock, app, ok } of rows) {
    if (!ok) failed++;
    console.log(
      `  ${ok ? '✓' : '✗'} ${prop.padEnd(10)} mock ${String(mock).padEnd(28)} app ${app}`,
    );
  }
}
await writeFile(path.join(out, 'report.json'), JSON.stringify(results, null, 2));
console.log(
  `\n${results.length} parts, ${failed} differences. Images and report.json in ${path.relative(root, out)}`,
);
if (failed > 0) process.exitCode = 1;
