"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import type { ProjectView } from "@/presenters/project";
import { ProjectCard } from "./project-card";

const FILTERS = ["All", "Residential", "Commercial", "Interiors", "Construction"];
export function ProjectGrid({ projects }: { projects: ProjectView[] }) {
  const [f, setF] = useState("All");
  const shown = projects.filter((p) => f === "All" || p.tags.includes(f));
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button key={x} type="button" aria-pressed={x === f} onClick={() => setF(x)} className={`relative rounded-full px-5 py-2.5 outline-offset-2 transition-colors ${x === f ? "text-primary-foreground" : "hover:text-primary"}`}>
            {x === f && <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}<span className="relative">{x}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} projects shown</p>
      <motion.div layout className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}><ProjectCard p={p} /></motion.div>)}
        </AnimatePresence>
      </motion.div>
      {!shown.length && <p className="py-10 text-lg">No projects here yet. Choose another filter, or <Link href="/contact" className="textlink">tell us about yours</Link>.</p>}
    </>
  );
}
