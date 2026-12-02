#!/usr/bin/env bash
# Rebuilds the PNG, PDF and favicon files from the vector masters.
#
#   npm run export                 # everything
#   npm run export -- logos        # logos/pdf, logos/png, logos/png/small
#   npm run export -- sheet        # logos/sheet (PDF and PNG from the SVG)
#   npm run export -- favicons     # favicon/ (PNGs, apple-touch-icon, favicon.ico, favicon.svg)
#   npm run export -- swatches     # colors/palette-swatches.png
#
# Needs two free tools on the PATH:
#   rsvg-convert   (librsvg:      apt install librsvg2-bin   | brew install librsvg)
#   magick/convert (ImageMagick:  apt install imagemagick    | brew install imagemagick)
#
# Run it only when a master changes, then look at the results before committing:
# different tool versions draw edges slightly differently, so every file will show as changed.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v rsvg-convert >/dev/null || { echo "rsvg-convert not found (install librsvg)." >&2; exit 1; }
if command -v magick >/dev/null; then IM=magick; elif command -v convert >/dev/null; then IM=convert; else
  echo "ImageMagick not found (install imagemagick)." >&2; exit 1
fi

what="${1:-all}"

logos() {
  mkdir -p logos/pdf logos/png/small
  for svg in logos/svg/*.svg; do
    name="$(basename "$svg" .svg)"
    rsvg-convert -f pdf "$svg" -o "logos/pdf/$name.pdf"
    case "$name" in
      *with-background) rsvg-convert -w 2000 "$svg" -o "logos/png/$name.png" ;;
      gfi-icon*)
        rsvg-convert -w 1024 "$svg" -o "logos/png/$name.png"
        for w in 64 128 256 512; do rsvg-convert -w "$w" "$svg" -o "logos/png/small/$name-${w}w.png"; done ;;
      *)
        rsvg-convert -w 2000 "$svg" -o "logos/png/$name.png"
        for w in 256 512 1024; do rsvg-convert -w "$w" "$svg" -o "logos/png/small/$name-${w}w.png"; done ;;
    esac
  done
  echo "Exported logos/pdf, logos/png and logos/png/small."
}

sheet() {
  rsvg-convert -f pdf logos/sheet/gfi-logo-sheet.svg -o logos/sheet/gfi-logo-sheet.pdf
  rsvg-convert -w 3072 logos/sheet/gfi-logo-sheet.svg -o logos/sheet/gfi-logo-sheet.png
  echo "Exported logos/sheet."
}

favicons() {
  local simple=logos/svg/gfi-icon-simple-for-light-bg.svg
  cp "$simple" favicon/favicon.svg
  for s in 16 32 48 192 512; do rsvg-convert -w "$s" -h "$s" "$simple" -o "favicon/favicon-$s.png"; done
  # The Apple touch icon has no transparency: the mark sits on the brand cream.
  rsvg-convert -w 180 -h 180 -b '#F4F1E8' "$simple" -o favicon/apple-touch-icon.png
  "$IM" favicon/favicon-16.png favicon/favicon-32.png favicon/favicon-48.png favicon/favicon.ico
  echo "Exported favicon/."
}

swatches() {
  rsvg-convert -z 2 colors/palette-swatches.svg -o colors/palette-swatches.png
  echo "Exported colors/palette-swatches.png."
}

case "$what" in
  all) logos; sheet; favicons; swatches ;;
  logos|sheet|favicons|swatches) "$what" ;;
  *) echo "Unknown target: $what (use all, logos, sheet, favicons or swatches)" >&2; exit 1 ;;
esac
