#!/usr/bin/env bash
set -euo pipefail
EXPECTED_HTML_SHA="465364bacb4721307729fdf1fc495c605df3b0468eea16a261c410a37c48afbf"
EXPECTED_VIDEO_SHA="d52f9d47d94b52568a573f516d95043f812fd25e3391c59e473e5b1513433e16"
VIDEO_SOURCE="https://satvikki.pages.dev/videos/satvikki-promo-final.mp4"
test -s index.html
printf '%s  %s\n' "$EXPECTED_HTML_SHA" "index.html" | sha256sum --check --status
grep -qi '<title>Satvikki' index.html
grep -q 'satvikki-promo-final.mp4' index.html
grep -q 'satvikki-privacy-notice' index.html
mkdir -p dist/videos
cp index.html dist/index.html
curl --fail --location --silent --show-error --retry 3 --connect-timeout 20 --max-time 240 \
  "$VIDEO_SOURCE" --output dist/videos/satvikki-promo-final.mp4
test "$(wc -c < dist/videos/satvikki-promo-final.mp4)" -eq 17430570
printf '%s  %s\n' "$EXPECTED_VIDEO_SHA" "dist/videos/satvikki-promo-final.mp4" | sha256sum --check --status
head -c 12 dist/videos/satvikki-promo-final.mp4 | grep -q 'ftyp'
cp _headers dist/_headers
echo "PASS: committed privacy-safe homepage and verified promotional video."
