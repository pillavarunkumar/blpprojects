import { SERVICE_GROUPS } from "@/models/content";
import type { Mode } from "@/models/requirements";
import { listProjects } from "@/models/server/projects";
import { presentProject } from "@/presenters/project";
import { serviceData, trailData } from "@/presenters/seo";
import { Title } from "./arrive";
import { ButtonLink, Invite, PageHead } from "./bits";
import { ContactLink } from "./contact-link";
import { JsonLd } from "./json-ld";
import { ProjectCard } from "./project-card";
import { ServiceCard } from "./service-card";

const TOP = {
  construction: { title: "We build your space", line: "From the first plan to the finished building.", photo: "blp-scaffold", work: "Buildings by BLP", end: "Planning to build?", next: ["/interiors", "See interiors"], last: "/photos/blp-living-4k.jpg" },
  interiors: { title: "We design your rooms", line: "Kitchens, ceilings, wardrobes and more, made for you.", photo: "blp-arch", work: "Interiors by BLP", end: "Planning your interiors?", next: ["/construction", "See construction"], last: "/photos/blp-anakapalli-4k.jpg" },
} satisfies Record<Mode, { title: string; line: string; photo: string; work: string; end: string; next: [string, string]; last: string }>;

/** The page for one type of work. Its own story goes in the middle, as children. */
export async function WorkPage({ mode, service, children }: { mode: Mode; service?: string | string[]; children: React.ReactNode }) {
  const t = TOP[mode], g = SERVICE_GROUPS.find((x) => x.id === mode)!;
  const projects = (await listProjects()).filter((p) => p.discipline.toLowerCase() === mode).map(presentProject);
  return (
    <>
      <JsonLd data={trailData([g.title, `/${mode}`])} /><JsonLd data={serviceData(mode)} />
      <PageHead title={t.title} photo={t.photo}>
        <p>{t.line}</p><p className="mt-1 text-base text-muted-foreground">{g.areas.join(", ")}</p>
        <div className="mt-6 flex flex-wrap gap-3"><ContactLink button="default" choice={{ mode }}>Contact us</ContactLink>{projects.length > 0 && <ButtonLink href="#work" look="outline">See our work</ButtonLink>}</div>
      </PageHead>
      <section className="wrap pb-16 lg:pb-24"><Title text={`${mode === "construction" ? "Construction" : "Interior"} services`} tint={1} className="mb-6 lg:mb-8" />
        <div className="grid gap-5 md:grid-cols-2 lg:gap-7">{g.fields.map((f) => <ServiceCard key={f.title} f={f} chosen={typeof service === "string" ? service : undefined} />)}</div>
      </section>
      {children}
      {projects.length > 0 && <section id="work" className="wrap section scroll-mt-16"><Title text={t.work} tint={1} className="mb-6 lg:mb-8" />
        <div className="grid gap-5 md:grid-cols-2 lg:gap-7">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>}
      <Invite title={t.end} choice={{ mode }} more={t.next} photo={t.last} />
    </>
  );
}
