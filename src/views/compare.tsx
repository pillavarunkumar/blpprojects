"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useInView, useReducedMotion } from "motion/react";
import { MoveHorizontal } from "lucide-react";

type Shot = { src: string; alt: string };
const SIZES = "(min-width: 1152px) 72rem, 100vw", TAG = "pointer-events-none absolute bottom-4 rounded-full bg-background/95 px-4 py-1.5 lg:bottom-6";
/** Two photos of one room in the same frame. Drag, or use the arrow keys, to wipe between them. */
export function Compare({ before, after }: { before: Shot; after: Shot }) {
  const box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), touched = useRef(false);
  const seen = useInView(box, { once: true, amount: 0.5 }), still = useReducedMotion();
  const cut = (v: number) => box.current?.style.setProperty("--cut", `${v}%`);
  // The finished room opens by itself once, unless someone is already dragging.
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(92, 34, { duration: 1.8, delay: 0.3, ease: [0.6, 0, 0.15, 1], onUpdate: (v) => { if (touched.current) return run.stop(); cut(v); if (input.current) input.current.value = String(v); } });
    return () => run.stop();
  }, [seen, still]);
  return (
    <div ref={box} className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-secondary has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring md:aspect-[16/9] lg:rounded-[2.25rem]" style={{ "--cut": "34%" } as React.CSSProperties}>
      <Image src={after.src} alt={after.alt} fill sizes={SIZES} className="object-cover" />
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--cut))_0_0)]"><Image src={before.src} alt={before.alt} fill sizes={SIZES} className="object-cover" /></div>
      <span className={`${TAG} left-4 lg:left-6`}>Before</span><span className={`${TAG} right-4 lg:right-6`}>After</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--cut)] w-1 -translate-x-1/2 bg-background"><span className="absolute top-1/2 left-1/2 grid size-13 -translate-1/2 place-items-center rounded-full bg-primary text-primary-foreground ring-4 ring-background transition-transform duration-300 group-hover:scale-110"><MoveHorizontal className="size-5" /></span></span>
      <input ref={input} type="range" min={0} max={100} step="any" defaultValue={34} aria-label="Compare before and after" onPointerDown={() => { touched.current = true; }} onInput={(e) => { touched.current = true; cut(Number(e.currentTarget.value)); }} className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}
