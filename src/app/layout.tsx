import type { Metadata, Viewport } from "next";
import { TAGLINE, WHERE } from "@/models/content";
import { Albert_Sans, Gilda_Display } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/models/site";

const albert = Albert_Sans({ variable: "--font-albert", subsets: ["latin", "latin-ext"], fallback: ["Segoe UI", "sans-serif"] });
const gilda = Gilda_Display({ variable: "--font-gilda", subsets: ["latin", "latin-ext"], weight: "400" });

// Pages read live content from the database.
export const dynamic = "force-dynamic";
export const viewport: Viewport = { themeColor: "#fcfbf8" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "BLP Luxury Projects | Construction, Interiors, Architecture", template: "%s | BLP Luxury Projects" },
  description: [TAGLINE, ...WHERE].join(" "),
  openGraph: { type: "website", siteName: "BLP Luxury Projects", images: ["/photos/social.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en-IN" className={`${albert.variable} ${gilda.variable} antialiased`}><body>{children}</body></html>;
}
