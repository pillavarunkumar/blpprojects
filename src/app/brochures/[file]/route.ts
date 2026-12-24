import { showPhone } from "@/presenters/whatsapp";
import { BROCHURES } from "@/models/content";
import { makePdf } from "@/models/pdf";
import { listProjects } from "@/models/server/projects";
import { getStudio } from "@/models/server/settings";
import { brochureBlocks } from "@/presenters/brochure";
export async function GET(req: Request, { params }: RouteContext<"/brochures/[file]">) {
  const { file } = await params, b = BROCHURES.find((x) => `${x.id}.pdf` === file), blocks = b && brochureBlocks(b.id, await listProjects());
  if (!b || !blocks) return new Response("Not found", { status: 404 });
  const s = await getStudio(), footer = [s.address, ["BLP Luxury Projects", showPhone(s.phone), s.email].filter(Boolean).join(", ")].map((l) => l.slice(0, 95));
  const how = new URL(req.url).searchParams.has("download") ? "attachment" : "inline";
  return new Response(new Uint8Array(makePdf(b.title, b.text, blocks, footer)), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `${how}; filename="blp-${file}"` } });
}
