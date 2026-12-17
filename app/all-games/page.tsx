import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { games, visibleCategories, catSlug } from "@/lib/games";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `All Games — Play ${games.length} Free Online Games | ${SITE_NAME}`,
  description: `Browse every free online game on ${SITE_NAME}, grouped by category. Play instantly in your browser — no download, no sign-up.`,
  alternates: { canonical: "/all-games" },
  openGraph: {
    title: `All Games | ${SITE_NAME}`,
    description: `Browse every free online game on ${SITE_NAME}, grouped by category.`,
    type: "website",
    url: "/all-games",
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image", title: `All Games | ${SITE_NAME}` },
};

/** Crawlable HTML directory: every game reachable in one click. */
export default function AllGamesPage() {
  return (
    <Shell>
      <h1 className="text-3xl font-black tracking-tight text-navy sm:text-4xl">All Games</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/60">
        All {games.length} free games on {SITE_NAME}, grouped by category — play instantly, no download.
      </p>
      {visibleCategories.map((cat) => {
        const items = games.filter((g) => g.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className="mt-8">
            <h2 className="text-xl font-black tracking-tight text-navy">
              <Link href={`/category/${catSlug(cat)}`} className="hover:text-cyan2">
                {cat} Games
              </Link>{" "}
              <span className="text-sm font-bold text-navy/45">({items.length})</span>
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-3 lg:grid-cols-4">
              {items.map((g) => (
                <li key={g.slug}>
                  <Link href={`/game/${g.slug}`} className="font-semibold text-navy/75 hover:text-cyan2">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Shell>
  );
}
