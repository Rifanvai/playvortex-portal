import type { Metadata } from "next";
import { LegalPage } from "@/components/shell";
import { brand } from "@/lib/brand";
export const metadata: Metadata = { title: `DMCA Policy | ${brand.name}`, description: `Copyright and takedown policy for ${brand.name}.`, alternates: { canonical: "/dmca" } };
export default function Page() {
  return <LegalPage title="DMCA & Copyright Policy">
    <p>{brand.name} respects the intellectual property of game developers. Games shown here are open-source titles loaded from their original hosts, with author and license credited on every game page.</p>
    <h2>Reporting infringement</h2>
    <p>If you believe content on this site infringes your copyright, send a notice through the <a href="/contact">contact page</a> including: your contact details, identification of the copyrighted work, the exact URL on this site, and a statement that you believe in good faith that the use is not authorized.</p>
    <h2>What happens next</h2>
    <p>We review valid notices promptly and remove or disable access to the reported listing while we investigate. Repeat infringers' content is removed permanently.</p>
    <h2>Counter-notices</h2>
    <p>If you believe your content was removed in error, you may send a counter-notice with the same contact details and a statement under penalty of perjury that the removal was a mistake.</p>
  </LegalPage>;
}
