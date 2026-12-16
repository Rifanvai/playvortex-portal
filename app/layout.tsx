import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";

const description = "Play free browser games online — racing, puzzle, action, multiplayer .io and more. No download, no sign-up, works on mobile and desktop.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#62E3CF",
};

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — Play Free Online Games, No Download`, template: `%s` },
  description,
  keywords: ["free online games", "browser games", "play games online", "no download games", "puzzle games", "racing games"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${brand.name} — Play Free Online Games`,
    description: "Racing, puzzle, action and multiplayer browser games. No download, no sign-up.",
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
