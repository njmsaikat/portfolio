// Writes a 480 px-wide "<name>-480.webp" next to every project screenshot in
// public/images/projects, so phones get a small file (lib/image-loader.ts
// picks it via srcset). Run after adding a screenshot: npm run thumbs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public/images/projects");
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".webp") || file.endsWith("-480.webp")) continue;
  const out = path.join(dir, file.replace(/\.webp$/, "-480.webp"));
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(path.join(dir, file)).mtimeMs) continue;
  await sharp(path.join(dir, file)).resize({ width: 480 }).webp({ quality: 78 }).toFile(out);
  console.log("thumbs:", path.basename(out));
}
