"use client";
import { useId } from "react";
import { motion } from "motion/react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** One choice from a few. Real radio buttons, with a pill that slides to the chosen one. */
export function Segmented({ legend, name, options, value, onChange, hideLegend, notes, strong }: { legend: string; name: string; options: readonly string[]; value: string; onChange?: (v: string) => void; hideLegend?: boolean; notes?: Record<string, string>; strong?: boolean }) {
  const id = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? "sr-only" : "mb-2 font-medium"}>{legend}</legend>
      <div className={`rounded-2xl bg-secondary p-1 ${notes ? "grid grid-cols-2 sm:flex" : "flex"}`}>
        {options.map((o) => (
          <label key={o} className="relative min-w-0 flex-1 cursor-pointer rounded-xl px-2 py-2.5 text-center has-focus-visible:ring-3 has-focus-visible:ring-ring">
            <input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange?.(o)} className="absolute inset-0 cursor-pointer appearance-none opacity-0" />
            {o === value && <motion.span layoutId={id} className={`absolute inset-0 rounded-xl shadow-sm ${strong ? "bg-primary" : "bg-card"}`} transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}
            <span className={`pointer-events-none relative block text-[0.95rem] sm:text-base ${strong && o === value ? "font-semibold text-primary-foreground" : ""}`}>{o}</span>
            {notes?.[o] && <span className={`pointer-events-none relative block text-sm font-medium ${strong && o === value ? "text-primary-foreground" : "text-heading"}`}>{notes[o]}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
export function Choice({ label, name, options, value, defaultValue, onChange }: { label: string; name: string; options: readonly string[]; value?: string; defaultValue?: string; onChange?: (v: string) => void }) {
  const id = useId();
  return (
    <div className="grid min-w-0 grid-cols-1 content-start gap-2"><Label htmlFor={id} className="text-base leading-[1.6]">{label}</Label>
      <Select name={name} value={value} defaultValue={defaultValue} onValueChange={(v) => v && onChange?.(v as string)}>
        <SelectTrigger id={id} className="h-auto min-h-12 w-full whitespace-normal data-[size=default]:h-auto *:data-[slot=select-value]:line-clamp-none *:data-[slot=select-value]:text-left"><SelectValue /></SelectTrigger>
        <SelectContent alignItemWithTrigger={false} className="max-h-[min(22rem,var(--available-height))]">{options.map((o) => <SelectItem key={o} value={o} className="py-2 pl-3 text-base">{o}</SelectItem>)}</SelectContent>
      </Select></div>
  );
}
