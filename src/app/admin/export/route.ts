import { csvCell, type Enquiry } from "@/models/enquiry";
import { isAdmin } from "@/models/server/auth";
import { listEnquiries } from "@/models/server/enquiries";
const COLS: (keyof Enquiry)[] = ["ref", "created", "status", "name", "phone", "email", "request", "location", "type", "budget", "area", "start", "meeting", "description", "notes"];
export async function GET() {
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const csv = "\ufeff" + [COLS.join(","), ...(await listEnquiries()).map((r) => COLS.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "no-store", "Content-Disposition": 'attachment; filename="blp-enquiries.csv"' } });
}
