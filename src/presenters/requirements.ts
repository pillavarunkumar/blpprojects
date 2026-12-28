// Turns requirements into the words people read.
import type { Requirements } from "../models/requirements.ts";
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const area = (n: number) => n.toLocaleString("en-IN") + " sq yards";
/** Ground floor, G+1, G+2 and so on. */
export const floorName = (n: number) => (n === 1 ? "Ground floor" : `G+${n - 1}`);
/** Bedrooms, the way homes are described in India. */
export const homeSize = (n: number) => `${n} BHK`;
/** Label and value pairs, for what was given. Service, city, area and start date are listed separately. */
export function describe(c: Requirements): [string, string][] {
  return ([["Property", c.property], ["Plan", c.pack], ...(c.mode === "construction"
    ? [["Type of work", c.work], ["Floors", c.floors && floorName(c.floors)]]
    : [["Home size", c.bedrooms && homeSize(c.bedrooms)], ["Include", c.addons?.join(", ")]])] as [string, string][]).filter(([, v]) => v);
}
