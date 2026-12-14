import fs from "node:fs";
import path from "node:path";

const ROOT = "D:/cy_code/sea-oa";
const RAW_DIR = path.join(ROOT, "docs/research/crewcn/raw");
const PUBLIC_BASE = path.join(ROOT, "public/sites/crewcn");
const HTML_PATH = path.join(RAW_DIR, "index.html");
const CSS_PATH = path.join(RAW_DIR, "stylesy.css");

const html = fs.readFileSync(HTML_PATH, "utf8");
const css = fs.readFileSync(CSS_PATH, "utf8");

function normalizeAssetUrl(rawUrl, defaultOrigin) {
  let u = rawUrl.trim().replace(/^['"]|['"]$/g, "");
  if (!u || u.startsWith("data:") || u.startsWith("javascript:") || u.startsWith("#")) return null;
  if (u.startsWith("//")) u = "https:" + u;
  else if (u.startsWith("/")) u = defaultOrigin + u;
  else if (!/^https?:\/\//i.test(u)) u = defaultOrigin + "/" + u;
  return u;
}

const assetUrls = new Set();

// 1. From CSS url(...)
for (const m of css.matchAll(/url\(([^)]+)\)/gi)) {
  const full = normalizeAssetUrl(m[1], "https://image.crewcn.com");
  if (full && /\.(png|gif|jpe?g|webp|ico|svg)(\?.*)?$/i.test(full)) {
    assetUrls.add(full);
  }
}

// 2. From HTML src="..." and background="..."
for (const m of html.matchAll(/(?:src|background)\s*=\s*["']([^"']+)["']/gi)) {
  const raw = m[1].trim();
  if (/\.(js|css|asp|html)(\?.*)?$/i.test(raw) && !raw.includes("validatecode.asp")) continue;
  const full = normalizeAssetUrl(raw, "https://www.crewcn.com");
  if (full && (/\.(png|gif|jpe?g|webp|ico|svg)(\?.*)?$/i.test(full) || full.includes("validatecode.asp"))) {
    assetUrls.add(full);
  }
}

// 3. Favicon
assetUrls.add("https://www.crewcn.com/favicon.ico");

// 4. Filter out commented-out CSS holiday banners if not referenced in HTML
const skipUnused = new Set([
  "https://image.crewcn.com/images/newyear2012.gif",
  "https://image.crewcn.com/index.files/body_bg1-2.png",
  "https://image.crewcn.com/index.files/body_bg.png",
  "https://image.crewcn.com/images/2011newyear1.gif",
  "https://image.crewcn.com/images/bot_03.gif",
]);

const finalUrls = [...assetUrls].filter((u) => !skipUnused.has(u));
console.log(`Found ${finalUrls.length} unique asset URLs to download.`);

function toLocalRelPath(fullUrl) {
  const u = new URL(fullUrl);
  if (u.pathname.includes("validatecode.asp")) {
    return "images/validatecode.png";
  }
  let rel = u.pathname.replace(/^\/+/, "");
  return rel;
}

const manifest = [];

async function downloadOne(fullUrl) {
  const relPath = toLocalRelPath(fullUrl);
  const dest = path.join(PUBLIC_BASE, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    const res = await fetch(fullUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Referer: "https://www.crewcn.com/",
      },
    });
    if (!res.ok) {
      manifest.push({ source: fullUrl, local: `/sites/crewcn/${relPath}`, status: res.status, ok: false });
      return;
    }
    const ct = res.headers.get("content-type") || "";
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    manifest.push({
      source: fullUrl,
      local: `/sites/crewcn/${relPath}`,
      status: res.status,
      contentType: ct,
      bytes: buf.length,
      ok: true,
    });
  } catch (err) {
    manifest.push({
      source: fullUrl,
      local: `/sites/crewcn/${relPath}`,
      ok: false,
      error: String(err),
    });
  }
}

// Download in batches of 8
for (let i = 0; i < finalUrls.length; i += 8) {
  await Promise.all(finalUrls.slice(i, i + 8).map(downloadOne));
}

const okCount = manifest.filter((m) => m.ok).length;
const failList = manifest.filter((m) => !m.ok);
fs.writeFileSync(
  path.join(ROOT, "docs/research/crewcn/asset-map.json"),
  JSON.stringify({ total: manifest.length, ok: okCount, failed: failList.length, assets: manifest }, null, 2),
  "utf8"
);

console.log(`Downloaded ${okCount}/${manifest.length} assets. Failed: ${failList.length}`);
if (failList.length > 0) {
  console.log("Failed assets:", failList);
}
