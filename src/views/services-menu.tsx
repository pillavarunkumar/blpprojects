"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { SERVICE_MENU } from "@/models/content";
import { cn } from "@/lib/utils";

/** "Services" opens the page with everything. The arrow beside it, or hovering, lists each service. */
export function ServicesMenu({ on }: { on: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null), hover = useRef(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div ref={box} className="relative flex items-center"
      onPointerEnter={(e) => { if (e.pointerType !== "mouse") return; clearTimeout(timer.current); hover.current = true; setOpen(true); }}
      onPointerLeave={(e) => { if (e.pointerType !== "mouse") return; hover.current = false; timer.current = setTimeout(() => setOpen(false), 220); }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { setOpen(false); box.current?.querySelector("button")?.focus(); } }}>
      <Link href="/services" onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className="py-2 hover:text-primary">Services</Link>
      <button type="button" aria-label="Choose a service" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((o) => hover.current || !o)} className="-mr-2 grid size-8 place-items-center rounded-full hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      {on && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-honey" />}
      <AnimatePresence>{open && (
        <motion.div id="services-menu" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-4">
          <div className="grid max-h-[calc(100svh-6rem)] w-max grid-cols-[auto_auto] divide-x overflow-y-auto rounded-xl border border-honey/60 bg-popover py-4 shadow-sm">{SERVICE_MENU.map((g) => (
            <div key={g.title} className="px-3">
              <Link href={g.href} onClick={() => setOpen(false)} className="title-3 mb-1 block rounded-lg px-4 py-2 hover:bg-muted">{g.title}</Link>
              <ul>{g.items.map((s) => <li key={s.href}><Link href={s.href} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-1.5 whitespace-nowrap hover:bg-muted">{s.label}</Link></li>)}</ul>
            </div>))}</div>
        </motion.div>
      )}</AnimatePresence>
    </div>
  );
}
