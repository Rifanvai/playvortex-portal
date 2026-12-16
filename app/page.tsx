"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Flame, Sparkles, History, Play, X, ChevronRight,
  LayoutGrid, Zap, Car, Puzzle, Users, Crosshair, Trophy, Spade,
  Gamepad2, Coins, Compass, Heart, Home,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { Preview, GameCard, FavButton } from "@/components/art";
import { catSlug } from "@/components/shell";
import { games, visibleCategories, type Game, type Category } from "@/lib/games";

const catIcons: Record<string, React.ReactNode> = {
  "All Games": <LayoutGrid size={17} />,
  Action: <Zap size={17} />,
  Racing: <Car size={17} />,
  Puzzle: <Puzzle size={17} />,
  "Multiplayer (.io)": <Users size={17} />,
  Shooting: <Crosshair size={17} />,
  Sports: <Trophy size={17} />,
  "Board & Card": <Spade size={17} />,
  Arcade: <Gamepad2 size={17} />,
  "Tycoon & Idle": <Coins size={17} />,
  Adventure: <Compass size={17} />,
  Girls: <Heart size={17} />,
};

const catGradients: Record<string, string> = {
  Puzzle: "bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500",
  Arcade: "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500",
  Adventure: "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600",
  Racing: "bg-gradient-to-br from-red-500 via-rose-500 to-orange-400",
  Sports: "bg-gradient-to-br from-lime-400 via-green-500 to-emerald-600",
  "Board & Card": "bg-gradient-to-br from-indigo-500 via-blue-500 to-sky-400",
  Shooting: "bg-gradient-to-br from-slate-700 via-indigo-600 to-violet-500",
  "Tycoon & Idle": "bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600",
  Action: "bg-gradient-to-br from-rose-500 via-red-500 to-orange-500",
  "Multiplayer (.io)": "bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500",
  Girls: "bg-gradient-to-br from-pink-400 via-rose-400 to-fuchsia-500",
};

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

