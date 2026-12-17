import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

const description = `Play 350+ free online games instantly at ${SITE_NAME} — racing, puzzle, arcade, action and more in your browser on mobile and PC. No download, no sign-up.`;
const title = `${SITE_NAME} — Play 350+ Free Online Games Instantly (No Download)`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#7DF5E3",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s` },
  description,
  keywords: ["free online games", "browser games", "play games online", "no download games", "puzzle games", "arcade games", "board games"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: brand.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://html5.gamemonetize.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://html5.gamemonetize.co" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_NAME,
              url: `${SITE_URL}/`,
              potentialAction: {
                "@type": "SearchAction",
                target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/games?q={search_term_string}` },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
