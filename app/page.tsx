"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Flame, Sparkles, History, X, ChevronRight,
  LayoutGrid, Zap, Car, Puzzle, Users, Crosshair, Trophy, Spade,
  Gamepad2, Coins, Compass, Heart, Home,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { Preview, GameCard } from "@/components/art";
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

const catChips: Record<string, string> = {
  Puzzle: "bg-violet-100 text-violet-600",
  Arcade: "bg-orange-100 text-orange-600",
  Adventure: "bg-emerald-100 text-emerald-600",
  Racing: "bg-rose-100 text-rose-600",
  Sports: "bg-lime-100 text-lime-700",
  "Board & Card": "bg-indigo-100 text-indigo-600",
  Shooting: "bg-slate-200 text-slate-700",
  "Action & Shooting": "bg-red-100 text-red-600",
  "Tycoon & Idle": "bg-amber-100 text-amber-600",
  Action: "bg-red-100 text-red-600",
  "Multiplayer (.io)": "bg-cyan-100 text-cyan-700",
  Girls: "bg-pink-100 text-pink-600",
};

/* Category rows render only when scrolled near (600px ahead), so the
   first load carries 30 tiles instead of 156 thumbnails. Same design,
   same order — placeholder keeps the exact row height, no jump. */
function LazyRow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setShow(true); return; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setShow(true); io.disconnect(); } },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{show ? children : <div aria-hidden className="h-[208px] sm:h-[228px]" />}</div>;
}

