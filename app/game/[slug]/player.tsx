"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ThumbsUp, ThumbsDown, Heart, Share2, ChevronLeft, X, Check,
  Keyboard, MousePointerClick, Hand, Lightbulb, CircleHelp, Flag,
  LoaderCircle, Smartphone,
} from "lucide-react";
import { catSlug, type Game } from "@/lib/games";
import { Preview, GameCard } from "@/components/art";
import { Header } from "@/components/header";
import { Footer } from "@/components/shell";
import { brand } from "@/lib/brand";
import { faqFor } from "@/lib/seo";

export default function Player({ game, similar }: { game: Game; similar: Game[] }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadSlow, setLoadSlow] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [vote, setVote] = useState<"" | "up" | "down">("");
  const [likeCount, setLikeCount] = useState(0);
  const [fav, setFav] = useState(false);
  const [share, setShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reported, setReported] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const loadTimer = useRef<number | undefined>(undefined);

  const keyboardBest = game.desktopOnly ||
    (game.controls.some((c) => /wasd|arrow|keyboard|space/i.test(c)) &&
     !game.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c)));

  useEffect(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("favorites") ?? "[]");
      setFav(favs.includes(game.slug));
      const savedVote = localStorage.getItem(`vote:${game.slug}`);
      if (savedVote === "up" || savedVote === "down") setVote(savedVote);
      const savedCount = Number(localStorage.getItem(`likeCount:${game.slug}`) ?? (savedVote === "up" ? 1 : 0));
      setLikeCount(Number.isFinite(savedCount) ? Math.max(0, savedCount) : 0);
    } catch { /* local only */ }
  }, [game.slug]);

  // Track viewport so the rotate-device overlay appears/disappears the
  // moment the phone turns.
  useEffect(() => {
    const measure = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(loadTimer.current), []);
  useEffect(() => {
    if (!share) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setShare(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [share]);

  const armLoadTimeout = () => {
    window.clearTimeout(loadTimer.current);
    loadTimer.current = window.setTimeout(() => setLoadSlow(true), 8000);
  };

  // Poki launch sequence: fixed full-viewport player, native fullscreen
  // + orientation lock where the browser allows it (Android Chrome).
  // iOS Safari refuses both — the fixed overlay + rotate prompt cover it.
  const launch = async () => {
    setIsPlaying(true);
    setLoading(true);
    setLoadSlow(false);
    armLoadTimeout();
    document.body.style.overflow = "hidden";
    try {
      const recent: string[] = JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]");
      localStorage.setItem("recentlyPlayed", JSON.stringify([game.slug, ...recent.filter((s) => s !== game.slug)].slice(0, 12)));
    } catch { /* local only */ }
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen().catch(() => {});
      }
      const orientation = window.screen?.orientation as
        (ScreenOrientation & { lock?: (t: string) => Promise<void> }) | undefined;
      if (orientation?.lock && game.orientation !== "auto") {
        await orientation.lock(game.orientation).catch(() => {});
      }
    } catch { /* fixed overlay still plays */ }
  };

  const exit = async () => {
    try { window.screen?.orientation?.unlock?.(); } catch { /* unsupported */ }
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    document.body.style.overflow = "";
    window.clearTimeout(loadTimer.current);
    setIsPlaying(false);
    setLoading(false);
    setLoadSlow(false);
  };

  // If the user leaves native fullscreen with the system back gesture,
  // keep the fixed player open — the Poki exit pill is still there.
  const restart = () => {
    setFrameKey((k) => k + 1);
    setLoading(true);
    setLoadSlow(false);
    armLoadTimeout();
  };

  const castVote = (v: "up" | "down") => {
    const next = vote === v ? "" : v;
    setVote(next);
    const nextCount = Math.max(0, likeCount + (next === "up" ? 1 : 0) - (vote === "up" ? 1 : 0));
    setLikeCount(nextCount);
    try {
      if (next) localStorage.setItem(`vote:${game.slug}`, next); else localStorage.removeItem(`vote:${game.slug}`);
      localStorage.setItem(`likeCount:${game.slug}`, String(nextCount));
    } catch { /* local only */ }
  };

  const toggleFav = () => {
    try {
      const favs: string[] = [...new Set(JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[])];
      const next = fav ? favs.filter((s) => s !== game.slug) : [game.slug, ...favs];
      localStorage.setItem("favorites", JSON.stringify(next));
      window.dispatchEvent(new Event("favorites-changed"));
    } catch { /* ignore */ }
    setFav(!fav);
  };

  const url = typeof window !== "undefined" ? window.location.href : "";
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  };

  const needsRotate = isPlaying && game.orientation === "landscape" &&
    viewport.h > viewport.w && Math.min(viewport.w, viewport.h) <= 900;

  // Fixed-layout embeds (virtualWidth) render at native size and scale to
  // fit the screen — letterboxed, never cropped. Responsive embeds fill.
  const nativeW = game.virtualWidth ?? 0;
  const nativeH = nativeW > 0 ? nativeW / game.aspect : 0;
  const fitScale = nativeW > 0 && viewport.w > 0
    ? Math.min(viewport.w / nativeW, viewport.h / nativeH) : 1;

  const actionBtn = "flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-navy shadow-sm ring-1 ring-navy/10 transition hover:bg-[#E6FFFA] active:scale-95";

  return (
    <div className="poki-bg min-h-screen overflow-x-hidden" data-orientation={game.orientation}>
      <Header />

      <main className="mx-3 md:mx-auto md:max-w-6xl">
        {/* Click-to-play hero card — no inline iframe before the tap */}
        <button type="button" onClick={launch} aria-label={`Play ${game.title} now`}
          className="group relative mx-auto mt-3 block aspect-square w-full max-w-md cursor-pointer overflow-hidden rounded-2xl bg-[#0B2239] text-left shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/60">
          <span className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
            <Preview game={game} square eager sizes="(max-width: 640px) 100vw, 512px" />
          </span>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span aria-hidden className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-transform group-active:scale-90">
            <svg width="36" height="36" viewBox="0 0 36 36" className="ml-1"><path d="M10 6 L30 18 L10 30 Z" fill="#009CFF" /></svg>
          </span>
          <span className="absolute bottom-4 left-4 right-4">
            <span className="block text-2xl font-extrabold leading-tight text-white drop-shadow">{game.title}</span>
            <span className="mt-0.5 block text-xs font-medium text-white/80">
              by {game.source}{game.desktopOnly ? " · Desktop only — needs a keyboard" : ""}
            </span>
          </span>
        </button>
        {/* The page's single h1, for search engines; the hero shows the title visually. */}
        <h1 className="sr-only">{game.title}</h1>
        <nav aria-label="Breadcrumb" className="sr-only">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href={`/category/${catSlug(game.category)}`}>{game.category}</Link></li>
            <li aria-current="page">{game.title}</li>
          </ol>
        </nav>

        {keyboardBest && (
          <p className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full bg-navy px-3 py-1.5 text-[11px] font-black text-white shadow sm:hidden">
            <Keyboard size={13} /> Best played with Keyboard (WASD / Arrows)
          </p>
        )}

        {/* Related games immediately below the hero — clean tiles, no text */}
        <h2 className="sr-only">More Games Like {game.title}</h2>
        <div className="mt-3 grid grid-cols-3 gap-2.5 md:grid-cols-6">
          {similar.slice(0, 12).map((g) => <GameCard key={g.slug} game={g} />)}
        </div>

        {/* Like / favorite / share / report — below the fold, Poki-clean top */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <button className={`${actionBtn} ${vote === "up" ? "!bg-emerald2 !text-[#03231A]" : ""}`}
            onClick={() => castVote("up")} aria-label="Like this game" aria-pressed={vote === "up"}>
            <ThumbsUp size={16} /> Like <span className="tabular-nums" aria-label={`${likeCount} likes on this device`}>{likeCount}</span>
          </button>
          <button className={`${actionBtn} ${vote === "down" ? "!bg-rose-500 !text-white" : ""}`}
            onClick={() => castVote("down")} aria-label="Dislike this game" aria-pressed={vote === "down"}>
            <ThumbsDown size={16} /> Dislike
          </button>
          <button className={`${actionBtn} ${fav ? "!bg-rose-500 !text-white" : ""}`}
            onClick={toggleFav} aria-label={fav ? "Remove from favorites" : "Add to favorites"} aria-pressed={fav}>
            <Heart size={16} fill={fav ? "currentColor" : "none"} /> Favorite
          </button>
          <button className={actionBtn} onClick={() => setShare(true)} aria-label="Share game">
            <Share2 size={16} /> Share
          </button>
          <button className={actionBtn} onClick={() => setReportOpen(true)} aria-label="Report a problem with this game">
            <Flag size={16} /> {reported ? "Reported" : "Report"}
          </button>
        </div>

        {/* How to play, guide, tips, FAQ — below related games */}
        <div className="mx-auto mt-6 max-w-3xl space-y-4">
          <section aria-label="How to play and controls" className="rounded-3xl bg-white p-5 shadow-tile sm:p-6">
            <h2 className="mb-1.5 flex items-center gap-2 text-base font-black text-navy">
              <Keyboard size={17} className="text-cyan2" /> How to Play &amp; Controls
            </h2>
            <p className="text-sm leading-relaxed text-navy/65">{game.howToPlay}</p>
            {game.desktopOnly && (
              <p className="mt-2 rounded-2xl bg-amber-100 px-3.5 py-2.5 text-sm font-bold text-amber-900">
                Desktop only: {game.title} needs a physical keyboard, so it cannot be played with touch controls on a phone.
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {game.controls.map((c) => (
                <span key={c} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-black uppercase tracking-wide text-navy ring-1 ring-navy/15">
                  {c.toLowerCase().includes("mouse") ? <MousePointerClick size={13} />
                    : /touch|swipe|on-screen/.test(c.toLowerCase()) ? <Hand size={13} /> : <Keyboard size={13} />}
                  {c}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-5 shadow-tile sm:p-6" aria-label={`${game.title} game guide`}>
            <h2 className="mb-2 text-lg font-black text-navy">{game.title} — Game Guide &amp; Overview</h2>
            <p className="text-sm leading-relaxed text-navy/65">{game.description}</p>
            <p className="mt-2 text-sm leading-relaxed text-navy/65">
              You can play {game.title} online free right here on {brand.name} — it is a
              no download HTML5 {game.category} game that runs instantly in your browser,
              {game.desktopOnly
                ? " on desktop or laptop with a keyboard. Tap the play button for fullscreen mode."
                : " and it is mobile & desktop compatible, so it works on phone, tablet and PC. Tap the play button for fullscreen mode."}
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-navy/70 sm:grid-cols-2">
              <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Platform:</span> Web Browser — {game.desktopOnly ? "Desktop, Laptop" : "Mobile, Tablet, PC"}</li>
              <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Genre:</span>{" "}
                <Link href={`/category/${catSlug(game.category)}`} className="font-bold text-cyan2 underline">{game.category} Games</Link></li>
              <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Price:</span> 100% Free</li>
              <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Controls:</span> {game.controls.join(", ")}</li>
              <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5 sm:col-span-2"><span className="font-black text-navy">Developer:</span> {game.source} · {game.license}</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Game tags">
              <Link href={`/category/${catSlug(game.category)}`}
                className="rounded-full bg-navy px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-cyan2">
                {game.category}
              </Link>
              {[...new Set(game.tags)].slice(0, 8).map((t) => (
                <Link key={t} href={`/category/${catSlug(game.category)}`}
                  className="rounded-full bg-[#E6FFFA] px-3 py-1.5 text-xs font-extrabold capitalize text-navy ring-1 ring-navy/10 transition hover:bg-cyan2 hover:text-white">
                  {t}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-white p-5 shadow-tile sm:p-6">
            {game.tips.length > 0 && (<>
              <h3 className="mb-3 flex items-center gap-2 text-lg font-black text-navy"><Lightbulb size={18} className="text-amber-500" /> Tips</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-navy/65">
                {game.tips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </>)}
            <h3 className={`mb-3 flex items-center gap-2 text-lg font-black text-navy ${game.tips.length > 0 ? "mt-6" : ""}`}>
              <CircleHelp size={18} className="text-cyan2" /> {game.title} FAQ
            </h3>
            <div className="space-y-3 text-sm">
              {faqFor(game).map(({ q, a }) => (
                <div key={q}>
                  <p className="font-bold text-navy">{q}</p>
                  <p className="mt-0.5 text-navy/60">{a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* True fullscreen gameplay */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 h-[100dvh] w-screen select-none bg-[#072B49]"
          style={{ touchAction: "manipulation", overscrollBehavior: "none" }}>
          <iframe key={frameKey}
            src={game.embedUrl}
            title={`${game.title} — playable game`}
            style={nativeW > 0 ? {
              width: nativeW, height: nativeH,
              transform: `translate(-50%, -50%) scale(${fitScale})`,
            } : undefined}
            className={nativeW > 0
              ? "absolute left-1/2 top-1/2 border-0 bg-[#072B49]"
              : "h-full w-full border-0 bg-[#072B49]"}
            allow="autoplay; fullscreen *; payment; focus-without-user-activation *; screen-wake-lock; gamepad; clipboard-read; clipboard-write; web-share; accelerometer; gyroscope"
            allowFullScreen
            /* allow-same-origin + allow-scripts is safe here: every embed is
               a different origin from this site, so a game can only reach
               its own origin storage, never ours. allow-modals kept so
               games using alert/confirm work. */
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock allow-orientation-lock allow-modals"
            onLoad={() => { window.clearTimeout(loadTimer.current); setLoading(false); setLoadSlow(false); }}
          />

          {loading && !needsRotate && (
            <div className="absolute inset-0 z-[55] flex flex-col items-center justify-center gap-4 bg-[#072B49] p-6 text-center" role="status" aria-live="polite">
              <div className="flex items-center gap-3 text-left">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white shadow-pill"><Preview game={game} square thumb /></span>
                <span>
                  <span className="block text-lg font-black leading-tight text-white">{game.title}</span>
                  <span className="mt-1.5 block h-1.5 w-44 overflow-hidden rounded-full bg-white/20">
                    <span className="loadbar block h-full rounded-full bg-[#B79CED]" />
                  </span>
                  <span className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-white/80">
                    <LoaderCircle size={14} className="animate-spin" /> Loading…
                  </span>
                </span>
              </div>
              {loadSlow && (
                <div className="flex max-w-md flex-col items-center gap-3">
                  <p className="text-sm text-white/75">This game is taking longer than usual to load. Check your connection and reload, or play one of these instant games instead.</p>
                  <button onClick={restart} className="rounded-full bg-white px-5 py-2.5 font-black text-navy shadow transition active:scale-95">Reload Game</button>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {similar.filter((g) => !g.desktopOnly && g.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c))).slice(0, 3).map((g) => (
                      <Link key={g.slug} href={`/game/${g.slug}`} onClick={() => { document.body.style.overflow = ""; }}
                        className="flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3 text-xs font-extrabold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/25">
                        <span className="relative h-7 w-7 overflow-hidden rounded-full"><Preview game={g} square thumb /></span>{g.title}
                      </Link>
                    ))}
                  </div>
                  <a className="text-xs font-bold text-cyan-300 underline" href={game.embedUrl} target="_blank" rel="noreferrer">Open the original game page</a>
                </div>
              )}
            </div>
          )}

          {needsRotate && (
            <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#072B49]/95 p-6 text-center text-white backdrop-blur-sm" role="alert">
              <Smartphone size={72} strokeWidth={1.4} className="rotate-phone text-white" aria-hidden />
              <p className="mt-6 text-2xl font-black">Rotate your device to play</p>
              <p className="mt-2 max-w-xs text-sm font-semibold text-white/70">{game.title} is a landscape game — turn your phone sideways and it will fill the whole screen.</p>
            </div>
          )}

          {/* Poki-style floating exit pill, top-left edge */}
          <button type="button" onClick={exit} aria-label="Exit game"
            className="fixed left-0 top-4 z-[70] flex items-center gap-1.5 rounded-r-full bg-white py-2 pl-2 pr-3.5 shadow-[0_4px_15px_rgba(0,0,0,0.25)] transition active:scale-95">
            <ChevronLeft size={16} strokeWidth={3} className="text-[#009CFF]" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#009CFF]" aria-hidden>
              <svg width="12" height="12" viewBox="0 0 16 16"><path d="M4 2.5 L13 8 L4 13.5 Z" fill="white" /></svg>
            </span>
          </button>
        </div>
      )}

      {reportOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 p-4 sm:items-center" onClick={() => setReportOpen(false)}>
          <div className="w-full max-w-sm rounded-[24px] bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-black text-navy">Report {game.title}</h3>
              <button onClick={() => setReportOpen(false)} className="rounded-lg bg-card p-2" aria-label="Close report"><X size={16} /></button>
            </div>
            {reported ? (
              <p className="rounded-2xl bg-emerald-500/15 p-4 font-bold text-emerald-800">Thank you — your report was noted. We will check this game.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setReported(true); try { localStorage.setItem(`report:${game.slug}`, String(new FormData(e.currentTarget).get("reason") ?? "")); } catch { /* local */ } }}>
                <label className="mb-1 block text-sm font-bold text-navy" htmlFor="report-reason">What is wrong?</label>
                <select id="report-reason" name="reason" className="mb-3 w-full rounded-xl bg-[#E6FFFA] px-3 py-3 text-sm font-semibold text-navy">
                  <option>Game does not load</option><option>Game is too big / cropped</option>
                  <option>Controls do not work</option><option>Wrong game or picture</option><option>Other problem</option>
                </select>
                <label className="mb-1 block text-sm font-bold text-navy" htmlFor="report-details">Details (optional)</label>
                <textarea id="report-details" name="details" rows={3} className="mb-3 w-full rounded-xl bg-[#E6FFFA] px-3 py-3 text-sm text-navy" />
                <button className="w-full rounded-full bg-navy py-3 font-black text-white">Send report</button>
              </form>
            )}
          </div>
        </div>
      )}

      {share && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/65 p-4 sm:items-center" onClick={() => setShare(false)}>
          <div className="w-full max-w-sm rounded-[24px] bg-white p-5 shadow-2xl ring-1 ring-navy/15" onClick={(e) => e.stopPropagation()}>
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
                <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full bg-card py-2.5 text-center ring-1 ring-navy/10 hover:bg-[#E6FFFA]">{label}</a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
