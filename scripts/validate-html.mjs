import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const file = process.argv[2] ?? "index.html";
const html = await readFile(file, "utf8");

assert.match(html, /<title>Satvikki/i, "Missing Satvikki page title");
assert.match(html, /satvikki-privacy-notice/i, "Missing customer privacy notice");
assert.match(html, /2 pads \+ hygiene kit/i, "Menstrual kit listing does not match the approved pack");
assert.match(html, /videos\/satvikki-promo-final\.mp4/i, "Missing approved promotional film");
assert.match(html, /data-satvikki-video-action="play"/i, "Missing play/pause control");
assert.match(html, /data-satvikki-video-action="sound"/i, "Missing sound toggle control");
assert.match(html, /data-satvikki-video-action="fullscreen"/i, "Missing fullscreen control");
assert.match(html, /video.muted=!turnSoundOn/i, "Sound toggle must change the video mute state");
assert.match(html, /video.requestFullscreen\(\)/i, "Fullscreen control must call the browser fullscreen API");
assert.doesNotMatch(html, /satvikki-film-02\.mp4/i, "Found a reference to the unavailable second film");
assert.doesNotMatch(html, /buyer(Name|Phone|Pin|Address)/i, "Website must not collect customer delivery details");
assert.doesNotMatch(html, /razorpay|stripe|supabase|firebase/i, "Unexpected payment or backend integration marker");
assert.doesNotMatch(html, /<script\b[^>]*\bsrc=/i, "External script dependencies are not approved");

const videoSources = [...html.matchAll(/<source\b[^>]*src=["']([^"']+)["'][^>]*type=["']video\/mp4["']/gi)].map(match => match[1]);
assert.deepEqual(videoSources, ["videos/satvikki-promo-final.mp4"], "Only the committed, verified promotional film may be referenced");

const scriptBlocks = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptBlocks.length > 0, "No inline storefront scripts found");
for (let index = 0; index < scriptBlocks.length; index += 1) {
  const source = scriptBlocks[index][1].trim();
  if (source) new Script(source, { filename: file + ":inline-script-" + (index + 1) });
}

console.log("PASS: " + scriptBlocks.length + " inline script blocks parse; storefront privacy, product, media and integration checks passed.");
