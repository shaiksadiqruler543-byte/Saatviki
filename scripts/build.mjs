import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const source = "https://72d7bc18.satvikki.pages.dev";
const assets = [
  { path: "index.html", minBytes: 3_000_000 },
  { path: "videos/satvikki-promo-final.mp4", minBytes: 10_000_000 },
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
  if (asset.path.endsWith(".mp4") && bytes.subarray(4, 8).toString("ascii") !== "ftyp") {
    throw new Error("Promotional video is not a valid MP4 file; refusing to publish.");
  }
  const destination = join("dist", asset.path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
  console.log(`Downloaded and staged ${asset.path} (${bytes.length} bytes)`);
}

const html = await (await import("node:fs/promises")).readFile("dist/index.html", "utf8");
for (const marker of ["Satvikki | Shop All Reusable Essentials", "shareWebsite()", "WhatsApp", "videos/satvikki-promo-final.mp4"]) {
  if (!html.includes(marker)) throw new Error(`Required homepage marker missing: ${marker}`);
}
console.log("Satvikki static build passed size, format, and homepage-content checks.");
