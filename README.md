# Ground Floor Industries — Logo & Brand Assets

The official logo files, colors, typefaces and layout tokens for **Ground Floor Industries**, in one place so they can be pulled into any project, document, website, or print job.

**Live preview:** https://johnlyon-groundfloorindustries.github.io/LogoPack/ shows every logo, favicon, color and type style on one page.

![Stacked logo](logos/png/small/gfi-stacked-for-light-bg-512w.png)

All logos are **vector** masters (SVG and PDF), which scale to any size with no loss in quality: business cards, signs, vehicle wraps, embroidery. The PNGs are exported from those masters.

## Which file do I use?

| I need… | Use this |
|---|---|
| Website, email signature, slides, Word/Google Docs | `logos/png/` (2000px) or `logos/png/small/` (256–1024px) |
| Anything a print shop, sign maker, or designer asks for ("vector", "SVG", "PDF", "EPS", "AI") | `logos/pdf/` or `logos/svg/` |
| A horizontal logo for a header or letterhead | `gfi-horizontal-for-light-bg` / `…-for-dark-bg` |
| A centered logo (cover page, sign, banner) | `gfi-stacked-for-light-bg` / `…-for-dark-bg` |
| Just the building mark (profile picture, app icon, stamp) | `gfi-icon-for-light-bg` / `…-for-dark-bg` |
| The building mark under ~64px, embroidery, stamps, one-color jobs | `gfi-icon-simple-for-light-bg` / `…-for-dark-bg` (no hairline highlights) |
| The logo on its own cream or charcoal background | `…-light-with-background` / `…-dark-with-background` |
| Browser-tab / phone home-screen icons | `favicon/` |
| Brand colors | `colors/` (JSON, CSS, SCSS, swatch image) |
| Fonts, text sizes, spacing and corner radius | [Typography](#typography), [Spacing](#spacing-and-corner-radius), or `tokens/tokens.css` for a website |
| Which color to use for text, buttons and borders | [Color roles](#color-roles) |
| The logo in a React / Next.js site | The npm package — see [React component library](#react-component-library) |
| All four logos on one page (to show a printer, designer, or partner) | `logos/sheet/gfi-logo-sheet.pdf` |

**"for-light-bg"** = charcoal wordmark with mustard-gold edge, transparent background; place it on white or cream.
**"for-dark-bg"** = cream wordmark, transparent background; place it on black or charcoal.

If a print shop asks for **EPS or AI**, send the PDF. Illustrator, CorelDRAW, and most sign-cutting software open it as editable vector artwork.

## Folder layout

```
LogoPack/
├── logos/
│   ├── svg/           # Vector masters (web + design tools)
│   ├── pdf/           # Vector masters (print shops, Illustrator)
│   ├── sheet/         # All four logos on one page (SVG, PDF, PNG)
│   └── png/           # 2000px exports (icons 1024px), transparent unless "with-background"
│       └── small/     # 64–1024px web-ready sizes
├── favicon/           # favicon.ico, favicon.svg, 16–512px PNGs, apple-touch-icon (from the simple icon)
├── colors/            # palette.json (the source), palette.css, _palette.scss, swatches (SVG + PNG)
├── tokens/            # brand.json (the source: fonts, type scale, spacing, radius, color roles), tokens.css, _tokens.scss
├── source/            # Original AI-generated logo sheet (historical reference only)
├── src/               # React component library (TypeScript)
│   ├── generated/     # Logo components + tokens, generated from logos/svg, colors/palette.json and tokens/brand.json
│   └── stories/       # Storybook stories
├── scripts/
│   ├── generate.mjs   # Regenerates src/generated, the CSS/SCSS files and index.html
│   ├── preview.mjs    # Layout of index.html (used by generate.mjs)
│   ├── swatches.mjs   # Rebuilds colors/palette-swatches.svg
│   └── export.sh      # Rebuilds the PNG, PDF and favicon files from the vector masters
├── .storybook/        # Storybook configuration
├── .github/workflows/ # pages.yml publishes the site on every push to main; ci.yml checks every pull request
├── package.json       # npm package: @groundfloorindustries/logopack
└── index.html         # Visual preview of everything (generated; open in a browser)
```

## Design rules built into the mark

- **One roof pitch:** every roof uses the same ~22° angle, rising on the left buildings and falling on the right.
- **One gap:** the space between buildings, between the buildings and the foundation, and between the foundation bars is the same width.
- **One frame:** every panel, including the divider in the low building, has the same gold frame weight.
- **Horizontal lock-up:** "GROUND FLOOR" sits on the building baseline and "INDUSTRIES" sits on the bottom foundation bar.

## Typography

The lettering in the logo has been converted to outlines, so the logo files don't need any fonts installed. Everything else uses three typefaces:

| Role | Font | Settings |
|---|---|---|
| **Headings** (and the GROUND FLOOR wordmark) | [Saira Condensed](https://fonts.google.com/specimen/Saira+Condensed), Bold (700) | Letter-spacing +0.02em. All caps for the wordmark and display lines |
| **Labels, buttons, eyebrows** (and the INDUSTRIES tagline) | [Montserrat](https://fonts.google.com/specimen/Montserrat), Bold (700) | All caps with letter-spacing +0.37em for the tagline and eyebrows; +0.02em for labels and buttons |
| **Body text** | Arial, or Helvetica on a Mac | Regular (400). Already on every computer, so Word, PowerPoint, Google Docs and email need nothing installed |

Saira Condensed and Montserrat are free Google Fonts. If one is not available (in an email, say), use Arial Bold in its place.

### Type scale

Sizes are in px for screens; the print size is in brackets (16px = 12pt).

| Style | Font | Size / line height | Use |
|---|---|---|---|
| `display` | Saira Condensed Bold, all caps | 64px / 1.0 (48pt) | One short line per page or slide: covers, heroes, section openers |
| `h1` | Saira Condensed Bold | 44px / 1.08 (33pt) | Page and document titles |
| `h2` | Saira Condensed Bold | 32px / 1.12 (24pt) | Section headings |
| `h3` | Saira Condensed Bold | 24px / 1.2 (18pt) | Sub-headings and card titles |
| `eyebrow` | Montserrat Bold, all caps, +0.37em | 12px / 1.3 (9pt) | A few words above a heading, set like the INDUSTRIES tagline |
| `label` | Montserrat Bold | 14px / 1.3 (10.5pt) | Buttons, table headers and short labels |
| `lead` | Arial | 18px / 1.55 (13.5pt) | Opening paragraph or summary |
| `body` | Arial | 16px / 1.5 (12pt) | Running text |
| `small` | Arial | 14px / 1.45 (10.5pt) | Table cells, side notes and dense layouts |
| `caption` | Arial | 12px / 1.4 (9pt) | Captions, footnotes and legal lines. Nothing smaller |

## Brand colors

![Palette](colors/palette-swatches.png)

| Name | Hex | Where it appears |
|---|---|---|
| Deep teal | `#1F5C5B` | Right tower; INDUSTRIES tagline on light backgrounds; primary accent |
| Evergreen | `#355E4B` | Second panel of the low building |
| Mustard gold | `#C89B3C` | Left panel; gold edge on the light wordmark |
| Burnt orange | `#B8652A` | Small annex block; accent |
| Charcoal | `#2B2B2B` | Wordmark on light backgrounds; dark background |
| Cream | `#F4F1E8` | Wordmark on dark backgrounds; light background |
| Teal tint * | `#54817E` | Tall tower (deep teal, 25% lighter) |
| Teal on dark * | `#7F9F9A` | INDUSTRIES tagline on dark backgrounds (readable contrast) |
| Gold light * | `#D5B570` | Frames and foundation bars on dark backgrounds |
| Gold dark * | `#B08A39` | Frames on light backgrounds |
| Gold pale * | `#E0CA9B` | Foundation bars on light backgrounds (inside the logo only) |
| White † | `#FFFFFF` | Cards and panels on a cream page; paper |
| Line † | `#E0DACB` | Hairline dividers and card borders on light backgrounds |
| Ink muted † | `#555555` | Secondary text and captions on cream or white |

\* Tints derived from the six core brand colors, used inside the logo and for readable contrast on dark backgrounds.
† Neutrals that support text, cards and dividers in documents and screens.

### Which colors can carry text

Text needs enough contrast with its background to be readable: a ratio of 4.5:1 or more for body text, and 3:1 for large text (24px and up) and for marks such as icons and borders. The preview page and Storybook show the ratio for every color.

| On… | Body text | Large text and marks only | Fills and rules only (not text) |
|---|---|---|---|
| **Cream or white** | Charcoal, ink muted, deep teal, evergreen | Burnt orange, teal tint | Mustard gold, gold light, gold dark, gold pale, teal on dark, line |
| **Charcoal** | Cream, white, gold light, gold pale, mustard gold, teal on dark, line | Burnt orange, teal tint, gold dark | Deep teal, evergreen, ink muted |

Gold is the color most often misused: on cream or white it is for the logo, rules and fills, never for words.

### Color roles

What each color does in a layout, so documents and screens stay consistent. Use the light column on cream or white, and the dark column on charcoal.

| Role | Light | Dark | Use |
|---|---|---|---|
| Background | Cream | Charcoal | The page |
| Surface | White | Charcoal | Cards and panels on the page. Dark layouts stay flat: the surface is the page color, set apart by a border |
| Text | Charcoal | Cream | Body text and headings |
| Text, muted | Ink muted | Teal on dark | Secondary text and captions |
| Accent | Deep teal | Gold light | Buttons, key figures and highlights |
| On accent | Cream | Charcoal | Text and icons on an accent fill |
| Link | Deep teal | Gold light | Links in running text |
| Border | Line | Teal tint | Dividers and card edges |
| Border, strong | Deep teal | Gold light | Edges that must be seen: buttons, inputs, focus rings |
| Rule | Mustard gold | Gold light | The short gold rule under a logo or title |

## Spacing and corner radius

One spacing scale for every gap. Like the mark's "one gap" rule, use the same step for every gap of the same kind on a page.

| Token | Size | Use |
|---|---|---|
| `space-1` | 4px | Between an icon and its label; hairline gaps |
| `space-2` | 8px | Between a label and its value; inside tight groups |
| `space-3` | 12px | Between lines of a list or rows of a table |
| `space-4` | 16px | Card padding; the gap between cards in a grid |
| `space-5` | 24px | Between a heading and its content; roomy card padding |
| `space-6` | 32px | Between sections on a screen; page margin on a phone |
| `space-7` | 48px | Page margin on paper and desktop (0.5in); between major sections |
| `space-8` | 64px | Around a hero or a cover lock-up |

| Token | Size | Use |
|---|---|---|
| `radius-none` | 0 | The logo, color blocks and brand shapes. The mark is square-cornered |
| `radius-control` | 8px | Buttons, inputs, tags and swatches |
| `radius-card` | 10px | Cards, figures and panels |

The brand is flat: no drop shadows, gradients or glows.

## React component library

**Asset preview page:** [johnlyon-groundfloorindustries.github.io/LogoPack](https://johnlyon-groundfloorindustries.github.io/LogoPack/).

**Storybook catalog:** [johnlyon-groundfloorindustries.github.io/LogoPack/storybook](https://johnlyon-groundfloorindustries.github.io/LogoPack/storybook/). `.github/workflows/pages.yml` builds Storybook and publishes it together with the asset preview page on every push to `main`.

If the Storybook address returns 404: the repository's Pages source is set to **Deploy from a branch**, so every push also starts GitHub's own branch deployment, and whichever of the two deployments finishes last is the one the site serves. Re-run the **Publish Storybook** workflow from the Actions tab to restore the catalog. Setting **Settings → Pages → Build and deployment → Source** to **GitHub Actions** makes the workflow the only publisher and removes the problem.

The repo is also an npm package with React components for every logo, plus the brand colors, fonts, type scale, spacing and radius as tokens. The components and tokens are generated from `logos/svg`, `colors/palette.json` and `tokens/brand.json`, so they always match the SVG, PDF, and PNG files.

**Install in another project** (React 18 or 19):

```bash
npm install github:JohnLyon-GroundFloorIndustries/LogoPack
```

**Use:**

```tsx
import { Logo, LogoIcon, colors, fonts, typeScale, spacing, radius } from '@groundfloorindustries/logopack';
import '@groundfloorindustries/logopack/tokens.css'; // optional: every token as a --gfi-* CSS variable, plus .gfi-h1 etc.

<Logo height={48} />                                     // site header
<Logo layout="stacked" background="dark" width={320} />  // hero on a dark section
<Logo withBackground background="dark" height={64} />    // on a photo or off-brand color
<LogoIcon width={32} simple />                           // small icon

<h2 style={{ ...typeScale.h2, color: colors.deepTeal }}>Our Portfolio</h2>
<div style={{ padding: spacing.space4, borderRadius: radius.card, background: colors.white }} />
```

| Export | What it is |
|---|---|
| `Logo` | `layout` (`horizontal` \| `stacked`), `background` (`light` \| `dark`), `withBackground`, `width`/`height`, `title` |
| `LogoIcon` | `background` (`light` \| `dark`), `simple`, `width`/`height`, `title` |
| `LogoHorizontalOnLight`, `LogoIconSimpleOnDark`, … | All 12 variants as named components, plus `logoComponents` and `logoMeta` |
| `colors`, `colorTokens`, `cssVariables` | Brand colors (from `colors/palette.json`). `colorTokens` also gives each color's group and its contrast on cream, white and charcoal |
| `roles`, `roleTokens` | Color roles for light and dark layouts |
| `fonts`, `googleFontsHref` | Brand typefaces and a Google Fonts stylesheet URL |
| `typeScale`, `typeTokens` | The type scale; each style can be spread into a `style` prop |
| `spacing`, `spacingTokens`, `radius`, `radiusTokens` | Spacing steps and corner radii, in px |

Sizing: pass only `height` or only `width` and the other follows the artwork's proportions. Accessibility: each logo is announced as "Ground Floor Industries"; pass `title=""` when it sits next to visible company-name text.

The raw files are exported too, e.g. `@groundfloorindustries/logopack/logos/svg/gfi-icon-for-light-bg.svg`, `…/palette.css`, `…/palette.scss`, `…/palette.json`, `…/tokens.css`, `…/tokens.scss` and `…/brand.json`.

**Dark sections:** `tokens.css` defines the color roles as variables (`--gfi-background`, `--gfi-text`, `--gfi-accent`, …). Add `data-theme="dark"` to a page or section and they switch to the dark column.

### Working on the library

```bash
npm install              # installs tools and builds dist/
npm run storybook        # live component catalog at http://localhost:6006
npm test                 # component, token and asset tests
npm run typecheck
npm run build            # regenerate from the sources + build dist/
npm run build-storybook  # static Storybook in storybook-static/
```

**The sources of truth** are `logos/svg/` (artwork), `colors/palette.json` (colors) and `tokens/brand.json` (fonts, type scale, spacing, radius, color roles). Everything else is made from them:

| You changed… | Run | It updates |
|---|---|---|
| `colors/palette.json` or `tokens/brand.json` | `npm run generate` | `src/generated/`, `colors/palette.css`, `colors/_palette.scss`, `tokens/tokens.css`, `tokens/_tokens.scss`, `index.html` |
| `colors/palette.json` | also `npm run swatches`, then `npm run export -- swatches` | `colors/palette-swatches.svg` and `.png` |
| A file in `logos/svg` | `npm run generate`, then `npm run export` | The React components, and every PDF, PNG and favicon |

Commit the updated files. `npm run export` needs two free tools, `rsvg-convert` (librsvg) and ImageMagick; the script says how to install them. Every pull request is checked by `.github/workflows/ci.yml`: it fails if the generated files are out of date, if a logo is missing an export, if a color in the artwork is not in the palette, or if a text color role falls below the contrast it needs.

## Pulling the logos into other projects

**Direct link (for websites, READMEs, emails)**: once pushed, any file is available at:

```
https://raw.githubusercontent.com/JohnLyon-GroundFloorIndustries/LogoPack/main/logos/svg/gfi-horizontal-for-light-bg.svg
```

**As a git submodule (inside another repo):**

```bash
git submodule add https://github.com/JohnLyon-GroundFloorIndustries/LogoPack.git brand
```

**Download everything:** [github.com/JohnLyon-GroundFloorIndustries/LogoPack](https://github.com/JohnLyon-GroundFloorIndustries/LogoPack) → *Code* → *Download ZIP*.

**CSS variables in a web project** (colors only, or every token):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JohnLyon-GroundFloorIndustries/LogoPack@main/colors/palette.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JohnLyon-GroundFloorIndustries/LogoPack@main/tokens/tokens.css">
```

(jsDelivr only serves public repos; for a private repo, copy the file in.)

**Favicons on a website:**

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

## Usage notes

- Leave clear space around the logo roughly equal to the height of the "INDUSTRIES" letters.
- Don't stretch, recolor, rotate, or add effects to the logo.
- Use the light-bg version on light backgrounds and the dark-bg version on dark ones; on busy photos, use a `with-background` version.
- The vectors were redrawn from the original artwork in `source/`: the building geometry was measured from it and the lettering matched to the closest typefaces. They're cleaner and more consistent than the original, but not pixel-identical.

## License

© Ground Floor Industries. All rights reserved. The logo and brand marks may not be used without permission. See [LICENSE](LICENSE).
Saira Condensed and Montserrat are licensed under the SIL Open Font License 1.1.
