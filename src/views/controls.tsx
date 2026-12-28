"use client";
import { useId } from "react";
import { motion } from "motion/react";
import { Check, Minus, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** One choice from a few. Real radio buttons, with a pill that slides to the chosen one. */
export function Segmented({ legend, name, options, value, onChange, hideLegend, strong }: { legend: string; name: string; options: readonly string[]; value: string; onChange?: (v: string) => void; hideLegend?: boolean; strong?: boolean }) {
  const id = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? "sr-only" : "mb-2 font-medium"}>{legend}</legend>
      <div className="flex rounded-2xl bg-secondary p-1">
        {options.map((o) => (
          <label key={o} className="relative min-w-0 flex-1 cursor-pointer rounded-xl px-2 py-2.5 text-center has-focus-visible:ring-3 has-focus-visible:ring-ring">
            <input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange?.(o)} className="absolute inset-0 cursor-pointer appearance-none opacity-0" />
            {o === value && <motion.span layoutId={id} className={`absolute inset-0 rounded-xl shadow-sm ${strong ? "bg-primary" : "bg-card"}`} transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />}
            <span className={`pointer-events-none relative block text-[0.95rem] sm:text-base ${strong && o === value ? "font-semibold text-primary-foreground" : ""}`}>{o}</span>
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
/** The small round tick on a chosen card. */
export const Tick = ({ className = "" }: { className?: string }) => <span aria-hidden="true" className={`grid size-6 shrink-0 scale-75 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition duration-300 group-has-checked:scale-100 group-has-checked:opacity-100 ${className}`}><Check className="size-3.5" strokeWidth={3} /></span>;
export const CARD = "group relative cursor-pointer rounded-2xl border bg-card transition duration-300 hover:border-primary has-checked:border-primary has-checked:bg-secondary has-focus-visible:ring-3 has-focus-visible:ring-ring";
const TAP = "absolute inset-0 size-full cursor-pointer appearance-none rounded-[inherit] opacity-0";

/** Choices you can see all at once and tap: real radio buttons drawn as cards, with a picture when there is one. */
export function Tiles({ legend, name, options, value, onChange, picture, className = "grid-cols-2 sm:grid-cols-4" }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void; picture: (option: string, i: number) => React.ReactNode; className?: string }) {
  return (
    <fieldset className="min-w-0"><legend className="mb-3 font-medium">{legend}</legend>
      <div className={`grid gap-3 ${className}`}>{options.map((o, i) => (
        <label key={o} className={`${CARD} flex flex-col gap-3 p-4`}><input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange(o)} className={TAP} />
          <span className="flex h-7 items-center justify-between text-primary">{picture(o, i)}<Tick /></span><span className="font-medium text-heading">{o}</span></label>))}</div>
    </fieldset>
  );
}
/** Short choices as pills. */
export function Pills({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="min-w-0"><legend className="mb-3 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">{options.map((o) => (
        <label key={o} className="relative cursor-pointer rounded-full border bg-card px-5 py-2.5 transition duration-300 hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring"><input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange(o)} className={TAP} />{o}</label>))}</div>
    </fieldset>
  );
}
/** A count changed with two large buttons. */
export function Stepper({ label, value, limits: [min, max], show = String, onChange }: { label: string; value: number; limits: readonly [number, number]; show?: (n: number) => string; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}><p id={id} className="mb-3 font-medium">{label}</p>
      <div className="flex max-w-72 items-center justify-between gap-2 rounded-2xl border bg-card p-1.5">
        <Button type="button" variant="secondary" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className="size-11 rounded-xl"><Minus className="size-4" /></Button>
        <output aria-live="polite" className="font-semibold text-heading">{show(value)}</output>
        <Button type="button" variant="secondary" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="size-11 rounded-xl"><Plus className="size-4" /></Button>
      </div></div>
  );
}
