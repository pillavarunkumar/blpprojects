import "server-only";
import { randomBytes } from "node:crypto";
import { query, validId } from "./db";
import { wholeNumber, type Enquiry, type EnquiryInput, type Status } from "../enquiry";

export async function addEnquiry(v: EnquiryInput, requirements: string | null, file: { stored: string; name: string } | null) {
  const ref = "BLP-" + randomBytes(4).toString("hex").toUpperCase();
  await query("INSERT INTO enquiries (ref,name,phone,email,request,location,type,budget,area,start,meeting,description,estimate,file,filename) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
    ref, v.name, v.phone, v.email, ["Quotation", "Requirements"].includes(v.request) ? v.request : "Consultation", v.location, v.type, wholeNumber(v.budget), wholeNumber(v.area), v.start, v.meeting, v.description, requirements, file?.stored ?? null, file?.name ?? null);
  return ref;
}
export function listEnquiries(status = "", search = "") {
  const like = `%${search.toLowerCase().replace(/[\\%_]/g, "\\$&")}%`, has = (c: string) => `LOWER(${c}) LIKE ? ESCAPE '\\'`;
  return query<Enquiry>(`SELECT * FROM enquiries WHERE (CAST(? AS TEXT) = '' OR status = ?) AND (${["name", "email", "phone", "ref"].map(has).join(" OR ")}) ORDER BY id DESC`, status, status, like, like, like, like);
}
export const enquiryById = async (id: number) => (validId(id) ? (await query<Enquiry>("SELECT * FROM enquiries WHERE id = ?", id))[0] : null) ?? null;
export const updateEnquiry = async (id: number, status: Status, notes: string) => void (await query("UPDATE enquiries SET status = ?, notes = ? WHERE id = ?", status, notes, id));
export const deleteEnquiry = async (id: number) => void (await query("DELETE FROM enquiries WHERE id = ?", id));
