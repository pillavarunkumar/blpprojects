import { SERVICE_GROUPS, STEPS, TAGLINE, WHERE } from "../models/content.ts";
import type { Block } from "../models/pdf.ts";
import type { Project } from "../models/project.ts";
import { projectLine } from "./project.ts";

const services = (group: string): Block[] => SERVICE_GROUPS.filter((g) => g.title === group).flatMap((g): Block[] => [["h", g.title], ...g.items.map((s): Block => ["li", s.name])]);
const checks = (title: string, items: string[]): Block[] => [["h", title], ...items.map((i): Block => ["check", i])];
const steps: Block[] = [["h", "How a project runs"], ...STEPS.map((s): Block => ["li", `${s.title}: ${s.text}`])];
const MATERIALS: [string, string][] = [
  ["Oak and teak", "Warm and repairable. Wipe spills quickly and re-oil when the surface looks dry."],
  ["Travertine and local stone", "Long lasting and cool underfoot. Seal it, and avoid acidic cleaners."],
  ["Lime plaster", "Soft, matt and breathable. Marks can be patched. Keep it away from standing water."],
  ["Concrete", "Hard wearing. Fine hairline cracks are normal. Reseal exposed surfaces periodically."],
  ["Terracotta", "Rich colour that deepens with age. Porous, so seal it in kitchens and cafes."],
  ["Brushed brass", "Lacquered brass stays bright. Unlacquered brass darkens and can be polished back."],
  ["Acoustic felt", "Absorbs sound in offices. Vacuum lightly and blot stains."],
];
export function brochureBlocks(id: string, projects: Project[]): Block[] | null {
  const work = (keep: (p: Project) => boolean) => projects.filter(keep).flatMap((p): Block[] => [["h", p.name], ["p", p.summary],
    ["li", `${projectLine(p)}.${p.sample ? " Sample project." : ""}`], ...(p.finishes ? [["li", `Finishes: ${p.finishes}`] as Block] : [])]);
  switch (id) {
    case "studio-profile": return [["h", TAGLINE], ["p", ["Over 30 years in construction.", "We listen to your needs, design to your specifications and build to your dreams.", ...WHERE].join(" ")], ...steps, ...services("Construction"), ...services("Interiors")];
    case "interior-portfolio": return work((p) => p.discipline === "Interiors");
    case "construction-services": return [...services("Construction"), ...steps];
    case "residential-interiors": return [...services("Interiors"), ...checks("Before your first meeting", ["List what each room has to do on a normal day", "Count what needs storing, room by room", "Note where daylight falls in the morning and evening", "Mark the furniture you are keeping, with its sizes", "Collect photos of rooms you like, and one you do not"])];
    case "commercial-interiors": return [...services("Interiors"), ...checks("What to put in your brief", ["How many people use the space at the busiest hour", "Opening hours and any noise limits on site work", "Brand colours and signage rules", "Landlord approvals and fit-out conditions", "The date you need to open"]), ...work((p) => p.sector === "Commercial")];
    case "materials-and-finishes": return [["p", "General guidance to help you compare. Always follow the care instructions for the exact product you choose."], ...MATERIALS.flatMap(([a, b]): Block[] => [["h", a], ["p", b]])];
    case "construction-process": return [...checks("Before work starts", ["Site measured and survey shared", "Budget and priorities agreed", "Plans, samples and itemised costs reviewed", "Permissions confirmed for your location"]), ...checks("Structure", ["Setting out checked against the drawings", "Foundations inspected before they are covered", "Frame, slabs and walls inspected", "Roof and openings weatherproofed"]), ...checks("Services and finishes", ["Wiring and plumbing tested before walls are closed", "Waterproofing tested in wet areas", "Joinery and finishes checked against samples"]), ...checks("Handover", ["Final walkthrough completed together", "Remaining items listed with dates", "Keys, warranties and care notes handed over"])];
    default: return null;
  }
}
