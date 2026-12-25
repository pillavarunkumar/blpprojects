"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { SERVICE_GROUPS } from "@/models/content";
import { readEnquiry, validateEnquiry, type EnquiryErrors } from "@/models/enquiry";
import { AREAS, LIMITS, normalise, PACKS, PROPERTIES, RATES, ROOMS_AND_FITTINGS, START, toQuery, WORK, type Requirements } from "@/models/requirements";
import { floorName, inr } from "@/presenters/requirements";
import { Choice, Segmented } from "./controls";
import { ModePhoto } from "./mode-photo";
import { shrinkPhoto } from "./shrink";
import { WA_KEY } from "./whatsapp-button";
import { WhatsAppLogo } from "./whatsapp-logo";

const UNSURE = "Not sure yet", LIMIT = 4 * 1024 * 1024, HINT = "Photo or PDF, up to 4 MB";
const RATE_NOTES = Object.fromEntries(Object.entries(RATES).map(([k, v]) => [k, inr(v)]));
const FLOORS = Array.from({ length: LIMITS.floors[1] }, (_, i) => floorName(i + 1));

/** Lets you clear and retype a number; the limits apply when you leave the field. */
function NumberField({ label, value, limits, onChange }: { label: string; value: number; limits: readonly [number, number]; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [min, max] = limits;
  return (
    <label className="grid content-start gap-2 font-medium">{label}
      <Input type="number" inputMode="numeric" min={min} max={max} className="font-normal" value={draft ?? value}
        onChange={(e) => { setDraft(e.target.value); const n = Math.round(Number(e.target.value)); if (e.target.value && n >= min && n <= max) onChange(n); }}
        onBlur={() => { if (draft) onChange(Math.min(max, Math.max(min, Math.round(Number(draft)) || min))); setDraft(null); }} />
    </label>
  );
}

/** One form: how to reach the client and what they need. */
export function ContactForm({ start, service: asked, whatsapp, files }: { start: Requirements; service: string; whatsapp: boolean; files: boolean }) {
  const more = useRef<HTMLDetailsElement>(null);
  const router = useRouter();
  const [c, setC] = useState(start), [busy, startTransition] = useTransition();
  const [picked, setPicked] = useState(asked), [fileNote, setFileNote] = useState(HINT);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const set = (patch: Partial<Requirements>) => setC((x) => normalise({ ...x, ...patch }));
  const build = c.mode === "construction";
  const services = [UNSURE, ...SERVICE_GROUPS[build ? 0 : 1].items.map((s) => s.name)], service = services.includes(picked) ? picked : UNSURE;
  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget, data = new FormData(form);
    const fail = (e: EnquiryErrors) => {
      setErrors(e);
      if (more.current && (e.email || e.meeting || e.file)) more.current.open = true;
      ([...form.elements].find((x) => (x as HTMLInputElement).name in e) as HTMLElement | undefined)?.focus();
    };
    const found = validateEnquiry(readEnquiry((k) => data.get(k)));
    if (((data.get("file") as File | null)?.size ?? 0) > LIMIT) found.file = "Choose a file up to 4 MB.";
    if (Object.keys(found).length) return fail(found);
    setErrors({});
    // Opened now, while the click still counts, or browsers would block it.
    const chat = whatsapp ? window.open("", "_blank") : null;
    startTransition(async () => {
      try {
        const r = await sendEnquiry(data);
        if ("errors" in r) { chat?.close(); return fail(r.errors); }
        sessionStorage.setItem(WA_KEY, r.whatsapp);
        if (chat && r.whatsapp) { chat.opener = null; chat.location.href = r.whatsapp; } else chat?.close();
        router.push("/thanks?ref=" + r.ref);
      } catch { chat?.close(); fail({ form: "Not sent. Check your connection and try again." }); }
    });
  };
  const contact = (label: string, name: "name" | "phone" | "email" | "meeting", props: React.ComponentProps<"input">) => (
    <label className="grid gap-2 font-medium">{label}
      <Input name={name} maxLength={200} aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `e-${name}` : undefined} className="font-normal" onChange={() => errors[name] && setErrors((e) => ({ ...e, [name]: undefined }))} {...props} />
      {errors[name] && <span id={`e-${name}`} role="alert" className="font-normal text-destructive">{errors[name]}</span>}
    </label>
  );
  return (
    <form onSubmit={submit} noValidate className="wrap grid grid-cols-1 items-start gap-6 pb-20 lg:grid-cols-[7fr_5fr] lg:gap-10 lg:pb-24">
      <div className="grid min-w-0 grid-cols-1 gap-7 rounded-[1.75rem] bg-card p-5 shadow-xl shadow-foreground/8 sm:p-8 lg:rounded-[2.25rem] lg:p-10">
        <Segmented legend="What do you need?" name="mode" strong options={["Construction", "Interiors"]} value={build ? "Construction" : "Interiors"} onChange={(m) => set({ mode: m === "Interiors" ? "interiors" : "construction" })} />
        <div className="grid items-start gap-6 sm:grid-cols-2">{contact("Full name", "name", { autoComplete: "name", required: true })}{contact("Phone", "phone", { type: "tel", autoComplete: "tel", required: true })}</div>
        <Choice label="Service" name="type" options={services} value={service} onChange={setPicked} />
        <div className="grid gap-6 sm:grid-cols-2"><Choice label="Property" name="property" options={PROPERTIES} value={c.property} onChange={(property) => set({ property })} /><Choice label="Location" name="city" options={AREAS[c.mode]} value={c.location} onChange={(location) => set({ location })} /></div>
        <div className="grid gap-5"><NumberField label={build ? "Plot area (sq yards)" : "Area (sq yards)"} value={c.area} limits={LIMITS.area} onChange={(area) => set({ area })} /><Slider aria-label="Area" min={50} max={1000} step={10} value={[Math.min(1000, Math.max(50, c.area))]} onValueChange={(x) => set({ area: Array.isArray(x) ? x[0] : (x as number) })} /></div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.mode} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {build ? (
              <div className="grid gap-6 sm:grid-cols-2"><Choice label="Type of work" name="work" options={WORK} value={c.work} onChange={(work) => set({ work })} /><Choice label="Floors" name="floors" options={FLOORS} value={floorName(c.floors)} onChange={(f) => set({ floors: FLOORS.indexOf(f) + 1 })} /></div>
            ) : (
              <div className="grid gap-8"><NumberField label="Bedrooms" value={c.bedrooms} limits={LIMITS.bedrooms} onChange={(bedrooms) => set({ bedrooms })} />
                <fieldset><legend className="mb-3 font-medium">What should we include?</legend><div className="grid gap-3 sm:grid-cols-2">{ROOMS_AND_FITTINGS.map((a) => (
                  <label key={a} className="flex cursor-pointer items-center gap-4 rounded-xl border bg-card p-4 transition-colors duration-300 has-data-checked:border-primary has-data-checked:bg-secondary"><Checkbox className="size-5" checked={c.addons.includes(a)} onCheckedChange={(on) => set({ addons: on ? [...c.addons, a] : c.addons.filter((y) => y !== a) })} />{a}</label>))}</div></fieldset></div>
            )}
          </motion.div>
        </AnimatePresence>
        <Choice label="When do you want to start?" name="when" options={START} value={c.start} onChange={(start) => set({ start })} />
        <label className="grid gap-2 font-medium">Message (optional)<Textarea name="description" rows={3} maxLength={3000} placeholder="Tell us about your project" className="min-h-28 py-3 font-normal" /></label>
        <details ref={more} className="group/more border-y "><summary className="flex list-none items-center justify-between py-3.5 font-medium outline-offset-2 [&::-webkit-details-marker]:hidden">More details (optional)<ChevronDown aria-hidden="true" className="size-5 transition-transform group-open/more:rotate-180" /></summary>
          <div className="grid gap-6 pt-1 pb-6">
            <div className="grid items-start gap-6 sm:grid-cols-2">{contact("Email", "email", { type: "email", autoComplete: "email" })}{contact("Meeting time", "meeting", { type: "datetime-local" })}</div>
            {files ? <label className="grid cursor-pointer gap-1 rounded-xl border border-dashed border-input bg-card p-4 font-medium transition-colors hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring">{build ? "Add a photo of your site or building" : "Add a photo of your space"}<span className="font-normal [overflow-wrap:anywhere] text-muted-foreground">{fileNote}</span>
              <input type="file" name="file" className="sr-only" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={async (e) => { const input = e.target; if (input.files?.[0]) setFileNote("Preparing your file"); const f = await shrinkPhoto(input, 2400); setFileNote(f ? `${f.name}, ${(f.size / 1048576).toFixed(1)} MB` : HINT); setErrors((x) => ({ ...x, file: undefined })); }} />
              {errors.file && <span role="alert" className="font-normal text-destructive">{errors.file}</span>}</label> : <p className="text-muted-foreground">You can add photos in the WhatsApp chat.</p>}
          </div></details>
        <Segmented legend={build ? "Select your package (per sq ft)" : "Select your package"} name="pack" strong options={PACKS[c.mode]} value={c.pack} notes={build ? RATE_NOTES : undefined} onChange={(pack) => set({ pack })} />
        <input type="hidden" name="requirements" value={toQuery(c)} />
        <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {errors.form && <p role="alert" className="text-destructive">{errors.form}</p>}
        <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto sm:justify-self-start">{busy ? "Sending" : whatsapp ? <><WhatsAppLogo className="size-5" />Send on WhatsApp</> : "Send"}</Button>
        <p className="text-base text-muted-foreground">We will only use this to contact you about your project.</p>
      </div>
      <ModePhoto mode={c.mode} sizes="(min-width: 1024px) 80vw, 100vw" className="max-lg:hidden rounded-[1.75rem] lg:rounded-[2.25rem] lg:rounded-tl-[7rem] lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(80svh,44rem)]" />
    </form>
  );
}
