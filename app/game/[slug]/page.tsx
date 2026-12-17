import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { games } from "@/lib/games";
import { brand } from "@/lib/brand";
import { faqFor, gameOgImage, siteUrl } from "@/lib/seo";
import Player from "./player";

export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) return { title: `Game not found | ${brand.name}` };
  const title = `Play ${game.title} Online Free — No Download | ${brand.name}`;
  const description = `Play ${game.title} online free on ${brand.name}! Instant browser gameplay with fullscreen mode, smooth controls, and no downloads required on mobile, tablet, or desktop.`;
  return {
    title,
    description,
    keywords: [game.title, `${game.title} online`, "free online games", game.category, ...game.tags],
    alternates: { canonical: `/game/${game.slug}` },
    openGraph: { title, description, type: "website", url: `/game/${game.slug}`, siteName: brand.name, images: [{ url: gameOgImage(game), alt: `Play ${game.title} online free` }] },
    twitter: { card: "summary_large_image", title, description, images: [gameOgImage(game)] },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const similar = [
    ...games.filter((g) => g.category === game.category && g.slug !== game.slug),
    ...games.filter((g) => g.category !== game.category && (g.trending || g.featured)),
  ].slice(0, 12);

  const base = siteUrl;
  const pageUrl = `${base}/game/${game.slug}`;
  const catSlug = game.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  // No aggregateRating: no real ratings exist yet (real-data rule).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name: game.title,
        description: game.description,
        image: gameOgImage(game),
        genre: game.category,
        url: pageUrl,
        author: { "@type": "Person", name: game.source },
        inLanguage: "en",
        isAccessibleForFree: true,
        gamePlatform: ["Web Browser", "Mobile", "Desktop"],
        applicationCategory: "Game",
        operatingSystem: "Any (Web Browser)",
        playMode: "SinglePlayer",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqFor(game).map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: `${game.category} Games`, item: `${base}/category/${catSlug}` },
          { "@type": "ListItem", position: 3, name: game.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Player game={game} similar={similar} />
    </>
  );
}
