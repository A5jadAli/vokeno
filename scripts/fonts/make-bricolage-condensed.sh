#!/usr/bin/env bash
# Makes the title-card font (spec §4): Bricolage Grotesque Condensed ExtraBold, a static instance
# of the variable font at wdth 75, wght 800, opsz 44, one file for both title-card sizes.
#
#   scripts/fonts/make-bricolage-condensed.sh           writes assets/fonts/bricolage-condensed/
#   scripts/fonts/make-bricolage-condensed.sh --check   rebuilds in a temporary folder and compares
#
# The source is pinned to a google/fonts commit and checked by sha256. fonttools is pinned, and
# SOURCE_DATE_EPOCH fixes the font's timestamp, so every run gives the same bytes. Needs python3
# (with venv), curl and the network.
set -euo pipefail

COMMIT=e4cf399da9b6de6bd8a41ef5f4e26109964b0ced
BASE="https://raw.githubusercontent.com/google/fonts/$COMMIT/ofl/bricolagegrotesque"
FONT_SHA256=413e7357809ddd12fd80a96a8a396de0e401638d4acd3cb3e37532f0472ac682
OFL_SHA256=4b5a7d8f37f5602621c8a8d7358a6a2e71317e6c231c661e15aef0275d3e07ba
FONTTOOLS=4.62.1
NAME=BricolageGrotesqueCondensed-ExtraBold.ttf

root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="$root/assets/fonts/bricolage-condensed"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

curl -fsSL -o "$work/source.ttf" "$BASE/BricolageGrotesque%5Bopsz,wdth,wght%5D.ttf"
curl -fsSL -o "$work/OFL.txt" "$BASE/OFL.txt"
echo "$FONT_SHA256  $work/source.ttf" | sha256sum --check --quiet
echo "$OFL_SHA256  $work/OFL.txt" | sha256sum --check --quiet

python3 -m venv "$work/venv"
"$work/venv/bin/pip" install --quiet "fonttools==$FONTTOOLS"
SOURCE_DATE_EPOCH=0 "$work/venv/bin/fonttools" varLib.instancer "$work/source.ttf" \
  wdth=75 wght=800 opsz=44 --quiet --output "$work/$NAME"

if [[ "${1:-}" == "--check" ]]; then
  cmp "$work/$NAME" "$dest/$NAME"
  cmp "$work/OFL.txt" "$dest/OFL.txt"
  echo "Bricolage condensed matches its source."
else
  mkdir -p "$dest"
  cp "$work/$NAME" "$work/OFL.txt" "$dest/"
  sha256sum "$dest/$NAME"
fi
