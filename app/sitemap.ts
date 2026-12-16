import type { MetadataRoute } from "next";
import { games, visibleCategories } from "@/lib/games";
import { brand } from "@/lib/brand";
import { catSlug } from "@/components/shell";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    ...visibleCategories.map((c) => ({ url: `${base}/category/${catSlug(c)}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...games.map((g) => ({ url: `${base}/game/${g.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...["about", "privacy-policy", "terms-of-service", "dmca", "contact"].map((p) => ({ url: `${base}/${p}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.3 })),
  ];
}
