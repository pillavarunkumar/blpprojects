import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/models/server/auth";
import { allProjects, projectById } from "@/models/server/projects";
import { DeleteButton, ProjectForm } from "@/views/admin";
import { AdminHead } from "@/views/admin-head";
import { removeProject } from "../../../actions";
export default async function Page({ params }: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const { id } = await params, p = id === "new" ? null : await projectById(Number(id));
  if (id !== "new" && !p) notFound();
  return <><Link href="/admin/projects" className="textlink mb-5 inline-block">All projects</Link><AdminHead title={p?.name ?? "Add project"} query={{}} /><ProjectForm p={p ?? { id: null, name: "", city: "", sector: "Residential", discipline: "Interiors", summary: "", finishes: "", photo: "", sample: 0, published: 1, sort: (await allProjects()).length }} />{p && <div className="mt-10"><DeleteButton what="project" detail="This removes it for good. To hide it instead, untick “Show on the website”." action={removeProject.bind(null, p.id)} /></div>}</>;
}
