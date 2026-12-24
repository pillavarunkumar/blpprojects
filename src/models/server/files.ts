import "server-only";
import { randomBytes } from "node:crypto";
import { readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { DATA_DIR, ONLINE, query } from "./db";

type Folder = "uploads" | "media";
const MAX = 4 * 1024 * 1024;
export const MIME: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".pdf": "application/pdf" };
const at = (folder: Folder, name: string) => path.join(/*turbopackIgnore: true*/ DATA_DIR, folder, name);

/** Checks the file's real contents, not just its name. Returns null when nothing was chosen. */
export async function checkUpload(file: unknown, allowPdf: boolean) {
  if (!(file instanceof File) || !file.size) return null;
  if (file.size > MAX) return { error: "Choose a file up to 4 MB." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const head = bytes.toString("latin1", 0, 12);
  const ext = head.startsWith("\xff\xd8\xff") ? ".jpg" : head.startsWith("\x89PNG\r\n\x1a\n") ? ".png"
    : head.startsWith("RIFF") && head.slice(8) === "WEBP" ? ".webp" : allowPdf && head.startsWith("%PDF-") ? ".pdf" : null;
  if (!ext) return { error: `Choose a ${allowPdf ? "JPG, PNG, WebP or PDF" : "JPG, PNG or WebP"} file.` };
  return { bytes, stored: randomBytes(16).toString("hex") + ext, name: file.name.replace(/[^\w .()-]/g, "_").slice(-120) };
}
export const saveFile = async (folder: Folder, name: string, bytes: Buffer) =>
  void (await (ONLINE ? query("INSERT INTO files (name, folder, bytes) VALUES (?,?,?)", name, folder, bytes) : writeFile(at(folder, name), bytes)));
export const loadFile = async (folder: Folder, name: string) =>
  /^[a-f0-9]{32}\.(jpg|png|webp|pdf)$/.test(name) ? (ONLINE ? (await query<{ bytes: Buffer }>("SELECT bytes FROM files WHERE name = ? AND folder = ?", name, folder))[0]?.bytes ?? null : readFile(at(folder, name)).catch(() => null)) : null;
export const removeFile = async (folder: Folder, name: string | null) => { if (name) await (ONLINE ? query("DELETE FROM files WHERE name = ? AND folder = ?", name, folder) : unlink(at(folder, name)).catch(() => {})); };
/** Deletes a project photo added in the admin. The photos that came with the site stay. */
export const removePhoto = (url: string) => removeFile("media", url.startsWith("/media/") ? path.basename(url) : null);
