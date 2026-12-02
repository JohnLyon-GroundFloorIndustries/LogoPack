import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import palette from '../colors/palette.json';
import brand from '../tokens/brand.json';
import {
  colors, colorTokens, cssVariables, fonts, googleFontsHref, typeScale, typeTokens,
  spacing, spacingTokens, radius, radiusTokens, roles, roleTokens,
} from './index';

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const camel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

/** WCAG 2 contrast ratio between two #RRGGBB colors. */
function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(bl);
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const paletteEntries = Object.entries(palette.colors);

describe('colors stay in step with colors/palette.json', () => {
  it('exports every palette color, in order', () => {
    expect(colorTokens.map((t) => t.name)).toEqual(paletteEntries.map(([name]) => name));
    for (const [name, c] of paletteEntries) {
      expect(colors[camel(name) as keyof typeof colors]).toBe(c.hex);
      expect(cssVariables[`--gfi-${name}`]).toBe(c.hex);
    }
  });

  it('keeps the six core brand colors first', () => {
    expect(colorTokens.filter((t) => t.group === 'core').map((t) => t.name)).toEqual([
      'deep-teal', 'evergreen', 'mustard-gold', 'burnt-orange', 'charcoal', 'cream',
    ]);
    expect(colorTokens.slice(0, 6).every((t) => t.group === 'core')).toBe(true);
  });

  it.each(['colors/palette.css', 'tokens/tokens.css'])('%s declares every color', (file) => {
    const css = read(file);
    for (const [name, c] of paletteEntries) expect(css).toContain(`--gfi-${name}: ${c.hex};`);
  });

  it.each(['colors/_palette.scss', 'tokens/_tokens.scss'])('%s declares every color', (file) => {
    const scss = read(file);
    for (const [name, c] of paletteEntries) expect(scss).toContain(`$gfi-${name}: ${c.hex};`);
  });

  it('the swatch sheet shows every color', () => {
    const svg = read('colors/palette-swatches.svg');
    for (const [, c] of paletteEntries) expect(svg).toContain(`fill="${c.hex}"`);
  });

  it('reports the contrast of each color on cream, white and charcoal', () => {
    for (const t of colorTokens) {
      expect(t.contrast.cream).toBeCloseTo(contrast(t.hex, colors.cream), 1);
      expect(t.contrast.white).toBeCloseTo(contrast(t.hex, colors.white), 1);
      expect(t.contrast.charcoal).toBeCloseTo(contrast(t.hex, colors.charcoal), 1);
    }
  });
});

describe('the palette covers the artwork', () => {
  it('every color drawn in logos/svg is a palette color', () => {
    const known = new Set(paletteEntries.map(([, c]) => c.hex));
    for (const file of readdirSync(join(root, 'logos', 'svg'))) {
      const used = new Set([...read(`logos/svg/${file}`).matchAll(/(?:fill|stroke)="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase()));
      for (const hex of used) expect(known, `${file} uses ${hex}`).toContain(hex);
    }
  });
});

describe('type, spacing and radius stay in step with tokens/brand.json', () => {
  it('exports the typefaces', () => {
    expect(fonts.wordmark).toEqual({ family: brand.fonts.wordmark.family, weight: 700, letterSpacing: '0.02em', textTransform: 'uppercase' });
    expect(fonts.tagline).toEqual({ family: brand.fonts.tagline.family, weight: 700, letterSpacing: '0.37em', textTransform: 'uppercase' });
    expect(fonts.body).toEqual({ family: brand.fonts.body.family, weight: 400 });
    expect(googleFontsHref).toBe(brand.googleFontsHref);
    expect(googleFontsHref).toContain('Saira+Condensed');
    expect(googleFontsHref).toContain('Montserrat');
  });

  it('exports the type scale, with a class for each style', () => {
    const css = read('tokens/tokens.css');
    expect(typeTokens.map((t) => t.name)).toEqual(Object.keys(brand.typeScale));
    for (const [name, s] of Object.entries(brand.typeScale)) {
      const style = typeScale[name as keyof typeof typeScale];
      expect(style.fontSize).toBe(s.size);
      expect(style.lineHeight).toBe(s.lineHeight);
      expect(style.fontFamily).toBe(brand.fonts[s.font as keyof typeof brand.fonts].family);
      expect(css).toContain(`.gfi-${name} {`);
    }
  });

  it('keeps text legible: nothing under 12px, body at 16px', () => {
    expect(Math.min(...Object.values(typeScale).map((s) => s.fontSize))).toBe(12);
    expect(typeScale.body.fontSize).toBe(16);
  });

  it('exports spacing and radius, smallest first', () => {
    expect(spacingTokens.map((s) => s.px)).toEqual(Object.values(brand.spacing).map((s) => s.px));
    expect(spacingTokens.map((s) => s.px)).toEqual([...spacingTokens.map((s) => s.px)].sort((a, b) => a - b));
    expect(spacing.space4).toBe(16);
    expect(radiusTokens.map((r) => r.px)).toEqual(Object.values(brand.radius).map((r) => r.px));
    expect(radius.none).toBe(0);
    const css = read('tokens/tokens.css');
    for (const s of spacingTokens) expect(css).toContain(`${s.cssVar}: ${s.px}px;`);
    for (const r of radiusTokens) expect(css).toContain(`${r.cssVar}: ${r.px === 0 ? '0' : `${r.px}px`};`);
  });
});

describe('color roles', () => {
  it('resolve to palette colors in both themes', () => {
    for (const r of roleTokens) {
      expect(roles.light[r.key]).toBe(palette.colors[r.light.color as keyof typeof palette.colors].hex);
      expect(roles.dark[r.key]).toBe(palette.colors[r.dark.color as keyof typeof palette.colors].hex);
    }
  });

  it.each(['light', 'dark'] as const)('meet WCAG contrast in the %s theme', (theme) => {
    const r = roles[theme];
    // Body text: 4.5:1 or more.
    expect(contrast(r.text, r.background)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(r.text, r.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(r.textMuted, r.background)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(r.textMuted, r.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(r.link, r.background)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(r.onAccent, r.accent)).toBeGreaterThanOrEqual(4.5);
    // Edges that must be seen: 3:1 or more.
    expect(contrast(r.borderStrong, r.background)).toBeGreaterThanOrEqual(3);
    expect(contrast(r.accent, r.background)).toBeGreaterThanOrEqual(3);
  });
});

describe('the preview page', () => {
  const html = read('index.html');

  it('shows every logo master and every favicon', () => {
    for (const file of readdirSync(join(root, 'logos', 'svg'))) expect(html).toContain(`logos/svg/${file}`);
    for (const file of readdirSync(join(root, 'favicon'))) expect(html).toContain(`favicon/${file}`);
  });

  it('shows every color, type style, spacing step and radius', () => {
    for (const t of colorTokens) expect(html).toContain(t.hex);
    for (const t of typeTokens) expect(html).toContain(`.gfi-${t.name}`);
    for (const s of spacingTokens) expect(html).toContain(`var(${s.cssVar})`);
    for (const r of radiusTokens) expect(html).toContain(`var(${r.cssVar})`);
  });
});
