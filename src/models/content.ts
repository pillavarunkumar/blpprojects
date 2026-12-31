import { ALL_AREAS, AREAS, normalise, type Mode } from "./requirements.ts";
import { slugify } from "./project.ts";
export const TAGLINE = "Crafting Spaces, Creating Dreams.", TRADES = "Construction | Interiors | Architecture";
const names = (list: string[]) => list.slice(0, -1).join(", ") + " and " + list.at(-1);
/** Where we work, one sentence for each type of work. */
export const WHERE = [`Construction in ${names(AREAS.construction)}.`, `Interiors in ${names(AREAS.interiors)}.`];
export interface Service { name: string; id: string }
/** A few related services that share one photo. */
export interface Field { title: string; line: string; photo: string; alt: string; art: string; items: Service[] }
const field = (title: string, line: string, photo: string, alt: string, ...names: string[]): Field => ({ title, line, photo: `/photos/${photo}.jpg`, alt, art: `/art/${slugify(title)}.webp`, items: names.map((name) => ({ name, id: slugify(name) })) });
const group = (title: string, areas: string[], fields: Field[]) => ({ id: slugify(title), title, areas, fields, items: fields.flatMap((f) => f.items) });

export const SERVICE_GROUPS = [
  group("Construction", AREAS.construction, [
    field("Planning & Design", "Plans, elevations and approvals.", "plan-4k", "Pencil on a measured building plan",
      "Architectural Planning & Design", "Structural Design & Engineering", "2D Floor Plans & 3D Elevations", "Building Plan Approval Assistance"),
    field("Building", "New builds and renovations.", "blp-pm-palem-4k", "BLP site at PM Palem with the second slab being cast",
      "Building Construction", "Residential & Commercial Projects", "Electrical & Plumbing Works (MEP)", "Renovation & Remodeling"),
    field("Management", "One team running your site.", "blp-slab-4k", "BLP site team casting a concrete slab",
      "Project Management", "Site Supervision & Management"),
    field("Turnkey", "Building and interiors together.", "blp-anakapalli-4k", "BLP building in Anakapalli with long balconies", "Turnkey Construction & Interior Solutions"),
  ]),
  group("Interiors", AREAS.interiors, [
    field("Interiors", "Rooms designed and finished.", "blp-tv-wall-4k", "Dark slatted TV wall by BLP with light strips", "Interior Design & Execution"),
    field("Kitchens", "Modular kitchens and wardrobes.", "blp-kitchen-4k", "Blue-grey modular kitchen by BLP with lit shelves", "Modular Kitchen & Wardrobes"),
    field("Ceilings", "False ceilings and lighting.", "blp-ceiling-4k", "False ceiling by BLP with warm hidden lights", "False Ceiling & Lighting Design"),
    field("Visualization", "See your space in 3D first.", "tv-wall-4k", "3D view of a living room TV wall", "3D Visualization & Walkthrough"),
  ]),
];
/** Every service, in the order the menu lists them. */
const MENU_ORDER = [
  "Architectural Planning & Design", "Building Construction", "Structural Design & Engineering", "Interior Design & Execution", "2D Floor Plans & 3D Elevations",
  "3D Visualization & Walkthrough", "Residential & Commercial Projects", "Modular Kitchen & Wardrobes", "False Ceiling & Lighting Design", "Renovation & Remodeling",
  "Project Management", "Site Supervision & Management", "Electrical & Plumbing Works (MEP)", "Building Plan Approval Assistance", "Turnkey Construction & Interior Solutions",
];
/** The menu, grouped by type of work. */
export const SERVICE_MENU = SERVICE_GROUPS.map((g) => ({
  title: g.title, href: `/${g.id}`,
  items: MENU_ORDER.filter((n) => g.items.some((i) => i.name === n)).map((label) => ({ href: `/${g.id}?service=${slugify(label)}#${slugify(label)}`, label })),
}));
/** Where we take on a service. Anything unrecognised gets the full list. */
export const areasFor = (service: string): string[] => SERVICE_GROUPS.find((g) => g.items.some((i) => i.name === service))?.areas ?? ALL_AREAS;
/** The type of work a service belongs to, or nothing if we do not know the service. */
export const modeOf = (service: string): Mode | undefined => SERVICE_GROUPS.find((g) => g.items.some((i) => i.name === service))?.id as Mode | undefined;
/** Where the Contact form starts, from a link or a choice made on another page. */
export const contactStart = (q: { type?: unknown; [k: string]: unknown }) => { const service = typeof q.type === "string" ? q.type : "", mode = modeOf(service); return { service, start: normalise(mode ? { ...q, mode } : q) }; };
/** The service to preselect when someone asks about a project. */
export const mainService = (work: string): string => (work.toLowerCase() === "interiors" ? "Interior Design & Execution" : "Building Construction");
export const SERVICES = SERVICE_GROUPS.flatMap((g) => g.items);

