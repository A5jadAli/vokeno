# Phosphor icons

The icon fonts (spec §5, Icons), regular and fill, cut down to the icons in `scripts/fonts/phosphor-icons.txt` by `scripts/fonts/make-phosphor.sh`, which also writes `src/components/icon-glyphs.json`. Do not edit them by hand; change the list, run the script, and `--check` to prove the committed files match.

- Source: `@phosphor-icons/web` 2.1.2 from npm, tarball sha256 `40e3096099ca818c047979cece6a3764944d5200c67b64092f7bcd8bcd1d2b08`.
- Tool: fonttools 4.62.1 `pyftsubset`, with `SOURCE_DATE_EPOCH=0`.
- Licence: MIT, in `LICENSE` from the package.
