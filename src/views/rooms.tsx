"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ROOMS } from "@/models/content";
import { cn } from "@/lib/utils";

/** Six rooms side by side. Choosing one opens it and narrows the others. */
export function Rooms({ first = "hall" }: { first?: string }) {
  const [id, setId] = useState(first);
  return (
    <div className="flex h-[36rem] flex-col gap-2 lg:h-[26rem] lg:flex-row lg:gap-3">
      {ROOMS.map((r) => {
        const on = r.id === id;
        return (
          <div key={r.id} className={cn("relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-2xl bg-secondary transition-[flex-grow] duration-700 ease-[cubic-bezier(.6,0,.15,1)] lg:rounded-3xl", on ? "grow-[7]" : "grow")}>
            <Image src={r.photo} alt={on ? r.alt : ""} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <button type="button" aria-expanded={on} aria-controls={`room-${r.id}`} onClick={() => setId(r.id)} className="absolute inset-0 -outline-offset-4 focus-visible:outline-4 focus-visible:outline-background">
              <span className={cn("absolute bottom-1/2 left-3 translate-y-1/2 rounded-full bg-background/95 px-4 py-1.5 transition-opacity duration-300 lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:px-1.5 lg:py-4 lg:[writing-mode:vertical-rl]", on && "opacity-0")}>{r.label}</span>
            </button>
            <div id={`room-${r.id}`} hidden={!on}>
              {on && <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.45, ease: "easeOut" }} className="absolute bottom-3 left-3 rounded-xl bg-background/95 px-5 py-3 right-auto lg:bottom-4 lg:left-4">
                <h3 className="title-3"><Link href={`/interiors?service=${r.serviceId}#${r.serviceId}`} className="textlink">{r.label}</Link></h3>
              </motion.div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
