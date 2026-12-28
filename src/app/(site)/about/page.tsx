import { pageMeta, trailData } from "@/presenters/seo";
import { JsonLd } from "@/views/json-ld";
import Image from "next/image";
import { Clock3, Gem, HardHat, Headset, PencilRuler } from "lucide-react";
import { ABOUT } from "@/models/content";
import { getStudio } from "@/models/server/settings";
import { Arrive, Title } from "@/views/arrive";
import { ButtonLink, Invite, Photo, Rise } from "@/views/bits";
import { Count } from "@/views/count";
import { Sketch } from "@/views/sketch";
import { People } from "@/views/people";
import { ServicePanels } from "@/views/services-panels";
export const metadata = pageMeta({ title: "About Us, 30 Years of Excellence", description: "Meet the people behind BLP Luxury Projects. We have 30 years of experience and build homes and interiors in and around Visakhapatnam.", path: "/about", photo: "/photos/blp-anakapalli-4k.jpg" });
/** The step drawing that goes with each promise. */
const DRAWN = ["Talk to us", "Design", "Build"];
const ICONS = [HardHat, Gem, Clock3, PencilRuler, Headset];
export default async function Page() {
  const s = await getStudio();
  // Homes, workplaces and names come from Studio details in admin. Nothing shows until they are filled in.
  const figures = ([["Homes", s.homes], ["Workplaces", s.workplaces]] as const).filter(([, n]) => n > 0);
  const team = [[s.designLead, "Design"], [s.buildLead, "Construction"]].filter(([n]) => n);
  return (
    <><JsonLd data={trailData(["About", "/about"])} />
      <section className="mx-auto max-w-[96rem] px-3 pt-3 md:px-5 md:pt-4"><div className="hero-open relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-accent lg:min-h-[min(36rem,calc(100svh-6.5rem))] lg:rounded-[2.25rem]">
        <div className="hero-photo absolute -z-10 overflow-hidden"><Image src="/photos/blp-anakapalli-4k.jpg" alt="BLP building in Anakapalli with long balconies" fill sizes="(min-width: 1024px) 70vw, 100vw" preload className="closer object-cover" /></div>
        <span aria-hidden="true" className="hero-light absolute inset-0 -z-10" />
        <div className="mx-auto flex w-full max-w-[75.5rem] grow flex-col justify-center px-5 pt-76 pb-8 md:px-7 lg:py-10">
          <Rise text="About BLP" className="max-w-[10ch]" />
          <p className="focus-now mt-4 max-w-[30ch] text-lg">{ABOUT.intro}</p>
          <div className="focus-now mt-7 flex flex-wrap gap-3"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
      </div></section>
      <People years={s.years} />
      <section className="wrap section pt-0"><Title text="Our promise" tint={1} className="mb-6 lg:mb-8" />
        <Arrive><ul className="grid gap-4 md:grid-cols-3 lg:gap-5">{ABOUT.promise.map(([title, text], i) => <li key={title} className="focus-word flex items-center gap-4 rounded-2xl bg-card p-4 shadow-lg shadow-foreground/5 md:block md:p-6 lg:rounded-3xl lg:p-8" style={{ "--i": i * 3 } as React.CSSProperties}><Sketch of={DRAWN[i]} className="w-28 shrink-0 md:w-full" /><div className="md:mt-3 md:text-center"><h3 className="title-2">{title}</h3><p className="mt-1.5 text-muted-foreground">{text}</p></div></li>)}</ul></Arrive>
      </section>
      <section className="section bg-muted"><div className="wrap"><Title text="What you get" tint={2} className="mb-6 lg:mb-8" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{ABOUT.values.map(([v, line], i) => { const Icon = ICONS[i]; return <li key={v} className="flex items-center gap-4 rounded-2xl bg-card p-5 max-lg:last:odd:sm:col-span-2 lg:flex-col lg:items-start lg:gap-7 lg:p-6"><span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Icon className="size-5" /></span><span><span className="title-3 block text-heading">{v}</span><span className="mt-1 block text-muted-foreground">{line}</span></span></li>; })}</ul>
      </div></section>
      <section className="wrap section"><Title text="Now building" tint={1} className="mb-6 lg:mb-8" />
        <ul className="grid gap-5 md:grid-cols-2">{ABOUT.sites.map((x) => <li key={x.name} className="overflow-hidden rounded-2xl bg-card shadow-lg shadow-foreground/5 lg:rounded-3xl"><Photo src={x.photo} alt={x.alt} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] rounded-none" /><div className="p-6 lg:p-8"><h3 className="title-2">{x.name}</h3><p className="mt-2">{x.text}</p><p className="mt-1 text-muted-foreground">{x.place}</p></div></li>)}</ul>
      </section>
      <section className="wrap section pt-0"><Title text="Where we work" tint={2} className="mb-6 lg:mb-8" /><ServicePanels photos={{ Construction: "/photos/vizag-coast-4k.jpg", Interiors: "/photos/blp-arch-cabinet-4k.jpg" }} /></section>
      {(team.length > 0 || figures.length > 0) && <section className="wrap section pt-0"><Title text="Our team" tint={1} className="mb-6 lg:mb-8" />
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
