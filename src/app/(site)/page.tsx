import { listProjects } from "@/models/server/projects";
import { listReviews } from "@/models/server/reviews";
import { getStudio } from "@/models/server/settings";
import { presentProject } from "@/presenters/project";
import { Title } from "@/views/arrive";
import { ButtonLink, Photo } from "@/views/bits";
import { Faq } from "@/views/faq";
import { Reach } from "@/views/footer";
import { Hero } from "@/views/hero";
import { Journey } from "@/views/journey";
import { PhotoArch } from "@/views/photo-arch";
import { ProjectStage } from "@/views/project-stage";
import { QuickStart } from "@/views/quick-start";
import { Reviews } from "@/views/reviews";
import { Rooms } from "@/views/rooms";
import { ServiceTiles } from "@/views/service-tiles";

/** One living room, from a BLP post in April 2025. */
const CHANGE = [
  ["Before", "/photos/blp-living-before-4k.jpg", "Bare hall with unfinished walls and a balcony opening"],
  ["After", "/photos/blp-living-4k.jpg", "The same hall with a sofa, wood shelves and a lit ceiling"],
];
export default async function Home() {
  const [found, reviews, studio] = await Promise.all([listProjects(), listReviews(), getStudio()]), projects = found.map(presentProject);
  return (
    <>
      <Hero projects={[...projects].reverse()} />
      <PhotoArch />
      <section className="section mt-14 bg-muted lg:mt-20"><div className="wrap"><Title text="Everything your space needs" tint={3} className="mb-8 lg:mb-10" /><ServiceTiles /></div></section>
      <section className="wrap section"><Title text="Three steps to your new space" tint={3} className="mb-10 text-center lg:mb-14" /><Journey /></section>
      {projects.length > 0 && <section className="section overflow-x-clip pt-0"><div className="wrap"><Title text="Our work, up close" tint={2} className="mb-6 text-center" /></div><ProjectStage projects={projects} />
        <p className="mt-3 text-center"><ButtonLink href="/projects" look="outline">All projects</ButtonLink></p></section>}
      <section className="wrap section pt-0"><Title text="Step into a room" tint={2} className="mb-6 lg:mb-8" /><Rooms /></section>
      <section className="wrap section pt-0"><Title text="Before and after" tint={2} className="mb-6 lg:mb-8" />
        <div className="grid gap-5 sm:grid-cols-2">{CHANGE.map(([label, src, alt]) => <figure key={label} className="relative"><Photo src={src} alt={alt} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" /><figcaption className="absolute bottom-4 left-4 rounded-full bg-background px-4 py-1.5">{label}</figcaption></figure>)}</div>
      </section>
      {reviews.length > 0 && <section className="section bg-muted"><div className="wrap"><Reviews reviews={reviews} /></div></section>}
      <section className={`wrap section grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20 ${reviews.length ? "" : "pt-0"}`}><Title text="Good to know" tint={2} /><Faq /></section>
      <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5"><div className="sunbeam rounded-[1.75rem] bg-secondary py-12 lg:rounded-[2.25rem] lg:py-20"><div className="mx-auto grid w-full max-w-[76.5rem] items-center gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div><Title text="Tell us about your space" tint={2} className="title-1 max-w-[12ch]" /><p className="mt-4 mb-7 text-lg">Share a few details and we will contact you.</p><Reach s={studio} /></div>
        <QuickStart />
      </div></div></section>
    </>
  );
}
