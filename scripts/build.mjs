// Builds two copies of the game from src/index.html:
//   site/  the website (upload to Netlify). Loads Python and fonts from the internet.
//   www/   the Android app. Python engine and fonts are bundled, so it works offline.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const root = new URL("..", import.meta.url).pathname;
const src = readFileSync(join(root, "src/index.html"), "utf8");
const nm = (p) => join(root, "node_modules", p);

// src/index.html starts with head material (title, meta, fonts, style) followed by the app markup.
const split = src.indexOf('<div id="app"');
if (split < 0) throw new Error('src/index.html must contain <div id="app">');
const headPart = src.slice(0, split).replace(/<meta name="claude:[^>]*>\s*/g, "");
const bodyPart = src.slice(split);

const page = (head, body, extraHead = "") => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Python Quest: learn Python by playing. ${(src.match(/\{ id:"/g) || []).length} levels, real code, XP, streaks and trophies.">
<meta name="theme-color" content="#2E69B0">
<link rel="icon" href="icon.png">${extraHead}
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);color-scheme:light}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
${head.trim()}
</head>
<body>
${body.trim()}
</body>
</html>
`;

function fresh(dir) { rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); }

/* ---------- website ---------- */
const site = join(root, "site");
fresh(site);
const siteHtml = page(headPart, bodyPart, `
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">`);
writeFileSync(join(site, "index.html"), siteHtml);
copyFileSync(join(root, "assets/icon-512.png"), join(site, "icon.png"));
copyFileSync(join(root, "assets/icon-192.png"), join(site, "icon-192.png"));
copyFileSync(join(root, "assets/icon-maskable-512.png"), join(site, "icon-maskable-512.png"));

// Installable web app: manifest + a service worker that keeps the game, the Python engine and fonts for offline play.
writeFileSync(join(site, "manifest.webmanifest"), JSON.stringify({
  name: "Python Quest", short_name: "Python Quest", description: "Learn Python by playing.",
  start_url: "./", scope: "./", display: "standalone", orientation: "any",
  background_color: "#EDF1F7", theme_color: "#2E69B0", categories: ["education", "games"],
  icons: [
    { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2));
const cdn = [...new Set([...src.matchAll(/https:\/\/cdn\.jsdelivr\.net\/npm\/[^"'`\s]+/g)].map(m => m[0]))];
const fontCss = (headPart.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/) || [])[0];
const version = createHash("sha256").update(siteHtml + readFileSync(join(root, "src/privacy.html"), "utf8")).digest("hex").slice(0, 12);
writeFileSync(join(site, "sw.js"), `// Python Quest service worker (made by scripts/build.mjs). Version ${version}.
const CACHE = "pq-${version}";
const SHELL = ["./", "index.html", "privacy.html", "icon.png", "icon-192.png", "manifest.webmanifest"];
const CDN = ${JSON.stringify(fontCss ? [...cdn, fontCss.replace(/&amp;/g, "&")] : cdn, null, 2)};
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL);
  await Promise.all(CDN.map(u => fetch(u, {mode: "cors"}).then(r => r.ok && c.put(u, r)).catch(() => {})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("pq-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
async function networkFirst(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error("slow")), 4000))]);
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (e) { return (await c.match(req, {ignoreSearch: true})) || (await c.match("index.html")) || Response.error(); }
}
async function cacheFirst(req) {
  const c = await caches.open(CACHE), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req); if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r;
}
async function staleWhileRevalidate(req) {
  const c = await caches.open(CACHE), hit = await c.match(req);
  const fresh = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
  return hit || fresh;
}
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.endsWith(".apk")) return;
    if (req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith(".html")) return e.respondWith(networkFirst(req));
    return e.respondWith(staleWhileRevalidate(req));
  }
  // pinned library versions and fonts never change, so the cached copy is always right
  if (/^(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) return e.respondWith(cacheFirst(req));
});
`);
const privacy = readFileSync(join(root, "src/privacy.html"), "utf8");
if (privacy.includes("CONTACT_EMAIL")) console.warn("warning: src/privacy.html still says CONTACT_EMAIL — put your contact email there before going live");
writeFileSync(join(site, "privacy.html"), privacy);
const apk = join(root, "python-quest.apk");
if (existsSync(apk)) { copyFileSync(apk, join(site, "python-quest.apk")); console.log("site: included python-quest.apk"); }
else if (!/const APK_URL = "https?:/.test(src)) console.log("site: no python-quest.apk yet — the download card will say 'Coming soon' until you add it");

/* ---------- Android app ---------- */
const www = join(root, "www");
fresh(www);
mkdirSync(join(www, "vendor")); mkdirSync(join(www, "fonts"));
copyFileSync(nm("skulpt/dist/skulpt.min.js"), join(www, "vendor/skulpt.min.js"));
copyFileSync(nm("skulpt/dist/skulpt-stdlib.js"), join(www, "vendor/skulpt-stdlib.js"));
for (const f of ["firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js"]) copyFileSync(nm("firebase/" + f), join(www, "vendor", f));

const fonts = [
  ["Bungee", "bungee", [400]],
  ["Nunito", "nunito", [400, 600, 700, 800]],
  ["JetBrains Mono", "jetbrains-mono", [400, 600]],
];
let css = "";
for (const [family, pkg, weights] of fonts) for (const w of weights) {
  const file = `${pkg}-latin-${w}-normal.woff2`;
  copyFileSync(nm(`@fontsource/${pkg}/files/${file}`), join(www, "fonts", file));
  css += `@font-face{font-family:"${family}";font-style:normal;font-weight:${w};font-display:swap;src:url(${file}) format("woff2")}\n`;
}
writeFileSync(join(www, "fonts/fonts.css"), css);

let appHead = headPart
  .replace(/<link rel="preconnect"[^>]*>\s*/g, "")
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
let appBody = bodyPart
  .replace("const IN_APP = false;", "const IN_APP = true;")
  .replace("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js", "vendor/skulpt.min.js")
  .replace("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js", "vendor/skulpt-stdlib.js")
  .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/firebase@[\d.]+\/(firebase-[a-z]+-compat\.js)/g, "vendor/$1");
for (const must of ["const IN_APP = true;", '"vendor/skulpt.min.js"', '"vendor/skulpt-stdlib.js"', '"vendor/firebase-auth-compat.js"']) {
  if (!appBody.includes(must)) throw new Error("Android build: could not set " + must + " — did src/index.html change?");
}
if (!appHead.includes("fonts/fonts.css")) throw new Error("Android build: could not swap the Google Fonts link");
writeFileSync(join(www, "index.html"), page(appHead, appBody));
copyFileSync(join(root, "assets/icon-512.png"), join(www, "icon.png"));
writeFileSync(join(www, "privacy.html"), privacy);
console.log("built site/ (website) and www/ (Android app)");
