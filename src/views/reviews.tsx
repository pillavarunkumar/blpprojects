"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { Title } from "./arrive";
import type { Review } from "@/models/review";

const Stars = ({ n }: { n: number }) => n > 0 && (
  <p role="img" aria-label={`${n} out of 5 stars`} className="flex gap-1">{[1, 2, 3, 4, 5].map((i) => <Star key={i} aria-hidden="true" className={`size-5 ${i <= n ? "fill-honey text-honey" : "text-input"}`} />)}</p>
);
const letter = (name: string) => name.replace(/^Dr\.? /, "")[0].toUpperCase();
/** A long review takes the room of two, so it does not make every other card tall. */
const LONG = "w-[86%] md:w-full lg:w-[calc((200%-1.25rem)/3)]";
const WIDTH: Record<number, string> = { 1: "w-full", 2: "w-[86%] md:w-[calc((100%-1.25rem)/2)]" };

const SPEED = 32; // pixels a second

/** Clients' own words, one card each. The row drifts slowly to the right, and waits while someone reads or swipes. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const row = useRef<HTMLUListElement>(null);
  // Enough cards to go round: they are drawn twice, so the row never runs out.
  const n = reviews.length, loop = n > 3, still = useReducedMotion();
  const waitUntil = useRef(0), over = useRef(false);
  const drifting = loop && !still;
  useEffect(() => {
    const el = row.current;
    if (loop && el) el.scrollLeft = (el.children[n] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  }, [loop, n]);
  useEffect(() => {
    const el = row.current;
    if (!drifting || !el) return;
    let frame = 0, last = 0, at = el.scrollLeft;
    const step = (now: number) => {
      const passed = Math.min(now - last, 60);
      last = now;
      if (over.current || now < waitUntil.current || el.matches(":focus-visible")) at = el.scrollLeft;
      else {
        at -= (SPEED * passed) / 1000;
        if (at <= 0) at += (el.children[n] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
        el.scrollLeft = at;
      }
      frame = requestAnimationFrame(step);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) { last = performance.now(); at = el.scrollLeft; frame = requestAnimationFrame(step); }
    });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [drifting, n]);
  return (
    <>
      <Title text="What our clients say" tint={2} className="mb-6 lg:mb-8" />
      <ul ref={row} tabIndex={0} aria-label="Client reviews" onPointerEnter={(e) => { over.current = e.pointerType === "mouse"; }} onPointerLeave={() => { over.current = false; }}
        onTouchStart={() => { waitUntil.current = Infinity; }} onTouchEnd={() => { waitUntil.current = performance.now() + 2500; }} onTouchCancel={() => { waitUntil.current = performance.now() + 2500; }}
        className={`-mx-5 flex ${loop ? "" : "snap-x snap-mandatory"} scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 md:[mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] md:mx-0 md:scroll-px-0 md:gap-5 md:rounded-2xl md:px-0`}>
        {(loop ? [...reviews, ...reviews] : reviews).map((r, i) => (
          <li key={`${r.id}-${i}`} aria-hidden={i >= n || undefined} className={`flex shrink-0 snap-start ${WIDTH[reviews.length] ?? (r.text.length > 180 ? LONG : "w-[86%] md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]")}`}>
            <figure className="flex w-full flex-col rounded-2xl border border-transparent bg-card p-6 transition-colors duration-500 hover:border-honey md:p-8 lg:rounded-3xl">
              <span aria-hidden="true" className="h-9 overflow-hidden font-heading text-[5.5rem] leading-[0.8] text-honey">“</span>
              <blockquote className={`mt-4 mb-7 max-w-[60ch] text-lg leading-[1.65] text-pretty whitespace-pre-line [overflow-wrap:anywhere] ${r.text.length > 180 ? "max-md:text-[0.95rem] max-md:leading-normal" : ""}`}>{r.text}</blockquote>
              <div className="mt-auto"><Stars n={r.stars} />
                <figcaption className="mt-5 flex min-h-24 items-start gap-4 border-t pt-5">{r.photo ? <Image src={r.photo} alt="" width={56} height={56} quality={90} className="size-14 shrink-0 rounded-full object-cover" />
                  : <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-primary font-heading text-xl text-primary-foreground">{letter(r.name)}</span>}
                  <span className="min-w-0 [overflow-wrap:anywhere]"><span className="block font-medium text-heading">{r.name}</span>{r.place && <span className="block text-muted-foreground">{r.place}</span>}</span></figcaption></div>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
