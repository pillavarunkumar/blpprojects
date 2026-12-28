import { pageMeta, trailData } from "@/presenters/seo";
import { JsonLd } from "@/views/json-ld";
import { listProjects } from "@/models/server/projects";
import { presentProject } from "@/presenters/project";
import { Invite, PageHead } from "@/views/bits";
import { ProjectGrid } from "@/views/project-grid";
export const metadata = pageMeta({ title: "Construction and Interior Projects", description: "See homes, buildings and interiors by BLP Luxury Projects, with photos from our own sites in Visakhapatnam and Anakapalli.", path: "/projects", photo: "/photos/blp-scaffold-4k.jpg" });
export default async function Page() {
  return <><JsonLd data={trailData(["Projects", "/projects"])} /><PageHead title="Projects" photo="blp-scaffold"><p>Homes and workplaces we have worked on.</p></PageHead><section className="wrap pb-20"><ProjectGrid projects={(await listProjects()).map(presentProject)} /></section><Invite title="Planning something similar?" /></>;
}
