// Link-preview card (1200x630) for the hub. Needs Google Chrome (set CHROME_PATH).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const root = path.join(import.meta.dirname, "..");
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const logo = "file://" + path.join(root, "public/family/munyao-logo-color.svg");
const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=block" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:radial-gradient(900px 400px at 15% 0%,rgba(58,120,184,.25),transparent 70%),#0b1020;font-family:Montserrat,sans-serif;display:flex;align-items:center;gap:72px;padding:0 90px;color:#f7f0e3}
img{height:470px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.5))}h1{font-size:76px;line-height:1.02;font-weight:700}p{margin-top:22px;font-size:34px;color:#f2cf1d;font-weight:600}small{display:block;margin-top:40px;font-size:18px;letter-spacing:.2em;color:#a4acc2;text-transform:uppercase}
</style></head><body><img src="${logo}"><div><h1>Zikki<br>Munyao</h1><p>Follow your excitement.</p><small>${process.env.HUB_HOST || "munyao.co"}</small></div></body></html>`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
fs.writeFileSync(path.join(tmp, "c.html"), html);
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=6000", `--screenshot=${path.join(tmp, "c.png")}`, "file://" + path.join(tmp, "c.html")], { stdio: "ignore" });
fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
await sharp(path.join(tmp, "c.png")).resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(root, "public/og/default.jpg"));
fs.rmSync(tmp, { recursive: true });
console.log("og card written");
