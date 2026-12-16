import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";

const description = "Play free browser games online — action, racing, puzzle, arcade, adventure, sports, board, girls and tycoon games. No download, no sign-up, works on mobile and desktop.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#7DF5E3",
};

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — Play Free Online Games, No Download`, template: `%s` },
  description,
  keywords: ["free online games", "browser games", "play games online", "no download games", "puzzle games", "arcade games", "board games"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${brand.name} — Play Free Online Games`,
    description: "Puzzle, arcade, adventure, racing, sports and board browser games. No download, no sign-up.",
    type: "website",
    url: "/",
    siteName: brand.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${brand.name} — Play Free Online Games`, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
