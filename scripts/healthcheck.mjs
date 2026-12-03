const base = (process.env.SITE_URL || "https://satvikki.pages.dev").replace(/\/$/, "");
const timeoutMs = 15_000;

try {
  const response = await fetch(`${base}/`, {
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: { "user-agent": "Satvikki-Uptime-Monitor/1.0" },
  });

  if (!response.ok) {
    throw new Error(`Homepage returned HTTP ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error(`Homepage returned unexpected content type: ${contentType}`);
  }

  const html = await response.text();
  if (!/Satvikki/i.test(html)) {
    throw new Error("Homepage response does not contain the Satvikki brand marker.");
  }

  console.log(`PASS homepage: HTTP ${response.status}; ${html.length} characters`);
  console.log("Satvikki storefront availability check passed.");
} catch (error) {
  console.error(`FAIL storefront: ${error.message}`);
  process.exit(1);
}
