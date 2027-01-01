import "server-only";
import { cache } from "react";
import { query } from "./db";

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const [row] = await query<{ value: string }>("SELECT value FROM settings WHERE key = ?", key);
  return row ? JSON.parse(row.value) : fallback;
}
export const setSetting = async (key: string, value: unknown) =>
  void (await query("INSERT INTO settings VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", key, JSON.stringify(value)));

const STUDIO = {
  phone: "9121423338", whatsapp: "9121423338", email: "blpluxuryprojects@gmail.com", instagram: "https://www.instagram.com/blp_luxury_projects", facebook: "https://www.facebook.com/share/1FCcutgwyB/", address: "Door No. 10-105, Club Junction, Gopalapatnam, Visakhapatnam, Andhra Pradesh 530027", hours: "", homes: 0, workplaces: 0, years: 30,
  designLead: "", buildLead: "", review: "", reviewBy: "",
};
export type Studio = typeof STUDIO;
/** The saved details. Fails if they cannot be read, so the admin never saves over them by mistake. */
export const savedStudio = async (): Promise<Studio> => ({ ...STUDIO, ...(await getSetting<Partial<Studio>>("studio", {})) });
/** For the website: falls back to the details above if the database cannot be reached. */
export const getStudio = cache(() => savedStudio().catch((e: Error) => { console.error("Studio details not read:", e.message); return STUDIO as Studio; }));
