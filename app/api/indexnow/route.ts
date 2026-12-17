import { NextResponse } from "next/server";
import { INDEXNOW_KEY, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-dynamic";

/** Status only — never submits on GET. */
export async function GET() {
  return NextResponse.json({
    siteUrl: SITE_URL,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    submit: "POST with Authorization: Bearer <INDEXNOW_SUBMIT_SECRET>, or run: npm run indexnow",
  });
}

/** Batch-submit every sitemap URL to IndexNow (Bing/Yandex partners).
 *  Guarded by INDEXNOW_SUBMIT_SECRET so the public cannot trigger it. */
export async function POST(request: Request) {
  const secret = process.env.INDEXNOW_SUBMIT_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "INDEXNOW_SUBMIT_SECRET is not set" }, { status: 501 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const xml = await (await fetch(`${SITE_URL}/sitemap.xml`, { cache: "no-store" })).text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
  const host = new URL(SITE_URL).host;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return NextResponse.json({ submitted: urlList.length, indexNowStatus: res.status }, { status: res.ok ? 200 : 502 });
}
