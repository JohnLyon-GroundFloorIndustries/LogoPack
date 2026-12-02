import type { Meta, StoryObj } from '@storybook/react-vite';
import { colorTokens, colors, fonts, roleTokens } from '../index';
import type { ColorGroup } from '../index';

const meta = {
  title: 'Brand/Colors',
  parameters: { layout: 'padded', backgrounds: { disable: false } },
  globals: { backgrounds: { value: 'white' } },
} satisfies Meta;

export default meta;

const GROUPS: ReadonlyArray<{ group: ColorGroup; title: string }> = [
  { group: 'core', title: 'Core brand colors' },
  { group: 'tint', title: 'Derived tints' },
  { group: 'neutral', title: 'Neutrals' },
];

/** What a color can carry on a ground, from its WCAG contrast ratio. */
const carries = (ratio: number) => (ratio >= 4.5 ? 'text' : ratio >= 3 ? 'large text' : 'fills only');

const text = { fontFamily: fonts.body.family, fontSize: 13, color: colors.charcoal } as const;
const muted = { color: colors.inkMuted } as const;

function Swatch({ t }: { t: (typeof colorTokens)[number] }) {
  return (
    <div style={text}>
      <div style={{ height: 88, borderRadius: 8, background: t.hex, border: `1px solid ${colors.line}` }} />
      <div style={{ fontFamily: fonts.tagline.family, fontWeight: 700, marginTop: 8 }}>{t.name}</div>
      <code style={{ display: 'block', ...muted }}>{t.hex}</code>
      <code style={{ display: 'block', ...muted }}>var({t.cssVar})</code>
      <div style={{ ...muted, marginTop: 4, lineHeight: 1.4 }}>{t.use}</div>
      <div style={{ ...muted, marginTop: 4, lineHeight: 1.4, fontSize: 12 }}>
        On cream {t.contrast.cream}:1 ({carries(t.contrast.cream)}) · on charcoal {t.contrast.charcoal}:1 ({carries(t.contrast.charcoal)})
      </div>
    </div>
  );
}

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 20 } as const;
const heading = { margin: 0, fontFamily: fonts.tagline.family, fontSize: 14, color: colors.charcoal } as const;

/**
 * Import as `colors.deepTeal` etc., or load `@groundfloorindustries/logopack/palette.css` for CSS variables.
 * Each swatch shows its contrast on cream and on charcoal: 4.5:1 carries body text, 3:1 carries large text and marks.
 */
export const Palette: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 28 }}>
      {GROUPS.map(({ group, title }) => (
        <div key={group} style={{ display: 'grid', gap: 16 }}>
          <h3 style={heading}>{title}</h3>
          <div style={grid}>{colorTokens.filter((t) => t.group === group).map((t) => <Swatch key={t.key} t={t} />)}</div>
        </div>
      ))}
    </div>
  ),
};

const cell = { padding: '8px 16px 8px 0', borderBottom: `1px solid ${colors.line}`, textAlign: 'left', verticalAlign: 'middle' } as const;
const dot = (hex: string) => ({ display: 'inline-block', width: 18, height: 18, marginRight: 8, verticalAlign: 'middle', background: hex, border: `1px solid ${colors.line}` }) as const;

/**
 * What each color does in a layout. Load `@groundfloorindustries/logopack/tokens.css` and use `var(--gfi-text)` etc.;
 * set `data-theme="dark"` on a page or section to switch to the dark column. Or import `roles.light` / `roles.dark`.
 */
export const Roles: StoryObj = {
  render: () => (
    <table style={{ ...text, borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr>
          {['Role', 'Light', 'Dark', 'Use'].map((h) => (
            <th key={h} style={{ ...cell, fontFamily: fonts.tagline.family, fontSize: 12 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {roleTokens.map((r) => (
          <tr key={r.key}>
            <td style={cell}><code>var({r.cssVar})</code></td>
            <td style={cell}><span style={dot(r.light.hex)} />{r.light.color}</td>
            <td style={cell}><span style={dot(r.dark.hex)} />{r.dark.color}</td>
            <td style={{ ...cell, ...muted }}>{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
