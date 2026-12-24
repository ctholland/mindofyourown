#!/bin/sh
# Builds the public site into dist/ from an explicit allowlist. Only dist/ is published
# (netlify.toml: publish = "dist"). Nothing else in the repo is ever served.
# Writes ONLY to dist/ (generated, git-ignored). Never modifies or deletes source files.
set -eu
cd "$(dirname "$0")"

OUT="dist"
rm -rf "./$OUT"
mkdir -p "$OUT"

# Pages: every root .html except internal design references and two retired pages kept as
# source: coaching-conversation.html (redirects to coaching.html) and guide.html, unpublished
# until the guide is finished (redirects to Home). Its cover images are held back below.
for f in *.html; do
  case "$f" in
    MOYO-visual-system.html|thumbnail-mockup.html|coaching-conversation.html|guide.html) continue ;;
  esac
  cp "$f" "$OUT/"
done

# Shared script
cp nav.js "$OUT/"

# Icons and search files
cp favicon.png apple-touch-icon.png robots.txt sitemap.xml "$OUT/"

# Public assets, copied with exclusions (nothing is deleted after the fact).
# images/ source bundles (*.zip) stay out. writing/ is copied whole because its Evidence
# Backend ZIP is linked from two published papers.
tar -cf - --exclude='images/*.zip' --exclude='images/moyosurvivalguide.png' \
  --exclude='images/web/moyosurvivalguide.webp' --exclude='.DS_Store' images writing | tar -xf - -C "$OUT"

echo "build: $(find "$OUT" -type f | wc -l | tr -d ' ') files in $OUT/"
