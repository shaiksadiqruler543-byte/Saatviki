import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const source = "https://72d7bc18.satvikki.pages.dev";
const assets = [
  {
    path: "index.html",
    sha256: "c72e5461946df257c10466bf91bada5df37a3a85d8f792559421cd8accf6a0b6",
    minBytes: 3_000_000,
  },
  {
    path: "videos/satvikki-promo-final.mp4",
    sha256: "d52f9d47d94b52568a573f516d95043f812fd25e3391c59e473e5b1513433e16",
    minBytes: 10_000_000,
  },
];

await mkdir("dist", { recursive: true });
for (const asset of assets) {
  const response = await fetch(new URL(asset.path, source + "/"));
  if (!response.ok) {
    throw new Error(`Source asset ${asset.path} returned HTTP ${response.status}; refusing to publish.`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < asset.minBytes) {
    throw new Error(`Source asset ${asset.path} is unexpectedly small (${bytes.length} bytes).`);
  }
  const digest = createHash("sha256").update(bytes).digest("hex");
  if (digest !== asset.sha256) {
    throw new Error(`Integrity check failed for ${asset.path}; refusing to publish.`);
  }
  const destination = join("dist", asset.path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
  console.log(`Verified and staged ${asset.path} (${bytes.length} bytes; SHA-256 OK)`);
}

const html = await (await import("node:fs/promises")).readFile("dist/index.html", "utf8");
for (const marker of ["Satvikki | Shop All Reusable Essentials", "Share Website", "WhatsApp"]) {
  if (!html.includes(marker)) throw new Error(`Required homepage marker missing: ${marker}`);
}
if (html.includes("VIDEO PLACEHOLDER")) {
  throw new Error("Homepage still contains a video placeholder; refusing to publish.");
}
console.log("Satvikki static build passed all integrity and content checks.");
