"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Flame, Sparkles, History, X, ChevronRight,
  LayoutGrid, Zap, Car, Puzzle, Users, Crosshair, Trophy, Spade,
  Gamepad2, Coins, Compass, Heart,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { Preview } from "@/components/art";
import { catSlug, Footer } from "@/components/shell";
import { games, visibleCategories, type Game } from "@/lib/games";

const catIcons: Record<string, React.ReactNode> = {
  "All Games": <LayoutGrid size={17} />,
  Action: <Zap size={17} />,
  Racing: <Car size={17} />,
  Puzzle: <Puzzle size={17} />,
  "Multiplayer (.io)": <Users size={17} />,
  Shooting: <Crosshair size={17} />,
  "Action & Shooting": <Crosshair size={17} />,
  Sports: <Trophy size={17} />,
  "Board & Card": <Spade size={17} />,
  Arcade: <Gamepad2 size={17} />,
  "Tycoon & Idle": <Coins size={17} />,
  Adventure: <Compass size={17} />,
  Girls: <Heart size={17} />,
};

const catGradients: Record<string, string> = {
  Puzzle: "from-violet-500 to-fuchsia-500",
  Arcade: "from-orange-500 to-amber-400",
  Adventure: "from-emerald-500 to-teal-400",
  Racing: "from-rose-500 to-red-400",
  Sports: "from-lime-500 to-green-400",
  "Board & Card": "from-indigo-500 to-blue-400",
  "Action & Shooting": "from-red-500 to-orange-400",
  "Tycoon & Idle": "from-amber-500 to-yellow-400",
  Girls: "from-pink-500 to-rose-400",
};

function Logo() {
  return (
    <Link href="/" aria-label={`${brand.name} home`} className="flex min-w-0 items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan2">
      <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden className="shrink-0">
        <rect width="40" height="40" rx="11" fill="#0096C7" />
        <path d="M16 12 L29 20 L16 28 Z" fill="white" />
      </svg>
      <span className="truncate text-base font-black sm:text-lg tracking-tight text-navy">
        Play<span className="text-cyan2">Vortex</span>
      </span>
    </Link>
  );
}

/* Homepage tile: pure cover art, no text by default; on hover / focus /
   tap the tile lifts and a bottom gradient bar reveals the title plus a
   tiny HOT (trending) or NEW badge. */
