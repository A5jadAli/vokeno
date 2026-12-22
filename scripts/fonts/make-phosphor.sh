#!/usr/bin/env bash
# Cuts the Phosphor icon fonts (spec §5, Icons) down to the icons in scripts/fonts/phosphor-icons.txt,
# in regular and fill, and writes the glyph map the Icon component reads.
#
#   scripts/fonts/make-phosphor.sh           writes assets/fonts/phosphor/ and src/components/icon-glyphs.json
#   scripts/fonts/make-phosphor.sh --check   rebuilds in a temporary folder and compares
#
# The source is the @phosphor-icons/web 2.1.2 package from npm, checked by sha256; the app does not
# depend on it. fonttools is pinned, and SOURCE_DATE_EPOCH fixes the fonts' timestamps, so every run
# gives the same bytes. Needs python3 (with venv), curl and the network.
set -euo pipefail

VERSION=2.1.2
TARBALL="https://registry.npmjs.org/@phosphor-icons/web/-/web-$VERSION.tgz"
TARBALL_SHA256=40e3096099ca818c047979cece6a3764944d5200c67b64092f7bcd8bcd1d2b08
FONTTOOLS=4.62.1

root="$(cd "$(dirname "$0")/../.." && pwd)"
list="$root/scripts/fonts/phosphor-icons.txt"
fonts="$root/assets/fonts/phosphor"
glyphs="$root/src/components/icon-glyphs.json"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

curl -fsSL -o "$work/phosphor.tgz" "$TARBALL"
echo "$TARBALL_SHA256  $work/phosphor.tgz" | sha256sum --check --quiet
tar -xzf "$work/phosphor.tgz" -C "$work" package/LICENSE \
  package/src/regular/Phosphor.ttf package/src/regular/selection.json \
  package/src/fill/Phosphor-Fill.ttf package/src/fill/selection.json

python3 -m venv "$work/venv"
"$work/venv/bin/pip" install --quiet "fonttools==$FONTTOOLS"
mkdir -p "$work/out"

# Each name's code in each weight (fill names end in -fill; 18 codes differ between the weights).
"$work/venv/bin/python" - "$list" "$work/package/src" "$work/out" <<'PY'
import json, sys
list_path, src, out = sys.argv[1:]
names = [line.strip() for line in open(list_path) if line.strip() and not line.startswith('#')]
glyphs = {}
for weight, suffix in (('regular', ''), ('fill', '-fill')):
    codes = {icon['properties']['name']: icon['properties']['code']
             for icon in json.load(open(f'{src}/{weight}/selection.json'))['icons']}
    missing = [name for name in names if name + suffix not in codes]
    if missing:
        sys.exit(f'Not in Phosphor {weight}: {", ".join(missing)}')
    glyphs[weight] = {name: codes[name + suffix] for name in sorted(names)}
    with open(f'{out}/{weight}.unicodes', 'w') as file:
        file.write(','.join(f'U+{code:04X}' for code in glyphs[weight].values()))
with open(f'{out}/icon-glyphs.json', 'w') as file:
    file.write(json.dumps(glyphs, indent=2) + '\n')
PY

for pair in regular:Phosphor fill:Phosphor-Fill; do
  weight="${pair%%:*}" name="${pair##*:}"
  SOURCE_DATE_EPOCH=0 "$work/venv/bin/pyftsubset" "$work/package/src/$weight/$name.ttf" \
    --unicodes="$(cat "$work/out/$weight.unicodes")" --layout-features='' \
    --output-file="$work/out/$name.ttf"
done

if [[ "${1:-}" == "--check" ]]; then
  cmp "$work/out/Phosphor.ttf" "$fonts/Phosphor.ttf"
  cmp "$work/out/Phosphor-Fill.ttf" "$fonts/Phosphor-Fill.ttf"
  cmp "$work/package/LICENSE" "$fonts/LICENSE"
  cmp "$work/out/icon-glyphs.json" "$glyphs"
  echo "Phosphor fonts and glyph map match the icon list."
else
  mkdir -p "$fonts"
  cp "$work/out/Phosphor.ttf" "$work/out/Phosphor-Fill.ttf" "$work/package/LICENSE" "$fonts/"
  cp "$work/out/icon-glyphs.json" "$glyphs"
  sha256sum "$fonts/Phosphor.ttf" "$fonts/Phosphor-Fill.ttf"
fi
