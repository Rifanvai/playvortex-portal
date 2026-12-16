"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, Heart, X, Gamepad2, Home, Flame, History } from "lucide-react";
import { games, type Game } from "@/lib/games";
import { Preview } from "@/components/art";

export function QuickActions() {
  const [mode, setMode] = useState<"" | "search" | "fav">("");
  const [picking, setPicking] = useState(false);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<Game[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const read = () => { try { const favs: string[] = [...new Set(JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[])]; setFavorites(favs.map((x) => games.find((g) => g.slug === x)).filter(Boolean) as Game[]); } catch { /* empty */ } };
    read();
    window.addEventListener("favorites-changed", read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener("favorites-changed", read); window.removeEventListener("storage", read); };
  }, [mode]);
  useEffect(() => { if (mode === "search") inputRef.current?.focus(); }, [mode]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return games.slice(0, 7);
    return games.filter((g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) || g.tags.some((t) => t.includes(q))).slice(0, 7);
  }, [query]);
  const btn = "relative flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-navy hover:bg-[#E6FFFA] sm:h-10 sm:w-10";
  return (
    <>
      <button onClick={() => { setPicking(true); const pool = games.filter((x) => !window.location.pathname.endsWith("/" + x.slug)); const g = pool[Math.floor(Math.random() * pool.length)]; setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650); }} aria-label="Surprise me — random game" className={btn}><Gamepad2 size={22} /></button>
      <button onClick={() => setMode("search")} aria-label="Search games" className={btn}><Search size={21} /></button>
      <button onClick={() => setMode("fav")} aria-label="Favorite games" className={btn}>
        <Heart size={21} className={favorites.length ? "text-rose-500" : ""} fill={favorites.length ? "currentColor" : "none"} />
        {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white ring-2 ring-white">{favorites.length}</span>}
      </button>
      {picking && <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-[#62E3CF]"><Gamepad2 size={44} className="animate-bounce text-navy" /><p className="text-lg font-black text-navy">Picking a game for you…</p></div>}
      {mode && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-navy/50 p-4 pt-20" onClick={() => setMode("")}>
          <div role="dialog" aria-modal="true" aria-label={mode === "search" ? "Search games" : "My Favorite Games"}
            className="w-full max-w-md rounded-3xl bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-black text-navy">{mode === "search" ? "Search games" : "My Favorite Games"}</h2>
              <button onClick={() => setMode("")} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy"><X size={17} /></button>
            </div>
            {mode === "search" && (
              <input ref={inputRef} type="text" inputMode="search" value={query} onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && results[0]) window.location.href = `/game/${results[0].slug}`; if (e.key === "Escape") setMode(""); }}
                placeholder="Search games…" aria-label="Search games"
                className="mb-3 min-h-11 w-full rounded-full bg-[#E6FFFA] px-4 py-2.5 text-base font-semibold text-navy outline-none sm:text-sm placeholder:text-navy/40 focus:ring-2 focus:ring-cyan2" />
            )}
            {mode === "search" && !query && (
              <div className="mb-3">
                <p className="mb-2 text-xs font-black uppercase tracking-wide text-navy/50">Popular Tags</p>
                <div className="flex flex-wrap gap-1.5">
                {["Puzzle","Arcade","Adventure","Racing","2048","Chess","Bird"].map((t) => (
                  <button key={t} onClick={() => setQuery(t)} className="rounded-full bg-[#E6FFFA] px-3 py-1.5 text-xs font-extrabold text-navy hover:bg-cyan2 hover:text-white">{t}</button>
                ))}
                </div>
              </div>
            )}
            <div className="space-y-1">
              {(mode === "search" ? results : favorites).length === 0 ? (
                <p className="rounded-2xl bg-[#E6FFFA] p-4 text-sm font-semibold text-navy/60">
                  {mode === "search" ? `No games found for “${query}”.` : "No favorite games yet. Tap the heart on any game card or game page."}
                </p>
              ) : (mode === "search" ? results : favorites).map((g) => (
                <div key={g.slug} className="flex items-center gap-1 rounded-2xl px-2 py-2 hover:bg-[#E6FFFA]">
                  <Link href={`/game/${g.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                    <span className="min-w-0"><span className="block truncate text-sm font-bold text-navy">{g.title}</span>
                    <span className="block text-xs text-navy/50">{g.category}</span></span>
                  </Link>
                  {mode === "fav" && (
                    <button aria-label={`Remove ${g.title} from favorites`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-rose-500 hover:bg-white"
                      onClick={() => { const next = favorites.filter((f) => f.slug !== g.slug); setFavorites(next); try { localStorage.setItem("favorites", JSON.stringify(next.map((f) => f.slug))); window.dispatchEvent(new Event("favorites-changed")); } catch { /* local */ } }}>
                      <X size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function BottomNav() {
  const [recentOpen, setRecentOpen] = useState(false);
  const [recent, setRecent] = useState<Game[]>([]);
  const [picking, setPicking] = useState(false);
  useEffect(() => {
    if (!recentOpen) return;
    try {
      const slugs: string[] = [...new Set(JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]") as string[])];
      setRecent(slugs.map((s) => games.find((g) => g.slug === s)).filter(Boolean) as Game[]);
    } catch { setRecent([]); }
  }, [recentOpen]);
  const item = "flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy/70";
  return (
    <>
      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(7,59,90,.18)] lg:hidden">
        <Link href="/" className={`${item} text-cyan2`}><Home size={21} /> Home</Link>
        <Link href="/games?section=trending" className={item}><Flame size={21} /> Trending</Link>
        <button onClick={() => { setPicking(true); const pool = games.filter((x) => !window.location.pathname.endsWith("/" + x.slug)); const g = pool[Math.floor(Math.random() * pool.length)]; setTimeout(() => { window.location.href = `/game/${g.slug}`; }, 650); }} className={item}><Gamepad2 size={21} /> Random</button>
        <button onClick={() => setRecentOpen(true)} className={item}><History size={21} /> Recent</button>
      </nav>
      {picking && <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-[#62E3CF]"><Gamepad2 size={44} className="animate-bounce text-navy" /><p className="text-lg font-black text-navy">Picking a game for you…</p></div>}
      {recentOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setRecentOpen(false)} />
          <aside role="dialog" aria-modal="true" aria-label="Recently played games" className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-black text-navy"><History size={19} /> Recently Played</h2>
              <button onClick={() => setRecentOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6FFFA] text-navy" aria-label="Close"><X size={17} /></button>
            </div>
            {recent.length === 0 ? (
              <p className="rounded-3xl bg-[#E6FFFA] p-5 text-sm font-semibold text-navy/60">You have not played any games yet. Pick a game and it will show up here.</p>
            ) : (
              <div className="space-y-2 overflow-y-auto">
                {recent.map((g) => (
                  <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-3 rounded-2xl bg-[#E6FFFA] px-3 py-2 hover:bg-[#CFFAF1]">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Preview game={g} square thumb /></span>
                    <span className="min-w-0"><span className="block truncate text-sm font-bold text-navy">{g.title}</span><span className="block text-xs text-navy/50">{g.category}</span></span>
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
