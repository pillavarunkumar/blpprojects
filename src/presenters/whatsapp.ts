// WhatsApp and social links. Pure functions, so they can be tested.
/** Digits WhatsApp expects. A ten-digit number is taken as Indian. */
export function waNumber(v: string): string {
  const d = v.replace(/\D/g, "").replace(/^0+/, "");
  return d.length === 10 ? "91" + d : d.length > 10 && d.length <= 15 ? d : "";
}
export function waLink(phone: string, text = ""): string {
  const n = waNumber(phone);
  return n && `https://wa.me/${n}${text ? "?text=" + encodeURIComponent(text) : ""}`;
}
/** +91 91214 23338 for Indian mobiles; anything else as typed. */
export function showPhone(v: string): string {
  const n = waNumber(v);
  return /^91\d{10}$/.test(n) ? `+91 ${n.slice(2, 7)} ${n.slice(7)}` : v;
}
export const telLink = (v: string) => "tel:" + (waNumber(v) ? "+" + waNumber(v) : v.replace(/[^\d+]/g, ""));
export const HELLO = "Hello BLP, I have a question.";
export interface MessageParts { ref: string; request: string; name: string; phone: string; email: string; type: string; location: string; details: [string, string][]; budget: string; area: string; start: string; meeting: string; description: string; file: boolean }
export function enquiryMessage(m: MessageParts): string {
  const rows: [string, string][] = [["Name", m.name], ["Phone", m.phone], ["Email", m.email], ["Service", m.type], ["Location", m.location], ...m.details,
    ["Budget", m.budget], ["Area", m.area], ["Start", m.start], ["Meeting", m.meeting.replace("T", " ")], ["Message", m.description.slice(0, 600)], ["File", m.file ? "Uploaded on the website" : ""]];
  return [`Hello BLP, ${m.request === "Requirements" ? "these are my requirements" : `I would like a ${m.request === "Quotation" ? "quotation" : "consultation"}`}.`, "", ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), ...(m.ref ? [`Reference: ${m.ref}`] : [])].join("\n");
}
/** Accepts a full link or a handle, and returns a safe link or nothing. */
export function socialLink(site: "instagram" | "facebook", v: string): string {
  const s = v.trim(), host = `${site}.com`;
  if (/^@?[\w.-]+$/.test(s) && !s.includes(host)) return `https://www.${host}/${s.replace(/^@/, "")}`;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : "https://" + s);
    return (u.hostname === host || u.hostname.endsWith("." + host)) && u.pathname.length > 1 ? `https://${u.hostname}${u.pathname}${u.search}` : "";
  } catch { return ""; }
}
