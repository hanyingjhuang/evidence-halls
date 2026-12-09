#!/bin/bash
# Rebuilds ../game.js from main.js and the quests (needs Node.js and npm once, for three.js).
# Fonts and paintings are rebuilt separately with make_assets.py.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$(mktemp -d)"
cd "$WORK"
npm init -y >/dev/null
npm i three@0.170.0 opentype.js@1.3.4 esbuild@0.24.0 --no-audit --no-fund >/dev/null
cp "$HERE/main.js" "$WORK/main.js"
mkdir -p "$WORK/quests"
cp "$HERE/quests/"*.js "$WORK/quests/"
./node_modules/.bin/esbuild main.js --bundle --format=iife --target=es2020 --minify --legal-comments=eof --outfile="$HERE/../game.js"
cd /
rm -rf "$WORK"
echo "game.js rebuilt"
