"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SERVICE_MENU } from "@/models/content";
import { ButtonLink } from "./bits";
import { ServicesMenu } from "./services-menu";

export const NAV = [["/", "Home"], ["/construction", "Construction"], ["/interiors", "Interiors"], ["/projects", "Projects"], ["/services", "Services"], ["/about", "About"], ["/brochures", "Brochures"]] as const;

const isOn = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false), [list, setList] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-honey/60 bg-background/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" aria-label="BLP Luxury Projects, home"><Image src="/brand/logo.png" alt="" width={90} height={48} preload /></Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {NAV.map(([href, label]) => {
            const on = isOn(path, href);
            if (href === "/services") return <ServicesMenu key={href} on={on} />;
            return <Link key={href} href={href} aria-current={on ? "page" : undefined} className="relative py-2 hover:text-primary">{label}{on && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-honey" />}</Link>;
          })}
          <ButtonLink href="/contact" size="default">Contact us</ButtonLink>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="outline" className="lg:hidden" />}>Menu</SheetTrigger>
          <SheetContent className="bg-background p-7 data-[side=right]:w-full">
            <SheetTitle className="text-xl">Menu</SheetTitle>
            <nav aria-label="Main" className="-mx-2 mt-6 grid min-h-0 content-start overflow-y-auto px-2">
              {[...NAV, ["/contact", "Contact us"] as const].map(([href, label], i) => (
                <motion.div key={href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.05 }}>
                  <div className="flex items-center border-b">
                    <Link href={href} onClick={() => setOpen(false)} aria-current={isOn(path, href) ? "page" : undefined} className="block grow py-3.5 font-heading text-2xl aria-[current]:text-primary">{label}</Link>
                    {href === "/services" && <button type="button" aria-label="Choose a service" aria-expanded={list} aria-controls="services-list" onClick={() => setList((l) => !l)} className="-mr-2 grid size-11 place-items-center rounded-full"><ChevronDown aria-hidden="true" className={`size-5 transition-transform duration-300 ${list ? "rotate-180" : ""}`} /></button>}
                  </div>
                  {href === "/services" && <div id="services-list" hidden={!list} className="border-b py-2 pl-4">{SERVICE_MENU.map((g) => <div key={g.title} className="pb-3"><Link href={g.href} onClick={() => setOpen(false)} className="title-3 block py-2.5">{g.title}</Link>{g.items.map((s) => <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="block py-2.5 pl-4">{s.label}</Link>)}</div>)}</div>}
                </motion.div>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
