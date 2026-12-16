import type { Metadata } from "next";
import { LegalPage } from "@/components/shell";
import { brand } from "@/lib/brand";
export const metadata: Metadata = {
  title: `About Us | ${brand.name}`,
  description: `About ${brand.name}, a free browser gaming portal.`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About Us | ${brand.name}`, description: `About ${brand.name}, a free browser gaming portal.`, type: "website", url: "/about", siteName: brand.name },
  twitter: { card: "summary_large_image", title: `About Us | ${brand.name}`, description: `About ${brand.name}, a free browser gaming portal.` },
};
export default function Page() {
  return <LegalPage title="About Us">
    <p>{brand.name} is a free online gaming portal. Every game runs directly in your web browser — no downloads, no sign-up, on phone, tablet or desktop.</p>
    <h2>Our games</h2>
    <p>We feature open-source browser games created by independent developers. Each game page credits its original author and license, and games are loaded from their original hosts.</p>
    <h2>What we do not do</h2>
    <p>We do not host pirated copies of commercial games, and we do not show invented ratings or play counts. If a number appears on this site, it is real.</p>
  </LegalPage>;
}
