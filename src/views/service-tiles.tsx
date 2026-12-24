import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_GROUPS } from "@/models/content";
import { Arrive } from "./arrive";

/** Every kind of work as a card. The photo opens out to fill the card under the cursor. */
export function ServiceTiles() {
  return (
    <div className="grid gap-10 lg:gap-12">
      {SERVICE_GROUPS.map((g) => (
        <div key={g.id}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-8"><h3 className="title-3"><Link href={`/services?show=${g.id}`} className="textlink">{g.title}</Link></h3><p className="text-muted-foreground">{g.areas.join(", ")}</p></div>
          <Arrive><ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {g.fields.map((f, i) => (
              <li key={f.title} className="focus-word" style={{ "--i": i * 2 } as React.CSSProperties}>
                <Link href={`/services?show=${g.id}&service=${f.items[0].id}#${f.items[0].id}`} className="tile group relative isolate block h-56 overflow-hidden rounded-2xl bg-card p-4 outline-offset-4 sm:h-72 lg:p-6">
                  <span className="tile-photo absolute inset-0 -z-10"><Image src={f.photo} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105" /><span className="tile-shade absolute inset-0" /></span>
                  <span className="title-3 block text-heading transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">{f.title}</span>
                  <span aria-hidden="true" className="absolute bottom-4 left-4 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-500 group-hover:bg-honey group-hover:text-heading lg:bottom-6 lg:left-6"><ArrowRight className="size-4.5 transition-transform duration-500 group-hover:-rotate-45" /></span>
                </Link>
              </li>
            ))}
          </ul></Arrive>
        </div>
      ))}
    </div>
  );
}
