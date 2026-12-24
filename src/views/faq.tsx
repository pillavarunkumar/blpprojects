"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/models/content";
export function Faq() {
  return (
    <Accordion className="border-y">
      {FAQ.map(([q, a]) => (
        <AccordionItem key={q} value={q}>
          <AccordionTrigger className="items-center rounded-none py-4 font-sans text-base font-medium tracking-normal hover:text-primary hover:no-underline">{q}</AccordionTrigger>
          <AccordionContent className="pb-5 text-base text-muted-foreground">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
