import type { Meta, StoryObj } from '@storybook/react-vite';
import { fonts, colors, typeScale, typeTokens } from '../index';

const meta = {
  title: 'Brand/Typography',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;

const note = { fontFamily: fonts.body.family, fontSize: 12, color: colors.inkMuted } as const;

/** The three typefaces. Load Saira Condensed and Montserrat with `googleFontsHref`; the body face is a system font. */
export const Typefaces: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 32, color: colors.charcoal }}>
      <div>
        <div style={{ fontFamily: fonts.wordmark.family, fontWeight: fonts.wordmark.weight, letterSpacing: fonts.wordmark.letterSpacing, textTransform: 'uppercase', fontSize: 64, lineHeight: 1 }}>
          Ground Floor
        </div>
        <code style={note}>fonts.wordmark — Saira Condensed Bold, +0.02em. Headings.</code>
      </div>
      <div>
        <div style={{ fontFamily: fonts.tagline.family, fontWeight: fonts.tagline.weight, letterSpacing: fonts.tagline.letterSpacing, textTransform: 'uppercase', fontSize: 22, color: colors.deepTeal }}>
          Industries
        </div>
        <code style={note}>fonts.tagline — Montserrat Bold, +0.37em. Eyebrows, labels and buttons.</code>
      </div>
      <div>
        <div style={{ fontFamily: fonts.body.family, fontWeight: fonts.body.weight, fontSize: 16, lineHeight: 1.5, maxWidth: 560 }}>
          Body text is set in Arial or Helvetica, so documents, slides and email look the same on every computer and nothing needs installing.
        </div>
        <code style={note}>fonts.body — Arial or Helvetica, Regular. Running text.</code>
      </div>
    </div>
  ),
};

const SAMPLES: Partial<Record<keyof typeof typeScale, string>> = {
  display: 'Ground Floor',
  h1: 'Page title',
  h2: 'Section heading',
  h3: 'Card title',
  eyebrow: 'Eyebrow',
  label: 'Button label',
};
const BODY_SAMPLE = 'Running text for documents, slides, email and screens.';

/**
 * The type scale. Spread a style into a `style` prop (`style={typeScale.h2}`), or load
 * `@groundfloorindustries/logopack/tokens.css` and use the class (`className="gfi-h2"`).
 */
export const Scale: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, color: colors.charcoal }}>
      {typeTokens.map((t) => (
        <div key={t.name} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24, alignItems: 'baseline' }}>
          <div style={note}>
            <code>typeScale.{t.name}</code>
            <br />
            {typeScale[t.name].fontSize}px / {typeScale[t.name].lineHeight}
            <br />
            {t.use}
          </div>
          <div style={typeScale[t.name]}>{SAMPLES[t.name] ?? BODY_SAMPLE}</div>
        </div>
      ))}
    </div>
  ),
};
