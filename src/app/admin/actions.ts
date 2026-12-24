"use server";
import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { STATUSES, wholeNumber, type Status } from "@/models/enquiry";
import { DISCIPLINES, SECTORS } from "@/models/project";
import { checkReview, starsOf } from "@/models/review";
import { checkPassword, endSession, hasPassword, limited, requireAdmin, startSession } from "@/models/server/auth";
import { SAVES } from "@/models/server/db";
import { deleteEnquiry, enquiryById, updateEnquiry } from "@/models/server/enquiries";
import { checkUpload, removeFile, removePhoto, saveFile } from "@/models/server/files";
import { deleteProject, projectById, saveProject } from "@/models/server/projects";
import { deleteReview, savedReviews, saveReview } from "@/models/server/reviews";
import { savedStudio, setSetting } from "@/models/server/settings";
import { socialLink } from "@/presenters/whatsapp";

export type FormState = { error?: string };
const str = (d: FormData, k: string, max = 200) => { const v = d.get(k); return typeof v === "string" ? v.trim().slice(0, max) : ""; };

export async function login(_: FormState, d: FormData): Promise<FormState> {
  if (!SAVES) return { error: "The admin needs a database." };
  if (!(await hasPassword())) return { error: "Create a password first." };
  if (await limited("login", 8, 12, 900_000)) return { error: "Too many attempts. Wait 15 minutes and try again." };
  if (!(await checkPassword(str(d, "password", 500)))) return { error: "That password is not right. Try again." };
  await startSession();
  redirect("/admin/enquiries");
}
export async function logout() { await endSession(); redirect("/admin/login"); }

export async function saveEnquiry(id: number, d: FormData) {
  await requireAdmin();
  const r = await enquiryById(Number(id)), s = str(d, "status") as Status;
  if (r) await updateEnquiry(r.id, STATUSES.includes(s) ? s : r.status, str(d, "notes", 5000));
  redirect(`/admin/enquiries/${Number(id)}?saved=1`);
}
export async function removeEnquiry(id: number) {
  await requireAdmin();
  const r = await enquiryById(Number(id));
  if (r) { await deleteEnquiry(r.id); await removeFile("uploads", r.file); }
  redirect("/admin/enquiries?deleted=1");
}
export async function storeProject(id: number | null, _: FormState, d: FormData): Promise<FormState> {
  await requireAdmin();
  const old = id ? await projectById(Number(id)) : null;
  if (id && !old) return { error: "This project no longer exists." };
  const pick = (k: string, list: string[]) => (list.includes(str(d, k)) ? str(d, k) : list[0]);
  const p = { name: str(d, "name", 100), city: str(d, "city", 80), sector: pick("sector", SECTORS), discipline: pick("discipline", DISCIPLINES), summary: str(d, "summary", 1000), finishes: str(d, "finishes"), sort: wholeNumber(str(d, "sort")) ?? 0, sample: d.get("sample") ? 1 : 0, published: d.get("published") ? 1 : 0, photo: old?.photo ?? "" };
  if (!p.name || !p.summary) return { error: "Enter a name and summary." };
  const up = await checkUpload(d.get("photo"), false);
  if (up && "error" in up) return { error: up.error };
  if (up) { await saveFile("media", up.stored!, up.bytes!); p.photo = `/media/${up.stored}`; }
  if (!p.photo) return { error: "Add a photo of the project." };
  await saveProject(p, old?.id ?? null);
  if (up && old) await removePhoto(old.photo);
  redirect("/admin/projects?saved=1");
}
export async function removeProject(id: number) {
  await requireAdmin();
  const p = await projectById(Number(id));
  if (p) { await deleteProject(p.id); await removePhoto(p.photo); }
  redirect("/admin/projects?deleted=1");
}
export async function storeReview(id: string | null, _: FormState, d: FormData): Promise<FormState> {
  await requireAdmin();
  const old = id ? (await savedReviews()).find((r) => r.id === id) : undefined;
  if (id && !old) return { error: "This review no longer exists." };
  const r = { text: str(d, "text", 600), name: str(d, "name", 80), place: str(d, "place", 80), stars: starsOf(str(d, "rating")) };
  const error = checkReview(r, !!d.get("agreed"));
  if (error) return { error };
  await saveReview({ id: id || randomBytes(6).toString("hex"), ...r, photo: old?.photo });
  redirect("/admin/reviews?saved=1");
}
export async function removeReview(id: string) {
  await requireAdmin();
  await deleteReview(String(id));
  redirect("/admin/reviews?deleted=1");
}
export async function saveStudio(d: FormData) {
  await requireAdmin();
  const text = Object.fromEntries(["phone", "whatsapp", "email", "hours", "designLead", "buildLead"].map((k) => [k, str(d, k)]));
  const count = Object.fromEntries(["homes", "workplaces", "years"].map((k) => [k, wholeNumber(str(d, k)) ?? 0]));
  const { review, reviewBy } = await savedStudio();
  await setSetting("studio", { ...text, instagram: socialLink("instagram", str(d, "instagram")), facebook: socialLink("facebook", str(d, "facebook")), ...count, address: str(d, "address") || "Visakhapatnam", review, reviewBy });
  redirect("/admin/studio?saved=1");
}
