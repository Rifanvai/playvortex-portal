import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, games, visibleCategories } from "@/lib/games";
import { brand } from "@/lib/brand";
import { Shell, catSlug } from "@/components/shell";
import { AdSlot, GameCard } from "@/components/art";
import CategoryGrid from "./grid";

const descriptions: Record<string, string> = {
  Racing: "Free online racing games — speed, steering and neon tracks, no download needed.",
  Puzzle: "Brain-teasing puzzle games, from tile merging to falling blocks.",
  Shooting: "Aim and shoot in free browser shooting games.",
  Sports: "Pool, ball games and more free online sports titles.",
  "Board & Card": "Chess and classic board games, free in your browser.",
  Arcade: "Classic arcade fun — runners, flappers and one-button challenges.",
  "Tycoon & Idle": "Build, grow and automate in tycoon and idle games.",
  Adventure: "Explore mazes, dungeons and story adventures online.",
  "Action & Shooting": "Stickman fights, snipers, shooters and fast action games, free in your browser.",
  Girls: "Dress-up, makeup, fashion and cooking games for girls, free online.",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: catSlug(c) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => catSlug(c) === slug);
  if (!cat) return { title: `Category not found | ${brand.name}` };
  const title = `Best Free ${cat} Games Online — Play Instantly | ${brand.name}`;
  const description = `Explore the top free ${cat} games online at ${brand.name}. Play instantly in your browser on phone or PC with no downloads or sign-up.`;
  const cover = games.find((g) => g.category === cat && g.thumb)?.thumb;
  return { title, description, alternates: { canonical: `/category/${slug}` }, openGraph: { title, description, type: "website", url: `/category/${slug}`, siteName: brand.name, ...(cover ? { images: [{ url: cover, alt: `Best free ${cat} games online` }] } : {}) }, twitter: { card: "summary_large_image", title, description, ...(cover ? { images: [cover] } : {}) } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categories.find((c) => catSlug(c) === slug);
  if (!cat) notFound();
  const items = games.filter((g) => g.category === cat);
  return (
    <Shell>
      <div className="mb-5">
        <AdSlot label="728 × 90" className="hidden h-[90px] w-full max-w-[728px] sm:flex" />
        <AdSlot label="320 × 50" className="h-[50px] w-full max-w-[320px] sm:hidden" />
      </div>
      <p className="text-sm text-navy/45"><Link href="/" className="hover:text-cyan2">Home</Link> / <span className="font-bold text-navy">{cat}</span></p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">{cat} Games</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/60">{descriptions[cat]}</p>
      <nav className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 pr-6 [mask-image:linear-gradient(to_right,black_calc(100%-40px),transparent)] sm:mx-0 sm:pl-0 sm:pr-6" aria-label="Categories">
        {[...new Set([cat, ...visibleCategories])].map((c) => (
          <Link key={c} href={`/category/${catSlug(c)}`}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow-sm ${c === cat ? "bg-navy text-white" : "bg-white text-navy hover:bg-[#E6FFFA]"}`}>
            {c}
          </Link>
        ))}
      </nav>
      <div className="mt-6">
        <CategoryGrid items={items} />
      </div>
      <h2 className="mb-4 mt-10 text-[22px] font-black tracking-tight text-navy">More Games</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
        {games.filter((g) => g.category !== cat).slice(0, 12).map((g) => <GameCard key={g.slug} game={g} />)}
      </div>
    </Shell>
  );
}
