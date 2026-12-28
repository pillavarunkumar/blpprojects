// Turns requirements into the words people read.
import type { Requirements } from "../models/requirements.ts";
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const area = (n: number) => n.toLocaleString("en-IN") + " sq yards";
/** Ground floor, G+1, G+2 and so on. */
export const floorName = (n: number) => (n === 1 ? "Ground floor" : `G+${n - 1}`);
/** Label and value pairs, for what was given. Service, city, area and start date are listed separately. */
export function describe(c: Requirements): [string, string][] {
  // Older interiors enquiries carried a floor count nobody was asked for. They always have bedrooms.
  const floors = c.mode === "construction" || c.bedrooms == null ? c.floors : 0;
  return ([["Property", c.property], ["Floors", floors && floorName(floors)], ["Plan", c.pack], ...(c.mode === "construction"
    ? [["Type of work", c.work]]
    : [["Bedrooms", c.bedrooms == null ? "" : String(c.bedrooms)], ["Include", c.addons?.join(", ")]])] as [string, string][]).filter(([, v]) => v);
}
