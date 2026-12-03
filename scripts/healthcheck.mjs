const base = (process.env.SITE_URL || "https://satvikki.pages.dev").replace(/\/$/, "");
const attempts = 3;
const timeoutMs = 15_000;

async function requestWithRetry(url, method = "GET") {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        method,
        redirect: "follow",
        signal: AbortSignal.timeout(timeoutMs),
        headers: { "user-agent": "Satvikki-Uptime-Monitor/1.0" },
      });
      if (response.ok) return response;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < attempts) await new Promise(resolve => setTimeout(resolve, attempt * 2500));
  }
  throw new Error(`${url} failed after ${attempts} attempts: ${lastError?.message || "unknown error"}`);
}

let failed = false;
try {
  const response = await requestWithRetry(base + "/");
  const type = response.headers.get("content-type") || "";
  if (!type.includes("text/html")) throw new Error(`Homepage returned unexpected content type: ${type}`);
  const html = await response.text();
  if (!/Satvikki/i.test(html)) throw new Error("Homepage response does not contain the Satvikki brand marker.");
  console.log(`PASS homepage: HTTP ${response.status}; ${html.length} characters`);

  // Check a sample of same-origin product images. Video is deliberately excluded:
  // it is optional and must never mark the storefront itself as unavailable.
  const origin = new URL(base).origin;
  const imageUrls = [...html.matchAll(/<img\\b[^>]*?src\\s*=\\s*["']([^"']+)["']/gi)]
    .map(match => {
      try { return new URL(match[1], base).href; } catch { return null; }
    })
    .filter(url => url && new URL(url).origin === origin && !/\\.mp4(?:$|[?#])/i.test(url));
  const sample = [...new Set(imageUrls)].slice(0, 12);
  for (const url of sample) {
    try {
      const imageResponse = await requestWithRetry(url, "HEAD");
      console.log(`PASS image: HTTP ${imageResponse.status} ${new URL(url).pathname}`);
    } catch (error) {
      console.error(`FAIL image: ${error.message}`);
      failed = true;
    }
  }
  if (sample.length === 0) console.log("INFO no same-origin image URLs found in homepage HTML; inline/external imagery was not probed.");
} catch (error) {
  console.error(`FAIL storefront: ${error.message}`);
  failed = true;
}

if (failed) process.exit(1);
console.log("Satvikki storefront availability check passed.");
