import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, fonts, spacingTokens, radiusTokens } from '../index';

const meta = {
  title: 'Brand/Spacing and radius',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

const text = { fontFamily: fonts.body.family, fontSize: 14, color: colors.charcoal } as const;
const cell = { padding: '8px 16px 8px 0', borderBottom: `1px solid ${colors.line}`, textAlign: 'left', verticalAlign: 'middle' } as const;
const head = { ...cell, fontFamily: fonts.tagline.family, fontSize: 12 } as const;

/**
 * One spacing scale for every gap. Like the mark's "one gap" rule, use the same step for every
 * gap of the same kind on a page. Import `spacing.space4`, or use `var(--gfi-space-4)`.
 */
export const Spacing: StoryObj = {
  render: () => (
    <table style={{ ...text, borderCollapse: 'collapse' }}>
      <thead>
        <tr>{['Token', 'Size', '', 'Use'].map((h, i) => <th key={i} style={head}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {spacingTokens.map((s) => (
          <tr key={s.key}>
            <td style={cell}><code>var({s.cssVar})</code></td>
            <td style={cell}>{s.px}px</td>
            <td style={cell}><span style={{ display: 'inline-block', width: s.px, height: 12, background: colors.deepTeal, verticalAlign: 'middle' }} /></td>
            <td style={{ ...cell, color: colors.inkMuted }}>{s.use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

/** Corner radii. The logo and brand shapes stay square; controls and cards are slightly rounded. */
export const Radius: StoryObj = {
  render: () => (
    <table style={{ ...text, borderCollapse: 'collapse' }}>
      <thead>
        <tr>{['Token', 'Size', '', 'Use'].map((h, i) => <th key={i} style={head}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {radiusTokens.map((r) => (
          <tr key={r.key}>
            <td style={cell}><code>var({r.cssVar})</code></td>
            <td style={cell}>{r.px}px</td>
            <td style={cell}><span style={{ display: 'inline-block', width: 72, height: 44, background: colors.cream, border: `2px solid ${colors.deepTeal}`, borderRadius: r.px, verticalAlign: 'middle' }} /></td>
            <td style={{ ...cell, color: colors.inkMuted }}>{r.use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
