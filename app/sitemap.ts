import type { MetadataRoute } from "next";
import { games, visibleCategories, catSlug } from "@/lib/games";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/all-games`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    ...visibleCategories.map((c) => ({
      url: `${base}/category/${catSlug(c)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${base}/games?section=trending`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${base}/games?section=new`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    ...games.map((g) => ({
      url: `${base}/game/${g.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...["about", "privacy-policy", "terms-of-service", "dmca", "contact"].map((p) => ({
      url: `${base}/${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];
}
