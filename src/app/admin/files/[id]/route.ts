import { isAdmin } from "@/models/server/auth";
import { enquiryById } from "@/models/server/enquiries";
import { loadFile } from "@/models/server/files";
export async function GET(_: Request, { params }: RouteContext<"/admin/files/[id]">) {
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const r = await enquiryById(Number((await params).id)), file = r?.file ? await loadFile("uploads", r.file) : null;
  return file ? new Response(new Uint8Array(file), { headers: { "Content-Type": "application/octet-stream", "Cache-Control": "no-store", "Content-Disposition": `attachment; filename="${r!.filename}"` } }) : new Response("Not found", { status: 404 });
}
