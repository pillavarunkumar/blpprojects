"use server";
import { modeOf } from "@/models/content";
import { readEnquiry, validateEnquiry, type EnquiryErrors } from "@/models/enquiry";
import { normalise } from "@/models/requirements";
import { limited } from "@/models/server/auth";
import { SAVES } from "@/models/server/db";
import { addEnquiry } from "@/models/server/enquiries";
import { getStudio } from "@/models/server/settings";
import { area, describe } from "@/presenters/requirements";
import { enquiryMessage, waLink } from "@/presenters/whatsapp";

/** Saves a client's contact details with what they need. Where nothing can be saved, the details go by WhatsApp only and there is no reference. */
export async function sendEnquiry(data: FormData): Promise<{ ref: string; whatsapp: string } | { errors: EnquiryErrors }> {
  // People never see this field, so only automated senders fill it in.
  if (data.get("website")) return { ref: "", whatsapp: "" };
  const v = readEnquiry((k) => data.get(k)), c = normalise(Object.fromEntries(new URLSearchParams(v.requirements)));
  const lead = {
    ...readEnquiry(() => ""), name: v.name, phone: v.phone, description: v.description, request: "Requirements",
    type: modeOf(v.type) === c.mode ? v.type : c.mode === "interiors" ? "Interiors" : "Construction", location: c.location, area: String(c.area ?? ""),
  };
  const errors = validateEnquiry(lead);
  if (!c.property) errors.property = "Choose the type of property.";
  if (Object.keys(errors).length) return { errors };
  // Checked first, because older enquiries gave a date here.
  lead.start = c.start ?? "";
  const studio = await getStudio();
  let ref = "";
  // If saving fails, the client still gets the WhatsApp message, so the enquiry is not lost.
  if (SAVES) try {
    if (await limited("enquiry", 8, 60, 3600_000)) return { errors: { form: "We are receiving a lot of enquiries. Try again in an hour." } };
    ref = await addEnquiry(lead, JSON.stringify(c), null);
  } catch (e) { console.error("Enquiry not saved:", (e as Error).message); }
  const whatsapp = waLink(studio.whatsapp, enquiryMessage({ ...lead, area: c.area ? area(c.area) : "", ref, details: describe(c), file: false }));
  if (!ref && !whatsapp) return { errors: { form: `Not sent. Call us on ${studio.phone}.` } };
  return { ref, whatsapp };
}
