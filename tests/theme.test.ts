import { describe, expect, it } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  FontSize,
  Grade,
  IconSize,
  LineHeight,
  Motion,
  OnStage,
  Palette,
  Paper,
  Press,
  Shadow,
  Stroke,
  Tracking,
} from '@/constants/theme';

// Every colour value and contrast figure in the Film spec (docs/design/foundation-2.0, version
// 2.0.2, §3), checked against the tokens. The spec decides: never change a colour to pass.

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** One decimal, half up, as the spec rounds. */
const oneDecimal = (value: number) => Math.floor(value * 10 + 0.5) / 10;

/** The spec's own colour variables (its :root CSS), from the frozen copy. */
const specColours = Object.fromEntries(
  [
    ...readFileSync(
      path.join(__dirname, '..', 'docs/design/foundation-2.0/index.html'),
      'utf8',
    ).matchAll(/--([a-z-]+): (#[0-9A-F]{6});/g),
  ].map(([, name, value]) => [name, value]),
);

describe('Film colour tokens match the spec', () => {
  // A small slip in a value can keep its contrast figure, so values are compared exactly too.
  it.each([
    ['black', Palette.black],
    ['stage', Palette.stage],
    ['surface', Palette.surface],
    ['raised', Palette.raised],
    ['edge', Palette.edge],
    ['paper', Palette.paper],
    ['dim', Palette.dim],
    ['faint', Palette.faint],
    ['field', Palette.field],
    ['field', Palette.near],
    ['script', Palette.script],
    ['script-ink', Palette.scriptInk],
    ['script-grey', Palette.scriptGrey],
    ['lime', Palette.lime],
    ['right', Palette.right],
    ['wrong', Palette.wrong],
    ['end', Palette.end],
    ['es', Grade.ES.grade],
    ['es-d', Grade.ES.gradeDeep],
    ['en', Grade.EN.grade],
    ['en-d', Grade.EN.gradeDeep],
    ['de', Grade.DE.grade],
    ['de-d', Grade.DE.gradeDeep],
    ['ar', Grade.AR.grade],
    ['ar-d', Grade.AR.gradeDeep],
  ])('--%s is the token', (name, token) => {
    expect(token).toBe(specColours[name]);
  });

  it.each([
    ['paper on stage', Palette.paper, Palette.stage, 17.6],
    ['paper on surface', Palette.paper, Palette.surface, 15.9],
    ['dim on stage', Palette.dim, Palette.stage, 9.0],
    ['dim on raised', Palette.dim, Palette.raised, 7.0],
    ['faint on stage', Palette.faint, Palette.stage, 6.3],
    ['faint on raised', Palette.faint, Palette.raised, 4.9],
    ['field on stage', Palette.field, Palette.stage, 4.8],
    ['field on raised', Palette.field, Palette.raised, 3.8],
    ['script-ink on script', Palette.scriptInk, Palette.script, 15.1],
    ['script-grey on script', Palette.scriptGrey, Palette.script, 5.9],
    ['lime on stage', Palette.lime, Palette.stage, 16.3],
    ['right on stage', Palette.right, Palette.stage, 9.8],
    ['wrong on stage', Palette.wrong, Palette.stage, 8.3],
    ['black on near', Palette.black, Palette.near, 5.1],
    ['paper on the near wash', Palette.paper, OnStage.nearWash, 14.6],
    ['near on stage', Palette.near, Palette.stage, 4.8],
    ['paper on end', Palette.paper, Palette.end, 6.1],
  ])('%s', (_name, text, background, figure) => {
    expect(oneDecimal(contrast(text, background))).toBe(figure);
  });

  it.each<[keyof typeof Grade, number, number, number]>([
    ['ES', 6.7, 7.0, 5.6],
    ['EN', 7.6, 8.0, 4.7],
    ['DE', 10.3, 10.9, 4.6],
    ['AR', 8.8, 9.3, 5.1],
  ])('the %s grade reads on stage, under black and on script', (track, onStage, black, deep) => {
    expect(oneDecimal(contrast(Grade[track].grade, Palette.stage))).toBe(onStage);
    expect(oneDecimal(contrast(Palette.black, Grade[track].grade))).toBe(black);
    expect(oneDecimal(contrast(Grade[track].gradeDeep, Palette.script))).toBe(deep);
  });

  it.each([
    ['Grade.ES.wash', Grade.ES.wash, Grade.ES.grade, 0.12],
    ['Grade.EN.wash', Grade.EN.wash, Grade.EN.grade, 0.12],
    ['Grade.DE.wash', Grade.DE.wash, Grade.DE.grade, 0.12],
    ['Grade.AR.wash', Grade.AR.wash, Grade.AR.grade, 0.12],
    ['OnStage.rightWash', OnStage.rightWash, Palette.right, 0.12],
    ['OnStage.wrongWash', OnStage.wrongWash, Palette.wrong, 0.1],
    ['Grade.ES.pill', Grade.ES.pill, Grade.ES.grade, 0.18],
    ['Grade.EN.pill', Grade.EN.pill, Grade.EN.grade, 0.18],
    ['Grade.DE.pill', Grade.DE.pill, Grade.DE.grade, 0.18],
    ['Grade.AR.pill', Grade.AR.pill, Grade.AR.grade, 0.18],
    ['OnStage.pressed', OnStage.pressed, Palette.paper, 0.08],
    ['OnStage.secondaryBorder', OnStage.secondaryBorder, Palette.paper, 0.32],
    ['OnStage.track', OnStage.track, Palette.paper, 0.16],
    ['OnStage.scrim', OnStage.scrim, Palette.black, 0.6],
  ])('%s is its colour at the spec opacity', (_name, wash, base, alpha) => {
    const [r, g, b] = [1, 3, 5].map((start) => Number.parseInt(base.slice(start, start + 2), 16));
    expect(wash).toBe(`rgba(${r}, ${g}, ${b}, ${alpha})`);
  });

  it('keeps the roles on their Film values', () => {
    expect(OnStage.text).toBe(Palette.paper);
    expect(Paper).toEqual({
      face: Palette.script,
      fieldFace: Palette.white,
      text: Palette.scriptInk,
      textSecondary: Palette.scriptGrey,
      rule: expect.any(String),
      hairline: expect.any(String),
      right: '#17683A',
      wrong: '#B42335',
    });
    // A verdict on paper has to read as text.
    expect(contrast(Paper.right, Palette.script)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(Paper.wrong, Palette.script)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('type and icon tokens (§4, §5)', () => {
  // React Native takes letter spacing in dp, so each is the spec's em times its size.
  it.each<[keyof typeof Tracking, number, keyof typeof FontSize]>([
    ['eyebrow', 0.14, 'eyebrow'],
    ['titleCard', -0.01, 'titleCard'],
    ['creditsTitle', -0.01, 'creditsTitle'],
    ['display', -0.02, 'display'],
    ['title', -0.01, 'title'],
  ])('%s tracking is %sem at its size', (key, em, size) => {
    expect(Tracking[key]).toBeCloseTo(em * FontSize[size], 6);
  });

  it('sizes icons 24, 20 in buttons and 16 in chips', () => {
    expect(IconSize).toEqual({ default: 24, button: 20, chip: 16 });
  });
});

describe('part tokens (§5)', () => {
  it('has the border widths, the radio ring and the press timing the spec gives', () => {
    expect(Stroke).toEqual({ hairline: 1, control: 1.5, ring: 2, radioSelected: 6 });
    expect(Press).toEqual({ scale: 0.98, inMs: 80, outMs: 140 });
    expect(LineHeight.rowTitle).toBe(22);
  });

  it('has the sheet shadow and the motion §8 gives', () => {
    expect(Shadow.sheet).toBe('0 -12px 40px rgba(11, 10, 10, 0.5)');
    expect(Motion).toEqual({
      push: 18_000,
      pushRise: 8,
      credits: 1600,
      creditsRise: 40,
      resultIn: 220,
      resultOut: 150,
      resultRise: 24,
      shake: 6,
      shakeSteps: [50, 100, 50],
      sheetSpring: { damping: 26, stiffness: 260, mass: 0.9 },
      sheetClose: 220,
      sheetCloseShare: 0.25,
      sheetFlick: 900,
      sheetRubberBand: 0.15,
    });
    // The shake is 200 ms end to end.
    expect(Motion.shakeSteps.reduce((sum, step) => sum + step, 0)).toBe(200);
  });
});
