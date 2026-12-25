import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_GROUPS, SERVICE_LINKS } from "@/models/content";
import { Title } from "@/views/arrive";
import { Invite, PageHead } from "@/views/bits";
import { ServiceCard } from "@/views/service-card";
import { cn } from "@/lib/utils";
export const metadata: Metadata = { title: "Services", description: "Architectural planning, building construction, interior design, modular kitchens, renovation and turnkey projects by BLP Luxury Projects.", alternates: { canonical: "/services" } };
export default async function Page({ searchParams }: PageProps<"/services">) {
  const { show, service } = await searchParams, one = SERVICE_GROUPS.find((g) => g.id === show);
  return (
    <><PageHead title="Our Services" photo="blp-slab" position="50% 12%"><p>From the first plan to the finished room.</p></PageHead>
      <nav aria-label="Choose services" className="wrap mb-10 flex flex-wrap gap-2">{[{ href: "/services", label: "All" }, ...SERVICE_LINKS].map((l) => {
        const on = l.href === (one ? `/services?show=${one.id}` : "/services");
        return <Link key={l.href} href={l.href} scroll={false} aria-current={on ? "true" : undefined} className={cn("rounded-full px-5 py-2.5 outline-offset-2 transition-colors", on ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>{l.label}</Link>;
      })}</nav>
      <div className="wrap grid gap-16 pb-20">{(one ? [one] : SERVICE_GROUPS).map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 lg:mb-8"><Title text={g.title} /><p className="text-muted-foreground">{g.areas.join(", ")}</p></div>
          <div className="grid gap-5 md:grid-cols-2 lg:gap-7">{g.fields.map((f) => <ServiceCard key={f.title} f={f} chosen={typeof service === "string" ? service : undefined} />)}</div>
        </section>))}</div>
      <Invite title="Not sure? Ask us" photo="/photos/vizag-coast-4k.jpg" /></>
  );
}
