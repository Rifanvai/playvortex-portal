import type { Metadata } from "next";
import { LegalPage } from "@/components/shell";
import { brand } from "@/lib/brand";
export const metadata: Metadata = { title: `Terms of Service | ${brand.name}`, description: `Terms for using ${brand.name}.`, alternates: { canonical: "/terms-of-service" } };
export default function Page() {
  return <LegalPage title="Terms of Service">
    <p>By using {brand.name} you agree to these terms.</p>
    <h2>The service</h2>
    <p>{brand.name} provides free access to browser games created by third-party developers. Games are provided "as is" without warranties of any kind, and availability may change without notice.</p>
    <h2>Acceptable use</h2>
    <p>Do not misuse the site: no attempts to break security, scrape at abusive rates, interfere with other players, or use the site for unlawful purposes.</p>
    <h2>Intellectual property</h2>
    <p>Each game, its artwork and its name belong to its respective owner and are credited on the game page. Nothing on this site transfers those rights to you.</p>
    <h2>Liability</h2>
    <p>To the maximum extent permitted by law, {brand.name} is not liable for indirect or consequential losses arising from use of the site or third-party games.</p>
    <h2>Changes</h2>
    <p>We may update these terms; continued use of the site means you accept the updated terms.</p>
  </LegalPage>;
}
