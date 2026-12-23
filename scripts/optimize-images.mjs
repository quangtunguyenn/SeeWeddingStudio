// Tối ưu ảnh gốc (photos/) -> public/images/*.webp với tên có nghĩa.
// Chạy: node scripts/optimize-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "photos";
const OUT = "public/images";
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".jpg") && f !== "cover.jpg").sort();

const groups = {
  dresses: { "ao-dai-do": [1, 11], "ao-dai-hong": [2, 3, 7, 8, 9, 13], "ao-dai-trang-sen": [4, 5, 6, 12], "vay-cape-ren": [14, 15, 21, 25], "vay-ngan-ren": [16, 17, 18, 19], "ao-dai-xanh-ngoc": [20, 22, 23, 24, 26] },
  concepts: { classic: [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42], garden: [44, 47, 48, 49, 50, 56, 59, 60], red: [51, 52, 54, 55, 57, 58, 61, 62, 64, 65, 67, 68, 69], sen: [70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 81, 82, 83, 84] },
};

for (const [folder, sets] of Object.entries(groups)) {
  fs.mkdirSync(path.join(OUT, folder), { recursive: true });
  for (const [name, idxs] of Object.entries(sets)) {
    let n = 1;
    for (const i of idxs) {
      const out = path.join(OUT, folder, `${name}-${String(n++).padStart(2, "0")}.webp`);
      await sharp(path.join(SRC, files[i])).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(out);
    }
  }
}
fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });
fs.copyFileSync("favicon-see/logo-trong-suot-512x512.png", path.join(OUT, "brand/logo.png"));
// Ảnh cover (bố cục "the Romance memories") — giữ nguyên khổ 2048x1152, không cắt
await sharp(path.join(SRC, "cover.jpg")).webp({ quality: 84, effort: 6, smartSubsample: true }).toFile(path.join(OUT, "brand/cover.webp"));
console.log("done");
