// What a client tells us about their project. Pure functions, used by the browser and the server.
export type Mode = "construction" | "interiors";
/** The form asks for the type of work, the city, the property, its floors or bedrooms, its area, a plan and when to start. The rest is only on older enquiries.
 * Area is in square yards. Floors count the ground floor. */
export interface Requirements {
  mode: Mode; location: string; pack: string;
  property?: string; area?: number; work?: string; floors?: number; bedrooms?: number; addons?: string[]; start?: string;
}
/** Cities we serve, by type of work. */
export const AREAS: Record<Mode, string[]> = { construction: ["Visakhapatnam", "Anakapalli", "Vijayanagaram"], interiors: ["Visakhapatnam", "Vijayawada", "Hyderabad"] };
export const ALL_AREAS = [...new Set([...AREAS.construction, ...AREAS.interiors])];
export const PROPERTIES = ["Apartment", "Individual house", "Villa", "Retail"];
/** Names used on older enquiries. */
const OLD_PROPERTIES = ["House", "Office"];
/** Plans are shown by name only. Prices are discussed with the client. */
export const PACKS: Record<Mode, string[]> = { construction: ["Basic", "Standard", "Premium", "Luxury"], interiors: ["Essential", "Premium", "Luxury"] };
const WORK = ["New build", "Renovation"];
/** What interiors work can include. */
export const ROOMS_AND_FITTINGS = ["Living room", "Modular kitchen", "Wardrobes", "False ceiling", "Lighting", "Furniture"];
export const START = ["Not sure yet", "As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Later"];
const LIMITS = { area: [1, 999999], floors: [1, 11], bedrooms: [0, 20] } as const;

type Raw = Record<string, unknown>;
const pick = (v: unknown, list: string[]) => (list.includes(v as string) ? (v as string) : list[0]);
const num = (v: unknown, [min, max]: readonly [number, number], fallback: number) => {
  const n = Math.round(Number(v));
  return v === "" || v == null || !Number.isFinite(n) ? fallback : Math.min(max, Math.max(min, n));
};

/** Turns raw form or link values into a safe set of requirements. Anything not given is left out, so we never show an answer nobody gave. */
export function normalise(raw: Raw = {}): Requirements {
  const mode: Mode = raw.mode === "interiors" ? "interiors" : "construction";
  const given = (k: string) => raw[k] != null && raw[k] !== "";
  const c: Requirements = { mode, location: pick(raw.location, AREAS[mode]), pack: PACKS[mode].includes(raw.pack as string) ? (raw.pack as string) : "" };
  if ([...PROPERTIES, ...OLD_PROPERTIES].includes(raw.property as string)) c.property = raw.property as string;
  if (given("area")) c.area = num(raw.area, LIMITS.area, 150);
  if (given("work")) c.work = pick(raw.work, WORK);
  if (given("floors")) c.floors = num(raw.floors, LIMITS.floors, 1);
  if (given("bedrooms")) c.bedrooms = num(raw.bedrooms, LIMITS.bedrooms, 2);
  if (given("addons")) { const list = ([] as unknown[]).concat(raw.addons).flatMap((a) => String(a).split(",")); c.addons = ROOMS_AND_FITTINGS.filter((a) => list.includes(a)); }
  if (given("start")) c.start = pick(raw.start, START);
  return c;
}
/** What the form sends. */
export const toQuery = (c: Requirements) => new URLSearchParams({ mode: c.mode, location: c.location, ...(c.property && { property: c.property }), ...(c.mode === "construction" ? c.floors && { floors: String(c.floors) } : c.bedrooms && c.property !== "Retail" && { bedrooms: String(c.bedrooms) }), ...(c.area && { area: String(c.area) }), ...(c.mode === "interiors" && c.addons?.length && { addons: c.addons.join(",") }), ...(c.pack && { pack: c.pack }), ...(c.start && c.start !== START[0] && { start: c.start }) }).toString();
