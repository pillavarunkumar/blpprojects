import "server-only";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { getSetting } from "./settings";

const COOKIE = "blp_session";
const DAY = 86400;
const sha = (t: string) => createHash("sha256").update(t).digest("hex");
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

/** The password comes from ADMIN_PASSWORD, or from `npm run admin`. */
export const hasPassword = () => !!process.env.ADMIN_PASSWORD || !!getSetting("admin", "");
export function checkPassword(pw: string) {
  if (process.env.ADMIN_PASSWORD) return same(Buffer.from(sha(pw)), Buffer.from(sha(process.env.ADMIN_PASSWORD)));
  const [salt, hash] = getSetting("admin", "").split(":");
  return !!hash && same(Buffer.from(hash, "hex"), scryptSync(pw, salt, 64));
}
export async function startSession() {
  const token = randomBytes(32).toString("hex");
  db().prepare("DELETE FROM sessions WHERE expires < ?").run(Date.now());
  db().prepare("INSERT INTO sessions VALUES (?,?)").run(sha(token), Date.now() + 7 * DAY * 1000);
  const https = process.env.SITE_URL?.startsWith("https") || (await headers()).get("x-forwarded-proto") === "https";
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "strict", secure: https, path: "/", maxAge: 7 * DAY });
}
export async function endSession() {
  const jar = await cookies(), token = jar.get(COOKIE)?.value;
  if (token) db().prepare("DELETE FROM sessions WHERE token = ?").run(sha(token));
  jar.delete(COOKIE);
}
export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  return !!token && !!db().prepare("SELECT 1 FROM sessions WHERE token = ? AND expires > ?").get(sha(token), Date.now());
}
/** Every admin page and every admin action calls this first. */
export async function requireAdmin() { if (!(await isAdmin())) redirect("/admin/login"); }

const hits = new Map<string, number[]>();
/** Counts attempts. Without a trusted proxy, visitor addresses can be faked, so everyone shares one count. */
export async function limited(what: string, each: number, shared: number, ms: number) {
  const trusted = process.env.TRUST_PROXY === "1";
  const ip = trusted ? (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim() : "all";
  const key = `${what}:${ip}`, now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(key) ?? []).filter((t) => now - t < ms);
  const over = list.length >= (trusted ? each : shared);
  if (!over) list.push(now);
  hits.set(key, list);
  return over;
}
