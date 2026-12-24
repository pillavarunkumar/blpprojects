import path from "node:path";
import { loadFile, MIME } from "@/models/server/files";
export async function GET(_: Request, { params }: RouteContext<"/media/[name]">) {
  const { name } = await params, file = await loadFile("media", name);
  return file ? new Response(new Uint8Array(file), { headers: { "Content-Type": MIME[path.extname(name)], "Cache-Control": "public, max-age=31536000, immutable" } }) : new Response("Not found", { status: 404 });
}
