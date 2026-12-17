// Single source of truth for brand + domain. Rebrand / move domain by
// changing NEXT_PUBLIC_SITE_NAME and NEXT_PUBLIC_SITE_URL in Vercel and
// redeploying — no code edits needed. NOTE: NEXT_PUBLIC_* values are
// baked in at build time, so a redeploy is required after changing them.
function normalizeUrl(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    return `${url.protocol}//${url.host}`;
  } catch {
    return undefined;
  }
}

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "PlayVortex";
export const SITE_URL =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  "https://playvortex-portal.vercel.app";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "support@playvortex.com";
// Public by design: IndexNow keys are published at /<key>.txt to prove
// domain ownership. If you rotate it, rename the file in public/ too.
export const INDEXNOW_KEY = process.env.NEXT_PUBLIC_INDEXNOW_KEY?.trim() || "dfd7a5e86b6695adfee6e6e3a6bdcd8b";
export const SITE_TAGLINE = "Play free browser games — no download";
