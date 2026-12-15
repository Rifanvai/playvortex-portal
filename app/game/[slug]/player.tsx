"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Play, ThumbsUp, ThumbsDown, Heart, Share2, Maximize, Monitor, ArrowLeft, LoaderCircle,
  ChevronRight, Home, X, Check, Keyboard, MousePointerClick, Hand,
  Lightbulb, CircleHelp, Gamepad2,
} from "lucide-react";
import type { Game } from "@/lib/games";
import { Preview, GameCard, AdSlot, badgeFor } from "@/components/art";
import { brand } from "@/lib/brand";
import { catSlug } from "@/components/shell";

export default function Player({ game, similar }: { game: Game; similar: Game[] }) {
  const [started, setStarted] = useState(false);
  const [vote, setVote] = useState<"" | "up" | "down">("");
  const [fav, setFav] = useState(false);
  const [theater, setTheater] = useState(false);
  const [share, setShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadSlow, setLoadSlow] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const badge = badgeFor(game);

  useEffect(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("favorites") ?? "[]");
      setFav(favs.includes(game.slug));
      const savedVote = localStorage.getItem(`vote:${game.slug}`);
      if (savedVote === "up" || savedVote === "down") setVote(savedVote);
    } catch { /* local only */ }
  }, [game.slug]);

  const startGame = () => {
    setStarted(true); setLoading(true); setLoadSlow(false);
    try {
      const recent: string[] = JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]");
      localStorage.setItem("recentlyPlayed", JSON.stringify([game.slug, ...recent.filter((s) => s !== game.slug)].slice(0, 12)));
    } catch { /* local only */ }
    window.setTimeout(() => setLoadSlow(true), 12000);
  };

  const castVote = (v: "up" | "down") => {
    const next = vote === v ? "" : v;
    setVote(next);
    try { if (next) localStorage.setItem(`vote:${game.slug}`, next); else localStorage.removeItem(`vote:${game.slug}`); } catch { /* local only */ }
  };

  const toggleFav = () => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("favorites") ?? "[]");
      const next = fav ? favs.filter((s) => s !== game.slug) : [game.slug, ...favs];
      localStorage.setItem("favorites", JSON.stringify(next));
    } catch { /* ignore */ }
    setFav(!fav);
  };

  useEffect(() => {
    if (!share) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setShare(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [share]);

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stageRef.current?.requestFullscreen?.();
  };

  const url = typeof window !== "undefined" ? window.location.href : "";
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  };

  const btn = "flex min-h-11 items-center gap-1.5 rounded-full bg-card px-3.5 py-2 text-sm font-bold text-white/80 ring-1 ring-white/10 transition hover:bg-cardhover hover:text-white active:scale-95";

  return (
    <div className="min-h-screen bg-obsidian pb-16">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0F1D]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-2.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden className="drop-shadow-[0_0_12px_rgba(99,102,241,.75)]">
              <defs><linearGradient id="lgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#06B6D4" /></linearGradient></defs>
              <rect width="40" height="40" rx="10" fill="url(#lgp)" /><path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="text-lg font-black tracking-tight">{brand.name.slice(0, 4)}<span className="text-cyan2">{brand.name.slice(4)}</span></span>
          </Link>
          <nav aria-label="Breadcrumb" className="ml-2 hidden min-w-0 items-center gap-1 text-sm text-white/50 sm:flex">
            <Link href="/" className="flex items-center gap-1 hover:text-white"><Home size={14} /> Home</Link>
            <ChevronRight size={14} /><Link href={`/category/${catSlug(game.category)}`} className="hover:text-white">{game.category}</Link>
            <ChevronRight size={14} /><span className="truncate font-bold text-white">{game.title}</span>
          </nav>
        </div>
      </header>

      <main className={`mx-auto px-4 pt-4 sm:px-6 ${theater ? "max-w-[1600px]" : "max-w-[1440px]"}`}>
        <Link href="/" className="mb-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-card px-3.5 py-2 text-sm font-bold text-white/75 ring-1 ring-white/10 transition hover:bg-cardhover hover:text-white sm:hidden">
          <ArrowLeft size={16} /> All games
        </Link>
        <div className="mb-4">
          <AdSlot label="728 × 90" className="hidden h-[90px] w-full max-w-[728px] sm:flex" />
          <AdSlot label="320 × 50" className="h-[50px] w-full max-w-[320px] sm:hidden" />
        </div>

        <div className="flex gap-5">
          {/* Left skyscraper */}
          <aside className="sticky top-20 hidden h-fit shrink-0 xl:block" aria-hidden>
            <AdSlot label="160 × 600" className="h-[600px] w-[160px]" />
          </aside>

          <div className="min-w-0 w-full">
            <div className={`grid gap-6 ${theater ? "" : "lg:grid-cols-[minmax(0,1fr)_340px]"}`}>
              <section>
                {/* Stage */}
                <div ref={stageRef} className="game-stage group relative aspect-video w-full overflow-hidden rounded-[24px] bg-black shadow-[0_24px_70px_rgba(0,0,0,.55)] ring-1 ring-white/15">
                  {!started ? (
                    <>
                      <div className="absolute inset-0 scale-110 blur-[6px] brightness-[.65]"><Preview game={game} /></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center sm:gap-3 sm:p-5">
                        <span className="relative hidden h-24 w-32 overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/40 min-[420px]:block sm:h-28 sm:w-40">
                          <Preview game={game} thumb />
                        </span>
                        {badge && <span className={`rounded-full px-2.5 py-1 text-[11px] font-black ${badge.cls}`}>{badge.label}</span>}
                        <h1 className="text-2xl font-black tracking-tight text-white drop-shadow sm:text-4xl">{game.title}</h1>
                        <p className="max-w-md text-sm text-white/70">{game.category} · Free browser game · No download</p>
                        <button onClick={startGame}
                          className="play-pulse mt-1 flex items-center gap-2 rounded-full bg-emerald2 px-8 py-3.5 text-base font-black uppercase tracking-wide text-[#03231A] transition hover:brightness-110 active:scale-95">
                          <Play size={20} fill="currentColor" /> Play Now
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                    <iframe
                      src={game.embedUrl}
                      title={`${game.title} — playable game`}
                      className="absolute inset-0 h-full w-full border-0 bg-black"
                      allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
                      allowFullScreen
                      sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups allow-forms allow-modals"
                      onLoad={() => { setLoading(false); setLoadSlow(false); }}
                    />
                    {loading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#070B14]/92 p-5 text-center" role="status" aria-live="polite">
                        <LoaderCircle size={34} className="animate-spin text-cyan2" />
                        <p className="font-extrabold">Loading {game.title}…</p>
                        {loadSlow && <p className="max-w-sm text-sm text-white/60">This is taking longer than usual. Check your connection, or <a className="font-bold text-cyan-300 underline" href={game.embedUrl} target="_blank" rel="noreferrer">open the original game page</a>.</p>}
                      </div>
                    )}
                    </>
                  )}
                </div>

                {/* Control bar */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <div className="min-w-0 w-full">
                    <h2 className="truncate text-xl font-black tracking-tight sm:text-2xl">{game.title}</h2>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/45">{game.category} game · by {game.source} · {game.license}</p>
                  </div>
                  <button className={`${btn} ${vote === "up" ? "!bg-emerald2 !text-[#03231A]" : ""}`} onClick={() => castVote("up")} aria-label="Like this game" aria-pressed={vote === "up"}>
                    <ThumbsUp size={16} /> Like
                  </button>
                  <button className={`${btn} ${vote === "down" ? "!bg-rose-500 !text-white" : ""}`} onClick={() => castVote("down")} aria-label="Dislike this game" aria-pressed={vote === "down"}>
                    <ThumbsDown size={16} />
                  </button>
                  <button className={`${btn} ${fav ? "!bg-rose-500/20 !text-rose-300 ring-rose-400/40" : ""}`} onClick={toggleFav} aria-label={fav ? "Remove from favorites" : "Add to favorites"} aria-pressed={fav}>
                    <Heart size={16} fill={fav ? "currentColor" : "none"} /> <span className="hidden sm:inline">Favorite</span>
                  </button>
                  <button className={btn} onClick={() => setShare(true)}><Share2 size={16} /> <span className="hidden sm:inline">Share</span></button>
                  <button className={`${btn} ${theater ? "!bg-indigo2 !text-white" : ""}`} onClick={() => setTheater(!theater)}>
                    <Monitor size={16} /> <span className="hidden md:inline">Theater</span>
                  </button>
                  <button className={btn} onClick={fullscreen}><Maximize size={16} /> <span className="hidden md:inline">Fullscreen</span></button>
                </div>

                <div className="mt-5">
                  <AdSlot label="336 × 280" className="h-[280px] w-full max-w-[336px] sm:h-[120px] sm:max-w-[728px]" />
                </div>

                {/* SEO content */}
                <div className="mt-6 space-y-4">
                  <section className="rounded-[20px] bg-card p-5 ring-1 ring-white/5 sm:p-6">
                    <h3 className="mb-2 text-lg font-black">About {game.title}</h3>
                    <p className="text-sm leading-relaxed text-white/65">{game.description}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      Play {game.title} free online in your browser — no download and no sign-up.
                      It works on phone, tablet and desktop, and you can switch to theater or fullscreen mode for a bigger view.
                    </p>
                  </section>
                  <section className="rounded-[20px] bg-card p-5 ring-1 ring-white/5 sm:p-6">
                    <h3 className="mb-2 text-lg font-black">How to Play</h3>
                    <p className="text-sm leading-relaxed text-white/65">{game.howToPlay}</p>
                    <h4 className="mb-2 mt-5 flex items-center gap-2 font-black"><Keyboard size={17} className="text-cyan-300" /> Game Controls</h4>
                    <div className="flex flex-wrap gap-2">
                      {game.controls.map((c) => (
                        <span key={c} className="flex items-center gap-1.5 rounded-lg bg-[#0D1322] px-3 py-2 text-xs font-black uppercase tracking-wide text-white ring-1 ring-white/15 shadow-[inset_0_-3px_0_rgba(255,255,255,.12)]">
                          {c.toLowerCase().includes("mouse") ? <MousePointerClick size={13} /> : c.toLowerCase().includes("touch") || c.toLowerCase().includes("swipe") ? <Hand size={13} /> : <Keyboard size={13} />}
                          {c}
                        </span>
                      ))}
                    </div>
                  </section>
                  <section className="rounded-[20px] bg-card p-5 ring-1 ring-white/5 sm:p-6">
                    <h3 className="mb-3 flex items-center gap-2 text-lg font-black"><Lightbulb size={18} className="text-amber-300" /> Tips</h3>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-white/65">
                      <li>Start on the easiest setting or first level to learn the controls.</li>
                      <li>Use fullscreen on desktop for a larger, distraction-free view.</li>
                      <li>On mobile, rotate your phone sideways if the game feels small.</li>
                    </ul>
                    <h3 className="mb-3 mt-6 flex items-center gap-2 text-lg font-black"><CircleHelp size={18} className="text-cyan-300" /> FAQ</h3>
                    <div className="space-y-3 text-sm">
                      <div><p className="font-bold text-white">Is {game.title} free to play?</p>
                        <p className="mt-0.5 text-white/60">Yes — it runs free in your browser with no download and no sign-up.</p></div>
                      <div><p className="font-bold text-white">Can I play on my phone?</p>
                        <p className="mt-0.5 text-white/60">Yes, the player is responsive and touch controls are supported where the game provides them.</p></div>
                    </div>
                  </section>
                </div>
              </section>

              {/* Similar games */}
              <aside className={theater ? "mt-2" : ""}>
                <h3 className="mb-3 text-lg font-black tracking-tight">Similar Games</h3>
                <div className={`grid grid-cols-2 gap-3 ${theater ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-3 lg:grid-cols-2"}`}>
                  {similar.map((g) => <GameCard key={g.slug} game={g} />)}
                </div>
              </aside>
            </div>
          </div>

          <aside className="sticky top-20 hidden h-fit shrink-0 xl:block" aria-hidden>
            <AdSlot label="160 × 600" className="h-[600px] w-[160px]" />
          </aside>
        </div>

        <footer className="mt-12 border-t border-white/10 py-7 text-sm text-white/50">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/" className="hover:text-white">All Games</Link>
            <Link href="/about" className="hover:text-white">About Us</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link>
            <Link href="/dmca" className="hover:text-white">DMCA</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
          <p className="mt-4 text-xs">© {new Date().getFullYear()} {brand.name}. All games belong to their respective owners.</p>
        </footer>
      </main>

      {share && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-4 sm:items-center" onClick={() => setShare(false)}>
          <div className="w-full max-w-sm rounded-[24px] bg-[#10182B] p-5 shadow-2xl ring-1 ring-white/15" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-black">Share {game.title}</h3>
              <button onClick={() => setShare(false)} className="rounded-lg bg-card p-2" aria-label="Close share"><X size={16} /></button>
            </div>
            <button onClick={copy} className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald2 py-3 font-black text-[#03231A] hover:brightness-110">
              {copied ? <><Check size={17} /> Link copied</> : "Copy link"}
            </button>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold">
              {[
                ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`Play ${game.title} free: ${url}`)}`],
                ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
                ["X", `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Play ${game.title} free online`)}&url=${encodeURIComponent(url)}`],
                ["Reddit", `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(game.title)}`],
              ].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full bg-card py-2.5 text-center ring-1 ring-white/10 hover:bg-cardhover">{label}</a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
