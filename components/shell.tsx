import Link from "next/link";
import { brand } from "@/lib/brand";
import { categories } from "@/lib/games";

export const catSlug = (c: string) =>
  c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-obsidian">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0F1D]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1240px] items-center gap-4 px-4 py-2.5 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden className="drop-shadow-[0_0_12px_rgba(99,102,241,.75)]">
              <defs><linearGradient id="lgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#06B6D4" /></linearGradient></defs>
              <rect width="40" height="40" rx="10" fill="url(#lgs)" /><path d="M16 12 L29 20 L16 28 Z" fill="white" />
            </svg>
            <span className="text-lg font-black tracking-tight">{brand.name.slice(0, 4)}<span className="text-cyan2">{brand.name.slice(4)}</span></span>
          </Link>
          <nav className="ml-auto hidden gap-1 text-sm font-bold text-white/70 md:flex">
            {categories.slice(0, 5).map((c) => (
              <Link key={c} href={`/category/${catSlug(c)}`} className="rounded-full px-3 py-2 hover:bg-card hover:text-white">{c}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6">{children}</main>
      <footer className="mx-auto max-w-[1240px] border-t border-white/10 px-4 py-8 text-sm text-white/50 sm:px-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/" className="hover:text-white">All Games</Link>
          <Link href="/about" className="hover:text-white">About Us</Link>
          <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link>
          <Link href="/dmca" className="hover:text-white">DMCA</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </div>
        <p className="mt-4 text-xs">© {new Date().getFullYear()} {brand.name}. All games belong to their respective owners and are credited on each game page.</p>
      </footer>
    </div>
  );
}

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl rounded-[24px] bg-card p-6 ring-1 ring-white/5 sm:p-9">
        <h1 className="text-3xl font-black tracking-tight">{title}</h1>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/68 [&_h2]:pt-3 [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-white [&_a]:text-cyan-300 [&_a]:underline">
          {children}
        </div>
      </article>
    </Shell>
  );
}
