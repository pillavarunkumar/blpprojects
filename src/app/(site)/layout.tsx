import { MotionConfig } from "motion/react";
import { Footer } from "@/views/footer";
import { getStudio } from "@/models/server/settings";
import { businessData } from "@/presenters/seo";
import { HELLO, waLink } from "@/presenters/whatsapp";
import { Glow } from "@/views/glow";
import { GoogleTag } from "@/views/google-tag";
import { Header } from "@/views/header";
import { JsonLd } from "@/views/json-ld";
import { QuickActions } from "@/views/quick-actions";
import { WelcomePoppers } from "@/views/welcome-poppers";
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getStudio();
  return (
    <MotionConfig reducedMotion="user">
      <GoogleTag />
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-primary px-5 py-3 text-primary-foreground focus:translate-y-0">Skip to content</a>
      <Header /><main id="main">{children}</main><Footer /><QuickActions whatsapp={waLink(s.whatsapp, HELLO)} /><Glow /><WelcomePoppers />
      <JsonLd data={businessData(s)} />
    </MotionConfig>
  );
}
