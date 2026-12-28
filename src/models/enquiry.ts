// What an enquiry is and when it is valid. No database or browser code here.
import { areasFor } from "./content.ts";
export const STATUSES = ["New", "Contacted", "Meeting booked", "Quoted", "Won", "Closed"] as const;
export type Status = (typeof STATUSES)[number];
export const FIELDS = ["name", "phone", "email", "request", "location", "type", "budget", "area", "start", "meeting", "description", "requirements"] as const;
export type EnquiryInput = Record<(typeof FIELDS)[number], string>;
export type EnquiryErrors = Partial<Record<keyof EnquiryInput | "property" | "file" | "form", string>>;
export interface Enquiry {
  id: number; ref: string; created: string; status: Status; notes: string;
  name: string; phone: string; email: string; request: string; location: string; type: string;
  budget: number | null; area: number | null; start: string; meeting: string; description: string;
  /** What the client asked for, as JSON. */
  estimate: string | null; file: string | null; filename: string | null;
}

export const wholeNumber = (v: string): number | null => {
  const n = Math.round(Number(v));
  return v.trim() && Number.isFinite(n) && n >= 0 && n < 1e12 ? n : null;
};

export function readEnquiry(get: (key: string) => unknown): EnquiryInput {
  const max: Record<string, number> = { description: 3000, requirements: 600 };
  return Object.fromEntries(FIELDS.map((k) => { const v = get(k); return [k, typeof v === "string" ? v.trim().slice(0, max[k] ?? 200) : ""]; })) as EnquiryInput;
}

/** The two details we always need. */
export function validateContact(v: Pick<EnquiryInput, "name" | "phone">): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (v.name.length < 2) e.name = "Enter your full name.";
  if (!/^\+?[\d\s()-]+$/.test(v.phone) || !/^\d{10,15}$/.test(v.phone.replace(/\D/g, ""))) e.phone = "Enter a phone number with at least 10 digits.";
  return e;
}
export function validateEnquiry(v: EnquiryInput, now = Date.now()): EnquiryErrors {
  const e = validateContact(v);
  if (v.email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v.email)) e.email = "Enter an email address like name@example.com.";
  if (v.location && !areasFor(v.type).includes(v.location)) e.location = "We do not offer this service there yet.";
  if (v.budget && wholeNumber(v.budget) === null) e.budget = "Enter the budget as a number.";
  if (v.area && wholeNumber(v.area) === null) e.area = "Enter the area as a number.";
  if (v.start && !/^\d{4}-\d\d-\d\d$/.test(v.start)) e.start = "Choose a date.";
  // Meeting times are Indian time.
  if (v.meeting && !(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v.meeting) && Date.parse(v.meeting + ":00+05:30") > now)) e.meeting = "Choose a time in the future.";
  return e;
}

/** One spreadsheet cell. A leading apostrophe stops text being run as a formula. */
export function csvCell(v: unknown): string {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}
