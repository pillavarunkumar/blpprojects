"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { STEPS } from "@/models/content";
import { Arrive } from "./arrive";

/** The three steps, side to side. A gold line joins them as the page moves. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 62%", "end 62%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const clipPath = useTransform(p, (v) => `inset(-1rem -1rem ${(1 - Math.min(Math.max(v, 0), 1)) * 100}% -1rem)`);
  const top = useTransform(p, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`), left = useTransform(p, [0, 0.5, 1], ["22%", "78%", "22%"]);
  return (
    <div className="relative mx-auto max-w-4xl">
      {/* From the middle of the first photo to the middle of the last. */}
      <div ref={ref} aria-hidden="true" className="absolute inset-x-0 top-[16.67%] bottom-[16.67%] max-md:hidden">
        <motion.svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible motion-reduce:[clip-path:none!important]" style={{ clipPath }}><path d="M22 0 78 50 22 100" fill="none" stroke="var(--honey)" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></motion.svg>
        <motion.span className="absolute motion-reduce:hidden -mt-2 -ml-2 size-4 rounded-full border-4 border-background bg-honey shadow-[0_0_0_2px_var(--honey)]" style={{ top, left }} />
      </div>
      <ol className="relative grid gap-8 md:gap-14">
        {STEPS.map((s, i) => (
          <li key={s.title}><Arrive className="grid items-center gap-5 max-md:grid-cols-[2fr_3fr] md:grid-cols-[44%_44%] md:justify-between">
            <div className={`focus-word relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary shadow-lg shadow-foreground/10 ${i % 2 ? "md:order-2" : ""}`}><Image src={s.photo} alt={s.alt} fill sizes="(min-width: 768px) 25rem, 40vw" className="object-cover" /></div>
            <div className={`focus-word ${i % 2 ? "md:text-right" : ""}`} style={{ "--i": 3 } as React.CSSProperties}>
              <span aria-hidden="true" className="inline-grid size-10 place-items-center rounded-full bg-primary font-medium text-primary-foreground">{i + 1}</span>
              <h3 className="title-2 mt-3">{s.title}</h3><p className="mt-1.5 text-muted-foreground md:text-lg">{s.text}</p>
            </div>
          </Arrive></li>
        ))}
      </ol>
    </div>
  );
}