function Section({ title, icon, items, band, href }: {
  title: string; icon: React.ReactNode; items: Game[]; band?: string; href?: string;
}) {
  if (!items.length) return null;
  const head = (
    <>
      <span className="flex items-center gap-2 text-[22px] font-black tracking-tight text-navy sm:text-[28px]">
        <span aria-hidden>{icon}</span>{title}
      </span>
      {href && <ChevronRight size={26} className="shrink-0 text-navy/70" aria-hidden />}
    </>
  );
  return (
    <section className={`relative scroll-mt-28 pb-16 pt-10 sm:pt-9 ${band ? `band-angled ${band}` : ""}`}>
      <div className="mx-auto px-3 sm:px-5 lg:px-6">
        {href ? (
          <Link href={href} className="mb-3.5 flex items-center justify-between gap-3" aria-label={`See all ${title}`}>{head}</Link>
        ) : (
          <div className="mb-3.5 flex items-center justify-between gap-3">{head}</div>
        )}
        <div className="no-scrollbar -mx-3 flex snap-x scroll-pl-3 gap-3 overflow-x-auto px-3 pb-1 sm:-mx-5 sm:scroll-pl-5 sm:gap-4 sm:px-5">
          {items.map((g) => (
            <div key={g.slug} className="row-tile snap-start">
              <GameCard game={g} span="h-full w-full" />
            </div>
          ))}
        </div>
        {band && href && (
          <div className="relative z-10 mb-2 mt-5 flex justify-center">
            <Link href={href} className="rounded-full bg-white px-6 py-2.5 text-sm font-extrabold text-navy shadow-pill transition hover:scale-105">Show more</Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("All Games");
  const [drawer, setDrawer] = useState(false);
  const [recent, setRecent] = useState<Game[]>([]);
  const [favorites, setFavorites] = useState<Game[]>([]);
  const [favDrawer, setFavDrawer] = useState(false);
  const [picking, setPicking] = useState(false);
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

  const visible = useMemo(
    () => (activeCat === "All Games" ? games : games.filter((g) => g.category === (activeCat as Category))),
    [activeCat],
  );

  const surprise = () => {
    if (picking) return;
    setPicking(true);
    const g = games[Math.floor(Math.random() * games.length)];
    window.setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650);
  };

  const bySlug = (slug: string) => games.find((g) => g.slug === slug)!;
  const popular = games.filter((g) => g.trending && !recent.some((r) => r.slug === g.slug));
  const popularItems = (popular.length >= 4 ? popular : games.filter((g) => g.trending)).slice().reverse();
  const newItems = ["tower-building","civis","baghchal","guitar-bro","idle-rpg"].map(bySlug);
  const featuredItems = ["classic-pool","chess","beachy-ball","darkstone","hex-2048","untrusted"].map(bySlug);
  const countFor = (c: string) => (c === "All Games" ? games.length : games.filter((g) => g.category === c).length);
  const liveCats = visibleCategories;

  const spanFor = (i: number) => {
    if (activeCat !== "All Games") return "h-full w-full";
    if (i === 0 || i === 6 || i === 13) return "col-span-2 row-span-2 h-full w-full";
    return "h-full w-full";
  };

  const iconBtn = "relative flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-navy transition hover:bg-[#E6FFFA] active:scale-95 sm:h-11 sm:w-11";

  return (
    <div className="poki-bg min-h-screen pb-[84px] lg:pb-0">
      <h1 className="sr-only">Play Free Online Games at {brand.name} — no download, no sign-up</h1>

      {/* Floating white pill header */}
      <header className="sticky top-2.5 z-40 sm:top-3.5">
        <div className="relative mx-auto flex w-[calc(100%-24px)] min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-pill sm:w-fit sm:gap-2 sm:pl-5 sm:pr-2.5">
          <Logo />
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
                        {["Puzzle", "Arcade", "Adventure", "Racing", "2048", "Chess", "Bird"].map((t) => (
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
              <a href="#trending" className={iconBtn} aria-label="Trending games"><Flame size={21} /></a>
              <a href="#new" className={iconBtn} aria-label="New games"><Sparkles size={21} /></a>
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
          {activeCat !== "All Games" && (
            <h2 className="mt-5 flex items-center gap-2 text-[26px] font-black tracking-tight text-navy">
              <span aria-hidden>{catIcons[activeCat]}</span>{activeCat} Games
            </h2>
          )}

          {/* Bento grid — uniform square tiles, large = exact 2x2 */}
          {visible.length === 0 ? (
            <p className="mt-8 rounded-3xl bg-white p-6 text-center font-semibold text-navy/60">No games in this category yet.</p>
          ) : (
            <div className="bento-grid mt-3.5">
              {visible.flatMap((g, i) => {
                const tile = (
                activeCat === "All Games" && i === 0 ? (
                  <div key={g.slug} className="group relative col-span-2 row-span-2 h-full w-full overflow-hidden rounded-[18px] bg-white shadow-tile transition hover:shadow-pill active:scale-[.99]">
                  <Link href={`/game/${g.slug}`} title={g.title} aria-label={`Play ${g.title}`} className="absolute inset-0 block">
                    <Preview game={g} square />
                    <span className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 50%, transparent 100%)" }} />
                    <span className="absolute left-1/2 top-[42%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-pill transition group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={30} className="ml-1 text-cyan2" fill="currentColor" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <span className="block text-[22px] font-black leading-tight text-white drop-shadow sm:text-[30px]">{g.title}</span>
                      <span className="mt-0.5 block text-[13px] font-semibold text-white/85">by {g.source}</span>
                    </span>
                  </Link>
                  <FavButton game={g} />
                  </div>
                ) : (
                  <GameCard key={g.slug} game={g} span={spanFor(i)} />
                ));
return [tile];
              })}
            </div>
          )}

        </div>

        {activeCat === "All Games" && (
          <>
            {recent.length > 0 && (
              <div id="continue">
                <Section title="Continue Playing" icon={<History size={24} />} items={recent} band="bg-[#F49AC1]" />
              </div>
            )}
            <div id="trending" className="scroll-mt-28">
              <Section title="Trending Games" icon={<Flame size={24} />} items={popularItems} band="bg-[#FFD23F]" href="/games?section=trending" />
            </div>
            <div id="new" className="scroll-mt-28">
              <Section title="New Games" icon={<Sparkles size={24} />} items={newItems} band="bg-[#B9A7F2]" href="/games?section=new" />
            </div>
            <Section title="Featured Games" icon={<Gamepad2 size={24} />} items={featuredItems} band="bg-[#F49AC1]" href="/games?section=featured" />
            <section className="py-7 sm:py-9">
              <div className="mx-auto px-3 sm:px-5 lg:px-6">
                <h2 className="mb-4 flex items-center gap-2 text-[22px] font-black tracking-tight text-navy sm:text-[28px]">
                  <LayoutGrid size={24} aria-hidden /> All Categories
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {liveCats.map((c) => (
                    <Link key={c} href={`/category/${catSlug(c)}`}
                      className={`relative flex h-[76px] items-center gap-3 overflow-hidden rounded-[18px] px-4 shadow-tile transition hover:scale-[1.03] hover:shadow-pill sm:h-[92px] sm:px-5 ${catGradients[c] ?? "bg-gradient-to-br from-cyan-400 to-blue-500"}`}>
                      <span aria-hidden className="absolute -right-5 -top-7 h-24 w-24 rounded-full bg-white/20" />
                      <span aria-hidden className="absolute -bottom-9 right-12 h-20 w-20 rounded-full bg-black/10" />
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-navy shadow-tile [&>svg]:h-7 [&>svg]:w-7">{catIcons[c]}</span>
                      <span className="relative text-left text-xs font-black uppercase leading-tight tracking-wide text-white drop-shadow sm:text-sm">{c}<span className="block text-[10px] font-bold normal-case text-white/85">{countFor(c)} games</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
            {liveCats.map((c) => (
              <Section
                key={c}
                title={`${c} Games`}
                icon={catIcons[c]}
                items={games.filter((g) => g.category === c)}
                href={`/category/${catSlug(c)}`}
              />
            ))}
          </>
        )}

        {/* SEO editorial block */}
        <div className="mx-auto px-3 sm:px-5 lg:px-6">
          <section className="mt-4 rounded-3xl bg-white p-5 text-sm leading-relaxed text-navy/70 shadow-tile sm:p-7">
            <h2 className="mb-2 text-lg font-black text-navy">Free Online Games at {brand.name}</h2>
            <p>
              {brand.name} is a free browser gaming portal with {games.length} games you can play
              right away — puzzle, arcade, racing, sports and board games, with no downloads and
              no sign-up needed. Every game runs in your web browser on phone, tablet or desktop.
            </p>
            <p className="mt-3">
              Browse a category, use search to find a favourite, or tap the controller icon for a
              random game. Your recently played games are saved on your device so you can continue
              where you left off.
            </p>
          </section>
        </div>

        <footer className="footer-angled mt-10 bg-white pb-[92px] text-sm text-navy/70 lg:pb-0">
          <div className="mx-auto grid grid-cols-2 gap-8 px-5 pb-10 pt-14 lg:grid-cols-4 lg:px-6">
            <div className="col-span-2 lg:col-span-1">
              <p className="text-lg font-black text-navy">Play<span className="text-cyan2">Vortex</span></p>
              <p className="mt-2 max-w-xs leading-relaxed">Free browser games — puzzle, arcade, racing, sports and board games. No download, no sign-up.</p>
            </div>
            <nav aria-label="Categories">
              <p className="mb-3 font-black text-navy">Categories</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
                {liveCats.slice(0, 6).map((c) => <li key={c}><Link className="hover:text-cyan2" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
              </ul>
            </nav>
            <nav aria-label="More categories">
              <p className="mb-3 font-black text-navy">More Games</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
                {liveCats.slice(6).map((c) => <li key={c}><Link className="hover:text-cyan2" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
                <li><a href="#trending" className="hover:text-cyan2">Trending</a></li>
                <li><a href="#new" className="hover:text-cyan2">New</a></li>
              </ul>
            </nav>
            <nav aria-label="Company">
              <p className="mb-3 font-black text-navy">Company</p>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
                <li><Link href="/about" className="hover:text-cyan2">About Us</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-cyan2">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-cyan2">Terms of Service</Link></li>
                <li><Link href="/dmca" className="hover:text-cyan2">DMCA</Link></li>
                <li><Link href="/contact" className="hover:text-cyan2">Contact</Link></li>
              </ul>
            </nav>
          </div>
          <p className="border-t border-navy/10 px-5 py-5 text-xs text-navy/50 lg:px-6">
            © {new Date().getFullYear()} {brand.name}. All games belong to their respective owners.
          </p>
        </footer>
      </main>

      {/* Mobile bottom nav — white Poki-style bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(7,59,90,.18)] lg:hidden">
        <button onClick={() => { setActiveCat("All Games"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-cyan2">
          <Home size={21} /> Home
        </button>
        <a href="#trending" className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <Flame size={21} /> Trending
        </a>
        <button onClick={surprise} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <Gamepad2 size={21} /> Random
        </button>
        <button onClick={() => setDrawer(true)} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70">
          <History size={21} /> Recent
        </button>
      </nav>

      {picking && <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-[#62E3CF]" role="status"><Gamepad2 size={44} className="animate-bounce text-navy" /><p className="text-lg font-black text-navy">Picking a game for you…</p></div>}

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
                <p className="mt-1">Tap the heart on any game card or game page — it will be saved here on this device, no sign-up needed.</p>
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
