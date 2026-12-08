// Favicons and app icons: the Munyao eye on the logo's navy (identity sheet).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const pub = (p) => path.join(import.meta.dirname, "..", "public", p);
const eye = fs.readFileSync(pub("family/eye-linen.svg"), "utf8");
const [vx, vy, vw, vh] = eye.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
const inner = eye.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "").replace(/<title>[^<]*<\/title>/, "");
const tile = (size, w, r) => {
  const s = w / vw, tx = (size - vw * s) / 2 - vx * s, ty = (size - vh * s) / 2 - vy * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#172140"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(5)})">${inner}</g></svg>`;
};
fs.writeFileSync(pub("favicon.svg"), tile(512, 420, 96));
const png = (svg, size, f) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toFile(pub(f));
await png(tile(512, 440, 96), 32, "favicon-32.png");
await png(tile(512, 400, 0), 180, "apple-touch-icon.png");
console.log("icons written");
