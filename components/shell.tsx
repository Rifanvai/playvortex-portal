import Link from "next/link";
import { Flame, Sparkles } from "lucide-react";
import { QuickActions, BottomNav } from "@/components/quick";
import { brand } from "@/lib/brand";
import { visibleCategories } from "@/lib/games";
const liveCats = visibleCategories;

export const catSlug = (c: string) =>
  c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** One shared footer for every page — home, category, legal and game pages. */
export function Footer() {
  const half = Math.ceil(liveCats.length / 2);
  return (
    <footer className="mt-10 bg-white pb-24 text-sm text-navy/70 lg:pb-0">
      <div className="mx-auto grid grid-cols-2 gap-8 px-5 pb-10 pt-10 lg:grid-cols-4 lg:px-6">
        <div className="col-span-2 lg:col-span-1">
          <p className="text-lg font-black text-navy">Play<span className="text-cyan2">Vortex</span></p>
          <p className="mt-2 max-w-xs leading-relaxed">Free browser games — action, racing, puzzle, arcade, adventure, sports, board, girls and tycoon games. No download, no sign-up.</p>
        </div>
        <nav aria-label="Categories">
          <p className="mb-3 font-black text-navy">Categories</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
            {liveCats.slice(0, half).map((c) => <li key={c}><Link className="hover:text-cyan2" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="More categories">
          <p className="mb-3 font-black text-navy">More Games</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
            {liveCats.slice(half).map((c) => <li key={c}><Link className="hover:text-cyan2" href={`/category/${catSlug(c)}`}>{c}</Link></li>)}
            <li><Link href="/games?section=trending" className="hover:text-cyan2">Trending</Link></li>
            <li><Link href="/games?section=new" className="hover:text-cyan2">New</Link></li>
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
        © {new Date().getFullYear()} {brand.name}. All games belong to their respective owners and are credited on each game page.
      </p>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen poki-bg pb-[84px] lg:pb-0">
      <header className="sticky top-2.5 z-40 sm:top-3.5">
        <div className="relative mx-auto flex w-[calc(100%-24px)] min-w-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-pill sm:w-fit sm:gap-2 sm:pl-5 sm:pr-2.5">
          <Link href="/" aria-label={`${brand.name} home`} className="flex items-center gap-2 rounded-xl">
            <svg width="30" height="30" className="shrink-0 sm:h-[34px] sm:w-[34px]" viewBox="0 0 40 40" aria-hidden>
              <defs><linearGradient id="lgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0096C7" /><stop offset="1" stopColor="#2EC4B6" /></linearGradient></defs>
              <rect width="40" height="40" rx="10" fill="url(#lgs)" /><path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="whitespace-nowrap text-base font-black tracking-tight text-navy sm:text-lg">{brand.name.slice(0, 4)}<span className="text-cyan2">{brand.name.slice(4)}</span></span>
          </Link>
          <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-navy/10 sm:mx-1" />
          <nav aria-label="Quick links" className="ml-auto flex items-center gap-0.5 text-navy">
            <Link href="/games?section=trending" aria-label="Trending games" className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full hover:bg-[#E6FFFA] sm:h-10 sm:w-10"><Flame size={21} /></Link>
            <Link href="/games?section=new" aria-label="New games" className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full hover:bg-[#E6FFFA] sm:h-10 sm:w-10"><Sparkles size={21} /></Link>
            <QuickActions />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6">{children}</main>
      <Footer />
      <BottomNav />
    </div>
  );
}

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-tile sm:p-9">
        <h1 className="text-3xl font-black tracking-tight text-navy">{title}</h1>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-navy/68 [&_h2]:pt-3 [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-navy [&_a]:text-cyan2 [&_a]:underline">
          {children}
        </div>
      </article>
    </Shell>
  );
}
