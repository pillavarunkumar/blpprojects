"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_GROUPS, TAGLINE, TRADES } from "@/models/content";
import type { ProjectView } from "@/presenters/project";
import { ButtonLink, Rise } from "./bits";

const EASE = [0.7, 0, 0.2, 1] as const, EVERY = 6.5;

/** One wide frame. Each project photo slowly comes closer, then the next one opens over it. */
export function Hero({ projects }: { projects: ProjectView[] }) {
  const ref = useRef<HTMLElement>(null), still = useReducedMotion();
  const [i, setI] = useState(0), [playing, setPlaying] = useState(true);
  const n = projects.length, now = projects[i], next = projects[(i + 1) % n];
  const running = playing && !still && n > 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), EVERY * 1000);
    return () => clearTimeout(t);
  }, [running, i, n]);
  return (
    <section ref={ref} className="mx-auto max-w-[96rem] px-3 pt-3 md:px-5 md:pt-4">
      <div className="hero-open relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-accent lg:min-h-[min(42rem,calc(100svh-6.5rem))] lg:rounded-[2.25rem]">
        {now && <motion.div className="hero-photo motion-reduce:transform-none! absolute -z-10 overflow-hidden" style={{ y }}>
          <AnimatePresence initial={false}>
            <motion.div key={now.slug} className="absolute inset-0" initial={{ clipPath: "inset(0% 0% 0% 100%)", zIndex: 1 }} animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }} exit={{ zIndex: 0, opacity: 0.999 }} transition={{ duration: 1.2, ease: EASE }}>
              <Image src={now.photo} alt={`${now.name}, ${now.line}`} fill sizes="(min-width: 1024px) 70vw, 100vw" preload={i === 0} className="closer object-cover" />
            </motion.div>
          </AnimatePresence>
        </motion.div>}
        <span aria-hidden="true" className="hero-light absolute inset-0 -z-10" />
        <div className="mx-auto flex w-full max-w-[75.5rem] grow flex-col justify-end px-5 pt-76 pb-8 md:px-7 lg:justify-center lg:pt-10 lg:pb-36">
          <Rise text={TAGLINE} className="max-w-[8.4em] text-[clamp(2.2rem,4.2vw,3.6rem)]" />
          <p className="focus-now mt-4 text-lg lg:mt-5">{TRADES}</p>
          <div className="focus-now mt-6 flex flex-wrap gap-3 lg:mt-8"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
        {/* A corner cut from the frame, for where we work. */}
        <dl className="hero-tab flex flex-col gap-x-10 gap-y-3 bg-background pt-5 max-lg:px-3 lg:absolute lg:bottom-0 lg:left-0 lg:flex-row lg:rounded-tr-[2rem] lg:pt-6 lg:pr-10 lg:pl-7">
          {SERVICE_GROUPS.map((g) => <div key={g.id}><dt className="title-3"><Link href={`/${g.id}`} className="textlink">{g.title}</Link></dt><dd className="text-muted-foreground">{g.areas.join(", ")}</dd></div>)}
        </dl>
        {now && <div className="absolute top-4 right-4 flex items-end gap-3 lg:max-xl:flex-col lg:top-auto lg:right-24 lg:bottom-6">
          <div className="flex items-center gap-1 rounded-full bg-background/95 py-0.5 pr-1 pl-4"><Link href={now.href} className="textlink">{now.name}</Link>
            {n > 1 && <Button className="motion-reduce:hidden" variant="ghost" size="icon" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</Button>}</div>
          {n > 1 && <button type="button" onClick={() => setI((i + 1) % n)} aria-label={`Show next project, ${next.name}`} className="group relative hidden w-28 overflow-hidden rounded-2xl border-4 border-background bg-background outline-offset-2 lg:block">
            <span className="relative block aspect-[5/4] overflow-hidden rounded-xl bg-secondary"><AnimatePresence initial={false}><motion.span key={next.slug} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}><Image src={next.photo} alt="" fill sizes="10rem" className="object-cover transition-transform duration-700 group-hover:scale-105" /></motion.span></AnimatePresence></span>
            <span className="block py-0.5 text-center text-sm">Next</span>
            {running && <motion.span key={i} aria-hidden="true" className="absolute inset-x-3 bottom-0.5 block h-0.5 origin-left rounded-full bg-honey" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: EVERY, ease: "linear" }} />}
          </button>}
        </div>}
      </div>
    </section>
  );
}
