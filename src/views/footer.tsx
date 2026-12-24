import Image from "next/image";
import Link from "next/link";
import { SERVICE_GROUPS, TAGLINE, TRADES } from "@/models/content";
import { getStudio, type Studio } from "@/models/server/settings";
import { WhatsAppLogo } from "./whatsapp-logo";
import { HELLO, showPhone, telLink, waLink } from "@/presenters/whatsapp";

const mapLink = (address: string) => `https://maps.google.com/?q=${encodeURIComponent(address)}`;
const ICONS = {
  Location: "M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  Phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  Email: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 7l-9 5.7a2 2 0 0 1-2 0L2 7",
  Instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.5 6.5h.01",
  Facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z",
};
const Icon = ({ name }: { name: keyof typeof ICONS }) => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="mt-[0.2em] size-4.5 shrink-0 text-primary"><path d={ICONS[name]} /></svg>;
const row = "inline-flex items-start gap-2.5";
/** Where to find us, and how to call or write. Anything left empty is hidden. */
export function Reach({ s, inline }: { s: Studio; inline?: boolean }) {
  return (
    <address className={`grid justify-items-start gap-2 not-italic ${inline ? "lg:flex lg:gap-x-8" : ""}`}>
      <a href={mapLink(s.address)} target="_blank" rel="noopener" className={`${row} hover:underline`}><Icon name="Location" /><span className={inline ? "text-pretty" : "max-w-80 text-pretty"}>{s.address}</span></a>
      {s.phone && <a href={telLink(s.phone)} className={`${row} hover:underline`}><Icon name="Phone" />{showPhone(s.phone)}</a>}
      {s.email && <a href={`mailto:${s.email}`} className={`${row} hover:underline`}><Icon name="Email" /><span className="min-w-0 [overflow-wrap:anywhere]">{s.email}</span></a>}
    </address>
  );
}
/** An account without a saved link shows its name only. */
function Account({ name, href }: { name: "WhatsApp" | "Instagram" | "Facebook"; href: string }) {
  const inside = <>{name === "WhatsApp" ? <WhatsAppLogo className="mt-[0.2em] size-4.5 shrink-0 text-[#25d366]" /> : <Icon name={name} />}{name}</>;
  return href ? <a href={href} target="_blank" rel="noopener" className={`${row} hover:underline`}>{inside}</a> : <span className={row}>{inside}</span>;
}
function Accounts({ s }: { s: Studio }) {
  return <>{waLink(s.whatsapp) && <Account name="WhatsApp" href={waLink(s.whatsapp, HELLO)} />}<Account name="Instagram" href={s.instagram} /><Account name="Facebook" href={s.facebook} /></>;
}
/** The same details in a row, for the Contact page. */
export async function ContactLines() {
  const s = await getStudio();
  return <div className="mt-5 text-base text-foreground"><Reach s={s} inline />{s.hours && <p className="mt-2">{s.hours}</p>}</div>;
}

const LINKS = [["/projects", "Projects"], ["/services", "Services"], ["/contact", "Contact"]];
/** Every column has a heading and a short list, so they all line up. */
function Column({ title, href, className = "", children }: { title: string; href?: string; className?: string; children: React.ReactNode }) {
  return <div className={`grid min-w-0 content-start justify-items-start gap-2 ${className}`}><h2 className="title-3 mb-2">{href ? <Link href={href} className="hover:underline">{title}</Link> : title}</h2>{children}</div>;
}
export async function Footer() {
  const s = await getStudio();
  return (
    <footer className="bg-accent pt-12 pb-24 lg:pb-8">
      <div className="wrap">
        <div className="flex flex-col gap-5 border-b border-foreground/15 pb-8 md:flex-row md:items-center md:justify-between">
          <Image src="/brand/logo.png" alt="BLP Luxury Projects" width={120} height={64} />
          <div className="md:text-right"><p className="font-heading text-xl text-heading">{TAGLINE}</p><p className="mt-1 text-muted-foreground">{TRADES}</p></div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-4 lg:grid-cols-[minmax(0,2.2fr)_repeat(4,minmax(0,1fr))] lg:gap-x-10">
          <Column title="Contact" className="col-span-full lg:col-span-1"><Reach s={s} /></Column>
          {SERVICE_GROUPS.map((g) => <Column key={g.id} title={g.title} href={`/services?show=${g.id}`}>{g.areas.map((a) => <span key={a}>{a}</span>)}</Column>)}
          <Column title="Pages">{LINKS.map(([h, l]) => <Link key={h} href={h} className="hover:underline">{l}</Link>)}</Column>
          <Column title="Connect"><Accounts s={s} /></Column>
        </div>
        <p className="border-t border-foreground/15 pt-5 text-sm">© {new Date().getFullYear()} BLP Luxury Projects</p>
      </div>
    </footer>
  );
}
