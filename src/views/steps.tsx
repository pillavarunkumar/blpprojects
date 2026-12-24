"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ChevronRight, HardHat, Ruler, SwatchBook } from "lucide-react";
import { STEPS } from "@/models/content";

const ICONS = [Ruler, SwatchBook, HardHat], EVERY = 0.9;

/** Three equal cards. A gold line runs along the top of each in turn, lighting its icon. Plays once, when it comes into view. */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null), still = useReducedMotion();
  const on = useInView(ref, { once: true, amount: 0.4 }) ? "on" : "off";
  const at = (delay: number, duration: number) => (still ? { duration: 0 } : { delay, duration, ease: "easeOut" as const });
  const pop = (delay: number) => (still ? { duration: 0 } : { delay, type: "spring" as const, bounce: 0.4, duration: 0.6 });
  return (
    <ol ref={ref} className="grid gap-5 md:grid-cols-3">
      {STEPS.map((s, i) => {
        const Icon = ICONS[i], start = i * EVERY;
        return (
          <li key={s.title} className="group relative">
            <div className="relative h-full overflow-hidden rounded-2xl bg-card p-6 lg:p-8">
              <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left bg-honey" initial="off" animate={on} variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }} transition={at(start, EVERY)} />
              <span aria-hidden="true" className="relative grid size-14 place-items-center overflow-hidden rounded-full bg-secondary">
                <motion.span className="absolute inset-0 rounded-full bg-primary" initial="off" animate={on} variants={{ off: { scale: 0 }, on: { scale: 1 } }} transition={pop(start + 0.15)} />
                <motion.span className="relative" initial="off" animate={on} variants={{ off: { color: "var(--primary)" }, on: { color: "var(--primary-foreground)" } }} transition={at(start + 0.2, 0.3)}><Icon className="size-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" /></motion.span>
              </span>
              <motion.div className="mt-6 lg:mt-10" initial="off" animate={on} variants={{ off: { opacity: 0, y: 12 }, on: { opacity: 1, y: 0 } }} transition={at(start + 0.2, 0.5)}>
                <h3 className="title-2">{i + 1}. {s.title}</h3><p className="mt-2 text-muted-foreground">{s.text}</p>
              </motion.div>
            </div>
            {i < STEPS.length - 1 && <motion.span aria-hidden="true" className="absolute -bottom-2.5 left-1/2 z-10 grid size-10 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border-4 border-muted bg-honey text-heading md:top-1/2 md:-right-2.5 md:bottom-auto md:left-auto md:translate-x-1/2 md:-translate-y-1/2"
              initial="off" animate={on} variants={{ off: { scale: 0 }, on: { scale: 1 } }} transition={pop(start + EVERY - 0.1)}><ChevronRight className="size-4 rotate-90 md:rotate-0" /></motion.span>}
          </li>
        );
      })}
    </ol>
  );
}
