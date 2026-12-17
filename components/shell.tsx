import Link from "next/link";
import { Header } from "@/components/header";
import { brand } from "@/lib/brand";
import { BrandName } from "@/components/brand-name";
import { visibleCategories, catSlug } from "@/lib/games";
const liveCats = visibleCategories;

export { catSlug };

/** One shared footer for every page — home, category, legal and game pages. */
export function Footer() {
  const half = Math.ceil(liveCats.length / 2);
  return (
    <footer className="mt-10 bg-white text-sm text-navy/70">
      <div className="mx-auto grid grid-cols-2 gap-8 px-5 pb-10 pt-10 lg:grid-cols-4 lg:px-6">
        <div className="col-span-2 lg:col-span-1">
          <p className="text-lg font-black text-navy"><BrandName accentClass="text-cyan2" /></p>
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
            <li><Link href="/all-games" className="hover:text-cyan2">All Games</Link></li>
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
    <div className="poki-bg min-h-screen overflow-x-hidden">
      <Header />
      <main className="mx-3 py-5 md:mx-auto md:max-w-6xl">{children}</main>
      <Footer />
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
