// Generates the resized images that the exported pages in `out/` ask for (see lib/image-loader.ts).
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

const OUT_DIR = "out";
const PUBLIC_DIR = "public";

const files = await fs.readdir(OUT_DIR, { recursive: true });
const urls = new Set();
for (const file of files.filter((file) => file.endsWith(".html"))) {
  const html = await fs.readFile(path.join(OUT_DIR, file), "utf8");
  for (const [url] of html.matchAll(/\/_img\/\d+\/[^\s"'\\,&]+\.webp/g)) urls.add(url);
}

const queue = [...urls];
async function work() {
  for (let url = queue.pop(); url; url = queue.pop()) {
    const [, width, source] = url.match(/^\/_img\/(\d+)(\/.+)\.webp$/);
    const target = path.join(OUT_DIR, decodeURI(url));
    await fs.mkdir(path.dirname(target), { recursive: true });
    await sharp(path.join(PUBLIC_DIR, decodeURI(source)))
      .resize({ width: Number(width), withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(target);
  }
}
await Promise.all(Array.from({ length: Math.max(1, os.availableParallelism() >> 1) }, work));

console.log(`Resized ${urls.size} images`);
