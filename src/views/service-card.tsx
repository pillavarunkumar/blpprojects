import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Field } from "@/models/content";

const ask = (name: string) => `/contact?type=${encodeURIComponent(name)}`;
/** What a group covers: a line of text, a photo, then each service as a link to ask about it. Photos grow so neighbours end level. */
export function ServiceCard({ f, chosen }: { f: Field; chosen?: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-lg shadow-foreground/5 transition-shadow duration-500 hover:shadow-xl hover:shadow-foreground/10 lg:rounded-3xl">
      <div className="flex items-center justify-between gap-4 pt-5 pl-5 lg:pt-6 lg:pl-7">
        <div className="pb-4"><h3 className="title-2">{f.title}</h3><p className="mt-1.5 text-muted-foreground">{f.line}</p></div>
        <span aria-hidden="true" className="relative mr-4 h-20 w-24 shrink-0 sm:h-24 sm:w-32 lg:mr-6"><Image src={f.art} alt="" fill sizes="8rem" className="object-contain object-right transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-110" /></span>
      </div>
      <div className="relative aspect-[16/9] grow overflow-hidden rounded-tl-[4rem] bg-secondary lg:rounded-tl-[6rem]"><Image src={f.photo} alt={f.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]" /></div>
      <ul className="divide-y px-5 py-2 lg:px-7">{f.items.map((s) => (
        <li key={s.id} id={s.id} className="scroll-mt-[60svh]"><Link href={ask(s.name)} className={`group/row -mx-3 flex items-center justify-between gap-4 rounded-xl px-3 py-3 outline-offset-0 transition-colors hover:text-primary ${s.id === chosen ? "bg-secondary font-medium" : ""}`}>{s.name}
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover/row:bg-primary group-hover/row:text-primary-foreground"><ArrowRight className="size-4 transition-transform duration-300 group-hover/row:-rotate-45" /></span></Link></li>))}</ul>
    </article>
  );
}
