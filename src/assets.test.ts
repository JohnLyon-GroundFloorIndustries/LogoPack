import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(__dirname, '..');
const masters = readdirSync(join(root, 'logos', 'svg')).filter((f) => f.endsWith('.svg')).map((f) => f.replace(/\.svg$/, ''));

/** Width and height of a PNG, read from its header. */
function pngSize(path: string) {
  const buf = readFileSync(join(root, path));
  expect(buf.subarray(1, 4).toString('latin1'), `${path} is a PNG`).toBe('PNG');
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

/** Aspect ratio of an SVG master, from its viewBox. */
function svgRatio(name: string) {
  const [, w, h] = readFileSync(join(root, 'logos', 'svg', `${name}.svg`), 'utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!;
  return Number(w) / Number(h);
}

describe('every vector master has its exports', () => {
  it('has the 12 logo masters', () => {
    expect(masters).toHaveLength(12);
  });

  it.each(masters)('%s: PDF and full-size PNG', (name) => {
    expect(existsSync(join(root, 'logos', 'pdf', `${name}.pdf`)), 'PDF').toBe(true);
    expect(readFileSync(join(root, 'logos', 'pdf', `${name}.pdf`)).subarray(0, 5).toString('latin1')).toBe('%PDF-');
    const { width, height } = pngSize(`logos/png/${name}.png`);
    expect(width).toBe(name.startsWith('gfi-icon') ? 1024 : 2000);
    expect(width / height).toBeCloseTo(svgRatio(name), 1);
  });

  it.each(masters.filter((n) => !n.endsWith('with-background')))('%s: web-ready sizes', (name) => {
    const widths = name.startsWith('gfi-icon') ? [64, 128, 256, 512] : [256, 512, 1024];
    for (const w of widths) expect(pngSize(`logos/png/small/${name}-${w}w.png`).width).toBe(w);
  });

  it('every master is an accessible, self-contained SVG', () => {
    for (const name of masters) {
      const svg = readFileSync(join(root, 'logos', 'svg', `${name}.svg`), 'utf8');
      expect(svg).toContain('role="img"');
      expect(svg).toContain('aria-label="Ground Floor Industries"');
      expect(svg).toMatch(/<title>Ground Floor Industries/);
      // No scripts, fonts, links or embedded images: the lettering is outlined.
      expect(svg).not.toMatch(/<script|<text|<image|<style|href=|<foreignObject/i);
    }
  });
});

describe('logo sheet and favicons', () => {
  it('has the logo sheet in all three formats', () => {
    for (const ext of ['svg', 'pdf', 'png']) expect(existsSync(join(root, 'logos', 'sheet', `gfi-logo-sheet.${ext}`)), ext).toBe(true);
  });

  it.each([16, 32, 48, 192, 512])('favicon-%i.png is square at its named size', (size) => {
    expect(pngSize(`favicon/favicon-${size}.png`)).toEqual({ width: size, height: size });
  });

  it('has the Apple touch icon, the SVG icon and favicon.ico', () => {
    expect(pngSize('favicon/apple-touch-icon.png')).toEqual({ width: 180, height: 180 });
    expect(existsSync(join(root, 'favicon', 'favicon.ico'))).toBe(true);
    // favicon.svg is the simple building mark.
    expect(readFileSync(join(root, 'favicon', 'favicon.svg'), 'utf8')).toBe(
      readFileSync(join(root, 'logos', 'svg', 'gfi-icon-simple-for-light-bg.svg'), 'utf8'),
    );
  });
});
