"use client";
import { useMemo, useState } from "react";
import type { Game } from "@/lib/games";
import { GameCard } from "@/components/art";

export default function CategoryGrid({ items }: { items: Game[] }) {
  const [sort, setSort] = useState("popular");
  const sorted = useMemo(() => {
    const arr = [...items];
    if (sort === "popular") arr.sort((a, b) => Number(b.trending ?? false) - Number(a.trending ?? false) || Number(b.featured ?? false) - Number(a.featured ?? false));
    if (sort === "newest") arr.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
    if (sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  }, [items, sort]);
  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-white/50">{items.length} {items.length === 1 ? "game" : "games"}</p>
        <label className="flex items-center gap-2 text-sm font-bold text-white/65">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="min-h-11 rounded-full bg-card px-3 py-2 text-sm font-bold text-white ring-1 ring-white/10 outline-none focus:ring-indigo2">
            <option value="popular">Featured first</option>
            <option value="newest">Newest</option>
            <option value="az">A–Z</option>
          </select>
        </label>
      </div>
      {sorted.length === 0 ? (
        <p className="rounded-[20px] bg-card p-8 text-center text-white/55">
          No games in this category yet — new games are added regularly. Browse another category above.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {sorted.map((g) => <GameCard key={g.slug} game={g} />)}
        </div>
      )}
    </>
  );
}
