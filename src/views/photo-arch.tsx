"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ABOUT, ARCH } from "@/models/content";
import { Arrive, Title } from "./arrive";
import { ButtonLink } from "./bits";

const MIDDLE = (ARCH.length - 1) / 2;
/** Photos of our work along an arch. It turns as the page moves, with the words held still beneath it. */
export function PhotoArch() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const turn = useSpring(useTransform(scrollYProgress, [0, 0.45, 1], [52, 0, -4]), { stiffness: 70, damping: 22 });
  return (
    <section ref={ref} className="overflow-clip pt-14 lg:pt-20">
      <div className="arch relative mx-auto max-w-[84rem]">
        <motion.div className="absolute inset-0 motion-reduce:transform-none!" style={{ rotate: turn, transformOrigin: "50% var(--r)" }}>
          <span aria-hidden="true" className="arch-ticks" />
          {ARCH.map((src, i) => (
            <span key={src} className="absolute top-0 left-1/2 -ml-[calc(var(--w)/2)] block h-[var(--h)] w-[var(--w)] overflow-hidden rounded-xl border-[3px] border-card bg-secondary shadow-md lg:rounded-2xl" style={{ transform: `rotate(calc(${i - MIDDLE} * var(--step)))`, transformOrigin: "50% var(--r)" }}>
              <Image src={src} alt="" fill sizes="10rem" className="object-cover" />
            </span>
          ))}
        </motion.div>
        <div className="wrap relative flex flex-col items-center pt-[calc(var(--h)+3.5rem)] text-center lg:pt-[calc(var(--h)+5rem)]">
          <Title text={"We\u00a0listen. We\u00a0design. We\u00a0build."} tint={1} className="title-1 max-w-[20ch]" />
          <Arrive className="flex flex-col items-center"><p className="focus-word mt-4 max-w-[38ch] text-lg text-muted-foreground" style={{ "--i": 5 } as React.CSSProperties}>{ABOUT.intro}</p>
            <span className="focus-word mt-7" style={{ "--i": 7 } as React.CSSProperties}><ButtonLink href="/about">About us</ButtonLink></span></Arrive>
          <Arrive className="relative mt-10 w-screen shrink-0 bg-background pt-6 lg:mt-12"><div className="wrap"><ul className="grid grid-cols-2 gap-x-5 gap-y-7 max-lg:[&>:last-child]:col-span-2 lg:grid-cols-5">{ABOUT.values.map(([v, line], i) => <li key={v} className="focus-word" style={{ "--i": i * 2 } as React.CSSProperties}><span className="title-3 block text-heading">{v}</span><span className="mt-1 block text-muted-foreground">{line}</span></li>)}</ul></div></Arrive>
        </div>
      </div>
    </section>
  );
}
