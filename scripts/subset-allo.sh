#!/bin/sh
# Rebuilds src/lib/fonts/allo.woff2: Allo cut down to the characters this site
# uses and its weights from regular up. The full font is several times larger. Run it after
# updating allo-font or adding an icon outside this list.
# Needs: pip install fonttools brotli
set -eu
cd "$(dirname "$0")/.."

PYTHON="${PYTHON:-python3}"
tmp=$(mktemp -d)
trap 'rm -r "$tmp"' EXIT
"$PYTHON" -m fontTools.varLib.instancer --quiet --output "$tmp/allo.ttf" \
	node_modules/allo-font/fonts/webfonts/AlloVariableFriendly.woff2 wght=400:900

# Basic Latin and Latin-1, common punctuation, and Allo's arrows and icons.
"$PYTHON" -m fontTools.subset "$tmp/allo.ttf" \
	--unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018-201D,U+2022,U+2026,U+2190-2199,U+21A9,U+21BA,U+21BB,U+2318,U+2303,U+23CE,U+25A1,U+25B8,U+25CB,U+25CF,U+26A0,U+2713,U+2715" \
	--layout-features="kern,mark,mkmk,ccmp,locl,liga,tnum" \
	--flavor=woff2 \
	--output-file=src/lib/fonts/allo.woff2
cp node_modules/allo-font/OFL.txt src/lib/fonts/OFL.txt
