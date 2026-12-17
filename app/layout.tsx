import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";

const description = "Play 100+ free online browser games at PlayVortex! Enjoy trending car, racing, stickman, puzzle and action games instantly on mobile and PC with zero downloads.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#7DF5E3",
};

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — Play Free Online Games Instantly (No Download, No Sign-Up)`, template: `%s` },
  description,
  keywords: ["free online games", "browser games", "play games online", "no download games", "puzzle games", "arcade games", "board games"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${brand.name} — Play Free Online Games Instantly (No Download, No Sign-Up)`,
    description,
    type: "website",
    url: "/",
    siteName: brand.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${brand.name} — Play Free Online Games Instantly (No Download, No Sign-Up)`, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://html5.gamemonetize.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://html5.gamemonetize.co" />
      </head>
      <body>{children}</body>
    </html>
  );
}
