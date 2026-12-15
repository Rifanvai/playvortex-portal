import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { games } from "@/lib/games";
import { brand } from "@/lib/brand";
import Player from "./player";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) return { title: `Game not found | ${brand.name}` };
  const title = `Play ${game.title} Online Free - No Download | ${brand.name}`;
  const description = `${game.description} Play ${game.title} free in your browser on phone, tablet or desktop — no download, no sign-up.`;
  return {
    title,
    description,
    keywords: [game.title, `${game.title} online`, "free online games", game.category, ...game.tags],
    alternates: { canonical: `/game/${game.slug}` },
    openGraph: { title, description, type: "website", url: `/game/${game.slug}`, siteName: brand.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const similar = [
    ...games.filter((g) => g.category === game.category && g.slug !== game.slug),
    ...games.filter((g) => g.category !== game.category && (g.trending || g.featured)),
  ].slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.description,
    genre: game.category,
    url: `${brand.url.replace(/\/$/, "")}/game/${game.slug}`,
    author: { "@type": "Person", name: game.source },
    inLanguage: "en",
    isAccessibleForFree: true,
    gamePlatform: ["Web Browser", "Mobile", "Desktop"],
    applicationCategory: "Game",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    // No aggregateRating: no real ratings exist yet (real-data rule).
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Player game={game} similar={similar} />
    </>
  );
}
