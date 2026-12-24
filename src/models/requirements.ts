// What a client tells us about their project. Pure functions, used by the browser and the server.
export type Mode = "construction" | "interiors";
/** Area is in square yards. Floors count the ground floor. */
export interface Requirements {
  mode: Mode; property: string; location: string; area: number; pack: string;
  work: string; floors: number; bedrooms: number; addons: string[]; start: string;
}
/** Cities we serve, by type of work. */
export const AREAS: Record<Mode, string[]> = { construction: ["Visakhapatnam", "Anakapalli", "Vijayanagaram"], interiors: ["Visakhapatnam", "Vijayawada", "Hyderabad"] };
export const ALL_AREAS = [...new Set([...AREAS.construction, ...AREAS.interiors])];
export const PROPERTIES = ["House", "Apartment", "Office", "Retail"];
export const PACKS: Record<Mode, string[]> = { construction: ["Basic", "Standard", "Premium", "Luxury"], interiors: ["Essential", "Premium", "Luxury"] };
/** Construction rates in rupees per square foot. Interior packages have no fixed rate. */
export const RATES: Record<string, number> = { Basic: 1699, Standard: 1799, Premium: 1899, Luxury: 2200 };
export const WORK = ["New build", "Renovation"];
export const ROOMS_AND_FITTINGS = ["Living room", "Modular kitchen", "Wardrobes", "False ceiling", "Lighting", "Furniture"];
export const START = ["Not sure yet", "As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Later"];
export const LIMITS = { area: [10, 12000], floors: [1, 11], bedrooms: [0, 20] } as const;

type Raw = Record<string, unknown>;
const pick = (v: unknown, list: string[]) => (list.includes(v as string) ? (v as string) : list[0]);
const num = (v: unknown, [min, max]: readonly [number, number], fallback: number) => {
  const n = Math.round(Number(v));
  return v === "" || v == null || !Number.isFinite(n) ? fallback : Math.min(max, Math.max(min, n));
};

/** Turns raw form or link values into a safe, complete set of requirements. */
export function normalise(raw: Raw = {}): Requirements {
  const mode: Mode = raw.mode === "interiors" ? "interiors" : "construction";
  const addons = ([] as unknown[]).concat(raw.addons ?? []).flatMap((a) => String(a).split(","));
  return {
    mode,
    property: pick(raw.property, PROPERTIES),
    location: pick(raw.location, AREAS[mode]),
    area: num(raw.area, LIMITS.area, 150),
    pack: pick(raw.pack, PACKS[mode]),
    work: pick(raw.work, WORK),
    floors: num(raw.floors, LIMITS.floors, 1),
    bedrooms: num(raw.bedrooms, LIMITS.bedrooms, 2),
    addons: ROOMS_AND_FITTINGS.filter((a) => addons.includes(a)),
    start: pick(raw.start, START),
  };
}
/** The requirements as a short query, leaving out anything that does not apply. */
export function toQuery(c: Requirements): string {
  const p = new URLSearchParams({ mode: c.mode, property: c.property, location: c.location, area: String(c.area), pack: c.pack, start: c.start });
  if (c.mode === "construction") { p.set("work", c.work); p.set("floors", String(c.floors)); }
  else { p.set("bedrooms", String(c.bedrooms)); if (c.addons.length) p.set("addons", c.addons.join(",")); }
  return p.toString();
}
