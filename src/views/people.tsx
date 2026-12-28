import Image from "next/image";
import { ABOUT } from "@/models/content";
import { Arrive, Title } from "./arrive";
import { Count } from "./count";

/** The logo and our years on one side, the people on the other. */
export function People({ years }: { years: number }) {
  return (
    <section className="wrap section"><Title text="The people behind BLP" tint={2} className="mb-6 lg:mb-8" />
      <Arrive className="grid overflow-hidden rounded-[1.75rem] bg-card shadow-lg shadow-foreground/5 lg:grid-cols-[5fr_7fr] lg:rounded-[2.25rem]">
        <div className="flex flex-col items-center justify-center gap-8 bg-accent px-6 py-10 text-center lg:gap-10 lg:py-14">
          <Image src="/brand/logo.png" alt="BLP Luxury Projects" width={210} height={112} />
          {years > 0 && <p className="font-heading text-heading"><span className="block text-[clamp(6rem,11vw,9rem)] leading-[0.85]"><Count to={years} /></span>
            <span aria-hidden="true" className="mx-auto mt-5 mb-4 block h-1 w-16 rounded-full bg-honey" /><span className="title-2 block">Years of Excellence</span></p>}
        </div>
        <ul className="grid divide-y px-5 md:px-8 lg:px-12">{ABOUT.people.map((p, i) => (
          <li key={p.name} className="focus-word flex items-center gap-5 py-8 md:gap-8 lg:py-10" style={{ "--i": i * 3 } as React.CSSProperties}>
            <span className="relative grid h-28 w-22 shrink-0 place-items-center overflow-hidden rounded-t-full bg-primary pt-3 font-heading text-3xl text-primary-foreground ring-1 ring-honey ring-offset-4 ring-offset-card md:h-44 md:w-34 md:text-4xl">{p.photo ? <Image src={p.photo} alt={p.name} fill sizes="18rem" className="object-cover object-top" /> : <span aria-hidden="true">{p.initials}</span>}</span>
            <div className="min-w-0"><h3 className="title-2">{p.name}</h3><p className="mt-1.5 font-medium text-primary">{p.role}</p><p className="mt-2 max-w-[34ch] text-muted-foreground">{p.text}</p></div>
          </li>))}</ul>
      </Arrive>
    </section>
  );
}
