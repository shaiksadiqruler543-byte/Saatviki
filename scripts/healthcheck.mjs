const base = (process.env.SITE_URL || "https://satvikki.pages.dev").replace(/\/$/, "");
const timeoutMs = 15_000;
const expectedVideoBytes = "17430570";
const maxAttempts = 8;
const retryDelayMs = 15_000;

async function request(path, options = {}) {
  const { headers = {}, ...rest } = options;
  return fetch(base + path, {
    ...rest,
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "user-agent": "Satvikki-Uptime-Monitor/2.1", ...headers },
  });
}

async function checkOnce() {
  const response = await request("/");
  if (!response.ok) throw new Error("Homepage returned HTTP " + response.status);

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error("Homepage returned unexpected content type: " + contentType);
  }

  const html = await response.text();
  const requiredMarkers = [
    /data-satvikki-video-action="play"/i,
    /data-satvikki-video-action="sound"/i,
    /data-satvikki-video-action="fullscreen"/i,
    /<title>Satvikki/i,
    /satvikki-privacy-notice/i,
    /2 pads \+ hygiene kit/i,
    /videos\/satvikki-promo-final\.mp4/i,
  ];
  for (const marker of requiredMarkers) {
    if (!marker.test(html)) throw new Error("Homepage is missing required marker: " + marker);
  }
  if (/satvikki-film-02\.mp4/i.test(html)) {
    throw new Error("Homepage references an unavailable second promotional video.");
  }
  if (/buyer(Name|Phone|Pin|Address)/i.test(html)) {
    throw new Error("Homepage contains customer delivery-detail form fields.");
  }

  const securityHeaders = [
    ["x-content-type-options", "nosniff"],
    ["referrer-policy", "strict-origin-when-cross-origin"],
    ["x-frame-options", "SAMEORIGIN"],
  ];
  for (const [name, expected] of securityHeaders) {
    const actual = response.headers.get(name);
    if (!actual || actual.toLowerCase() !== expected.toLowerCase()) {
      throw new Error("Missing or incorrect security header " + name + ": " + actual);
    }
  }
  if (!response.headers.get("permissions-policy")) {
    throw new Error("Missing Permissions-Policy response header.");
  }

  const video = await request("/videos/satvikki-promo-final.mp4", { method: "HEAD" });
  if (!video.ok) throw new Error("Promotional video returned HTTP " + video.status);
  const videoType = video.headers.get("content-type") || "";
  if (!videoType.includes("video/mp4")) {
    throw new Error("Promotional video returned unexpected content type: " + videoType);
  }
  const videoBytes = video.headers.get("content-length");
  if (videoBytes && videoBytes !== expectedVideoBytes) {
    throw new Error("Promotional video size mismatch: " + videoBytes);
  }

  console.log("PASS homepage: HTTP " + response.status + "; privacy markers and security headers verified.");
  console.log("PASS promotional video: HTTP " + video.status + "; " + videoType + "; " + (videoBytes || "size not reported") + " bytes.");
}

let lastError;
for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
  try {
    await checkOnce();
    console.log("Satvikki production health check passed.");
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.error("Attempt " + attempt + "/" + maxAttempts + " failed: " + error.message);
    if (attempt < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, retryDelayMs));
    }
  }
}

console.error("FAIL storefront after retries: " + lastError.message);
process.exit(1);
