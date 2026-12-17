// Usage: npm run indexnow -- --dry-run   (list URLs, submit nothing)
//        npm run indexnow                (submit sitemap URLs to IndexNow)
// Env: NEXT_PUBLIC_SITE_URL (or SITE_URL), NEXT_PUBLIC_INDEXNOW_KEY.
import { readFileSync, readdirSync } from "node:fs";

const dryRun = process.argv.includes("--dry-run");
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://playvortex-portal.vercel.app").replace(/\/$/, "");
let key = process.env.NEXT_PUBLIC_INDEXNOW_KEY;
if (!key) {
  const file = readdirSync(new URL("../public/", import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (!file) throw new Error("No IndexNow key file found in public/");
  key = readFileSync(new URL(`../public/${file}`, import.meta.url), "utf8").trim();
}
const xml = await (await fetch(`${siteUrl}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
console.log(`${urlList.length} URLs from ${siteUrl}/sitemap.xml`);
if (dryRun) {
  console.log(urlList.slice(0, 5).join("\n"), "\n… dry run, nothing submitted");
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(siteUrl).host, key, keyLocation: `${siteUrl}/${key}.txt`, urlList }),
});
console.log("IndexNow status:", res.status, await res.text());
if (!res.ok) process.exit(1);
