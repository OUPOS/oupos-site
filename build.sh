#!/bin/sh
# Cloudflare Pages build: copy ONLY public web files into dist/.
# Pages settings: Build command = "sh build.sh", Build output directory = "dist".
# Without this, the output directory is the repo root and Pages publishes
# the build's .git/ folder and internal *.md notes to the world.
set -eu
rm -rf dist
mkdir -p dist
find . \( -path ./.git -o -path ./.github -o -path ./dist -o -path ./node_modules \) -prune -o \
  -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.svg' \
          -o -name '*.png' -o -name '*.jpg' -o -name '*.jpeg' -o -name '*.webp' -o -name '*.gif' -o -name '*.ico' \
          -o -name '*.woff' -o -name '*.woff2' -o -name '*.xml' -o -name '*.json' -o -name '*.webmanifest' \
          -o -name 'robots.txt' -o -name 'llms.txt' -o -name '_headers' -o -name '_redirects' \) \
  -print | while IFS= read -r f; do
    mkdir -p "dist/$(dirname "$f")"
    cp "$f" "dist/$f"
  done
# Fail the build (keeping the old deployment live) if anything private slipped in.
if find dist \( -name '.git' -o -name '*.md' -o -name '.env*' -o -name '.gitignore' \) | grep -q .; then
  echo "build.sh: private files found in dist/, refusing to publish" >&2
  exit 1
fi
echo "build.sh: $(find dist -type f | wc -l) files ready in dist/"
