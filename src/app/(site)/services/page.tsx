import { pageMeta, trailData } from "@/presenters/seo";
import { JsonLd } from "@/views/json-ld";
import { redirect } from "next/navigation";
import { SERVICE_GROUPS } from "@/models/content";
import { Title } from "@/views/arrive";
import { ButtonLink, Invite, PageHead } from "@/views/bits";
import { ServiceCard } from "@/views/service-card";
export const metadata = pageMeta({ title: "Construction and Interior Services", description: "Architectural planning, building construction, interior design, modular kitchens, renovation and turnkey projects by BLP Luxury Projects in Visakhapatnam.", path: "/services", photo: "/photos/blp-slab-4k.jpg" });
/** Everything we do. Each type of work also has its own page, and older links to one type go there. */
export default async function Page({ searchParams }: PageProps<"/services">) {
  const { show } = await searchParams, one = SERVICE_GROUPS.find((g) => g.id === show);
  if (one) redirect(`/${one.id}`);
  return (
    <><JsonLd data={trailData(["Services", "/services"])} /><PageHead title="Our Services" photo="blp-slab" position="50% 12%"><p>From the first plan to the finished room.</p></PageHead>
      <div className="wrap grid gap-16 pb-20">{SERVICE_GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 lg:mb-8"><div><Title text={g.title} /><p className="mt-1 text-muted-foreground">{g.areas.join(", ")}</p></div><ButtonLink href={`/${g.id}`} look="outline">See {g.title.toLowerCase()}</ButtonLink></div>
          <div className="grid gap-5 md:grid-cols-2 lg:gap-7">{g.fields.map((f) => <ServiceCard key={f.title} f={f} />)}</div>
        </section>))}</div>
      <Invite title="Not sure? Ask us" photo="/photos/vizag-coast-4k.jpg" /></>
  );
}
