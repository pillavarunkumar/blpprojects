import type { Metadata } from "next";
import { ABOUT, SERVICE_GROUPS, TAGLINE, WHERE } from "../models/content.ts";
import type { Project } from "../models/project.ts";
import { ALL_AREAS, type Mode } from "../models/requirements.ts";
import { SITE_URL } from "../models/site.ts";
import { projectLine } from "./project.ts";
import { showPhone } from "./whatsapp.ts";

export const BRAND = "BLP Luxury Projects";
const BUSINESS = `${SITE_URL}/#business`;
const full = (path: string) => new URL(path, SITE_URL).href;
/** A light copy of a photo. WhatsApp and Facebook skip share pictures that are too heavy. */
export const sharePhoto = (photo: string) => full(photo.startsWith("/") ? `/_next/image?url=${encodeURIComponent(photo)}&w=1200&q=90` : photo);

/** What Google and shared links show for one page. The site's name is added to the title. */
export function pageMeta({ title, description, path, photo }: { title: string; description: string; path: string; photo?: string }): Metadata {
  const images = [photo ? sharePhoto(photo) : full("/photos/social.jpg")];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", siteName: BRAND, locale: "en_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export const HOME_META = { title: `${BRAND} | Construction and Interiors in Visakhapatnam`, description: `${WHERE.join(" ")} 30 years of experience.` };
export const projectMeta = (p: Project) => pageMeta({ title: `${p.name}: ${projectLine(p)}`, description: `${p.summary} ${projectLine(p)} by ${BRAND}.`.trim(), path: `/projects/${p.slug}`, photo: p.photo });

/** The business, in the form search engines read. Only facts the site already shows. */
export const businessData = (s: { address: string; phone: string; email: string; instagram: string; facebook: string }) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: BRAND, alternateName: "BLP", inLanguage: "en-IN", publisher: { "@id": BUSINESS } },
    {
      "@type": "GeneralContractor", "@id": BUSINESS, name: BRAND, legalName: `${BRAND} Private Limited`, slogan: TAGLINE, description: HOME_META.description, url: `${SITE_URL}/`, logo: full("/brand/logo.png"), image: full("/photos/social.jpg"),
      address: { "@type": "PostalAddress", streetAddress: s.address.replace(/,\s*Visakhapatnam(,\s*Andhra Pradesh)?[\s,-]*(\d{6})?\s*$/i, ""), addressLocality: "Visakhapatnam", addressRegion: "Andhra Pradesh", postalCode: s.address.match(/\b\d{6}\s*$/)?.[0].trim(), addressCountry: "IN" },
      telephone: s.phone ? showPhone(s.phone) : undefined, email: s.email || undefined, sameAs: [s.instagram, s.facebook].filter(Boolean),
      areaServed: ALL_AREAS.map((name) => ({ "@type": "City", name })),
      employee: ABOUT.people.filter((p) => p.role.startsWith("CEO")).map((p) => ({ "@type": "Person", name: p.name, jobTitle: "CEO" })),
    },
  ],
});
/** Where a page sits, so Google can show "Projects > PM Palem site" in place of a long address. */
export const trailData = (...steps: [name: string, path: string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...steps].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: full(path) })),
});
/** The services on one page, and the cities they are offered in. */
export function serviceData(mode: Mode) {
  const g = SERVICE_GROUPS.find((x) => x.id === mode)!;
  return {
    "@context": "https://schema.org", "@type": "Service", name: mode === "construction" ? "Building construction" : "Interior design", url: full(`/${mode}`),
    provider: { "@id": BUSINESS }, areaServed: g.areas.map((name) => ({ "@type": "City", name })),
    hasOfferCatalog: { "@type": "OfferCatalog", name: g.title, itemListElement: g.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.name } })) },
  };
}
