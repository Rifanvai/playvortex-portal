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
        <p className="text-sm text-navy/50">{items.length} {items.length === 1 ? "game" : "games"}</p>
        <label className="flex items-center gap-2 text-sm font-bold text-navy/65">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}
            className="min-h-11 rounded-full bg-white px-3 py-2 text-sm font-bold text-navy shadow-sm outline-none focus:ring-indigo2">
            <option value="popular">Featured first</option>
            <option value="newest">Newest</option>
            <option value="az">A–Z</option>
          </select>
        </label>
      </div>
      {sorted.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center font-semibold text-navy/60 shadow-tile">
          No games in this category yet — new games are added regularly. Browse another category above.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
          {sorted.map((g) => <GameCard key={g.slug} game={g} />)}
        </div>
      )}
    </>
  );
}
