"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
/** Counts up once, when it is first seen. The final figure is in the page from the start. */
export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true }), still = useReducedMotion();
  useEffect(() => {
    if (!seen || still) return;
    const c = animate(0, to, { duration: 1.1, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return () => c.stop();
  }, [seen, still, to]);
  return <span ref={ref} className="tabular-nums">{to}</span>;
}
