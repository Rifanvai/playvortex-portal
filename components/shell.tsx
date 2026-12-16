import Link from "next/link";
import { Flame, Sparkles, Search, Heart } from "lucide-react";
import { brand } from "@/lib/brand";
import { categories, games } from "@/lib/games";
const liveCats = categories.filter((c) => games.some((g) => g.category === c));

export const catSlug = (c: string) =>
  c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen poki-bg">
      <header className="sticky top-2.5 z-40 px-3 sm:top-3.5 sm:px-5">
        <div className="mx-auto flex max-w-[1240px] items-center gap-4 rounded-full bg-white px-4 py-2 shadow-pill sm:px-5">
          <Link href="/" aria-label={`${brand.name} home`} className="flex items-center gap-2 rounded-xl">
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden>
              <defs><linearGradient id="lgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0096C7" /><stop offset="1" stopColor="#2EC4B6" /></linearGradient></defs>
              <rect width="40" height="40" rx="10" fill="url(#lgs)" /><path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="text-lg font-black tracking-tight text-navy">{brand.name.slice(0, 4)}<span className="text-cyan2">{brand.name.slice(4)}</span></span>
          </Link>
          <nav aria-label="Quick links" className="ml-auto flex items-center gap-0.5 text-navy md:hidden">
            <Link href="/#popular" aria-label="Popular games" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#E6FFFA]"><Flame size={21} /></Link>
            <Link href="/#new" aria-label="New games" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#E6FFFA]"><Sparkles size={21} /></Link>
            <Link href="/" aria-label="Search games" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#E6FFFA]"><Search size={21} /></Link>
            <Link href="/" aria-label="Favorites" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#E6FFFA]"><Heart size={21} /></Link>
          </nav>
          <nav aria-label="Categories" className="ml-auto hidden gap-1 text-sm font-bold text-navy/70 md:flex">
            {liveCats.slice(0, 5).map((c) => (
              <Link key={c} href={`/category/${catSlug(c)}`} className="rounded-full px-3 py-2 hover:bg-[#E6FFFA] hover:text-navy">{c}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6">{children}</main>
      <footer className="mt-10 bg-navy text-sm text-white/75">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 sm:grid-cols-3">
          <div>
            <p className="text-lg font-black text-white">{brand.name}</p>
            <p className="mt-2 max-w-xs leading-relaxed">Free browser games you can play instantly — no download, no sign-up.</p>
          </div>
          <nav aria-label="Game categories">
            <p className="mb-3 font-black text-white">Categories</p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
              {liveCats.map((c) => <li key={c}><Link href={`/category/${catSlug(c)}`} className="hover:text-white">{c}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="mb-3 font-black text-white">Company</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-white">All Games</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/dmca" className="hover:text-white">DMCA</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto max-w-[1240px] border-t border-white/10 px-5 py-5 text-xs text-white/50">© {new Date().getFullYear()} {brand.name}. All games belong to their respective owners and are credited on each game page.</p>
      </footer>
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
