"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Flame, Sparkles, Gamepad2, Search, Heart, X, History, Shuffle,
  LayoutGrid, Zap, Car, Puzzle, Crosshair, Trophy, Spade, Coins, Compass,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { BrandName } from "@/components/brand-name";
import { games, visibleCategories, catSlug, type Game } from "@/lib/games";
import { Preview } from "@/components/art";

const catIcons: Record<string, React.ReactNode> = {
  "Action & Shooting": <Crosshair size={18} />,
  Action: <Zap size={18} />,
  Racing: <Car size={18} />,
  Puzzle: <Puzzle size={18} />,
  Shooting: <Crosshair size={18} />,
  Sports: <Trophy size={18} />,
  "Board & Card": <Spade size={18} />,
  Arcade: <Gamepad2 size={18} />,
  "Tycoon & Idle": <Coins size={18} />,
  Adventure: <Compass size={18} />,
  Girls: <Heart size={18} />,
};

function readSlugs(key: string): Game[] {
  try {
    const slugs: string[] = [...new Set(JSON.parse(localStorage.getItem(key) ?? "[]") as string[])];
    return slugs.map((s) => games.find((g) => g.slug === s)).filter(Boolean) as Game[];
  } catch { return []; }
}

function GameRow({ g, onRemove }: { g: Game; onRemove?: () => void }) {
  return (
    <div className="flex items-center gap-1 rounded-2xl px-2 py-2 hover:bg-[#E6FFFA]">
      <Link href={`/game/${g.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-navy">{g.title}</span>
          <span className="block text-xs text-navy/50">{g.category}</span>
        </span>
      </Link>
      {onRemove && (
        <button aria-label={`Remove ${g.title} from favorites`} onClick={onRemove}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-rose-500 hover:bg-white">
          <X size={15} />
        </button>
      )}
    </div>
  );
}

/** Unified floating white pill navbar — same on every page (Poki-style). */
export function Header() {
  const [mode, setMode] = useState<"" | "search" | "fav" | "cats">("");
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<Game[]>([]);
  const [recent, setRecent] = useState<Game[]>([]);
  const [picking, setPicking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const read = () => { setFavorites(readSlugs("favorites")); setRecent(readSlugs("recentlyPlayed")); };
    read();
    window.addEventListener("favorites-changed", read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener("favorites-changed", read); window.removeEventListener("storage", read); };
  }, [mode]);
  useEffect(() => { if (mode === "search") inputRef.current?.focus(); }, [mode]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return games.filter((g) => g.trending).slice(0, 5);
    return games.filter((g) =>
      g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q)),
    ).slice(0, 7);
  }, [query]);

  const surprise = () => {
    if (picking) return;
    setPicking(true);
    const pool = games.filter((x) => !window.location.pathname.endsWith("/" + x.slug));
    const g = pool[Math.floor(Math.random() * pool.length)];
    window.setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650);
  };

  const iconBtn = "relative flex h-9 w-[30px] shrink-0 items-center justify-center rounded-full text-[#0B2239] transition hover:bg-[#E6FFFA] active:scale-95 sm:h-11 sm:w-11";
  const iconProps = { size: 20, strokeWidth: 2.2 } as const;

  return (
    <>
      <header className="sticky top-0 z-40 pt-3">
        <div className="mx-3 flex h-14 items-center justify-between rounded-2xl bg-white px-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.08)] md:mx-auto md:max-w-6xl">
          <Link href="/" aria-label={`${brand.name} home`} className="flex min-w-0 shrink items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#009CFF] sm:h-8 sm:w-8" aria-hidden>
              <svg width="15" height="15" viewBox="0 0 16 16"><path d="M4 2.5 L13 8 L4 13.5 Z" fill="white" /></svg>
            </span>
            <span className="truncate text-lg font-black tracking-tight text-[#0B2239] sm:text-xl">
              <BrandName accentClass="text-[#009CFF]" />
            </span>
          </Link>
          <span aria-hidden className="mx-2 h-7 w-px shrink-0 bg-gray-200 sm:mx-2.5" />
          <nav aria-label="Quick actions" className="flex shrink-0 items-center">
            <Link href="/games?section=trending" className={iconBtn} aria-label="Trending games"><Flame {...iconProps} /></Link>
            <Link href="/games?section=new" className={iconBtn} aria-label="New games"><Sparkles {...iconProps} /></Link>
            <button onClick={() => setMode("cats")} className={iconBtn} aria-label="Categories and recently played"><Gamepad2 {...iconProps} /></button>
            <button onClick={() => setMode("search")} className={iconBtn} aria-label="Search games"><Search {...iconProps} /></button>
            <button onClick={() => setMode("fav")} className={iconBtn} aria-label="Favorite games">
              <Heart {...iconProps} className={favorites.length ? "text-rose-500" : ""} fill={favorites.length ? "currentColor" : "none"} />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white ring-2 ring-white">{favorites.length}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {picking && (
        <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-3 bg-[#7DF5E3]" role="status">
          <Gamepad2 size={44} className="animate-bounce text-navy" />
          <p className="text-lg font-black text-navy">Picking a game for you…</p>
        </div>
      )}

      {mode === "search" && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-navy/50 p-4 pt-20" onClick={() => setMode("")}>
          <div role="dialog" aria-modal="true" aria-label="Search games"
            className="w-full max-w-md rounded-3xl bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-black text-navy">Search games</h2>
              <button onClick={() => setMode("")} aria-label="Close search" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy"><X size={17} /></button>
            </div>
            <input ref={inputRef} type="text" inputMode="search" value={query} onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results[0]) window.location.href = `/game/${results[0].slug}`;
                if (e.key === "Escape") setMode("");
              }}
              placeholder="Search games…" aria-label="Search games"
              className="mb-3 min-h-11 w-full rounded-full bg-[#E6FFFA] px-4 py-2.5 text-base font-semibold text-navy outline-none placeholder:text-navy/40 focus:ring-2 focus:ring-cyan2 sm:text-sm" />
            {!query.trim() && (
              <div className="mb-3">
                <p className="mb-2 text-xs font-black uppercase tracking-wide text-navy/50">Popular Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Racing", "Car", "Puzzle", "Stickman", "Soccer", "Chess", "Tycoon"].map((t) => (
                    <button key={t} onClick={() => setQuery(t)} className="rounded-full bg-[#E6FFFA] px-3 py-1.5 text-xs font-extrabold text-navy hover:bg-cyan2 hover:text-white">{t}</button>
                  ))}
                </div>
                <p className="mb-1 mt-4 text-xs font-black uppercase tracking-wide text-navy/50">Trending Games</p>
              </div>
            )}
            <div className="space-y-1">
              {results.length === 0 ? (
                <p className="rounded-2xl bg-[#E6FFFA] p-4 text-sm font-semibold text-navy/60">
                  No games found for “{query}”. Try a game name, a category like Puzzle, or a keyword like racing.
                </p>
              ) : results.map((g) => <GameRow key={g.slug} g={g} />)}
            </div>
          </div>
        </div>
      )}

      {(mode === "fav" || mode === "cats") && (
        <div className="fixed inset-0 z-[70]">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setMode("")} />
          <aside role="dialog" aria-modal="true" aria-label={mode === "fav" ? "My Favorite Games" : "Categories"}
            className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-black text-navy">
                {mode === "fav" ? <><Heart size={19} className="text-rose-500" /> My Favorite Games</> : <><LayoutGrid size={19} /> Categories</>}
              </h2>
              <button onClick={() => setMode("")} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy"><X size={17} /></button>
            </div>

            {mode === "fav" && (favorites.length === 0 ? (
              <div className="rounded-3xl bg-[#E6FFFA] p-5 text-sm leading-relaxed text-navy/60">
                <p className="font-bold text-navy">No favorite games yet.</p>
                <p className="mt-1">Tap the heart on any game page — it will be saved here on this device, no sign-up needed.</p>
              </div>
            ) : (
              <div className="space-y-1">
                {favorites.map((g) => (
                  <GameRow key={g.slug} g={g} onRemove={() => {
                    const next = favorites.filter((f) => f.slug !== g.slug);
                    setFavorites(next);
                    try {
                      localStorage.setItem("favorites", JSON.stringify(next.map((f) => f.slug)));
                      window.dispatchEvent(new Event("favorites-changed"));
                    } catch { /* local only */ }
                  }} />
                ))}
              </div>
            ))}

            {mode === "cats" && (
              <>
                <button onClick={surprise}
                  className="mb-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#009CFF] px-4 py-3 font-black text-white transition active:scale-95">
                  <Shuffle size={18} /> Surprise me — random game
                </button>
                <nav aria-label="Game categories" className="grid grid-cols-2 gap-2">
                  {visibleCategories.map((c) => (
                    <Link key={c} href={`/category/${catSlug(c)}`}
                      className="flex items-center gap-2 rounded-2xl bg-[#E6FFFA] px-3 py-3 text-sm font-extrabold text-navy transition hover:bg-cyan2 hover:text-white">
                      <span className="shrink-0">{catIcons[c] ?? <Gamepad2 size={18} />}</span>
                      <span className="min-w-0 truncate">{c}</span>
                    </Link>
                  ))}
                </nav>
                <h3 className="mb-2 mt-6 flex items-center gap-2 text-base font-black text-navy"><History size={17} /> Recently Played</h3>
                {recent.length === 0 ? (
                  <p className="rounded-3xl bg-[#E6FFFA] p-5 text-sm font-semibold text-navy/60">You have not played any games yet. Pick a game and it will show up here.</p>
                ) : (
                  <>
                    <div className="space-y-1">{recent.map((g) => <GameRow key={g.slug} g={g} />)}</div>
                    <button onClick={() => { try { localStorage.removeItem("recentlyPlayed"); } catch { /* local */ } setRecent([]); }}
                      className="mt-4 min-h-11 rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white">
                      Clear history
                    </button>
                  </>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
