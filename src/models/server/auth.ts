import "server-only";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "./db";
import { getSetting } from "./settings";

const COOKIE = "blp_session";
const DAY = 86400;
const sha = (t: string) => createHash("sha256").update(t).digest("hex");
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

/** The password comes from ADMIN_PASSWORD, or from `npm run admin`. */
export const hasPassword = async () => !!process.env.ADMIN_PASSWORD || !!(await getSetting("admin", ""));
export async function checkPassword(pw: string) {
  if (process.env.ADMIN_PASSWORD) return same(Buffer.from(sha(pw)), Buffer.from(sha(process.env.ADMIN_PASSWORD)));
  const [salt, hash] = (await getSetting("admin", "")).split(":");
  return !!hash && same(Buffer.from(hash, "hex"), scryptSync(pw, salt, 64));
}
export async function startSession() {
  const token = randomBytes(32).toString("hex");
  await query("DELETE FROM sessions WHERE expires < ?", Date.now());
  await query("INSERT INTO sessions VALUES (?,?)", sha(token), Date.now() + 7 * DAY * 1000);
  const https = process.env.SITE_URL?.startsWith("https") || (await headers()).get("x-forwarded-proto") === "https";
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "strict", secure: https, path: "/", maxAge: 7 * DAY });
}
export async function endSession() {
  const jar = await cookies(), token = jar.get(COOKIE)?.value;
  if (token) await query("DELETE FROM sessions WHERE token = ?", sha(token));
  jar.delete(COOKIE);
}
export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  return !!token && (await query("SELECT 1 FROM sessions WHERE token = ? AND expires > ?", sha(token), Date.now())).length > 0;
}
/** Every admin page and every admin action calls this first. */
export async function requireAdmin() { if (!(await isAdmin())) redirect("/admin/login"); }

/** Counts attempts. Vercel reports visitor addresses truthfully. Elsewhere, without a trusted proxy, they can be faked, so everyone shares one count. */
export async function limited(what: string, each: number, shared: number, ms: number) {
  const trusted = process.env.TRUST_PROXY === "1" || !!process.env.VERCEL;
  const ip = trusted ? (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim() : "all";
  const key = `${what}:${sha(String(ip)).slice(0, 24)}`, now = Date.now();
  await query("DELETE FROM hits WHERE at < ?", now - DAY * 1000);
  const [{ n }] = await query<{ n: number | string }>("SELECT COUNT(*) AS n FROM hits WHERE key = ? AND at > ?", key, now - ms);
  if (Number(n) >= (trusted ? each : shared)) return true;
  await query("INSERT INTO hits VALUES (?,?)", key, now);
  return false;
}
