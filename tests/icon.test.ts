import { describe, expect, it } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import glyphs from '@/components/icon-glyphs.json';

// The cut Phosphor fonts and their glyph map, made by scripts/fonts/make-phosphor.sh from
// scripts/fonts/phosphor-icons.txt. Every glyph the map names must be drawn by the committed font.

const root = path.join(__dirname, '..');

/** The font's tables by tag, from its table directory. */
function tables(font: Buffer) {
  const count = font.readUInt16BE(4);
  return new Map(
    Array.from({ length: count }, (_, i) => {
      const record = 12 + i * 16;
      return [font.toString('latin1', record, record + 4), font.readUInt32BE(record + 8)] as const;
    }),
  );
}

/** Every code point the font's Unicode cmap (format 4 or 12) maps to a real glyph. */
function mappedCodes(font: Buffer) {
  const cmap = tables(font).get('cmap')!;
  const codes = new Set<number>();
  for (let i = 0; i < font.readUInt16BE(cmap + 2); i++) {
    const sub = cmap + font.readUInt32BE(cmap + 4 + i * 8 + 4);
    const format = font.readUInt16BE(sub);
    if (format === 4) {
      const segments = font.readUInt16BE(sub + 6) / 2;
      const ends = sub + 14;
      const starts = ends + segments * 2 + 2;
      const deltas = starts + segments * 2;
      const offsets = deltas + segments * 2;
      for (let s = 0; s < segments; s++) {
        const [end, start] = [font.readUInt16BE(ends + s * 2), font.readUInt16BE(starts + s * 2)];
        const delta = font.readInt16BE(deltas + s * 2);
        const offset = font.readUInt16BE(offsets + s * 2);
        for (let code = start; code <= end && code !== 0xffff; code++) {
          const glyph =
            offset === 0
              ? (code + delta) & 0xffff
              : font.readUInt16BE(offsets + s * 2 + offset + (code - start) * 2);
          if (glyph !== 0) codes.add(code);
        }
      }
    } else if (format === 12) {
      for (let g = 0; g < font.readUInt32BE(sub + 12); g++) {
        const group = sub + 16 + g * 12;
        const [start, end, glyph] = [0, 4, 8].map((at) => font.readUInt32BE(group + at));
        for (let code = start; code <= end; code++) if (glyph + code - start !== 0) codes.add(code);
      }
    }
  }
  return codes;
}

const font = (file: string) => readFileSync(path.join(root, 'assets/fonts', file));

describe('Phosphor icons', () => {
  const listed = readFileSync(path.join(root, 'scripts/fonts/phosphor-icons.txt'), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  it.each<['regular' | 'fill', string]>([
    ['regular', 'phosphor/Phosphor.ttf'],
    ['fill', 'phosphor/Phosphor-Fill.ttf'],
  ])('the %s font draws every glyph in its map, and only those', (weight, file) => {
    const map: Record<string, number> = glyphs[weight];
    expect(Object.keys(map).sort()).toEqual([...listed].sort());
    expect([...mappedCodes(font(file))].sort()).toEqual(Object.values(map).sort());
  });
});

describe('the title-card font', () => {
  it('is a static instance, not the variable font', () => {
    const condensed = font('bricolage-condensed/BricolageGrotesqueCondensed-ExtraBold.ttf');
    expect(tables(condensed).has('fvar')).toBe(false);
    expect(tables(condensed).has('glyf')).toBe(true);
  });
});
