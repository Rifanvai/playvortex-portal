"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Shell } from "@/components/shell";
import { GameCard } from "@/components/art";
import { games } from "@/lib/games";

function Listing() {
  const section = useSearchParams().get("section") ?? "all";
  const map: Record<string, { title: string; items: typeof games }> = {
    trending: { title: "Trending Games", items: games.filter((g) => g.trending) },
    new: { title: "New Games", items: games.filter((g) => g.isNew) },
    featured: { title: "Featured Games", items: games.filter((g) => g.featured) },
    all: { title: "All Games", items: games },
  };
  const { title, items } = map[section] ?? map.all;
  return (
    <Shell>
      <h1 className="text-3xl font-black tracking-tight text-navy sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm font-semibold text-navy/60">{items.length} free games — play instantly, no download.</p>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
        {items.map((g) => <GameCard key={g.slug} game={g} />)}
      </div>
    </Shell>
  );
}
export default function Page() {
  return <Suspense fallback={<Shell><p className="font-bold text-navy">All Games</p></Shell>}><Listing /></Suspense>;
}
