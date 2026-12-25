import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_GROUPS } from "@/models/content";
import { Arrive } from "./arrive";

/** Every kind of work as a card with its own 3D picture. The card fills with colour under the cursor. */
export function ServiceTiles() {
  return (
    <div className="grid gap-10 lg:gap-12">
      {SERVICE_GROUPS.map((g) => (
        <div key={g.id}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-8"><h3 className="title-3"><Link href={`/services?show=${g.id}`} className="textlink">{g.title}</Link></h3><p className="text-muted-foreground">{g.areas.join(", ")}</p></div>
          <Arrive><ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {g.fields.map((f, i) => (
              <li key={f.title} className="focus-word" style={{ "--i": i * 2 } as React.CSSProperties}>
                <Link href={`/services?show=${g.id}&service=${f.items[0].id}#${f.items[0].id}`} className="tile group relative isolate block h-66 overflow-hidden rounded-2xl bg-card p-4 outline-offset-4 sm:h-84 lg:h-88 lg:p-6">
                  <span aria-hidden="true" className="tile-fill absolute inset-0 -z-20" /><span aria-hidden="true" className="tile-disc absolute -z-10" />
                  <span className="tile-art absolute -z-10"><Image src={f.art} alt="" fill sizes="(min-width: 1024px) 17rem, 48vw" className="object-contain object-bottom-right" /></span>
                  <span className="title-3 block text-heading transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{f.title}</span>
                  <span className="mt-1 block text-muted-foreground transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{f.line}</span>
                  <span aria-hidden="true" className="mt-3 grid size-9 max-sm:hidden place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-500 group-hover:bg-honey group-hover:text-heading group-focus-visible:bg-honey group-focus-visible:text-heading"><ArrowRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" /></span>
                </Link>
              </li>
            ))}
          </ul></Arrive>
        </div>
      ))}
    </div>
  );
}
