#!/usr/bin/env bash
set -euo pipefail

# Use the latest known-good storefront snapshot. Existing video content is unchanged.
SOURCE="https://ad2ee4b0.satvikki.pages.dev"
mkdir -p dist/videos

echo "Fetching storefront homepage from deployment root..."
curl --fail --location --silent --show-error --retry 3 --connect-timeout 20 --max-time 180 \
  "$SOURCE/" --output dist/index.html

echo "Fetching existing promotional video asset..."
curl --fail --location --silent --show-error --retry 3 --connect-timeout 20 --max-time 240 \
  "$SOURCE/videos/satvikki-promo-final.mp4" --output dist/videos/satvikki-promo-final.mp4

HTML_BYTES="$(wc -c < dist/index.html)"
VIDEO_BYTES="$(wc -c < dist/videos/satvikki-promo-final.mp4)"
test "$HTML_BYTES" -gt 3000000
test "$VIDEO_BYTES" -gt 10000000
grep -qi '<title>Satvikki' dist/index.html
grep -q 'videos/satvikki-promo-final.mp4' dist/index.html
head -c 12 dist/videos/satvikki-promo-final.mp4 | grep -q 'ftyp'

echo "PASS: homepage downloaded (" "$HTML_BYTES" "bytes) and title validated."
echo "PASS: existing promo MP4 staged (" "$VIDEO_BYTES" "bytes); no video edits made."
