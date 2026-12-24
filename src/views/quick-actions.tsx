"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ButtonLink } from "./bits";
import { WhatsAppLogo } from "./whatsapp-logo";

/** Phones: a bar with the two main actions once you scroll. Larger screens: a WhatsApp button, when a number is set. */
export function QuickActions({ whatsapp }: { whatsapp: string }) {
  const path = usePathname(), { scrollY } = useScroll();
  const [on, setOn] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setOn(y > 480));
  const busy = path === "/contact";
  return (
    <>
      <AnimatePresence>{on && !busy && (
        <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ duration: 0.3, ease: "easeOut" }} className="no-print fixed inset-x-0 bottom-0 z-30 grid auto-cols-fr grid-flow-col gap-3 border-t border-honey/60 bg-background/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
          <ButtonLink href="/contact">Contact us</ButtonLink>
          {whatsapp && <ButtonLink href={whatsapp} look="outline" target="_blank" rel="noopener"><WhatsAppLogo className="size-5 text-[#25d366]" />WhatsApp</ButtonLink>}
        </motion.div>
      )}</AnimatePresence>
      {whatsapp && <a href={whatsapp} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="no-print fixed right-6 bottom-6 z-30 hidden size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg outline-offset-4 transition-transform hover:scale-105 lg:grid"><WhatsAppLogo className="size-8" /></a>}
    </>
  );
}
