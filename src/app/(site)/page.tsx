import { listProjects } from "@/models/server/projects";
import { listReviews } from "@/models/server/reviews";
import { getStudio } from "@/models/server/settings";
import { presentProject } from "@/presenters/project";
import { Title } from "@/views/arrive";
import { ButtonLink } from "@/views/bits";
import { Compare } from "@/views/compare";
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
const BEFORE = { src: "/photos/blp-living-before-4k.jpg", alt: "Bare hall with unfinished walls and a balcony opening" }, AFTER = { src: "/photos/blp-living-4k.jpg", alt: "The same hall with a sofa, wood shelves and a lit ceiling" };
/** A section's title, with one plain sentence beside it. */
const Head = ({ text, tint, children }: { text: string; tint: number; children: React.ReactNode }) => <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-9"><Title text={text} tint={tint} /><p className="text-muted-foreground lg:text-lg">{children}</p></div>;
export default async function Home() {
  const [found, reviews, studio] = await Promise.all([listProjects(), listReviews(), getStudio()]), projects = found.map(presentProject);
  return (
    <>
      <Hero projects={[...projects].reverse()} />
      <PhotoArch />
      <section className="section mt-14 bg-muted lg:mt-20"><div className="wrap"><Head text="Everything your space needs" tint={3}>One team for design, building and finishing.</Head><ServiceTiles /></div></section>
      <section className="wrap section"><Title text="Five steps to your new space" tint={3} className="mb-10 text-center lg:mb-14" /><Journey /></section>
      {projects.length > 0 && <section className="section overflow-x-clip pt-0"><div className="wrap"><Title text="Our work, up close" tint={2} className="text-center" /><p className="mt-3 mb-6 text-center text-muted-foreground lg:text-lg">Homes and workplaces we have worked on.</p></div><ProjectStage projects={projects} />
        <p className="mt-3 text-center"><ButtonLink href="/projects" look="outline">All projects</ButtonLink></p></section>}
      <section className="wrap section pt-0"><Head text="Step into a room" tint={2}>Choose a room to open it.</Head><Rooms /></section>
      <section className="wrap section pt-0"><Head text="Before and after" tint={2}>One living room. Drag to compare.</Head><Compare before={BEFORE} after={AFTER} />
      </section>
      {reviews.length > 0 && <section className="section bg-muted"><div className="wrap"><Reviews reviews={reviews} /></div></section>}
      <section className={`wrap section grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20 ${reviews.length ? "" : "pt-0"}`}><div><Title text="Good to know" tint={2} /><p className="mt-3 text-muted-foreground lg:text-lg">Something else on your mind?</p><ButtonLink href="/contact" look="outline" className="mt-5">Ask us</ButtonLink></div><Faq /></section>
      <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5"><div className="sunbeam rounded-[1.75rem] bg-secondary py-12 lg:rounded-[2.25rem] lg:py-20"><div className="mx-auto grid w-full max-w-[76.5rem] items-center gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div><Title text="Tell us about your space" tint={2} className="title-1 max-w-[12ch]" /><p className="mt-4 mb-7 text-lg">Share a few details and we will contact you.</p><Reach s={studio} /></div>
        <QuickStart />
      </div></div></section>
    </>
  );
}
