import type { Metadata } from "next";
import { Clock3, Gem, HardHat, Headset, PencilRuler } from "lucide-react";
import { ABOUT } from "@/models/content";
import { getStudio } from "@/models/server/settings";
import { ButtonLink, Invite, Photo, Rise } from "@/views/bits";
import { Count } from "@/views/count";
import { ServicePanels } from "@/views/services-panels";
export const metadata: Metadata = { title: "About", description: "BLP Luxury Projects has worked in construction for over 30 years. We build homes and interiors in and around Visakhapatnam.", alternates: { canonical: "/about" } };
const ICONS = [HardHat, Gem, Clock3, PencilRuler, Headset];
export default async function Page() {
  const s = await getStudio();
  // Homes, workplaces and names come from Studio details in admin. Nothing shows until they are filled in.
  const figures = ([["Homes", s.homes], ["Workplaces", s.workplaces]] as const).filter(([, n]) => n > 0);
  const team = [[s.designLead, "Design"], [s.buildLead, "Construction"]].filter(([n]) => n);
  return (
    <>
      <section className="wrap grid gap-8 pt-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:pt-12">
        <div className="flex flex-col justify-center">
          <Rise text={s.years ? `${s.years}+ years in construction` : "About BLP"} />
          <p className="mt-4 max-w-[36ch] text-lg text-muted-foreground">{ABOUT.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
        <Photo src="/photos/blp-anakapalli-4k.jpg" alt="BLP building in Anakapalli with long balconies" sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] lg:rounded-br-[4rem]" preload />
      </section>
      <section className="wrap section"><h2 className="title-2 mb-6 lg:mb-8">Our promise</h2>
        <ul className="grid border-y max-md:divide-y md:grid-cols-3 md:divide-x">{ABOUT.promise.map(([title, text]) => <li key={title} className="py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"><h3 className="title-2">{title}</h3><p className="mt-2 text-muted-foreground">{text}</p></li>)}</ul>
      </section>
      <section className="section bg-muted"><div className="wrap"><h2 className="title-2 mb-6 lg:mb-8">What you get</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{ABOUT.values.map((v, i) => { const Icon = ICONS[i]; return <li key={v} className="flex items-center gap-4 rounded-2xl bg-card p-5 max-lg:last:odd:sm:col-span-2 lg:flex-col lg:items-start lg:gap-8 lg:p-6"><span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Icon className="size-5" /></span><span className="title-3">{v}</span></li>; })}</ul>
      </div></section>
      <section className="wrap section"><h2 className="title-2 mb-6 lg:mb-8">Now building</h2>
        <ul className="grid gap-5 md:grid-cols-2">{ABOUT.sites.map((x) => <li key={x.name} className="overflow-hidden rounded-2xl bg-accent"><Photo src={x.photo} alt={x.alt} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] rounded-none" /><div className="p-6 lg:p-8"><h3 className="title-2">{x.name}</h3><p className="mt-2">{x.text}</p><p className="mt-1 text-muted-foreground">{x.place}</p></div></li>)}</ul>
      </section>
      <section className="wrap section pt-0"><h2 className="title-2 mb-6 lg:mb-8">Where we work</h2><ServicePanels photos={{ Construction: "/photos/vizag-coast-4k.jpg", Interiors: "/photos/blp-arch-cabinet-4k.jpg" }} /></section>
      {(team.length > 0 || figures.length > 0) && <section className="wrap section pt-0"><h2 className="title-2 mb-6 lg:mb-8">Our team</h2>
        <dl className="grid gap-5 sm:grid-cols-2">
          {team.map(([n, r]) => <div key={r} className="flex flex-col-reverse justify-end rounded-2xl border p-6"><dt className="text-muted-foreground">{r}</dt><dd className="title-3">{n}</dd></div>)}
          {figures.map(([k, n]) => <div key={k} className="flex flex-col-reverse justify-end rounded-2xl border p-6"><dt className="text-muted-foreground">{k}</dt><dd className="price"><Count to={n} /></dd></div>)}
        </dl></section>}
      <section className="section bg-muted"><div className="wrap grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <blockquote><p className="title-2 max-w-[30ch] font-heading leading-[1.25] text-heading">“{ABOUT.thanks}”</p><footer className="mt-4 text-muted-foreground">The BLP Luxury Projects team</footer></blockquote>
        <div className="lg:border-l lg:pl-12"><h2 className="title-3">Giving back</h2><p className="mt-2 text-muted-foreground">{ABOUT.giving}</p></div>
      </div></section>
      <div className="pt-16 lg:pt-24"><Invite title="Let’s plan your project" photo="/photos/plan-4k.jpg" /></div>
    </>
  );
}
