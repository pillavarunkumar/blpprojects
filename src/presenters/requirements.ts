// Turns requirements into the words people read.
import type { Requirements } from "../models/requirements.ts";
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const area = (n: number) => n.toLocaleString("en-IN") + " sq yards";
/** Ground floor, G+1, G+2 and so on. */
export const floorName = (n: number) => (n === 1 ? "Ground floor" : `G+${n - 1}`);
/** Label and value pairs. Service, city, area and start date are listed separately. */
export function describe(c: Requirements): [string, string][] {
  return [["Property", c.property], ["Package", c.pack], ...(c.mode === "construction"
    ? [["Type of work", c.work], ["Floors", floorName(c.floors)]]
    : [["Bedrooms", String(c.bedrooms)], ["Include", c.addons.join(", ")]]) as [string, string][]].filter(([, v]) => v) as [string, string][];
}
