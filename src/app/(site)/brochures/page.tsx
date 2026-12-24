import type { Metadata } from "next";
import Image from "next/image";
import { BROCHURES } from "@/models/content";
import { PageHead } from "@/views/bits";
export const metadata: Metadata = { title: "Brochures", description: "Download BLP Luxury Projects brochures.", alternates: { canonical: "/brochures" } };
export default function Page() {
  return (
    <><PageHead title="Brochures" />
      <ul className="wrap grid gap-x-6 gap-y-10 pb-20 min-[480px]:grid-cols-2 lg:grid-cols-4">{BROCHURES.map((b) => (
        <li key={b.id} className="group">
          <a href={`/brochures/${b.id}.pdf`} target="_blank" rel="noopener" className="block outline-offset-4">
            <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-secondary"><Image src={b.photo} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></span>
            <h2 className="title-3 mt-4">{b.title}</h2></a>
          <p className="mt-0.5 text-muted-foreground">{b.text}</p>
          <p className="mt-2"><a className="textlink" href={`/brochures/${b.id}.pdf?download=1`}>Download PDF<span className="sr-only">, {b.title}</span></a></p>
        </li>))}</ul></>
  );
}
