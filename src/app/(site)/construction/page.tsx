import { pageMeta } from "@/presenters/seo";
import Image from "next/image";
import { STAGES } from "@/models/content";
import { Arrive, Title } from "@/views/arrive";
import { WorkPage } from "@/views/work-page";
export const metadata = pageMeta({ title: "Building Construction in Visakhapatnam", description: "Building construction, plans, site management and turnkey projects by BLP Luxury Projects in Visakhapatnam, Anakapalli and Vijayanagaram.", path: "/construction", photo: "/photos/blp-anakapalli-4k.jpg" });
/** On larger screens each photo stands taller than the last, like a building going up. */
const TALL = ["lg:h-60", "lg:h-76", "lg:h-92", "lg:h-108"];
export default async function Page({ searchParams }: PageProps<"/construction">) {
  return (
    <WorkPage mode="construction" service={(await searchParams).service}>
      <section className="section bg-muted"><div className="wrap">
        <Title text="From the ground up" tint={2} /><p className="mt-2 text-muted-foreground lg:text-lg">Photos from our own sites.</p>
        <Arrive className="mt-7 lg:-mt-12"><ol className="grid grid-cols-2 items-end gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-5">{STAGES.map((s, i) => (
          <li key={s.title} className="focus-word" style={{ "--i": i * 3 } as React.CSSProperties}>
            <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary lg:aspect-auto ${TALL[i]}`}><Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1024px) 40rem, 60vw" className="object-cover" /></div>
            <p className="title-3 mt-3 flex items-center gap-2.5"><span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground">{i + 1}</span>{s.title}</p>
          </li>))}</ol></Arrive>
      </div></section>
    </WorkPage>
  );
}