function Logo() {
  return (
    <Link href="/" aria-label={`${brand.name} home`} className="flex shrink-0 items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan2">
      <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden>
        <rect width="40" height="40" rx="11" fill="#0096C7" />
        <path d="M16 12 L29 20 L16 28 Z" fill="white" />
      </svg>
      <span className="text-base font-black tracking-tight text-navy sm:text-xl">
        Play<span className="text-cyan2">Vortex</span>
      </span>
    </Link>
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


  /* Home grid order unchanged (touch games first); only the first 30
     render initially for speed, the rest expand in place on tap. */
  const homeGames = useMemo(() => [...games].sort((a, b) => {
    const score = (g: Game) => g.desktopOnly ? 2
      : g.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c)) ? 0 : 1;
    return score(a) - score(b);
  }), []);
  const visibleHomeGames = showAll ? homeGames : homeGames.slice(0, 30);

  const surprise = () => {
    if (picking) return;
    setPicking(true);
    const g = games[Math.floor(Math.random() * games.length)];
    window.setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650);
  };

  const countFor = (c: string) => (c === "All Games" ? games.length : games.filter((g) => g.category === c).length);
  const liveCats = visibleCategories;

  /* Poki bento rhythm, repeating every 11 games:
     A: 2x2 + 2 stacked · B: 1+1+1 · C: 2 stacked + 2x2 · D: 1x1 + 2x1.
     Mobile (3 cols) placement is explicit so C stacks on the left;
     larger screens flow dense with the same spans. */
  const spanFor = (i: number) => {
    if (!showAll && i >= 22) return i === 22 ? "col-span-2 h-full w-full" : "h-full w-full";
    const pos = i % 11;
    /* Full literal class names so Tailwind generates them. */
    const cell: Record<number, string> = {
      0: "col-span-2 row-span-2 max-[639px]:col-start-1",
      1: "max-[639px]:col-start-3", 2: "max-[639px]:col-start-3",
      3: "max-[639px]:col-start-1", 4: "max-[639px]:col-start-2", 5: "max-[639px]:col-start-3",
      6: "max-[639px]:col-start-1", 7: "max-[639px]:col-start-1",
      8: "col-span-2 row-span-2 max-[639px]:col-start-2",
      9: "max-[639px]:col-start-1", 10: "col-span-2 max-[639px]:col-start-2",
    };
    const rowStart: Record<number, string[]> = {
      0: ["max-[639px]:row-start-1", "max-[639px]:row-start-7"],
      1: ["max-[639px]:row-start-1", "max-[639px]:row-start-7"],
      2: ["max-[639px]:row-start-2", "max-[639px]:row-start-8"],
      3: ["max-[639px]:row-start-3", "max-[639px]:row-start-9"],
      4: ["max-[639px]:row-start-3", "max-[639px]:row-start-9"],
      5: ["max-[639px]:row-start-3", "max-[639px]:row-start-9"],
      6: ["max-[639px]:row-start-4", "max-[639px]:row-start-10"],
      7: ["max-[639px]:row-start-5", "max-[639px]:row-start-11"],
      8: ["max-[639px]:row-start-4", "max-[639px]:row-start-10"],
      9: ["max-[639px]:row-start-6"],
      10: ["max-[639px]:row-start-6"],
    };
    /* Desktop (8 cols): three wide tiles so the grid packs with no inner holes. */
    const lgWide = i === 1 || i === 2 || i === 9 ? "lg:col-span-2" : "";
    return `${cell[pos]} ${rowStart[pos][Math.floor(i / 11)] ?? ""} ${lgWide} h-full w-full`;
  };

  const iconBtn = "relative flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-navy transition hover:bg-[#E6FFFA] active:scale-95 sm:h-11 sm:w-11";

  return (
    <div className="home-canvas min-h-screen pb-[84px] lg:pb-0">
      <h1 className="sr-only">Play Free Online Games at {brand.name} — no download, no sign-up</h1>

      {/* Floating white pill header */}
      <header className="sticky top-2.5 z-40 sm:top-3.5">
        <div className="relative mx-auto flex w-[calc(100%-24px)] min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-pill sm:w-fit sm:gap-2 sm:pl-5 sm:pr-2.5">
          <Logo />
          <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-navy/10 sm:mx-1" />
          {searchOpen ? (
            <div className="relative min-w-0 flex-1">
              <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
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
                className="min-h-11 w-full rounded-full bg-[#E6FFFA] py-2.5 pl-9 pr-9 text-base font-semibold text-navy outline-none sm:text-sm placeholder:text-navy/40 focus:ring-2 focus:ring-cyan2"
              />
              <button onClick={() => { setQuery(""); setSearchOpen(false); }} aria-label="Close search"
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-navy/60 hover:bg-white">
                <X size={16} />
              </button>
              {(
                <div className="absolute inset-x-0 top-full z-50 mt-3 overflow-hidden rounded-3xl bg-white shadow-pill ring-1 ring-navy/10" role="dialog" aria-label="Search games">
                  {!query.trim() ? (
                    <div className="px-4 py-4">
                      <p className="mb-2 text-xs font-black uppercase tracking-wide text-navy/50">Popular Tags</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Racing", "Car", "Puzzle", "Stickman", "Soccer", "Chess", "Tycoon"].map((t) => (
                          <button key={t} onClick={() => setQuery(t)} className="rounded-full bg-[#E6FFFA] px-3 py-1.5 text-xs font-extrabold text-navy hover:bg-cyan2 hover:text-white">{t}</button>
                        ))}
                      </div>
                      <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wide text-navy/50">Trending Games</p>
                      {games.filter((g) => g.trending).slice(0, 4).map((g) => (
                        <Link key={g.slug} href={`/game/${g.slug}`} className="-mx-1 flex items-center gap-3 rounded-2xl px-2 py-1.5 hover:bg-[#E6FFFA]">
                          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                          <span className="min-w-0"><span className="block truncate text-sm font-bold text-navy">{g.title}</span><span className="block text-xs text-navy/50">{g.category}</span></span>
                        </Link>
                      ))}
                    </div>
                  ) : results.length === 0 ? (
                    <div className="px-4 py-4 text-sm text-navy/60"><p className="font-bold text-navy">No games found for “{query}”.</p><p className="mt-1">Try a game name, a category like Puzzle, or a keyword like racing.</p></div>
                  ) : results.map((g) => (
                    <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 px-3 py-2 hover:bg-[#E6FFFA]">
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
              )}
            </div>
          ) : (
            <nav className="ml-auto flex shrink-0 items-center" aria-label="Quick actions">
              <Link href="/games?section=trending" className={iconBtn} aria-label="Trending games"><Flame size={21} /></Link>
              <Link href="/games?section=new" className={iconBtn} aria-label="New games"><Sparkles size={21} /></Link>
              <button onClick={surprise} className={iconBtn} aria-label="Surprise me — random game"><Gamepad2 size={22} /></button>
              <button onClick={() => setSearchOpen(true)} className={iconBtn} aria-label="Search games"><Search size={21} /></button>
              <button onClick={() => setFavDrawer(true)} className={iconBtn} aria-label="Favorite games">
                <Heart size={21} className={favorites.length ? "text-rose-500" : ""} fill={favorites.length ? "currentColor" : "none"} />
                {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 z-10 flex h-5 ring-2 ring-white min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white">{favorites.length}</span>}
              </button>
            </nav>
          )}
        </div>
      </header>

      <main>
        <div className="mx-auto px-3 sm:px-5 lg:px-6">
          {/* One continuous Poki-style bento grid — all games, no row breaks */}
          <div id="home-grid" className="bento-grid mt-3.5 scroll-mt-24">
            {visibleHomeGames.map((g, i) => (
              <GameCard key={g.slug} game={g} span={spanFor(i)} clean eager={i < 6} />
            ))}
          </div>
          <div className="mt-5 text-center">
            <button type="button" aria-expanded={showAll} aria-controls="home-grid"
              onClick={() => {
                const next = !showAll;
                setShowAll(next);
                if (!next) document.getElementById("home-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-extrabold text-navy shadow-pill transition hover:scale-[1.03] active:scale-95">
              <LayoutGrid size={18} aria-hidden />
              {showAll ? "Show Less" : `Show All ${games.length} Games`}
            </button>
          </div>

          {/* Category rows — transparent header, horizontal scroll of 112px cards */}
          {liveCats.map((c) => (
            <LazyRow key={c}>
            <section className="pt-7 sm:pt-9" aria-label={`${c} games`}>
              <Link href={`/category/${catSlug(c)}`} className="mb-3 flex items-center gap-2" aria-label={`See all ${c} games`}>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 [&>svg]:h-[18px] [&>svg]:w-[18px] ${catChips[c] ?? "text-cyan-700"}`}>{catIcons[c]}</span>
                <span className="text-xl font-black tracking-tight text-navy sm:text-2xl">{c} Games</span>
                <ChevronRight size={22} className="shrink-0 text-navy/60" aria-hidden />
              </Link>
              <div className="no-scrollbar -mx-3 flex snap-x scroll-pl-3 gap-3 overflow-x-auto px-3 pb-1 sm:-mx-5 sm:scroll-pl-5 sm:px-5 lg:-mx-6 lg:scroll-pl-6 lg:px-6">
                {games.filter((g) => g.category === c).slice(0, 14).map((g) => (
                  <GameCard key={g.slug} game={g} clean span="aspect-square w-[112px] shrink-0 snap-start sm:w-[128px]" />
                ))}
              </div>
            </section>
            </LazyRow>
          ))}

          {/* Category pills — white, 2 columns on mobile */}
          <section className="pt-8 sm:pt-10" aria-label="Game categories">
            <h2 className="mb-4 flex items-center gap-2 text-[22px] font-black tracking-tight text-navy sm:text-[28px]">
              <LayoutGrid size={24} aria-hidden /> Categories
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {liveCats.map((c) => (
                <Link key={c} href={`/category/${catSlug(c)}`}
                  className="flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 shadow-sm transition hover:scale-[1.03] hover:shadow-[0_8px_20px_rgba(7,59,90,0.12)]">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full [&>svg]:h-[18px] [&>svg]:w-[18px] ${catChips[c] ?? "bg-cyan-100 text-cyan-700"}`}>{catIcons[c]}</span>
                  <span className="min-w-0 text-left">
                    <span className="block truncate text-sm font-extrabold leading-tight text-navy">{c}</span>
                    <span className="block text-[11px] font-semibold leading-tight text-navy/50">{countFor(c)} games</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* SEO editorial block */}
          <section className="mt-8 rounded-2xl bg-white p-5 text-sm leading-relaxed text-navy/70 shadow-sm sm:p-7">
            <h2 className="mb-2 text-lg font-black text-navy">Free Online Games at {brand.name} — no download, no sign-up</h2>
            <p>
              {brand.name} is a free browser gaming portal with {games.length} games you can play
              right away — puzzle, arcade, adventure, racing, sports, board, shooting and idle
              games, with no downloads and
              no sign-up needed. Every game runs in your web browser on phone, tablet or desktop.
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

      {/* Mobile bottom nav — white Poki-style bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(7,59,90,.18)] lg:hidden">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-cyan2">
          <Home size={21} /> Home
        </button>
        <Link href="/games?section=trending" className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <Flame size={21} /> Trending
        </Link>
        <button onClick={surprise} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <Gamepad2 size={21} /> Random
        </button>
        <button onClick={() => setDrawer(true)} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <History size={21} /> Recent
        </button>
      </nav>

      {picking && <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-[#7DF5E3]" role="status"><Gamepad2 size={44} className="animate-bounce text-navy" /><p className="text-lg font-black text-navy">Picking a game for you…</p></div>}

      {drawer && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setDrawer(false)} />
          <aside role="dialog" aria-modal="true" aria-label="Recently played games" className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-black text-navy"><History size={19} /> Recently Played</h2>
              <button onClick={() => setDrawer(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy" aria-label="Close"><X size={17} /></button>
            </div>
            {recent.length === 0 ? (
              <p className="rounded-3xl bg-[#E6FFFA] p-5 text-sm font-semibold text-navy/60">You have not played any games yet. Pick a game and it will show up here.</p>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {recent.map((g) => (
                  <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 rounded-2xl bg-[#E6FFFA] px-3 py-2 hover:bg-[#CFFAF1]">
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
              <button onClick={() => setFavDrawer(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy" aria-label="Close favorites"><X size={17} /></button>
            </div>
            {favorites.length === 0 ? (
              <div className="rounded-3xl bg-[#E6FFFA] p-5 text-sm leading-relaxed text-navy/60">
                <p className="font-bold text-navy">No favorite games yet.</p>
                <p className="mt-1">Tap the heart on any game page — it will be saved here on this device, no sign-up needed.</p>
              </div>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {favorites.map((g) => (
                  <div key={g.slug} className="flex items-center gap-2 rounded-2xl bg-[#E6FFFA] py-2 pl-3 pr-2">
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
