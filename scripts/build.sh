#!/usr/bin/env bash
set -euo pipefail

# Use the latest known-good storefront snapshot. Video content itself is unchanged.
SOURCE="https://ad2ee4b0.satvikki.pages.dev"
mkdir -p dist/videos

curl --fail --location --silent --show-error --retry 3 --connect-timeout 20 --max-time 180 \
  "$SOURCE/index.html" --output dist/index.html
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
echo "PASS: promo MP4 downloaded (" "$VIDEO_BYTES" "bytes) and container signature validated."
