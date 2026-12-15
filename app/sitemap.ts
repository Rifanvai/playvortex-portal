import type { MetadataRoute } from "next";
import { games, categories } from "@/lib/games";
import { brand } from "@/lib/brand";
import { catSlug } from "@/components/shell";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = brand.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    ...categories.filter((c) => games.some((g) => g.category === c)).map((c) => ({ url: `${base}/category/${catSlug(c)}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...games.map((g) => ({ url: `${base}/game/${g.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...["about", "privacy-policy", "terms-of-service", "dmca", "contact"].map((p) => ({ url: `${base}/${p}`, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
