"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TAGLINE, WHERE } from "@/models/content";
import type { ProjectView } from "@/presenters/project";
import { ButtonLink, Rise } from "./bits";

const EASE = [0.7, 0, 0.2, 1] as const;

/** Headline beside a full-height photo. The small photo shows the next project; press it to open it up. */
export function Hero({ projects }: { projects: ProjectView[] }) {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const n = projects.length, now = projects[i], next = projects[(i + 1) % n];
  const running = playing && !still && n > 1;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6500);
    return () => clearTimeout(t);
  }, [running, i, n]);
  return (
    <section className="wrap grid pt-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:pt-10">
      <div className="order-2 flex flex-col justify-center pt-8 lg:order-1 lg:py-8">
        <Rise text={TAGLINE} className="max-w-[16ch] sm:max-lg:max-w-none" />
        <p className="mt-4 max-w-[46ch] text-lg text-muted-foreground lg:mt-5">{WHERE.map((w) => <span key={w} className="block text-balance">{w} </span>)}</p>
        <div className="mt-7 flex flex-wrap gap-3 lg:mt-8"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
      </div>
      {now && (
        <div className="relative order-1 h-[34svh] min-h-60 lg:order-2 lg:h-[min(62svh,30rem)]">
          <div className="hero-open absolute inset-0 overflow-hidden rounded-2xl bg-secondary lg:rounded-bl-[4rem]">
            <AnimatePresence initial={false}>
              <motion.div key={now.slug} className="absolute inset-0" initial={{ clipPath: "inset(100% 0% 0% 0%)", zIndex: 1 }} animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }} exit={{ zIndex: 0, opacity: 0.999 }} transition={{ duration: 1.1, ease: EASE }}>
                <Image src={now.photo} alt={`${now.name}, ${now.line}`} fill sizes="(min-width: 1024px) 60vw, 100vw" preload={i === 0} className="drift object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="absolute top-3 left-3 z-10 sm:top-auto sm:bottom-4 flex items-center gap-1 rounded-full bg-background/95 py-0.5 pr-1 pl-4 lg:bottom-5 lg:left-24">
            <Link href={now.href} className="textlink">{now.name}</Link>
            {!still && n > 1 && <Button variant="ghost" size="icon" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</Button>}
          </div>
          {n > 1 && (
            <button type="button" onClick={() => setI((i + 1) % n)} aria-label={`Show next project, ${next.name}`} className="group absolute right-4 -bottom-8 z-10 w-24 overflow-hidden rounded-2xl border-4 border-background bg-background outline-offset-2 sm:w-28 lg:right-auto lg:bottom-20 lg:-left-14 lg:w-32">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-secondary">
                <AnimatePresence initial={false}>
                  <motion.span key={next.slug} className="absolute inset-0" initial={{ clipPath: "inset(100% 0% 0% 0%)", zIndex: 1 }} animate={{ clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 }} exit={{ zIndex: 0, opacity: 0.999 }} transition={{ duration: 1.1, ease: EASE, delay: 0.12 }}>
                    <Image src={next.photo} alt="" fill sizes="22rem" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="flex items-center justify-center pt-1 text-sm">Next</span>
              {running && <motion.span key={i} aria-hidden="true" className="mx-3 mb-1 block h-0.5 origin-left rounded-full bg-honey" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6.5, ease: "linear" }} />}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
