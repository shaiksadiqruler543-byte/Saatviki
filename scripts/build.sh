#!/usr/bin/env bash
set -euo pipefail
EXPECTED_VIDEO_SHA="d52f9d47d94b52568a573f516d95043f812fd25e3391c59e473e5b1513433e16"

test -s index.html
test -s videos/satvikki-promo-final.mp4
printf '%s  %s\n' "$EXPECTED_VIDEO_SHA" "videos/satvikki-promo-final.mp4" | sha256sum --check --status
node scripts/validate-html.mjs index.html
node --check scripts/healthcheck.mjs
grep -qi '<title>Satvikki' index.html
grep -q 'satvikki-promo-final.mp4' index.html
grep -q 'data-satvikki-video-action="play"' index.html
grep -q 'data-satvikki-video-action="sound"' index.html
grep -q 'data-satvikki-video-action="fullscreen"' index.html
grep -q 'satvikki-privacy-notice' index.html
grep -q '2 pads + hygiene kit' index.html
! grep -q 'satvikki-film-02.mp4' index.html
head -c 12 videos/satvikki-promo-final.mp4 | grep -q 'ftyp'

rm -rf dist
mkdir -p dist/videos
cp index.html dist/index.html
cp videos/satvikki-promo-final.mp4 dist/videos/satvikki-promo-final.mp4
cp _headers dist/_headers
sha256sum index.html videos/satvikki-promo-final.mp4
test -s dist/index.html
test -s dist/videos/satvikki-promo-final.mp4
echo "PASS: self-contained Satvikki build; no production source downloads."
