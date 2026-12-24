"use client";
import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Marks what is still below the screen, then lets it come into focus when it is reached. Without scripts everything simply shows. */
function useArrive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.arrive = "wait";
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.arrive = "on"; seen.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
    seen.observe(el);
    return () => { seen.disconnect(); delete el.dataset.arrive; };
  }, []);
  return ref;
}
/** A heading whose words come into focus one by one. The last words can take the brand colour. */
export function Title({ text, tint = 0, className }: { text: string; tint?: number; className?: string }) {
  const ref = useArrive<HTMLHeadingElement>(), words = text.split(" ");
  return <h2 ref={ref} className={cn(!className?.includes("title-1") && "title-2", className)}>{words.map((w, i) => <Fragment key={i}><span className={cn("focus-word", i >= words.length - tint && "text-primary")} style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}</Fragment>)}</h2>;
}
/** Anything else that should come into focus. Set --i on the children marked "focus-word" to space them out. */
export function Arrive({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div ref={useArrive<HTMLDivElement>()} className={className}>{children}</div>;
}
