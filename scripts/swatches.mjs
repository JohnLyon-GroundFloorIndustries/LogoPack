#!/usr/bin/env node
/**
 * Rebuilds colors/palette-swatches.svg from colors/palette.json.
 *
 * The labels are converted to outlines (Montserrat, from @fontsource/montserrat), so the image
 * looks the same everywhere and needs no font installed. Run `npm run swatches` after changing
 * the palette, then `npm run export -- swatches` to refresh the PNG.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const fontDir = join(dirname(require.resolve('@fontsource/montserrat/package.json')), 'files');
const loadFont = (weight) => {
  const buf = readFileSync(join(fontDir, `montserrat-latin-${weight}-normal.woff`));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const bold = loadFont(700);
const regular = loadFont(400);

const palette = JSON.parse(readFileSync(join(root, 'colors', 'palette.json'), 'utf8'));
const colors = Object.entries(palette.colors).map(([name, v]) => ({ name, ...v }));
const ink = palette.colors.charcoal.hex;
const muted = palette.colors['ink-muted'].hex;
const line = palette.colors.line.hex;

// Layout, in px. Five tiles a row, as in the original sheet.
const COLS = 5, MARGIN = 32, TILE_W = 150, TILE_H = 120, GAP = 16;
const NAME = 13, HEX = 12, USE = 10.5, USE_LINE = 13.5;

/** Break `text` into lines no wider than `width` at `size`. */
function wrap(font, text, size, width) {
  const lines = [];
  let current = '';
  for (const word of text.split(' ')) {
    const next = current ? `${current} ${word}` : word;
    if (current && font.getAdvanceWidth(next, size) > width) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Path data with two decimals. Written by hand: the library's own rounding can emit NaN. */
const num = (v) => String(Math.round(v * 100) / 100);
function pathData(commands) {
  return commands
    .map((c) => {
      if (c.type === 'M' || c.type === 'L') return `${c.type}${num(c.x)} ${num(c.y)}`;
      if (c.type === 'Q') return `Q${num(c.x1)} ${num(c.y1)} ${num(c.x)} ${num(c.y)}`;
      if (c.type === 'C') return `C${num(c.x1)} ${num(c.y1)} ${num(c.x2)} ${num(c.y2)} ${num(c.x)} ${num(c.y)}`;
      return 'Z';
    })
    .join('');
}

const outline = (font, text, x, y, size, fill) =>
  `  <path d="${pathData(font.getPath(text, x, y, size).commands)}" fill="${fill}"/>`;

const cells = colors.map((c) => ({ ...c, useLines: wrap(regular, c.use, USE, TILE_W) }));
const rows = [];
for (let i = 0; i < cells.length; i += COLS) rows.push(cells.slice(i, i + COLS));

let y = MARGIN;
const parts = [];
for (const row of rows) {
  const textLines = Math.max(...row.map((c) => c.useLines.length));
  row.forEach((c, i) => {
    const x = MARGIN + i * (TILE_W + GAP);
    parts.push(`  <rect x="${x}" y="${y}" width="${TILE_W}" height="${TILE_H}" rx="10" fill="${c.hex}" stroke="${line}" stroke-width="1"/>`);
    parts.push(outline(bold, c.name, x, y + TILE_H + 20, NAME, ink));
    parts.push(outline(regular, c.hex, x, y + TILE_H + 37, HEX, muted));
    c.useLines.forEach((text, n) => parts.push(outline(regular, text, x, y + TILE_H + 53 + n * USE_LINE, USE, muted)));
  });
  y += TILE_H + 53 + (textLines - 1) * USE_LINE + 28;
}

const width = MARGIN * 2 + COLS * TILE_W + (COLS - 1) * GAP;
const height = Math.round(y - 28 + MARGIN);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Ground Floor Industries color palette">
  <title>Ground Floor Industries — color palette</title>
  <rect width="${width}" height="${height}" fill="#FFFFFF"/>
${parts.join('\n')}
</svg>
`;
writeFileSync(join(root, 'colors', 'palette-swatches.svg'), svg);
console.log(`Wrote colors/palette-swatches.svg (${colors.length} colors, ${width} x ${height}).`);
