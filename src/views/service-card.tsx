import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Field } from "@/models/content";

const ask = (name: string) => `/contact?type=${encodeURIComponent(name)}`;
const label = "absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-xl bg-background px-5 py-3 text-heading";
const zoom = "object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]";
const SIZES = "(min-width: 768px) 50vw, 100vw";

/** One photo for a group of services. A group of one is a single large link. Photos grow so that neighbours end level. */
export function ServiceCard({ f, chosen }: { f: Field; chosen?: string }) {
  const frame = "relative aspect-[16/10] grow overflow-hidden rounded-2xl bg-secondary";
  if (f.items.length === 1) return (
    <article id={f.items[0].id} className="flex scroll-mt-28 flex-col">
      <Link href={ask(f.items[0].name)} className={`group block outline-offset-4 ${frame} ${f.items[0].id === chosen ? "ring-2 ring-honey ring-offset-4 ring-offset-background" : ""}`}>
        <Image src={f.photo} alt="" fill sizes={SIZES} className={zoom} />
        <h3 className={`title-3 flex items-center gap-3 ${label}`}>{f.items[0].name}<ChevronRight aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" /></h3>
      </Link>
    </article>
  );
  return (
    <article className="flex flex-col">
      <div className={`group ${frame}`}><Image src={f.photo} alt={f.alt} fill sizes={SIZES} className={zoom} /><h3 className={`title-3 ${label}`}>{f.title}</h3></div>
      <ul className="mt-2 divide-y">{f.items.map((s) => (
        <li key={s.id} id={s.id} className="scroll-mt-[60svh]"><Link href={ask(s.name)} className={`group/row -mx-3 flex items-center justify-between gap-4 rounded-lg px-3 py-3.5 transition-colors hover:text-primary ${s.id === chosen ? "bg-secondary" : ""}`}>{s.name}<ChevronRight aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform group-hover/row:translate-x-1" /></Link></li>))}</ul>
    </article>
  );
}
