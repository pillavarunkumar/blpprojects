import "server-only";
import { randomBytes } from "node:crypto";
import { db } from "./db";
import { wholeNumber, type Enquiry, type EnquiryInput, type Status } from "../enquiry";

export function addEnquiry(v: EnquiryInput, requirements: string | null, file: { stored: string; name: string } | null) {
  const ref = "BLP-" + randomBytes(4).toString("hex").toUpperCase();
  db().prepare("INSERT INTO enquiries (ref,name,phone,email,request,location,type,budget,area,start,meeting,description,estimate,file,filename) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .run(ref, v.name, v.phone, v.email, ["Quotation", "Requirements"].includes(v.request) ? v.request : "Consultation", v.location, v.type, wholeNumber(v.budget), wholeNumber(v.area), v.start, v.meeting, v.description, requirements, file?.stored ?? null, file?.name ?? null);
  return ref;
}
export function listEnquiries(status = "", search = "") {
  const like = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  return db().prepare(`SELECT * FROM enquiries WHERE (? = '' OR status = ?) AND (name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR ref LIKE ? ESCAPE '\\') ORDER BY id DESC`)
    .all(status, status, like, like, like, like) as unknown as Enquiry[];
}
export const enquiryById = (id: number) => (db().prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as unknown as Enquiry | undefined) ?? null;
export const updateEnquiry = (id: number, status: Status, notes: string) => void db().prepare("UPDATE enquiries SET status = ?, notes = ? WHERE id = ?").run(status, notes, id);
export const deleteEnquiry = (id: number) => void db().prepare("DELETE FROM enquiries WHERE id = ?").run(id);
