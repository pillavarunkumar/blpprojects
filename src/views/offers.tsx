"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import type { Offer } from "@/models/content";
import { cn } from "@/lib/utils";

const EVERY = 5; // seconds

/** Offer posters, shown whole, one at a time. Each next one comes in from the right. Swipe to change it; it waits while someone points at it. */
export function Offers({ offers, sizes, className }: { offers: Offer[]; sizes: string; className?: string }) {
  const still = useReducedMotion(), n = offers.length;
  const [{ at, was, way }, setView] = useState({ at: 0, was: -1, way: 1 });
  const [over, setOver] = useState(false);
  const show = (i: number, way: 1 | -1) => setView((v) => { const to = (i + n) % n; return to === v.at ? v : { at: to, was: v.at, way }; });
  const running = !over && !still && n > 1;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setView((v) => ({ at: (v.at + 1) % n, was: v.at, way: 1 })), EVERY * 1000);
    return () => clearTimeout(t);
  }, [running, at, n]);
  const swiped = (_: unknown, { offset }: PanInfo) => { if (Math.abs(offset.x) > 50) show(at + (offset.x < 0 ? 1 : -1), offset.x < 0 ? 1 : -1); };
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Offers" className={cn("overflow-hidden bg-card", className)}
      onPointerEnter={(e) => setOver(e.pointerType === "mouse")} onPointerLeave={() => setOver(false)}>
      <motion.ul onPanEnd={swiped} className="relative aspect-[1213/1298] touch-pan-y overflow-hidden select-none">
        {offers.map((o, i) => (
          <motion.li key={o.photo} aria-hidden={i !== at} className="absolute inset-0" initial={false}
            animate={{ x: i === at ? [`${way * 100}%`, "0%"] : i === was ? `${way * -100}%` : "100%" }} transition={{ duration: still || (i !== at && i !== was) ? 0 : 0.8, ease: [0.7, 0, 0.2, 1] }}>
            <Image src={o.photo} alt={o.alt} fill sizes={sizes} quality={90} loading="eager" draggable={false} className="object-contain" />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
