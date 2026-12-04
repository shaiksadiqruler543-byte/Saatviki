#!/usr/bin/env bash
set -euo pipefail

# Fully self-contained static build: all production assets come from Git.
EXPECTED_HTML_SHA="465364bacb4721307729fdf1fc495c605df3b0468eea16a261c410a37c48afbf"
EXPECTED_VIDEO_SHA="d52f9d47d94b52568a573f516d95043f812fd25e3391c59e473e5b1513433e16"

test -s index.html
test -s videos/satvikki-promo-final.mp4
printf '%s  %s\n' "$EXPECTED_HTML_SHA" "index.html" | sha256sum --check --status
printf '%s  %s\n' "$EXPECTED_VIDEO_SHA" "videos/satvikki-promo-final.mp4" | sha256sum --check --status
grep -qi '<title>Satvikki' index.html
grep -q 'satvikki-promo-final.mp4' index.html
grep -q 'satvikki-privacy-notice' index.html
head -c 12 videos/satvikki-promo-final.mp4 | grep -q 'ftyp'

rm -rf dist
mkdir -p dist/videos
cp index.html dist/index.html
cp videos/satvikki-promo-final.mp4 dist/videos/satvikki-promo-final.mp4
cp _headers dist/_headers

test -s dist/index.html
test -s dist/videos/satvikki-promo-final.mp4
echo "PASS: self-contained Satvikki build; no production source downloads."
