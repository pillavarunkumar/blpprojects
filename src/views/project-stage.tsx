"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type PanInfo } from "motion/react";
import type { ProjectView } from "@/presenters/project";
import { Sample } from "./bits";

const KINDS = ["All", "Construction", "Interiors"];
/** One project in front, its neighbours behind. Press a neighbour, a dot, or swipe to bring another forward. */
export function ProjectStage({ projects }: { projects: ProjectView[] }) {
  const [kind, setKind] = useState("All"), [at, setAt] = useState(0), [dragged, setDragged] = useState(false);
  const shown = projects.filter((p) => kind === "All" || p.tags.includes(kind)), n = shown.length;
  const go = (i: number) => setAt((i + n) % n);
  const end = (_: unknown, info: PanInfo) => { if (Math.abs(info.offset.x) > 50) go(at + (info.offset.x < 0 ? 1 : -1)); setTimeout(() => setDragged(false), 60); };
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex justify-center gap-1">
        {KINDS.filter((k) => k === "All" || projects.some((p) => p.tags.includes(k))).map((k) => (
          <button key={k} type="button" aria-pressed={k === kind} onClick={() => { setKind(k); setAt(0); }} className={`relative rounded-full px-5 py-2.5 outline-offset-2 transition-colors ${k === kind ? "text-primary-foreground" : "hover:text-primary"}`}>
            {k === kind && <motion.span layoutId="stage-kind" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}<span className="relative">{k}</span>
          </button>
        ))}
      </div>
      <motion.ul onPanStart={() => setDragged(true)} onPanEnd={end} className="stage relative mx-auto max-w-[84rem] touch-pan-y select-none">
        {shown.map((p, i) => {
          // The shorter way round, so neighbours sit on both sides.
          const d = ((i - at + n + Math.floor((n - 1) / 2)) % n) - Math.floor((n - 1) / 2), far = Math.abs(d), front = d === 0;
          return (
            <motion.li key={p.slug} aria-hidden={!front} className="absolute top-0 left-1/2 h-full w-[var(--sw)]" initial={false} style={{ zIndex: 10 - far, x: "-50%" }}
              animate={{ left: `calc(50% + ${Math.sign(d) * (far === 0 ? 0 : 0.44 + far * 0.2)} * var(--sw))`, scale: [1, 0.8, 0.64][far] ?? 0.5, opacity: far > 2 ? 0 : 1 }} transition={{ type: "spring", bounce: 0.08, duration: 0.8 }}>
              <Link href={p.href} tabIndex={front ? 0 : -1} draggable={false} onClick={(e) => { if (dragged || !front) e.preventDefault(); if (!dragged && !front) go(i); }} className="group relative block size-full overflow-hidden rounded-2xl bg-secondary shadow-xl shadow-foreground/15 outline-offset-4 lg:rounded-3xl">
                <Image src={p.photo} alt="" fill draggable={false} sizes="(min-width: 1024px) 42rem, 82vw" className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]" />
                <span className={`absolute inset-0 bg-background transition-opacity duration-500 ${front ? "opacity-0" : far === 1 ? "opacity-35" : "opacity-65"}`} />
                <span className={`absolute bottom-3 left-3 flex items-end justify-between gap-3 rounded-xl bg-background/95 px-4 py-3 transition-all duration-500 lg:bottom-5 lg:left-5 lg:px-5 ${front ? "" : "translate-y-3 opacity-0"}`}><span><span className="title-3 block text-heading">{p.name}</span><span className="block text-muted-foreground max-sm:sr-only">{p.line}</span></span>{p.sample && <Sample />}</span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
      {n > 1 && <div role="group" aria-label="Choose a project" className="mt-5 flex justify-center">{shown.map((p, i) => <button key={p.slug} type="button" aria-label={p.name} aria-pressed={i === at} onClick={() => go(i)} className="group px-1 py-4"><span className={`block h-1.5 rounded-full transition-all duration-500 ${i === at ? "w-9 bg-honey" : "w-3 bg-input group-hover:bg-primary"}`} /></button>)}</div>}
    </>
  );
}
