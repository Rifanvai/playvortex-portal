import { brand } from "./brand";
import { SITE_URL } from "./site-config";
import type { Game } from "./games";

export const siteUrl = SITE_URL;

/** Shared FAQ copy — rendered on the game page AND in FAQPage JSON-LD,
 *  so the schema always matches the visible text exactly. */
export function faqFor(game: Game): { q: string; a: string }[] {
  return [
    {
      q: `How can I play ${game.title} online for free?`,
      a: `Open this page and press PLAY NOW — ${game.title} runs free in your web browser on ${brand.name}, with no download and no sign-up.`,
    },
    {
      q: `Can I play ${game.title} on my phone without downloading an app?`,
      a: game.desktopOnly
        ? `No — ${game.title} needs a physical keyboard (${game.controls.join(", ")}), so it is best played on a desktop or laptop browser. No app or download is needed there either.`
        : `Yes — ${game.title} is mobile and desktop compatible, so you can play it in your phone or tablet browser without downloading an app.`,
    },
  ];
}

export function gameOgImage(game: Game): string {
  return game.thumb ?? `${siteUrl}/opengraph-image`;
}
