"use client";
import { useId } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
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
const PILL = "relative cursor-pointer rounded-full border bg-card px-4 py-2 sm:px-5 transition duration-300 hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring";
const TAP = "absolute inset-0 size-full cursor-pointer appearance-none rounded-[inherit] opacity-0";

/** A main choice between a few: real radio buttons drawn as wide buttons with an icon. */
export function Tiles({ legend, name, options, value, onChange, picture }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void; picture: (option: string) => React.ReactNode }) {
  return (
    <fieldset className="min-w-0"><legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-2 gap-3">{options.map((o) => (
        <label key={o} className="group relative flex cursor-pointer items-center gap-2 rounded-2xl border bg-card px-2 py-3.5 transition max-[400px]:justify-center min-[401px]:px-4 duration-300 hover:border-primary has-checked:border-primary has-checked:bg-secondary has-focus-visible:ring-3 has-focus-visible:ring-ring sm:gap-3 sm:p-4"><input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange(o)} className={TAP} />
          <span className="text-primary">{picture(o)}</span><span className="font-semibold text-heading">{o}</span>
          <span aria-hidden="true" className="ml-auto grid size-6 shrink-0 scale-75 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition duration-300 group-has-checked:scale-100 group-has-checked:opacity-100 max-[400px]:hidden"><Check className="size-3.5" strokeWidth={3} /></span></label>))}</div>
    </fieldset>
  );
}
/** Short choices as pills. */
export function Pills({ legend, name, options, value, onChange, error }: { error?: string; legend: React.ReactNode; name: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="min-w-0"><legend className="mb-2.5 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">{options.map((o) => (
        <label key={o} className={PILL}><input type="radio" name={name} value={o} checked={o === value} onChange={() => onChange(o)} aria-describedby={error ? `e-${name}` : undefined} className={TAP} />{o}</label>))}</div>
      {error && <p id={`e-${name}`} role="alert" className="mt-2 text-destructive">{error}</p>}
    </fieldset>
  );
}
/** The same pills, but any number can be chosen. */
export function PillChecks({ legend, name, options, value, onChange }: { legend: React.ReactNode; name: string; options: readonly string[]; value: readonly string[]; onChange: (v: string[]) => void }) {
  return (
    <fieldset className="min-w-0"><legend className="mb-2.5 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">{options.map((o) => { const on = value.includes(o); return (
        <label key={o} className={`${PILL} flex items-center gap-1.5`}><input type="checkbox" name={name} value={o} checked={on} onChange={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])} className={TAP} />{on && <Check aria-hidden="true" className="-ml-1 size-4" strokeWidth={2.5} />}{o}</label>); })}</div>
    </fieldset>
  );
}
