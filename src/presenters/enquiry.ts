import type { Enquiry } from "../models/enquiry.ts";
import { normalise } from "../models/requirements.ts";
import { area, describe, inr } from "./requirements.ts";
const when = (s: string) => new Date(s.replace(" ", "T") + "Z").toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
export function presentEnquiry(r: Enquiry) {
  // Entries saved before prices were removed keep the choices one level down.
  const saved = r.estimate ? JSON.parse(r.estimate) : null, needs = saved ? describe(normalise(saved.choices ?? saved)) : [];
  return {
    id: r.id, ref: r.ref, name: r.name, status: r.status, notes: r.notes, received: when(r.created), request: r.request,
    phone: r.phone, tel: "tel:" + r.phone.replace(/[^\d+]/g, ""), email: r.email, mailto: `mailto:${r.email}?subject=${encodeURIComponent("Your enquiry " + r.ref)}`,
    project: [r.type, r.location].filter(Boolean).join(", ") || "Not given", meeting: r.meeting.replace("T", " ") || "Not given",
    facts: ([["Project", r.type], ["Location", r.location], ["Budget", r.budget === null ? "" : inr(r.budget)], ["Area", r.area === null ? "" : area(r.area)],
      ...needs, ["Expected start", r.start], ["Preferred meeting", r.meeting.replace("T", " ")], ["Description", r.description]] as [string, string][]).filter(([, v]) => v),
    filename: r.file ? r.filename : null,
  };
}
