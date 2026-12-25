"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/models/content";
import { Arrive } from "./arrive";
export function Faq() {
  return (
    <Arrive><Accordion className="grid gap-3">
      {FAQ.map(([q, a], i) => (
        <div key={q} className="focus-word" style={{ "--i": i * 2 } as React.CSSProperties}><AccordionItem value={q} className="rounded-2xl border bg-card px-5 transition-[border-color,box-shadow] duration-300 hover:border-honey data-open:border-honey data-open:shadow-lg data-open:shadow-foreground/5 md:px-6">
          <AccordionTrigger className="items-center rounded-none py-5 font-sans text-base font-semibold text-heading lg:text-lg hover:text-primary hover:no-underline">{q}</AccordionTrigger>
          <AccordionContent className="pb-6 text-base text-muted-foreground">{a}</AccordionContent>
        </AccordionItem></div>
      ))}
    </Accordion></Arrive>
  );
}
