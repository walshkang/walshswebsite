import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "_site");

const FILES = [
  "index.html",
  "resume.html",
  "trains.js",
  "CNAME",
  ".nojekyll",
  "robots.txt",
  "llms.txt",
  "Walsh-Kang-Resume.pdf",
  "favicon.ico",
  "apple-touch-icon.png",
  "og-image.png",
];

const DIRS = ["lovable-uploads", "data"];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const file of FILES) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(OUT, file));
  }
}

for (const dir of DIRS) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(OUT, dir), {
      recursive: true,
      filter: (p) => path.basename(p) !== ".DS_Store",
    });
  }
}

fs.copyFileSync(path.join(OUT, "index.html"), path.join(OUT, "404.html"));
console.log(`Staged clean static site into ${OUT}`);
