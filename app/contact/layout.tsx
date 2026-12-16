import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Contact Us | ${brand.name}`,
  description: `Contact ${brand.name} with questions, game suggestions, or copyright concerns.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact Us | ${brand.name}`, description: `Contact ${brand.name} with questions, game suggestions, or copyright concerns.`, type: "website", url: "/contact", siteName: brand.name },
  twitter: { card: "summary_large_image", title: `Contact Us | ${brand.name}`, description: `Contact ${brand.name} with questions, game suggestions, or copyright concerns.` },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
