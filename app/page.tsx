"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Flame, Sparkles, Dices, History, Play, X, ChevronLeft,
  LayoutGrid, Zap, Car, Puzzle, Users, Crosshair, Trophy, Spade,
  Gamepad2, Coins, Compass, Heart, Home, Menu, ChevronRight, ShieldCheck, Download, UserRoundX, MonitorSmartphone,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { Preview, GameCard, AdSlot } from "@/components/art";
import { catSlug } from "@/components/shell";
import { games, categories, type Game, type Category } from "@/lib/games";

const catIcons: Record<string, React.ReactNode> = {
  "All Games": <LayoutGrid size={18} />,
  Action: <Zap size={18} />,
  Racing: <Car size={18} />,
  Puzzle: <Puzzle size={18} />,
  "Multiplayer (.io)": <Users size={18} />,
  Shooting: <Crosshair size={18} />,
  Sports: <Trophy size={18} />,
  "Board & Card": <Spade size={18} />,
  Arcade: <Gamepad2 size={18} />,
  "Tycoon & Idle": <Coins size={18} />,
  Adventure: <Compass size={18} />,
  Girls: <Heart size={18} />,
};

function Carousel({ title, items, subtitle }: { title: string; items: Game[]; subtitle?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 520, behavior: "smooth" });
  return (
    <section className="mt-10">
      <div className="mb-3.5 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-black tracking-tight sm:text-[22px]">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-white/45 sm:text-sm">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`} className="rounded-full bg-card p-2 text-white/70 ring-1 ring-white/10 transition hover:bg-cardhover hover:text-white"><ChevronLeft size={17} /></button>
          <button onClick={() => scroll(1)} aria-label={`Scroll ${title} right`} className="rounded-full bg-card p-2 text-white/70 ring-1 ring-white/10 transition hover:bg-cardhover hover:text-white"><ChevronRight size={17} /></button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:mx-0 sm:gap-4 sm:px-0">
        {items.map((g) => (
          <div key={g.slug} className="w-44 shrink-0 snap-start sm:w-56">
            <GameCard game={g} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("All Games");
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [recent, setRecent] = useState<Game[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const slugs: string[] = JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]");
      setRecent(slugs.map((s) => games.find((g) => g.slug === s)).filter(Boolean) as Game[]);
    } catch { /* honest empty state */ }
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return games.filter((g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)).slice(0, 7);
  }, [query]);

  const visible = useMemo(
    () => (activeCat === "All Games" ? games : games.filter((g) => g.category === (activeCat as Category))),
    [activeCat],
  );

  const surprise = () => {
    const g = games[Math.floor(Math.random() * games.length)];
    window.location.href = `/game/${g.slug}`;
  };

  const countFor = (c: string) => (c === "All Games" ? games.length : games.filter((g) => g.category === c).length);

  // Bento spans for the unfiltered grid; plain squares when filtering.
  const spanFor = (i: number) => {
    if (activeCat !== "All Games") return undefined;
    if (i === 0) return "col-span-2 row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[340px]";
    if (i === 3 || i === 8 || i === 15) return "col-span-2 aspect-[8/3] sm:aspect-[2/1]";
    return undefined;
  };

  const gridItems: React.ReactNode[] = [];
  visible.forEach((g, i) => {
    gridItems.push(<GameCard key={g.slug} game={g} span={spanFor(i)} />);
    if ((i + 1) % 12 === 0 && i + 1 < visible.length) {
      gridItems.push(
        <div key={`ad-${i}`} className="col-span-2 my-4 sm:col-span-3 lg:col-span-4">
          <AdSlot label="In-grid native · placeholder" className="h-24 w-full max-w-[728px]" />
        </div>,
      );
    }
  });

  return (
    <div className="min-h-screen bg-obsidian pb-20 lg:pb-0">
      {/* Sticky navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0F1D]/92 shadow-[0_8px_32px_rgba(0,0,0,.35)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-3 py-2.5 sm:gap-4 sm:px-5">
          <button className="hidden rounded-lg p-2 text-white/70 hover:bg-card lg:block" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">
            <Menu size={20} />
          </button>
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <svg width="36" height="36" className="drop-shadow-[0_0_12px_rgba(99,102,241,.75)]" viewBox="0 0 40 40" aria-hidden>
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <rect width="40" height="40" rx="10" fill="url(#lg)" />
              <path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="hidden text-lg font-black tracking-tight min-[420px]:block">
              {brand.name.replace(/([A-Z])/g, " $1").trim().split(" ")[0]}
              <span className="text-cyan2">{brand.name.slice(4)}</span>
            </span>
          </Link>

          <div ref={searchRef} className="relative min-w-0 flex-1 sm:max-w-md">
            <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setTimeout(() => setSearchFocus(false), 150)}
              placeholder="Search games…"
              className="w-full rounded-full bg-card py-2.5 pl-9 pr-4 text-sm shadow-inner outline-none ring-1 ring-white/10 placeholder:text-white/35 transition focus:bg-cardhover focus:ring-2 focus:ring-indigo2"
            />
            {searchFocus && query.trim() && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-white/10">
                {results.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-white/50">No games found for “{query}”.</p>
                ) : results.map((g) => (
                  <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 px-3 py-2 hover:bg-cardhover">
                    <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg">
                      <Preview game={g} thumb />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">{g.title}</span>
                      <span className="block text-xs text-white/45">{g.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <nav className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a href="#trending" className="hidden items-center gap-1.5 rounded-full bg-card px-3 py-2 text-sm font-bold hover:bg-cardhover md:flex">
              <Flame size={16} className="text-orange-400" /> Trending
            </a>
            <a href="#new" className="hidden items-center gap-1.5 rounded-full bg-card px-3 py-2 text-sm font-bold hover:bg-cardhover md:flex">
              <Sparkles size={16} className="text-cyan2" /> New
            </a>
            <button onClick={surprise} className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo2 to-cyan2 px-3.5 py-2 text-sm font-extrabold text-white shadow-[0_0_18px_rgba(99,102,241,.55)] transition hover:brightness-110 active:scale-95">
              <Dices size={16} /> <span className="hidden sm:inline">Surprise Me</span>
            </button>
            <button onClick={() => setDrawer(true)} className="rounded-full bg-card p-2.5 hover:bg-cardhover" aria-label="Recently played">
              <History size={17} />
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop sidebar */}
        <aside className={`sticky top-[57px] hidden h-[calc(100vh-57px)] shrink-0 overflow-y-auto py-4 lg:block ${collapsed ? "w-[68px] px-2" : "w-60 px-3"}`}>
          {!collapsed && <p className="px-3 pb-2 pt-1 text-[11px] font-black uppercase tracking-[.2em] text-white/35">Categories</p>}
          {["All Games", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              title={c}
              className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                activeCat === c ? "bg-gradient-to-r from-indigo2 to-cyan2 text-white shadow-[0_6px_20px_rgba(99,102,241,.45)]" : "text-white/70 hover:bg-card hover:text-white"
              } ${collapsed ? "justify-center px-0" : ""}`}
            >
              <span className="shrink-0">{catIcons[c]}</span>
              {!collapsed && (
                <>
                  <span className="min-w-0 flex-1 truncate">{c}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold">{countFor(c)}</span>
                </>
              )}
            </button>
          ))}
        </aside>

        <main className="min-w-0 flex-1 px-4 py-4 sm:px-6">
          {/* Header leaderboard ad */}
          <div className="mb-5">
            <AdSlot label="728 × 90" className="hidden h-[90px] w-full max-w-[728px] sm:flex" />
            <AdSlot label="320 × 50" className="h-[50px] w-full max-w-[320px] sm:hidden" />
          </div>

          <div className="relative overflow-hidden rounded-[24px] bg-[radial-gradient(600px_240px_at_85%_-40%,rgba(6,182,212,.35),transparent),radial-gradient(520px_260px_at_0%_120%,rgba(99,102,241,.4),transparent)] px-1 py-2 sm:px-2">
            <p className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-black uppercase tracking-[.16em] text-cyan-200 ring-1 ring-white/15">
              <Sparkles size={12} /> Free browser games
            </p>
            <h1 className="text-[28px] font-black leading-tight tracking-tight sm:text-4xl">
              {activeCat === "All Games" ? <>Play Free <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">Online Games</span></> : `${activeCat} Games`}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/60">
              Instant browser games — no download, no sign-up. Works on phone, tablet and desktop.
            </p>
          </div>

          {/* Mobile category chips */}
          <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 lg:hidden">
          {["All Games", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
                  activeCat === c ? "bg-indigo2 text-white" : "bg-card text-white/70"
                }`}
              >
                {catIcons[c]} {c}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="mt-10 rounded-2xl bg-card p-6 text-center text-white/55">
              No games in this category yet — new games are added regularly.
            </p>
          ) : (
            <div className="mt-5 grid grid-flow-dense grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {gridItems}
            </div>
          )}

          <div id="continue">
            {recent.length > 0
              ? <Carousel title="Continue Playing" items={recent} />
              : (
                <section className="mt-10">
                  <h2 className="mb-3.5 text-lg font-black tracking-tight sm:text-[22px]">Continue Playing</h2>
                  <p className="rounded-2xl bg-card p-5 text-sm text-white/55">
                    Games you play will appear here so you can jump back in instantly.
                  </p>
                </section>
              )}
          </div>

          <div id="trending">
            <Carousel title="Trending in USA & Canada" subtitle="Editorial picks players reach for first" items={games.filter((g) => g.trending)} />
          </div>
          <Carousel title="Top Puzzle & Arcade" subtitle="Quick games, instant start" items={games.filter((g) => g.category === "Puzzle" || g.category === "Arcade")} />
          <div id="new">
            <Carousel title="Newly Added" items={games.filter((g) => g.isNew)} />
          </div>
          <Carousel title="Editor's Choice" subtitle="Hand-picked from the catalogue" items={games.filter((g) => g.featured)} />

          {/* SEO editorial block */}
          <section className="mt-12 rounded-2xl bg-card p-5 text-sm leading-relaxed text-white/65 sm:p-7">
            <h2 className="mb-2 text-lg font-extrabold text-white">Free Online Games at {brand.name}</h2>
            <p>
              {brand.name} is a free browser gaming portal where you can play racing, puzzle, action,
              sports, arcade and multiplayer .io games instantly — no downloads and no sign-up needed.
              Every game runs directly in your web browser on phone, tablet or desktop.
            </p>
            <p className="mt-3">
              Browse categories like Racing, Puzzle and Multiplayer, use search to find a favourite,
              or tap Surprise Me for a random game. New titles are added regularly, and your recently
              played games are saved on your device so you can continue where you left off.
            </p>
          </section>

          <footer className="mt-12 border-t border-white/10 py-9 text-sm text-white/55">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-base font-black text-white">{brand.name}</p>
                <p className="mt-2 max-w-xs leading-relaxed">Free browser games you can play instantly — racing, puzzle, action, sports and multiplayer .io.</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold">
                  <span className="flex items-center gap-1 rounded-full bg-card px-2.5 py-1.5 ring-1 ring-white/10"><Download size={12} className="text-emerald-300" /> No download</span>
                  <span className="flex items-center gap-1 rounded-full bg-card px-2.5 py-1.5 ring-1 ring-white/10"><UserRoundX size={12} className="text-cyan-300" /> No sign-up</span>
                  <span className="flex items-center gap-1 rounded-full bg-card px-2.5 py-1.5 ring-1 ring-white/10"><MonitorSmartphone size={12} className="text-indigo-300" /> Phone & desktop</span>
                </div>
              </div>
              <nav aria-label="Categories">
                <p className="mb-3 font-black text-white">Categories</p>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
                  {categories.slice(0, 6).map((c) => <li key={c}><Link className="hover:text-cyan-200" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
                </ul>
              </nav>
              <nav aria-label="More categories">
                <p className="mb-3 font-black text-white">More Games</p>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
                  {categories.slice(6).map((c) => <li key={c}><Link className="hover:text-cyan-200" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
                  <li><a href="#trending" className="hover:text-cyan-200">Trending</a></li>
                </ul>
              </nav>
              <nav aria-label="Company">
                <p className="mb-3 font-black text-white">Company</p>
                <ul className="space-y-2">
                  <li><Link href="/about" className="hover:text-cyan-200">About Us</Link></li>
                  <li><Link href="/privacy-policy" className="hover:text-cyan-200">Privacy Policy</Link></li>
                  <li><Link href="/terms-of-service" className="hover:text-cyan-200">Terms of Service</Link></li>
                  <li><Link href="/dmca" className="hover:text-cyan-200">DMCA</Link></li>
                  <li><Link href="/contact" className="hover:text-cyan-200">Contact</Link></li>
                </ul>
              </nav>
            </div>
            <p className="mt-8 flex items-center gap-1.5 border-t border-white/5 pt-5 text-xs text-white/40">
              <ShieldCheck size={14} /> © {new Date().getFullYear()} {brand.name}. All games belong to their respective owners.
            </p>
          </footer>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-white/10 bg-[#0D1322] pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <button onClick={() => { setActiveCat("All Games"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-cyan2">
          <Home size={20} /> Home
        </button>
        <a href="#trending" className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-white/65">
          <Flame size={20} /> Trending
        </a>
        <button onClick={surprise} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-white/65">
          <Dices size={20} /> Random
        </button>
        <button onClick={() => setDrawer(true)} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-white/65">
          <History size={20} /> Recent
        </button>
      </nav>

      {/* Recently Played drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setDrawer(false)} />
          <aside className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-[#0D1322] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-extrabold"><History size={19} /> Recently Played</h2>
              <button onClick={() => setDrawer(false)} className="rounded-lg bg-card p-2" aria-label="Close">
                <X size={17} />
              </button>
            </div>
            {recent.length === 0 ? (
              <p className="rounded-2xl bg-card p-5 text-sm text-white/55">
                You have not played any games yet. Pick a game and it will show up here.
              </p>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {recent.map((g) => (
                  <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 rounded-xl bg-card px-3 py-2 hover:bg-cardhover">
                    <ChevronLeft size={15} className="rotate-180 text-white/40" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">{g.title}</span>
                      <span className="block text-xs text-white/45">{g.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
