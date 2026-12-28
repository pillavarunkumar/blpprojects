import { pageMeta, trailData } from "@/presenters/seo";
import { JsonLd } from "@/views/json-ld";
import Image from "next/image";
import { Download } from "lucide-react";
import { BROCHURES } from "@/models/content";
import { PageHead } from "@/views/bits";
export const metadata = pageMeta({ title: "Construction and Interior Brochures", description: "Read or download BLP Luxury Projects brochures on construction, home interiors, workplaces, materials and finishes.", path: "/brochures", photo: "/photos/blp-arch-cabinet-4k.jpg" });
export default function Page() {
  return (
    <><JsonLd data={trailData(["Brochures", "/brochures"])} /><PageHead title="Brochures" photo="blp-arch-cabinet"><p>Read online, or download to keep.</p></PageHead>
      <ul className="wrap grid gap-4 pb-20 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-5">{BROCHURES.map((b, i) => (
        <li key={b.id} className={`group flex flex-col overflow-hidden rounded-2xl bg-card shadow-lg shadow-foreground/5 transition-shadow duration-500 hover:shadow-xl hover:shadow-foreground/10 lg:rounded-3xl ${i ? "" : "min-[480px]:col-span-2"}`}>
          <a href={`/brochures/${b.id}.pdf`} target="_blank" rel="noopener" className="block grow -outline-offset-4">
            <span className={`relative block overflow-hidden bg-secondary ${i ? "aspect-[4/3]" : "aspect-[4/3] min-[480px]:aspect-[8/3]"}`}><Image src={b.photo} alt="" fill sizes={i ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 50vw, 100vw"} className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105" /></span>
            <span className="block px-5 pt-5"><h2 className="title-3">{b.title}</h2><span className="mt-0.5 block text-muted-foreground">{b.text}</span></span></a>
          <a className="mx-5 mt-3 mb-5 flex items-center justify-between gap-3 border-t pt-4 font-medium transition-colors hover:text-primary" href={`/brochures/${b.id}.pdf?download=1`}>Download PDF<span className="sr-only">, {b.title}</span><span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"><Download className="size-4" /></span></a>
        </li>))}</ul></>
  );
}
