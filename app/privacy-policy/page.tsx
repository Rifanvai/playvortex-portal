import type { Metadata } from "next";
import { LegalPage } from "@/components/shell";
import { brand } from "@/lib/brand";
export const metadata: Metadata = { title: `Privacy Policy | ${brand.name}`, description: `How ${brand.name} handles your data.`, alternates: { canonical: "/privacy-policy" } };
export default function Page() {
  return <LegalPage title="Privacy Policy">
    <p>This policy explains what data {brand.name} collects and why. It is written to respect GDPR (EU/UK) and CCPA (California) principles.</p>
    <h2>Data stored on your device</h2>
    <p>Your recently played games and favorites are saved only in your browser's local storage. They never leave your device and you can clear them any time in your browser settings.</p>
    <h2>Accounts</h2>
    <p>{brand.name} has no user accounts. We do not ask for your name, email or password to play.</p>
    <h2>Embedded games</h2>
    <p>Games are loaded in a frame from their original developers' hosts. Those hosts may receive standard technical data (such as your IP address and browser type) needed to serve the game, under their own privacy policies.</p>
    <h2>Advertising and analytics</h2>
    <p>If advertising or analytics partners are added, they may use cookies to measure and personalize ads. Where required by law, we will ask for your consent first, and you may opt out of personalized advertising through your browser or the ad provider's settings.</p>
    <h2>Your rights</h2>
    <p>You may request access to, correction of, or deletion of any personal data we hold about you, and object to its processing. Contact us through the <a href="/contact">contact page</a>.</p>
    <h2>Children</h2>
    <p>This site is a general-audience games portal and is not directed at children under 13. We do not knowingly collect personal data from children.</p>
  </LegalPage>;
}
