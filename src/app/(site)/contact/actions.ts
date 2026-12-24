"use server";
import { modeOf } from "@/models/content";
import { readEnquiry, validateEnquiry, type EnquiryErrors } from "@/models/enquiry";
import { normalise } from "@/models/requirements";
import { limited } from "@/models/server/auth";
import { SAVES } from "@/models/server/db";
import { addEnquiry } from "@/models/server/enquiries";
import { checkUpload, saveFile } from "@/models/server/files";
import { getStudio } from "@/models/server/settings";
import { area, describe } from "@/presenters/requirements";
import { enquiryMessage, waLink } from "@/presenters/whatsapp";

/** Saves a client's contact details with what they need. Where nothing can be saved, the details go by WhatsApp only and there is no reference. */
export async function sendEnquiry(data: FormData): Promise<{ ref: string; whatsapp: string } | { errors: EnquiryErrors }> {
  // People never see this field, so only automated senders fill it in.
  if (data.get("website")) return { ref: "", whatsapp: "" };
  const v = readEnquiry((k) => data.get(k)), c = normalise(Object.fromEntries(new URLSearchParams(v.requirements)));
  const lead = {
    ...readEnquiry(() => ""), name: v.name, phone: v.phone, email: v.email, meeting: v.meeting, description: v.description, request: "Requirements",
    type: modeOf(v.type) === c.mode ? v.type : c.mode === "interiors" ? "Interiors" : "Construction", location: c.location, area: String(c.area),
  };
  const errors = validateEnquiry(lead), file = await checkUpload(data.get("file"), true);
  if (file && "error" in file) errors.file = file.error;
  if (Object.keys(errors).length) return { errors };
  if (await limited("enquiry", 8, 60, 3600_000)) return { errors: { form: "We are receiving a lot of enquiries. Try again in an hour." } };
  const upload = SAVES && file && "stored" in file ? file : null;
  if (upload) await saveFile("uploads", upload.stored!, upload.bytes!);
  const saved = { ...lead, start: c.start };
  const ref = !SAVES ? "" : addEnquiry(saved, JSON.stringify(c), upload as { stored: string; name: string } | null);
  const studio = getStudio(), whatsapp = waLink(studio.whatsapp, enquiryMessage({ ...saved, ref, area: area(c.area), details: describe(c), file: !!upload }));
  if (!ref && !whatsapp) return { errors: { form: `Not sent. Call us on ${studio.phone}.` } };
  return { ref, whatsapp };
}
