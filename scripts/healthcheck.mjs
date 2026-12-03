const base = process.env.SITE_URL || "https://satvikki.pages.dev";
const checks = [
  { name: "homepage", url: base + "/", method: "GET" },
  { name: "promotional video", url: base + "/videos/satvikki-promo-final.mp4", method: "HEAD" },
];

let failed = false;
for (const check of checks) {
  try {
    const response = await fetch(check.url, { method: check.method, redirect: "follow" });
    const type = response.headers.get("content-type") || "";
    const length = Number(response.headers.get("content-length") || 0);
    const ok = response.status === 200 &&
      (check.name !== "homepage" || type.includes("text/html")) &&
      (check.name !== "promotional video" || (type.includes("video/mp4") && length > 10_000_000));
    console.log(`${ok ? "PASS" : "FAIL"} ${check.name}: HTTP ${response.status}; type=${type}; bytes=${length}`);
    if (!ok) failed = true;
    if (check.name === "homepage" && ok) {
      const html = await response.text();
      for (const marker of ["Satvikki | Shop All Reusable Essentials", "Share Website"]) {
        if (!html.includes(marker)) {
          console.error(`FAIL homepage content marker missing: ${marker}`);
          failed = true;
        }
      }
    }
  } catch (error) {
    console.error(`FAIL ${check.name}: ${error.message}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log("Satvikki production availability check passed.");
