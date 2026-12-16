"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Play, ThumbsUp, ThumbsDown, Heart, Share2, Maximize, Monitor, LoaderCircle,
  ChevronRight, Home, X, Check, Keyboard, MousePointerClick, Hand,
  Lightbulb, CircleHelp, Gamepad2, Flag, Flame, Sparkles, Search, History,
} from "lucide-react";
import type { Game } from "@/lib/games";
import { Preview, GameCard, AdSlot } from "@/components/art";
import { brand } from "@/lib/brand";
import { faqFor } from "@/lib/seo";
import { catSlug, Footer } from "@/components/shell";
import { QuickActions, BottomNav } from "@/components/quick";

export default function Player({ game, similar }: { game: Game; similar: Game[] }) {
  const [started, setStarted] = useState(false);
  const [vote, setVote] = useState<"" | "up" | "down">("");
  const [likeCount, setLikeCount] = useState(0);
  const [rotateDismissed, setRotateDismissed] = useState(true);
  const [fav, setFav] = useState(false);
  const [theater, setTheater] = useState(false);
  const [pseudoFs, setPseudoFs] = useState(false);
  const [share, setShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reported, setReported] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadSlow, setLoadSlow] = useState(false);
  const [nativeFs, setNativeFs] = useState(false);
  // CSS rotation fallback (iOS / no orientation.lock): the stage is
  // rotated 90deg so a landscape game fills a portrait phone (cw), or a
  // portrait game fills a landscape phone (ccw). "" = not rotated.
  const [rotated, setRotated] = useState<"" | "cw" | "ccw">("");
  const loadTimer = useRef<number | undefined>(undefined);
  // 8s smart timeout: if the iframe has not fired onLoad, offer Reload
  // plus instant-play alternatives instead of a frozen black screen.
  const armLoadTimeout = () => {
    window.clearTimeout(loadTimer.current);
    loadTimer.current = window.setTimeout(() => setLoadSlow(true), 8000);
  };
  useEffect(() => () => window.clearTimeout(loadTimer.current), []);
  useEffect(() => {
    const onFs = () => {
      setNativeFs(Boolean(document.fullscreenElement));
      if (!document.fullscreenElement) {
        setRotated("");
        try { screen.orientation?.unlock?.(); } catch { /* unsupported */ }
      }
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);
  const keyboardBest = game.desktopOnly ||
    (game.controls.some((c) => /wasd|arrow|keyboard|space/i.test(c)) &&
     !game.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c)));
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = stageRef.current; if (!el) return;
    const measure = () => setStageSize({ w: el.clientWidth, h: el.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(el); measure();
    // Fullscreen entry/exit and phone rotation change the stage size
    // without a normal window resize on some mobile browsers.
    document.addEventListener("fullscreenchange", measure);
    window.addEventListener("orientationchange", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      document.removeEventListener("fullscreenchange", measure);
      window.removeEventListener("orientationchange", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);
  // Fit the whole game inside the stage in BOTH normal and fullscreen
  // mode: the largest box with the game's own aspect ratio that fits the
  // stage width AND height, centred — letterboxed, never cropped.
  // Fixed-layout embeds render at their native design size and are scaled
  // with a CSS transform to that box; responsive embeds fill the box.
  const fitW = stageSize.w > 0 && stageSize.h > 0
    ? Math.min(stageSize.w, stageSize.h * game.aspect) : 0;
  const fitH = fitW > 0 ? fitW / game.aspect : 0;
  const nativeW = game.virtualWidth ?? 0;
  const nativeH = nativeW > 0 ? nativeW / game.aspect : 0;
  const scale = nativeW > 0 && fitW > 0 ? fitW / nativeW : 1;

  useEffect(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("favorites") ?? "[]");
      setFav(favs.includes(game.slug));
      const savedVote = localStorage.getItem(`vote:${game.slug}`);
      if (savedVote === "up" || savedVote === "down") setVote(savedVote);
      // Honest local counter: only this device's own like, never a fake total.
      const savedCount = Number(localStorage.getItem(`likeCount:${game.slug}`) ?? (savedVote === "up" ? 1 : 0));
      setLikeCount(Number.isFinite(savedCount) ? Math.max(0, savedCount) : 0);
      setRotateDismissed(localStorage.getItem("rotateTipDismissed") === "1");
    } catch { /* local only */ }
  }, [game.slug]);

  const startGame = () => {
    setStarted(true);
    // Bring the whole stage into view so portrait games are never cut by the bottom nav.
    requestAnimationFrame(() => stageRef.current?.scrollIntoView({ block: "center", behavior: "smooth" })); setLoading(true); setLoadSlow(false); armLoadTimeout();
    try {
      const recent: string[] = JSON.parse(localStorage.getItem("recentlyPlayed") ?? "[]");
      localStorage.setItem("recentlyPlayed", JSON.stringify([game.slug, ...recent.filter((s) => s !== game.slug)].slice(0, 12)));
    } catch { /* local only */ }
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

  const restartGame = () => {
    if (!started) { startGame(); return; }
    setFrameKey((k) => k + 1); setLoading(true); setLoadSlow(false); armLoadTimeout();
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

  useEffect(() => {
    if (!share) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setShare(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [share]);

  const exitFullscreen = async () => {
    setRotated("");
    try { screen.orientation?.unlock?.(); } catch { /* unsupported */ }
    if (pseudoFs) { setPseudoFs(false); return; }
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
  };

  // Poki-style smart fullscreen: portrait games stay upright filling the
  // tall screen; landscape games rotate the phone to landscape. Native
  // fullscreen + screen.orientation.lock where supported (Android
  // Chrome), CSS 90deg rotation fallback where not (iOS Safari).
  const fullscreen = async () => {
    if (pseudoFs || document.fullscreenElement) { await exitFullscreen(); return; }
    if (!started) startGame();
    const vw = window.innerWidth, vh = window.innerHeight;
    const viewportPortrait = vh >= vw;
    const phoneLike = Math.min(vw, vh) <= 900; // phones/small tablets rotate; desktops don't
    // "auto" games (unreliable feed size) never force a rotation: they
    // fill the phone's current orientation and adapt if the user turns it.
    const mismatch = phoneLike &&
      ((game.orientation === "landscape" && viewportPortrait) ||
       (game.orientation === "portrait" && !viewportPortrait));
    const lockType = game.orientation === "auto" ? null : game.orientation;
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (t: string) => Promise<void>; unlock?: () => void;
    };
    if (stageRef.current?.requestFullscreen && (!mismatch || orientation?.lock)) {
      try {
        await stageRef.current.requestFullscreen();
        if (phoneLike && lockType && orientation?.lock) {
          try { await orientation.lock(lockType); return; }
          catch {
            // Lock refused (e.g. iPad Safari): drop native fullscreen and
            // use the CSS rotation fallback instead, if a rotation is needed.
            if (mismatch) {
              await document.exitFullscreen().catch(() => {});
              setRotated(game.orientation === "landscape" ? "cw" : "ccw");
              setPseudoFs(true);
            }
            return;
          }
        }
        return;
      } catch { /* fall through to pseudo-fullscreen */ }
    }
    // Pseudo-fullscreen: portrait game upright at 100vw/100dvh, or rotated
    // 90deg when the game orientation mismatches the phone orientation.
    setRotated(mismatch ? (game.orientation === "landscape" ? "cw" : "ccw") : "");
    setPseudoFs(true);
  };

  const url = typeof window !== "undefined" ? window.location.href : "";
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  };

  const isFs = pseudoFs || nativeFs;
  const btn = "flex h-9 w-8 shrink-0 sm:h-10 sm:w-9 items-center justify-center gap-1 rounded-full bg-card text-[13px] font-bold text-navy/80 ring-1 ring-navy/10 transition hover:bg-[#E6FFFA] hover:text-cyan2 active:scale-95 sm:w-auto sm:px-2.5 xl:px-3";

  return (
    <div className="min-h-screen poki-bg pb-[84px] lg:pb-10">
      <header className="sticky top-2.5 z-40 sm:top-3.5">
        <div className="relative mx-auto flex w-[calc(100%-24px)] min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-pill sm:w-fit sm:gap-2 sm:pl-5 sm:pr-2.5">
          <Link href="/" aria-label={`${brand.name} home`} className="flex items-center gap-2">
            <svg width="30" height="30" className="shrink-0 sm:h-[34px] sm:w-[34px]" viewBox="0 0 40 40" aria-hidden>
              <defs><linearGradient id="lgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0096C7" /><stop offset="1" stopColor="#2EC4B6" /></linearGradient></defs>
              <rect width="40" height="40" rx="10" fill="url(#lgp)" /><path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="whitespace-nowrap text-base font-black tracking-tight text-navy sm:text-lg">{brand.name.slice(0, 4)}<span className="text-cyan2">{brand.name.slice(4)}</span></span>
          </Link>
          <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-navy/10 sm:mx-1" />
          <nav aria-label="Quick links" className="ml-auto flex items-center gap-0.5 text-navy sm:gap-1">
            <Link href="/games?section=trending" aria-label="Trending games" className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full hover:bg-[#E6FFFA] sm:h-10 sm:w-10"><Flame size={21} /></Link>
            <Link href="/games?section=new" aria-label="New games" className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full hover:bg-[#E6FFFA] sm:h-10 sm:w-10"><Sparkles size={21} /></Link>
            <QuickActions />
          </nav>
        </div>
      </header>

      <main className={`mx-auto px-3 pt-2 sm:px-6 sm:pt-4 transition-[max-width] duration-500 ease-out sm:px-6 ${theater ? "max-w-[1600px]" : "max-w-[1440px]"}`}>
        <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 truncate text-xs text-navy/60 sm:mb-3 sm:text-sm">
          <Link href="/" className="flex items-center gap-1 hover:text-cyan2"><Home size={14} /> Home</Link>
          <ChevronRight size={14} /><Link href={`/category/${catSlug(game.category)}`} className="hover:text-cyan2">{game.category}</Link>
          <ChevronRight size={14} /><span className="truncate font-bold text-navy">{game.title}</span>
        </nav>
        <div className="hidden sm:mb-4 sm:block">
          <AdSlot label="728 × 90" className="hidden h-[90px] w-full max-w-[728px] sm:flex" />
          <AdSlot label="320 × 50" className="h-[50px] w-full max-w-[320px] sm:hidden" />
        </div>

        <div className="flex gap-5">
          {/* Left related rail — player surrounded by games on desktop */}
          <aside className="sticky top-20 hidden h-fit w-[150px] shrink-0 xl:block" aria-label="More games">
            <div className="grid gap-3">
              {similar.slice(0, 3).map((g) => <GameCard key={g.slug} game={g} />)}
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className={`grid gap-6 ${theater ? "" : "lg:grid-cols-[minmax(0,1fr)_340px]"}`}>
              <section className="min-w-0">
                {keyboardBest && (
                  <p className="mb-2 flex w-fit items-center gap-1.5 rounded-full bg-navy px-3 py-1.5 text-[11px] font-black text-white shadow sm:hidden">
                    <Keyboard size={13} /> Best played with Keyboard (WASD / Arrows)
                  </p>
                )}
                {/* Stage — related games are below the player on mobile */}
                <div className={`stage-wrap ${pseudoFs ? "stage-pseudo" : ""} ${rotated ? `stage-rotated-${rotated}` : ""}`} style={{ ["--aspect" as string]: game.aspect, ["--maxw" as string]: `${game.maxWidth ?? 1200}px` }}>
                <div ref={stageRef} data-orientation={game.orientation} data-rotated={rotated || undefined} style={{ aspectRatio: String(game.aspect) }}
                  className="game-stage group relative w-full select-none overflow-hidden rounded-t-[24px] bg-black shadow-[0_24px_70px_rgba(0,0,0,.55)] ring-1 ring-navy/15">
                  {nativeFs && !pseudoFs && (
                    <button onClick={exitFullscreen}
                      aria-label="Exit fullscreen"
                      style={{ top: 14, right: 14, zIndex: 2147483647 }}
                      className="absolute flex items-center gap-1 rounded-full bg-white/95 py-2 pl-3 pr-3.5 text-sm font-black text-navy shadow-pill backdrop-blur transition active:scale-95">
                      <X size={16} /> Exit
                    </button>
                  )}
                  {!started ? (
                    <>
                      <div className="absolute inset-0"><Preview game={game} /></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <button onClick={startGame} aria-label={`Play ${game.title} now`}
                        className="play-pulse absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full bg-white py-3.5 pl-5 pr-7 whitespace-nowrap text-lg font-black tracking-wide text-navy shadow-pill transition hover:scale-105 active:scale-95 sm:text-xl">
                        <Play size={26} className="text-cyan2" fill="currentColor" /> PLAY NOW
                      </button>
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                        <h1 className="text-[26px] font-black leading-tight tracking-tight text-white drop-shadow sm:text-4xl">{game.title}</h1>
                        <p className="mt-1 text-sm font-semibold text-white/85">by {game.source} · {game.category} · Free · No download{game.desktopOnly ? " · Desktop only — needs a keyboard" : ""}</p>
                      </div>
                    </>
                  ) : (
                    <>
                    <iframe key={frameKey}
                      src={game.embedUrl}
                      title={`${game.title} — playable game`}
                      style={fitW > 0 ? (nativeW > 0 ? {
                        // Fixed-layout embed: native size, transform-scaled
                        // to fit — letterboxed, never cropped.
                        width: nativeW, height: nativeH,
                        transform: `translate(-50%, -50%) scale(${scale})`,
                      } : isFs ? {
                        // Responsive embed in fullscreen: fill the whole
                        // screen (game adapts), so no black bars.
                        width: "100%", height: "100%",
                        transform: "translate(-50%, -50%)",
                      } : {
                        width: fitW, height: fitH,
                        transform: "translate(-50%, -50%)",
                      }) : undefined}
                      className="absolute left-1/2 top-1/2 h-full w-full border-0 bg-black"
                      allow="autoplay; fullscreen *; payment; focus-without-user-activation *; screen-wake-lock; gamepad; clipboard-read; clipboard-write; web-share; accelerometer; gyroscope"
                      allowFullScreen
                      /* allow-same-origin + allow-scripts is safe here: every
                         embed is a different origin from PlayVortex, so a game
                         can only reach its own origin storage, never ours.
                         allow-modals kept so games using alert/confirm work. */
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock allow-orientation-lock allow-modals"
                      onLoad={() => { window.clearTimeout(loadTimer.current); setLoading(false); setLoadSlow(false); }}
                    />
                    {loading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#070B14]/92 p-5 text-center" role="status" aria-live="polite">
                        <span className="relative h-20 w-20 overflow-hidden rounded-2xl bg-white shadow-pill"><Preview game={game} square thumb /></span>
                        <p className="text-lg font-black text-white">{game.title}</p>
                        <span className="h-1.5 w-48 overflow-hidden rounded-full bg-white/20"><span className="loadbar block h-full rounded-full bg-cyan2" /></span>
                        <p className="flex items-center gap-2 font-bold text-white/80"><LoaderCircle size={16} className="animate-spin" /> Loading…</p>
                        {loadSlow && (
                          <div className="flex max-w-md flex-col items-center gap-3">
                            <p className="text-sm text-white/75">This game is taking longer than usual to load. Check your connection and reload, or play one of these instant games instead.</p>
                            <button onClick={restartGame} className="rounded-full bg-white px-5 py-2.5 font-black text-navy shadow transition active:scale-95">Reload Game</button>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                              {similar.filter((g) => !g.desktopOnly && g.controls.some((c) => /touch|swipe|mouse|on-screen/i.test(c))).slice(0, 3).map((g) => (
                                <Link key={g.slug} href={`/game/${g.slug}`} className="flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3 text-xs font-extrabold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/25">
                                  <span className="relative h-7 w-7 overflow-hidden rounded-full"><Preview game={g} square thumb /></span>{g.title}
                                </Link>
                              ))}
                            </div>
                            <a className="text-xs font-bold text-cyan-300 underline" href={game.embedUrl} target="_blank" rel="noreferrer">Open the original game page</a>
                          </div>
                        )}
                      </div>
                    )}
                    </>
                  )}
                </div>

                {/* Control bar */}
                <div className="control-bar no-scrollbar flex min-w-0 flex-nowrap items-center gap-1.5 overflow-x-auto rounded-b-3xl bg-white p-3 shadow-tile sm:gap-2 sm:p-4">
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg sm:h-12 sm:w-12 sm:rounded-xl"><Preview game={game} square thumb /></span>
                  <div className="min-w-0 basis-full sm:basis-auto sm:flex-1">
                    <h2 className="truncate text-base font-black tracking-tight sm:text-2xl">{game.title}</h2>
                    <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-navy/45 sm:text-xs">{game.category} game · by {game.source} · {game.license}{game.desktopOnly ? " · Desktop only" : ""}</p>
                  </div>
                  <button className={`${btn} ${vote === "up" ? "!bg-emerald2 !text-[#03231A]" : ""}`} onClick={() => castVote("up")} aria-label="Like this game" aria-pressed={vote === "up"}>
                    <ThumbsUp size={16} /> <span className="hidden sm:inline">Like</span> <span aria-label={`${likeCount} likes on this device`} className="tabular-nums">{likeCount}</span>
                  </button>
                  <button className={`${btn} max-sm:hidden ${vote === "down" ? "!bg-rose-500 !text-white" : ""}`} onClick={() => castVote("down")} aria-label="Dislike this game" aria-pressed={vote === "down"}>
                    <ThumbsDown size={16} />
                  </button>
                  <button className={`${btn} ${fav ? "!bg-rose-500 !text-white ring-rose-500" : ""}`} onClick={toggleFav} aria-label={fav ? "Remove from favorites" : "Add to favorites"} aria-pressed={fav}>
                    <Heart size={16} fill={fav ? "currentColor" : "none"} /> <span className="hidden sm:inline">Favorite</span>
                  </button>
                  <button className={btn} onClick={restartGame} aria-label="Restart game"><History size={16} /> <span className="hidden md:inline">Restart</span></button>
                  <button className={btn} onClick={() => setShare(true)} aria-label="Share game"><Share2 size={16} /> <span className="hidden sm:inline">Share</span></button>
                  <button className={`${btn} max-sm:hidden ${theater ? "!bg-navy !text-white" : ""}`} onClick={() => setTheater(!theater)} aria-label="Theater mode">
                    <Monitor size={16} /> <span className="hidden md:inline">Theater</span>
                  </button>
                  <button className={`${btn} !bg-navy !text-white`} onClick={fullscreen} aria-label="Fullscreen"><Maximize size={16} /> <span className="hidden md:inline">Fullscreen</span></button>
                  <button className={`${btn} max-sm:hidden`} onClick={() => setReportOpen(true)} aria-label="Report a problem with this game"><Flag size={16} /> <span className="hidden md:inline">{reported ? "Reported" : "Report"}</span></button>
                </div>


                </div>
                {/* Pseudo-fullscreen Exit lives OUTSIDE the (possibly rotated)
                    stage so it always sits upright at the physical top-right
                    corner and stays tappable in both orientations. */}
                {pseudoFs && (
                  <button onClick={exitFullscreen} aria-label="Exit fullscreen"
                    style={{ top: 14, right: 14, zIndex: 2147483647 }}
                    className="fixed flex items-center gap-1 rounded-full bg-white/95 py-2 pl-3 pr-3.5 text-sm font-black text-navy shadow-pill backdrop-blur transition active:scale-95">
                    <X size={16} /> Exit
                  </button>
                )}
                <section aria-label="How to play and controls" className="stage-wrap mt-3 rounded-3xl bg-white p-4 shadow-tile sm:p-5" style={{ ["--aspect" as string]: game.aspect, ["--maxw" as string]: `${game.maxWidth ?? 1200}px` }}>
                  <h3 className="mb-1.5 flex items-center gap-2 text-base font-black text-navy"><Keyboard size={17} className="text-cyan2" /> How to Play &amp; Controls</h3>
                  <p className="text-sm leading-relaxed text-navy/65">{game.howToPlay}</p>
                  {game.desktopOnly && (
                    <p className="mt-2 rounded-2xl bg-amber-100 px-3.5 py-2.5 text-sm font-bold text-amber-900">
                      Desktop only: {game.title} needs a physical keyboard, so it cannot be played with touch controls on a phone.
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {game.controls.map((c) => (
                      <span key={c} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-black uppercase tracking-wide text-navy ring-1 ring-navy/15">
                        {c.toLowerCase().includes("mouse") ? <MousePointerClick size={13} /> : c.toLowerCase().includes("touch") || c.toLowerCase().includes("swipe") || c.toLowerCase().includes("on-screen") ? <Hand size={13} /> : <Keyboard size={13} />}
                        {c}
                      </span>
                    ))}
                  </div>
                </section>

                {game.aspect >= 1.3 && !rotateDismissed && (
                  <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-2.5 text-xs font-bold text-navy/75 sm:hidden" role="note">
                    <span className="flex-1">This is a landscape game — tap Fullscreen and it will rotate to fill your screen.</span>
                    <button aria-label="Dismiss rotate tip" className="rounded-full bg-navy/10 p-1.5"
                      onClick={() => { setRotateDismissed(true); try { localStorage.setItem("rotateTipDismissed", "1"); } catch { /* local */ } }}>
                      <X size={14} />
                    </button>
                  </div>
                )}

                {/* Related games immediately below the player on mobile */}
                <div className="mt-6 lg:hidden">
                  <h2 className="mb-3 text-lg font-black text-navy">More Games Like {game.title}</h2>
                  <div className="grid grid-cols-3 gap-3">
                    {similar.slice(0, 12).map((g) => <GameCard key={g.slug} game={g} />)}
                  </div>
                </div>

                {/* Game guide & overview — semantic SEO content below the player */}
                <div className="mt-6 space-y-4">
                  <section className="rounded-3xl bg-white p-5 shadow-tile sm:p-6" aria-label={`${game.title} game guide`}>
                    <h2 className="mb-2 text-lg font-black text-navy">{game.title} — Game Guide &amp; Overview</h2>
                    <p className="text-sm leading-relaxed text-navy/65">{game.description}</p>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65">
                      You can play {game.title} online free right here on {brand.name} — it is a
                      no download HTML5 {game.category} game that runs instantly in your browser,
                      {game.desktopOnly
                        ? " on desktop or laptop with a keyboard. Switch to theater or fullscreen mode for a bigger view."
                        : " and it is mobile & desktop compatible, so it works on phone, tablet and PC. Switch to theater or fullscreen mode for a bigger view."}
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm text-navy/70 sm:grid-cols-2">
                      <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Platform:</span> Web Browser — {game.desktopOnly ? "Desktop, Laptop" : "Mobile, Tablet, PC"}</li>
                      <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Genre:</span>{" "}
                        <Link href={`/category/${catSlug(game.category)}`} className="font-bold text-cyan2 underline">{game.category} Games</Link></li>
                      <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Price:</span> 100% Free</li>
                      <li className="rounded-2xl bg-[#E6FFFA] px-3.5 py-2.5"><span className="font-black text-navy">Controls:</span> {game.controls.join(", ")}</li>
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
                    <h3 className={`mb-3 flex items-center gap-2 text-lg font-black text-navy ${game.tips.length > 0 ? "mt-6" : ""}`}><CircleHelp size={18} className="text-cyan2" /> {game.title} FAQ</h3>
                    <div className="space-y-3 text-sm">
                      {faqFor(game).map(({ q, a }) => (
                        <div key={q}><p className="font-bold text-navy">{q}</p>
                          <p className="mt-0.5 text-navy/60">{a}</p></div>
                      ))}
                    </div>
                  </section>
                </div>
              </section>

              {/* Similar games */}
              <aside className={`hidden lg:block ${theater ? "mt-2" : ""}`}>
                <h2 className="mb-3 text-lg font-black text-navy">More Games Like {game.title}</h2>
                <div className={`grid gap-3 sm:gap-4 ${theater ? "lg:grid-cols-6" : "lg:grid-cols-3"}`}>
                  {similar.map((g) => <GameCard key={g.slug} game={g} />)}
                </div>
              </aside>
            </div>
          </div>

        </div>


      </main>
      <Footer />

      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-4 sm:items-center" onClick={() => setReportOpen(false)}>
          <div className="w-full max-w-sm rounded-[24px] bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-black text-navy">Report {game.title}</h3>
              <button onClick={() => setReportOpen(false)} className="rounded-lg bg-card p-2" aria-label="Close report"><X size={16} /></button></div>
            {reported ? <p className="rounded-2xl bg-emerald-500/15 p-4 font-bold text-emerald-800">Thank you — your report was noted. We will check this game.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setReported(true); try { localStorage.setItem(`report:${game.slug}`, String(new FormData(e.currentTarget).get("reason") ?? "")); } catch { /* local */ } }}>
                <label className="mb-1 block text-sm font-bold text-navy" htmlFor="report-reason">What is wrong?</label>
                <select id="report-reason" name="reason" className="mb-3 w-full rounded-xl bg-[#E6FFFA] px-3 py-3 text-sm font-semibold text-navy">
                  <option>Game does not load</option><option>Game is too big / cropped</option><option>Controls do not work</option><option>Wrong game or picture</option><option>Other problem</option>
                </select>
                <label className="mb-1 block text-sm font-bold text-navy" htmlFor="report-details">Details (optional)</label>
                <textarea id="report-details" name="details" rows={3} className="mb-3 w-full rounded-xl bg-[#E6FFFA] px-3 py-3 text-sm text-navy" />
                <button className="w-full rounded-full bg-navy py-3 font-black text-white">Send report</button>
              </form>)}
          </div>
        </div>
      )}
      {share && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-4 sm:items-center" onClick={() => setShare(false)}>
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
      <BottomNav />
    </div>
  );
}
