import type { Metadata } from "next";
import "./globals.css";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: `${brand.name} — Play Free Online Games, No Download`,
  openGraph: { title: `${brand.name} — Play Free Online Games`, description: "Racing, puzzle, action and multiplayer browser games. No download, no sign-up.", type: "website" },
  twitter: { card: "summary_large_image" },
  description: "Play free browser games online — racing, puzzle, action, multiplayer .io and more. No download, no sign-up, works on mobile and desktop.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
