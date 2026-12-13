// Generates static assets from the built site with a local Chrome install.
// No npm dependencies. Run after `npm run build`:
//
//   npm run assets            (uses google-chrome, or set CHROME=/path/to/chrome)
//
// Outputs (committed to public/):
//   luka_butskhrikidze_resume.pdf   text-based PDF printed from /resume/
//   og.png                          1200x630 Open Graph image
//   apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico

import { createServer } from "node:http";
import { readFile, writeFile, rm, mkdtemp } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname } from "node:path";
import { tmpdir } from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { person, summary } from "../src/data/profile.ts";

const execFileAsync = promisify(execFile);

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
const pub = join(root, "public");
const chrome = process.env.CHROME || "google-chrome";

if (!existsSync(join(dist, "resume", "index.html"))) {
  console.error("dist/resume/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
};

const extra = new Map(); // in-memory pages for OG and icons

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (extra.has(url.pathname)) {
    res.writeHead(200, { "Content-Type": types[".html"] });
    return res.end(extra.get(url.pathname));
  }
  let file = join(dist, decodeURIComponent(url.pathname));
  if (file.endsWith("/")) file = join(file, "index.html");
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const profileDir = await mkdtemp(join(tmpdir(), "chrome-assets-"));

async function runChrome(args) {
  await execFileAsync(chrome, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--user-data-dir=${profileDir}`,
    "--virtual-time-budget=3000",
    ...args,
  ]);
}

const fontFace = `@font-face{font-family:Inter;font-weight:100 900;src:url(/fonts/inter-latin-var.woff2) format("woff2")}`;

// ---- OG image ------------------------------------------------------------
const site = person.url.replace(/^https?:\/\//, "");
extra.set(
  "/__og.html",
  `<!doctype html><html><head><meta charset="utf-8"><style>${fontFace}
  *{margin:0;box-sizing:border-box}
  html,body{width:1200px;height:630px}
  body{font-family:Inter,sans-serif;background:#fafaf9;color:#18181b;padding:80px 88px;display:flex;flex-direction:column;justify-content:space-between;border-top:16px solid #1d4ed8}
  .name{font-size:76px;font-weight:650;letter-spacing:-0.03em;line-height:1.05}
  .role{margin-top:20px;font-size:36px;font-weight:550;color:#1d4ed8;letter-spacing:-0.01em}
  .sum{margin-top:32px;font-size:28px;line-height:1.4;color:#52525b;max-width:980px}
  .foot{display:flex;justify-content:space-between;font-size:24px;color:#52525b;font-family:ui-monospace,monospace}
  </style></head><body>
  <div><div class="name">${person.name}</div><div class="role">${person.role}</div>
  <div class="sum">${summary}</div></div>
  <div class="foot"><span>${site}</span><span>${person.location}</span></div>
  </body></html>`,
);
await runChrome([`--screenshot=${join(pub, "og.png")}`, "--window-size=1200,630", `${base}/__og.html`]);
console.log("og.png");

// ---- Icons ---------------------------------------------------------------
const svg = await readFile(join(pub, "favicon.svg"), "utf8");
const tmpIcons = await mkdtemp(join(tmpdir(), "icons-"));
for (const [name, size] of [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["__favicon-32.png", 32],
]) {
  // Apple touch icons should be square without transparency; others keep rounded corners.
  const markup = name.startsWith("apple") ? svg.replace('rx="14"', 'rx="0"') : svg;
  extra.set(
    `/__icon-${size}.html`,
    `<!doctype html><html><head><style>${fontFace}*{margin:0}html,body{width:${size}px;height:${size}px;background:transparent;overflow:hidden}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${markup}</body></html>`,
  );
  const out = name.startsWith("__") ? join(tmpIcons, name) : join(pub, name);
  await runChrome([
    `--screenshot=${out}`,
    `--window-size=${size},${size}`,
    "--default-background-color=00000000",
    `${base}/__icon-${size}.html`,
  ]);
  console.log(name);
}

// favicon.ico with a single embedded 32x32 PNG (supported by all current browsers)
const png = await readFile(join(tmpIcons, "__favicon-32.png"));
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14); // size
header.writeUInt32LE(22, 18); // offset
await writeFile(join(pub, "favicon.ico"), Buffer.concat([header, png]));
console.log("favicon.ico");

// ---- Resume PDF ----------------------------------------------------------
await runChrome([
  `--print-to-pdf=${join(pub, "luka_butskhrikidze_resume.pdf")}`,
  "--no-pdf-header-footer",
  `${base}/resume/`,
]);
console.log("luka_butskhrikidze_resume.pdf");

server.close();
await rm(profileDir, { recursive: true, force: true });
await rm(tmpIcons, { recursive: true, force: true });
