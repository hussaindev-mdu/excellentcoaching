import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { prerenderPaths } from "../app/content/paths.ts";

const out = "build/client";
const base = process.env.BASE_PATH || "/";
const site = (process.env.SITE_URL || "https://www.execellentcoaching.com").replace(/\/$/, "");
const subfolder = base.replace(/^\/|\/$/g, "");
const demo = new URL(site).hostname.endsWith(".github.io");

if (subfolder && existsSync(join(out, subfolder))) {
  cpSync(join(out, subfolder), out, { recursive: true, force: true });
  rmSync(join(out, subfolder), { recursive: true });
}

for (const path of prerenderPaths) {
  if (!existsSync(join(out, path, "index.html"))) throw new Error(`Missing prerendered route ${path}`);
}
cpSync(join(out, "404", "index.html"), join(out, "404.html"));
// Keep the prerendered folder so /404/ works when opened directly.
rmSync(join(out, "__spa-fallback.html"), { force: true });
writeFileSync(join(out, ".nojekyll"), "");

const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const legacy = JSON.parse(readFileSync("scripts/legacy-redirects.json", "utf8"));
for (const [from, to] of Object.entries(legacy)) {
  const href = escape(base.replace(/\/$/, "") + to);
  const canonical = escape(site + to.split("#")[0]);
  const robots = demo ? '<meta name="robots" content="noindex">' : "";
  writeFileSync(join(out, from), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page moved</title><link rel="canonical" href="${canonical}">${robots}<meta http-equiv="refresh" content="0; url=${href}"></head><body><a href="${href}">Continue to the new page</a></body></html>`);
}

const urls = prerenderPaths.filter(path => path !== "/404/").map(path => `  <url><loc>${escape(site + path)}</loc></url>`);
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