export const ROOMS = [
  { id: "living", label: "Living room", service: "Interior Design & Execution", photo: "/photos/blp-living-4k.jpg", alt: "Living room by BLP with a cream sofa and lit ceiling" },
  { id: "kitchen", label: "Kitchen", service: "Modular Kitchen & Wardrobes", photo: "/photos/blp-kitchen-4k.jpg", alt: "Blue-grey modular kitchen by BLP with lit shelves" },
  { id: "bedroom", label: "Bedroom", service: "Interior Design & Execution", photo: "/photos/bedroom-ceiling-4k.jpg", alt: "Bedroom with wardrobes, a false ceiling and a fan" },
  { id: "bathroom", label: "Bathroom", service: "Interior Design & Execution", photo: "/photos/bathroom-tiled-4k.jpg", alt: "Tiled bathroom with a wooden vanity" },
  { id: "hall", label: "Hall", service: "False Ceiling & Lighting Design", photo: "/photos/blp-arch-4k.jpg", alt: "Hall by BLP with a lit marble arch and patterned screen" },
  { id: "tv-wall", label: "TV wall", service: "Interior Design & Execution", photo: "/photos/blp-tv-wall-4k.jpg", alt: "Dark slatted TV wall by BLP with light strips" },
].map((r) => ({ ...r, serviceId: slugify(r.service) }));

/** One living room, from a BLP post in April 2025. */
export const MAKEOVER = {
  before: { src: "/photos/blp-living-before-4k.jpg", alt: "Bare hall with unfinished walls and a balcony opening" },
  after: { src: "/photos/blp-living-4k.jpg", alt: "The same hall with a sofa, wood shelves and a lit ceiling" },
};
/** How a building goes up, in photos from BLP sites. */
export const STAGES = [
  { title: "Slab", photo: "/photos/blp-slab-4k.jpg", alt: "BLP site team casting a concrete slab" },
  { title: "Structure", photo: "/photos/blp-pm-palem-4k.jpg", alt: "PM Palem site with the floors going up" },
  { title: "Finishing", photo: "/photos/blp-scaffold-4k.jpg", alt: "Painted building with scaffolding around it" },
  { title: "Ready", photo: "/photos/blp-anakapalli-4k.jpg", alt: "Finished BLP building in Anakapalli" },
];

/** Taken from BLP's own Instagram and Facebook pages, December 2026. Update "sites" as work moves on. */
export const ABOUT = {
  intro: "BLP Luxury Projects builds homes and interiors in and around Visakhapatnam.",
  // Put a portrait in public/people and its path in "photo". Until then the initials show.
  people: [
    { name: "B. Santhosh", initials: "BS", photo: "/people/b-santhosh-4k.jpg", role: "CEO, BLP Luxury Projects", text: "Leads the BLP team." },
    { name: "B. Satyanarayana", initials: "BS", photo: "/people/b-satyanarayana-4k.jpg", role: "Professional expertise", text: "Brings years of experience to BLP projects." },
  ],
  promise: [["We listen", "To your needs."], ["We design", "To your specifications."], ["We build", "To your dreams."]],
  values: [["Quality construction", "Supervised on site."], ["Premium materials", "You approve the samples."], ["Timely delivery", "Planned stage by stage."], ["Modern designs", "Seen in 3D first."], ["End-to-end support", "One team throughout."]],
  sites: [
    { name: "Indhu Convention", text: "A venue for functions, celebrations and stays.", place: "Simhachalam, Visakhapatnam", photo: "/photos/blp-indhu-4k.jpg", alt: "Corridor at Indhu Convention with wood-framed doors going in" },
    { name: "PM Palem site", text: "Second slab stage.", place: "PM Palem, Visakhapatnam", photo: "/photos/blp-pm-palem-4k.jpg", alt: "PM Palem site with the second slab being cast" },
  ],
  thanks: "Your trust, loyalty, and encouragement have helped shape who we are today.",
  giving: "In October 2026 we served food to 100 people at the Shivalayam Temple.",
};