function HomeTile({ game, span, eager }: { game: Game; span: string; eager?: boolean }) {
  const badge = game.isNew
    ? { label: "NEW", cls: "bg-cyan-400 text-[#04202B]" }
    : game.trending
      ? { label: "HOT", cls: "bg-rose-500 text-white" }
      : null;
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-white shadow-[0_4px_12px_rgba(7,59,90,0.10)] transition-all duration-200 hover:z-10 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_30px_rgba(0,150,199,0.35)] active:scale-95 ${span}`}>
      <Link href={`/game/${game.slug}`} title={game.title} aria-label={`Play ${game.title}`}
        className="absolute inset-0 block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/60">
        <Preview game={game} square eager={eager} />
        <span className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full items-center gap-1.5 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-2.5 pb-2 pt-6 transition-transform duration-200 group-hover:translate-y-0 group-focus-within:translate-y-0 group-active:translate-y-0">
          <span className="min-w-0 flex-1 truncate text-left text-[11px] font-extrabold capitalize text-white sm:text-xs">{game.title}</span>
          {badge && (
            <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wide ${badge.cls}`}>{badge.label}</span>
          )}
        </span>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [recent, setRecent] = useState<Game[]>([]);
  const [favorites, setFavorites] = useState<Game[]>([]);
  const [favDrawer, setFavDrawer] = useState(false);
  const [picking, setPicking] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const slugs: string[] = [...new Set(JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]") as string[])];
      setRecent(slugs.map((s) => games.find((g) => g.slug === s)).filter(Boolean) as Game[]);
      const favs: string[] = [...new Set(JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[])];
      setFavorites(favs.map((s) => games.find((g) => g.slug === s)).filter(Boolean) as Game[]);
    } catch { /* honest empty state */ }
  }, []);

  useEffect(() => { if (searchOpen) inputRef.current?.focus(); }, [searchOpen]);

  useEffect(() => {
    const read = () => { try { const favs: string[] = [...new Set(JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[])]; setFavorites(favs.map((x) => games.find((g) => g.slug === x)).filter(Boolean) as Game[]); } catch { /* empty */ } };
    window.addEventListener("favorites-changed", read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener("favorites-changed", read); window.removeEventListener("storage", read); };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return games.filter((g) =>
      g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q)) || g.description.toLowerCase().includes(q),
    ).slice(0, 7);
  }, [query]);

  /* Unique games only (deduped by slug), touch-friendly first; the first
     60 render initially for speed, the rest expand in place on tap. */
  const homeGames = useMemo(() => {
    const seen = new Set<string>();
    return [...games]
      .filter((g) => (seen.has(g.slug) ? false : (seen.add(g.slug), true)))
      .sort((a, b) => {
        const score = (g: Game) => g.desktopOnly ? 2
          : g.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c)) ? 0 : 1;
        return score(a) - score(b);
      });
  }, []);
  const visibleHomeGames = showAll ? homeGames : homeGames.slice(0, 60);

  const surprise = () => {
    if (picking) return;
    setPicking(true);
    const g = games[Math.floor(Math.random() * games.length)];
    window.setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650);
  };

  const countFor = (c: string) => games.filter((g) => g.category === c).length;
  const liveCats = visibleCategories;

  /* Featured/trending games get large 2x2 tiles in a repeating rhythm;
     everything else is a 1x1 square. Dense flow fills every hole with
     later 1x1 tiles, so there are no empty gaps inside the grid. */
  const spanFor = (i: number) =>
    i % 9 === 1 ? "col-span-2 row-span-2 h-full w-full" : "h-full w-full";

  /* Grid items: brand tile first, then games, with a colourful 2x1
     category shortcut card inserted every ~22 games. */
  const gridItems: React.ReactNode[] = [];
  visibleHomeGames.forEach((g, i) => {
    gridItems.push(<HomeTile key={g.slug} game={g} span={spanFor(i)} eager={i < 11} />);
    if ((i + 1) % 22 === 0 && i + 1 < visibleHomeGames.length) {
      const c = liveCats[Math.floor(i / 22) % liveCats.length];
      gridItems.push(
        <Link key={`cat-${i}-${c}`} href={`/category/${catSlug(c)}`}
          aria-label={`See all ${c} games`}
          className={`group relative col-span-2 flex h-full w-full items-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-br p-3 text-white shadow-[0_4px_12px_rgba(7,59,90,0.14)] transition-all duration-200 hover:z-10 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(0,150,199,0.35)] active:scale-95 ${catGradients[c] ?? "from-cyan-500 to-blue-400"}`}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/25 [&>svg]:h-5 [&>svg]:w-5">{catIcons[c]}</span>
          <span className="min-w-0 flex-1 text-left">
            <span className="block text-sm font-black leading-tight sm:text-base">{c} Games</span>
            <span className="block text-[11px] font-semibold text-white/85">{countFor(c)} free games</span>
          </span>
          <ChevronRight size={20} className="shrink-0 text-white/90" aria-hidden />
        </Link>,
      );
    }
  });

  const iconBtn = "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy transition hover:bg-sky-100 active:scale-95";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#EBF5FF]">
      <h1 className="sr-only">Play Free Online Games at {brand.name} — no download, no sign-up</h1>

      <main>
        <div className="px-4 py-4">
          {/* Dense Poki-style bento mosaic. Row height = tile width at
              every breakpoint (padding 32px + 12px gaps accounted for),
              so 1x1 tiles are exact squares and 2x2 tiles are exact
              double squares with zero empty gaps. */}
          <div id="home-grid" className="grid grid-flow-dense grid-cols-3 gap-3 [grid-auto-rows:calc((100vw-56px)/3)] md:grid-cols-6 md:[grid-auto-rows:calc((100vw-92px)/6)] lg:grid-cols-8 lg:[grid-auto-rows:calc((100vw-116px)/8)] xl:grid-cols-10 xl:[grid-auto-rows:calc((100vw-140px)/10)] 2xl:grid-cols-12 2xl:[grid-auto-rows:calc((100vw-164px)/12)]">
            {/* Floating brand tile — top-left of the grid, no top navbar */}
            <div className="col-span-2 flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_4px_16px_rgba(7,59,90,0.12)]">
              <div className="flex items-center justify-between gap-2">
                <Logo />
                <span className="hidden shrink-0 rounded-full bg-sky-100 sm:block px-2 py-0.5 text-[10px] font-black text-navy/70">{games.length} games</span>
              </div>
              <nav className="flex items-center gap-0.5" aria-label="Quick actions">
                <button onClick={() => setSearchOpen(true)} className={iconBtn} aria-label="Search games"><Search size={19} /></button>
                <button onClick={() => setDrawer(true)} className={iconBtn} aria-label="Recently played games"><History size={19} /></button>
                <Link href="/games?section=trending" className={iconBtn} aria-label="Trending games"><Flame size={19} /></Link>
                <Link href="/games?section=new" className={iconBtn} aria-label="New games"><Sparkles size={19} /></Link>
                <button onClick={surprise} className={iconBtn} aria-label="Surprise me — random game"><Gamepad2 size={20} /></button>
                <button onClick={() => setFavDrawer(true)} className={iconBtn} aria-label="Favorite games">
                  <Heart size={19} className={favorites.length ? "text-rose-500" : ""} fill={favorites.length ? "currentColor" : "none"} />
                  {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 z-10 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-0.5 text-[9px] font-black text-white ring-2 ring-white">{favorites.length}</span>}
                </button>
              </nav>
            </div>
            {gridItems}
          </div>

          <div className="mt-5 text-center">
            <button type="button" aria-expanded={showAll} aria-controls="home-grid"
              onClick={() => {
                const next = !showAll;
                setShowAll(next);
                if (!next) document.getElementById("home-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-extrabold text-navy shadow-[0_4px_16px_rgba(7,59,90,0.12)] transition hover:scale-[1.03] active:scale-95">
              <LayoutGrid size={18} aria-hidden />
              {showAll ? "Show Less" : `Show All ${games.length} Games`}
            </button>
          </div>

          {/* Category pill cloud — white pills, mini thumbnail + name */}
          <section className="pt-8 sm:pt-10" aria-label="Game categories">
            <h2 className="mb-4 flex items-center gap-2 text-[22px] font-black tracking-tight text-navy sm:text-[28px]">
              <LayoutGrid size={24} aria-hidden /> Categories
            </h2>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {liveCats.map((c) => {
                const thumbGame = games.find((g) => g.category === c);
                return (
                  <Link key={c} href={`/category/${catSlug(c)}`}
                    className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-sm transition hover:scale-105 hover:shadow-[0_8px_20px_rgba(7,59,90,0.12)]">
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      {thumbGame && <Preview game={thumbGame} square thumb />}
                    </span>
                    <span className="text-left">
                      <span className="block text-sm font-extrabold leading-tight text-navy">{c}</span>
                      <span className="block text-[11px] font-semibold leading-tight text-navy/50">{countFor(c)} games</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* SEO editorial block */}
          <section className="mt-8 rounded-2xl bg-white p-6 text-sm leading-relaxed text-navy/70 shadow-sm">
            <h2 className="mb-2 text-lg font-black text-navy">Free Online Games at {brand.name} — no download, no sign-up</h2>
            <p>
              {brand.name} is a free browser gaming portal with {games.length} games you can play
              right away — action, racing, puzzle, arcade, adventure, sports, board, girls and
              tycoon games, with no downloads and no sign-up needed. Every game runs in your web
              browser on phone, tablet or desktop.
            </p>
            <p className="mt-3">
              Browse a category, use search to find a favourite, or tap the controller icon for a
              random game. Your recently played games are saved on your device so you can continue
              where you left off.
            </p>
          </section>
        </div>

        <Footer />
      </main>

      {/* Instant search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/50" onClick={() => { setQuery(""); setSearchOpen(false); }} />
          <div role="dialog" aria-modal="true" aria-label="Search games"
            className="absolute inset-x-3 top-3 mx-auto max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="relative">
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
              <label htmlFor="game-search" className="sr-only">Search games</label>
              <input
                ref={inputRef}
                id="game-search"
                type="text" inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") { setQuery(""); setSearchOpen(false); }
                  if (e.key === "Enter" && results[0]) window.location.href = `/game/${results[0].slug}`;
                }}
                placeholder="Search games…"
                className="min-h-12 w-full bg-white py-3 pl-11 pr-12 text-base font-semibold text-navy outline-none placeholder:text-navy/40"
              />
              <button onClick={() => { setQuery(""); setSearchOpen(false); }} aria-label="Close search"
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-navy/60 hover:bg-sky-100">
                <X size={16} />
              </button>
            </div>
            <div className="max-h-[70dvh] overflow-y-auto border-t border-navy/10">
              {!query.trim() ? (
                <div className="px-4 py-4">
                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-navy/50">Popular Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Racing", "Car", "Puzzle", "Stickman", "Soccer", "Chess", "Tycoon"].map((t) => (
                      <button key={t} onClick={() => setQuery(t)} className="rounded-full bg-sky-100 px-3 py-1.5 text-xs font-extrabold text-navy hover:bg-cyan2 hover:text-white">{t}</button>
                    ))}
                  </div>
                  <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wide text-navy/50">Trending Games</p>
                  {games.filter((g) => g.trending).slice(0, 4).map((g) => (
                    <Link key={g.slug} href={`/game/${g.slug}`} className="-mx-1 flex items-center gap-3 rounded-2xl px-2 py-1.5 hover:bg-sky-50">
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                      <span className="min-w-0"><span className="block truncate text-sm font-bold text-navy">{g.title}</span><span className="block text-xs text-navy/50">{g.category}</span></span>
                    </Link>
                  ))}
                </div>
              ) : results.length === 0 ? (
                <div className="px-4 py-4 text-sm text-navy/60"><p className="font-bold text-navy">No games found for “{query}”.</p><p className="mt-1">Try a game name, a category like Puzzle, or a keyword like racing.</p></div>
              ) : results.map((g) => (
                <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 px-3 py-2 hover:bg-sky-50">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                    <Preview game={g} square thumb />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-navy">{g.title}</span>
                    <span className="block text-xs text-navy/50">{g.category}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {picking && <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-[#EBF5FF]" role="status"><Gamepad2 size={44} className="animate-bounce text-navy" /><p className="text-lg font-black text-navy">Picking a game for you…</p></div>}

      {drawer && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setDrawer(false)} />
          <aside role="dialog" aria-modal="true" aria-label="Recently played games" className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-black text-navy"><History size={19} /> Recently Played</h2>
              <button onClick={() => setDrawer(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-navy" aria-label="Close"><X size={17} /></button>
            </div>
            {recent.length === 0 ? (
              <p className="rounded-3xl bg-sky-50 p-5 text-sm font-semibold text-navy/60">You have not played any games yet. Pick a game and it will show up here.</p>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {recent.map((g) => (
                  <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 rounded-2xl bg-sky-50 px-3 py-2 hover:bg-sky-100">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-navy">{g.title}</span>
                      <span className="block text-xs text-navy/50">{g.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
            {recent.length > 0 && (
              <button onClick={() => { localStorage.removeItem("recentlyPlayed"); setRecent([]); }}
                className="mt-4 min-h-11 rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white">
                Clear history
              </button>
            )}
          </aside>
        </div>
      )}

      {favDrawer && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setFavDrawer(false)} />
          <aside role="dialog" aria-modal="true" aria-label="My Favorite Games" className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-black text-navy"><Heart size={19} className="text-rose-500" /> My Favorite Games</h2>
              <button onClick={() => setFavDrawer(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-navy" aria-label="Close favorites"><X size={17} /></button>
            </div>
            {favorites.length === 0 ? (
              <div className="rounded-3xl bg-sky-50 p-5 text-sm leading-relaxed text-navy/60">
                <p className="font-bold text-navy">No favorite games yet.</p>
                <p className="mt-1">Tap the heart on any game page — it will be saved here on this device, no sign-up needed.</p>
              </div>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {favorites.map((g) => (
                  <div key={g.slug} className="flex items-center gap-2 rounded-2xl bg-sky-50 py-2 pl-3 pr-2">
                    <Link href={`/game/${g.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-navy">{g.title}</span>
                        <span className="block text-xs text-navy/50">{g.category}</span>
                      </span>
                    </Link>
                    <button aria-label={`Remove ${g.title} from favorites`}
                      onClick={() => { const next = favorites.filter((f) => f.slug !== g.slug); setFavorites(next); try { localStorage.setItem("favorites", JSON.stringify(next.map((f) => f.slug))); window.dispatchEvent(new Event("favorites-changed")); } catch { /* local only */ } }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-rose-500 hover:bg-white">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
