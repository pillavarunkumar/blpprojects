import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/models/server/auth";
import { allProjects } from "@/models/server/projects";
import { AdminHead } from "@/views/admin-head";
import { ButtonLink } from "@/views/bits";
export default async function Page({ searchParams }: PageProps<"/admin/projects">) {
  await requireAdmin();
  return <><AdminHead title="Projects" query={await searchParams}><ButtonLink href="/admin/projects/new" size="default">Add project</ButtonLink></AdminHead><ul className="divide-y border-y">{(await allProjects()).map((p) => <li key={p.id} className="flex items-center gap-5 py-4"><Image src={p.photo} alt="" width={110} height={76} className="aspect-[3/2] w-24 rounded-lg object-cover" /><div className="flex-1"><Link href={`/admin/projects/${p.id}`} className="textlink text-lg">{p.name}</Link><p className="text-muted-foreground">{p.sector} {p.discipline.toLowerCase()}{p.city && ` in ${p.city}`}</p></div><span>{p.published ? "On the website" : "Hidden"}</span></li>)}</ul></>;
}
