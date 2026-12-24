import Link from "next/link";
import { listProjects } from "@/models/server/projects";
import { getStudio } from "@/models/server/settings";
import { presentProject } from "@/presenters/project";
import { Invite, Photo } from "@/views/bits";
import { Faq } from "@/views/faq";
import { Hero } from "@/views/hero";
import { ProjectCard } from "@/views/project-card";
import { QuickStart } from "@/views/quick-start";
import { Rooms } from "@/views/rooms";
import { ServicePanels } from "@/views/services-panels";
import { Steps } from "@/views/steps";

/** One living room, from a BLP post in April 2025. */
const CHANGE = [
  ["Before", "/photos/blp-living-before-4k.jpg", "Bare hall with unfinished walls and a balcony opening"],
  ["After", "/photos/blp-living-4k.jpg", "The same hall with a sofa, wood shelves and a lit ceiling"],
];
export default async function Home() {
  const [found, studio] = await Promise.all([listProjects(), getStudio()]), projects = found.map(presentProject);
  // Shows projects the opening slideshow has not just shown, once there are enough.
  const [a, b, c] = projects.length > 4 ? projects.slice(2) : projects;
  return (
    <>
      <Hero projects={[...projects].reverse()} />
      <section className="wrap section pb-0"><h2 className="title-2 mb-6 lg:mb-8">What we do</h2><ServicePanels /></section>
      <section className="wrap section"><h2 className="title-2 mb-6 lg:mb-8">Step into a room</h2><Rooms /></section>
      {a && <section className="wrap section pt-0">
        <div className="mb-6 flex items-baseline justify-between gap-4 lg:mb-8"><h2 className="title-2">Selected work</h2><Link href="/projects" className="textlink">All projects</Link></div>
        {/* The large photo takes the height of the two beside it, so both columns end on the same line. */}
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr]">
          <ProjectCard p={a} className="lg:flex lg:flex-col" shape="aspect-[4/3] sm:aspect-video lg:aspect-auto lg:min-h-96 lg:flex-1" sizes="(min-width: 1024px) 60vw, 100vw" />
          <div className="grid content-start gap-8 sm:grid-cols-2 lg:grid-cols-1">{[b, c].filter(Boolean).map((p) => <ProjectCard key={p.slug} p={p} shape="aspect-[4/3] lg:aspect-[2/1]" />)}</div>
        </div>
      </section>}
      <section className="section bg-muted"><div className="wrap"><h2 className="title-2 mb-6 lg:mb-8">One team, start to finish</h2><Steps /></div></section>
      <section className="section bg-accent"><div className="wrap"><QuickStart /></div></section>
      <section className="wrap section"><h2 className="title-2 mb-6 lg:mb-8">Before and after</h2>
        <div className="grid gap-5 sm:grid-cols-2">{CHANGE.map(([label, src, alt]) => <figure key={label} className="relative"><Photo src={src} alt={alt} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-background px-4 py-1.5">{label}</figcaption></figure>)}</div>
        {studio.review && <blockquote className="mt-5 rounded-2xl bg-muted p-6 md:p-10"><p className="title-2 max-w-[40ch] font-heading leading-[1.25] text-balance text-heading">“{studio.review}”</p>{studio.reviewBy && <footer className="mt-4 text-muted-foreground">{studio.reviewBy}</footer>}</blockquote>}
      </section>
      <section className="wrap section grid gap-8 pt-0 lg:grid-cols-[5fr_7fr] lg:gap-20"><h2 className="title-2">Good to know</h2><Faq /></section>
      <Invite title="Tell us about your space" photo="/photos/blp-ceiling-4k.jpg" />
    </>
  );
}
