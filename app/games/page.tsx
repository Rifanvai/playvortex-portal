"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Home, Flame, Sparkles, LayoutGrid } from "lucide-react";
import { Shell } from "@/components/shell";
import { GameCard } from "@/components/art";
import { games } from "@/lib/games";
import { SITE_NAME } from "@/lib/site-config";

function Listing() {
  const params = useSearchParams();
  const section = params.get("section") ?? "all";
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const map: Record<string, { title: string; items: typeof games }> = {
    trending: { title: "Trending Games", items: games.filter((g) => g.trending) },
    new: { title: "New Games", items: games.filter((g) => g.isNew) },
    featured: { title: "Featured Games", items: games.filter((g) => g.featured) },
    all: { title: "All Games", items: games },
  };
  const active = map[section] ? section : "all";
  const searched = q
    ? games.filter((g) => [g.title, g.category, ...g.tags].join(" ").toLowerCase().includes(q))
    : null;
  const title = searched ? `Search: ${params.get("q")}` : map[active].title;
  const items = searched ?? map[active].items;
  const tabs = [
    { key: "home", label: `Home — All ${games.length} Games`, href: "/", icon: <Home size={16} /> },
    { key: "trending", label: "Trending", href: "/games?section=trending", icon: <Flame size={16} /> },
    { key: "new", label: "New", href: "/games?section=new", icon: <Sparkles size={16} /> },
    { key: "all", label: `All ${games.length} Games`, href: "/games?section=all", icon: <LayoutGrid size={16} /> },
  ];
  return (
    <Shell>
      <h1 className="text-3xl font-black tracking-tight text-navy sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm font-semibold text-navy/60">
        {searched
          ? `${items.length} games matching your search — play instantly, no download.`
          : active === "all"
          ? `${items.length} free games — play instantly, no download.`
          : `${items.length} ${title.toLowerCase()} of ${games.length} games on ${SITE_NAME} — play instantly, no download.`}
      </p>
      {/* Clear way back: this filtered page must never feel like the whole site */}
      <nav aria-label="Game lists" className="mt-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link key={t.key} href={t.href} aria-current={t.key === active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold shadow-sm transition active:scale-95 ${t.key === active ? "bg-navy text-white" : "bg-white text-navy hover:scale-[1.03]"}`}>
            {t.icon}{t.label}
          </Link>
        ))}
      </nav>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
        {items.map((g) => <GameCard key={g.slug} game={g} />)}
      </div>
      {active !== "all" && (
        <div className="mt-8 text-center">
          <Link href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 py-3 text-base font-extrabold text-white shadow transition hover:scale-[1.03] active:scale-95">
            <Home size={18} /> See All {games.length} Games on Home
          </Link>
        </div>
      )}
    </Shell>
  );
}
export default function Page() {
  return <Suspense fallback={<Shell><p className="font-bold text-navy">All Games</p></Shell>}><Listing /></Suspense>;
}
