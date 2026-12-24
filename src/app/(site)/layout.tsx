import { MotionConfig } from "motion/react";
import { Footer } from "@/views/footer";
import { SERVICES, TAGLINE } from "@/models/content";
import { ALL_AREAS } from "@/models/requirements";
import { SITE_URL } from "@/models/site";
import { getStudio } from "@/models/server/settings";
import { HELLO, showPhone, waLink } from "@/presenters/whatsapp";
import { Glow } from "@/views/glow";
import { Header } from "@/views/header";
import { QuickActions } from "@/views/quick-actions";
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getStudio(), url = SITE_URL;
  // Tells search engines who we are and where we work.
  const about = { "@context": "https://schema.org", "@type": "GeneralContractor", name: "BLP Luxury Projects", slogan: TAGLINE, knowsAbout: SERVICES.map((x) => x.name), url, logo: new URL("/brand/logo.png", url).href, image: new URL("/photos/social.jpg", url).href,
    address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: "Visakhapatnam", addressCountry: "IN" }, areaServed: ALL_AREAS, telephone: s.phone ? showPhone(s.phone) : undefined, email: s.email || undefined, sameAs: [s.instagram, s.facebook].filter(Boolean) };
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-primary px-5 py-3 text-primary-foreground focus:translate-y-0">Skip to content</a>
      <Header /><main id="main">{children}</main><Footer /><QuickActions whatsapp={waLink(s.whatsapp, HELLO)} /><Glow />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(about).replace(/</g, "\\u003c") }} />
    </MotionConfig>
  );
}
