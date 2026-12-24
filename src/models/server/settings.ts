import "server-only";
import { db } from "./db";

export function getSetting<T>(key: string, fallback: T): T {
  const row = db().prepare("SELECT value FROM settings WHERE key = ?").get(key) as { value: string } | undefined;
  return row ? JSON.parse(row.value) : fallback;
}
export const setSetting = (key: string, value: unknown) =>
  void db().prepare("INSERT INTO settings VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(key, JSON.stringify(value));

const STUDIO = {
  phone: "9121423338", whatsapp: "9121423338", email: "blpluxuryprojects@gmail.com", instagram: "https://www.instagram.com/blp_luxury_projects", facebook: "https://www.facebook.com/share/1FCcutgwyB/", address: "3-17, Yellavanipalem, near Club Junction, Gopalapatnam, Visakhapatnam", hours: "", homes: 0, workplaces: 0, years: 30,
  designLead: "", buildLead: "", review: "", reviewBy: "",
};
export type Studio = typeof STUDIO;
export const getStudio = (): Studio => ({ ...STUDIO, ...getSetting<Partial<Studio>>("studio", {}) });