export const STEPS = [
  { title: "Talk to us", text: "Share your plot, needs and budget. We visit and measure." },
  { title: "Design", text: "See your plans in 2D and 3D. You approve them with the samples." },
  { title: "Clear quote", text: "The work and materials in writing, before we start." },
  { title: "Build", text: "We build and supervise your site, stage by stage." },
  { title: "Handover", text: "We inspect everything, then hand you the keys." },
];
/** What each photo shows, by its path. For screen readers and image search. */
export const PHOTO_ALT: Record<string, string> = Object.fromEntries([...SERVICE_GROUPS.flatMap((g) => g.fields), ...ROOMS, ...STAGES, ...ABOUT.sites].map((x) => [x.photo, x.alt]));
/** BLP's own work, for the arch on the home page. */
export const ARCH = ["slab", "living", "scaffold", "tv-wall", "pm-palem", "arch", "anakapalli", "kitchen", "arch-cabinet", "ceiling", "indhu"].map((x) => `/photos/blp-${x}-4k.jpg`);

/** Offer posters on the Contact page, in order. They are for construction, so they never show for interiors. Take one out when its offer ends. */
export interface Offer { photo: string; alt: string }
export const OFFERS: Offer[] = [
  { photo: "/offers/anniversary-offer.webp", alt: "30 years of excellence. Anniversary construction offer: ₹1,699 per sq ft. Call 9121423338 or 9052453818." },
  { photo: "/offers/contact-us.webp", alt: "Contact us and let’s plan your home. Call 9121423338 or 9052453818, email blpluxuryprojects@gmail.com, or find @blp_luxury_projects on Instagram." },
  { photo: "/offers/listen-design-build.webp", alt: "We listen. We design. We build. 3D design previews, materials you approve and on-site supervision. Call 9121423338 or 9052453818." },
];
export const FAQ: [string, string][] = [
  ["Where do you work?", WHERE.join(" ")],
  ["Can you build and do the interiors?", "Yes, in Visakhapatnam one team can do both."],
  ["Can I see the design first?", "Yes. We make 2D floor plans and 3D views before work starts."],
  ["How do I share my floor plan?", "Send it to us on WhatsApp after you share your details."],
];

export const BROCHURES = [
  { id: "studio-profile", title: "Studio profile", text: "Who we are", photo: "/photos/blp-anakapalli-4k.jpg" },
  { id: "interior-portfolio", title: "Interior portfolio", text: "Rooms and finishes", photo: "/photos/blp-arch-4k.jpg" },
  { id: "construction-services", title: "Construction services", text: "What we build", photo: "/photos/blp-scaffold-4k.jpg" },
  { id: "residential-interiors", title: "Residential interiors", text: "For homes", photo: "/photos/blp-kitchen-4k.jpg" },
  { id: "commercial-interiors", title: "Commercial interiors", text: "For workplaces", photo: "/photos/blp-indhu-4k.jpg" },
  { id: "materials-and-finishes", title: "Materials and finishes", text: "How they compare", photo: "/photos/blp-arch-cabinet-4k.jpg" },
  { id: "construction-process", title: "Construction process", text: "Site checklist", photo: "/photos/blp-pm-palem-4k.jpg" },
];
