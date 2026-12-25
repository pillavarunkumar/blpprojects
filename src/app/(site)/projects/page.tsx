import type { Metadata } from "next";
import { listProjects } from "@/models/server/projects";
import { presentProject } from "@/presenters/project";
import { Invite, PageHead } from "@/views/bits";
import { ProjectGrid } from "@/views/project-grid";
export const metadata: Metadata = { title: "Projects", description: "Homes and workplaces by BLP Luxury Projects.", alternates: { canonical: "/projects" } };
export default async function Page() {
  return <><PageHead title="Projects" photo="blp-scaffold"><p>Homes and workplaces we have worked on.</p></PageHead><section className="wrap pb-20"><ProjectGrid projects={(await listProjects()).map(presentProject)} /></section><Invite title="Planning something similar?" /></>;
}
