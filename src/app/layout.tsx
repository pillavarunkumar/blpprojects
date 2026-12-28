import type { Metadata, Viewport } from "next";
import { Albert_Sans, Gilda_Display } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/models/site";
import { BRAND, HOME_META } from "@/presenters/seo";

const albert = Albert_Sans({ variable: "--font-albert", subsets: ["latin", "latin-ext"], fallback: ["Segoe UI", "sans-serif"] });
const gilda = Gilda_Display({ variable: "--font-gilda", subsets: ["latin", "latin-ext"], weight: "400" });

// Pages read live content from the database.
export const dynamic = "force-dynamic";
export const viewport: Viewport = { themeColor: "#fcfbf8" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_META.title, template: `%s | ${BRAND}` },
  description: HOME_META.description,
  // The code Google Search Console gives you, to prove the site is yours.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-IN" className={`${albert.variable} ${gilda.variable} antialiased`}><body>{children}</body></html>;
}
