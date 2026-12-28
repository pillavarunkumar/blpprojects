"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Building2, Check, ChevronDown, Home, ImagePlus, Store } from "lucide-react";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { SERVICE_GROUPS } from "@/models/content";
import { readEnquiry, validateEnquiry, type EnquiryErrors } from "@/models/enquiry";
import { AREAS, LIMITS, normalise, PACKS, PROPERTIES, ROOMS_AND_FITTINGS, START, toQuery, WORK, type Requirements } from "@/models/requirements";
import { area as yards, floorName } from "@/presenters/requirements";
import { Rise } from "./bits";
import { CARD, Choice, Pills, Stepper, Tick, Tiles } from "./controls";
import { ModePhoto } from "./mode-photo";
import { shrinkPhoto } from "./shrink";
import { WA_KEY } from "./whatsapp-button";
import { WhatsAppLogo } from "./whatsapp-logo";

const UNSURE = "Not sure yet", LIMIT = 4 * 1024 * 1024, HINT = "Photo or PDF, up to 4 MB";
const STEPS = [["Your project", "What do you need?"], ["Your space", "Tell us about your space"], ["Your details", "How can we reach you?"]] as const;
const KINDS = [["construction", "Construction", "Build or renovate", "/photos/blp-anakapalli-4k.jpg"], ["interiors", "Interiors", "Design and finish rooms", "/photos/blp-living-4k.jpg"]] as const;
const PROPERTY_ICONS = [Home, Building2, Briefcase, Store];

/** The area, typed or dragged. You can clear and retype it; the limits apply when you leave the field. */
function AreaField({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [min, max] = LIMITS.area;
  return (
    <div className="rounded-2xl border bg-card p-5">
      <label className="flex flex-wrap items-center justify-between gap-3 font-medium">{label}
        <span className="flex items-center gap-2.5"><Input type="number" inputMode="numeric" min={min} max={max} className="w-28 text-right font-semibold text-heading" value={draft ?? value}
          onChange={(e) => { setDraft(e.target.value); const n = Math.round(Number(e.target.value)); if (e.target.value && n >= min && n <= max) onChange(n); }}
          onBlur={() => { if (draft) onChange(Math.min(max, Math.max(min, Math.round(Number(draft)) || min))); setDraft(null); }} /><span className="font-normal text-muted-foreground">sq yards</span></span>
      </label>
      <Slider aria-label={label} className="mt-5" min={50} max={1000} step={10} value={[Math.min(1000, Math.max(50, value))]} onValueChange={(x) => onChange(Array.isArray(x) ? x[0] : (x as number))} />
    </div>
  );
}

/** Three short steps, mostly taps: the project, the space, then how to reach the client. Every step stays in the page, so nothing is lost going back. */
export function ContactForm({ start, service: asked, whatsapp, files, children }: { start: Requirements; service: string; whatsapp: boolean; files: boolean; children?: React.ReactNode }) {
  const more = useRef<HTMLDetailsElement>(null), card = useRef<HTMLDivElement>(null), moved = useRef(false);
  const [step, setStep] = useState(0), [reached, setReached] = useState(0), last = step === STEPS.length - 1;
  const router = useRouter();
  const [c, setC] = useState(start), [busy, startTransition] = useTransition();
  const [picked, setPicked] = useState(asked), [fileNote, setFileNote] = useState(HINT);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const set = (patch: Partial<Requirements>) => setC((x) => normalise({ ...x, ...patch }));
  const build = c.mode === "construction";
  const services = [UNSURE, ...SERVICE_GROUPS[build ? 0 : 1].items.map((s) => s.name)], service = services.includes(picked) ? picked : UNSURE;
  const go = (n: number) => { moved.current = true; setStep(n); setReached((r) => Math.max(r, n)); };
  // After a move, the new step's title is brought into view and read out.
  useEffect(() => {
    if (!moved.current || !card.current) return;
    if (card.current.getBoundingClientRect().top < 0) card.current.scrollIntoView({ block: "start" });
    card.current.querySelector<HTMLElement>(`[data-step="${step}"] h2`)?.focus({ preventScroll: true });
  }, [step]);
  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!last) return go(step + 1);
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
  // Only what the client has been asked so far.
  const chosen: [string, string][] = [
    ["Project", service === UNSURE ? (build ? c.work : "Interiors") : service], ...(c.addons.length && !build ? [["Include", c.addons.join(", ")]] : []),
    ...(reached > 0 ? [["Property", c.property], ["Location", c.location], ["Area", yards(c.area)], build ? ["Floors", floorName(c.floors)] : ["Bedrooms", String(c.bedrooms)], ["Plan", c.pack]] : []),
    ...(reached > 1 ? [["Start", c.start]] : []),
  ] as [string, string][];
  const panel = (n: number) => ({ "data-step": n, hidden: n !== step, className: "step-in grid gap-8 [&[hidden]]:hidden" });
  const title = (n: number) => <h2 tabIndex={-1} className="title-2 outline-none">{STEPS[n][1]}</h2>;
  return (
    <section className="mx-auto max-w-[96rem] px-3 pt-3 pb-3 md:px-5 md:pt-4 md:pb-5">
      <div className="hero-open rounded-[1.75rem] bg-accent lg:rounded-[2.25rem]">
        <div className="mx-auto grid w-full max-w-[75.5rem] items-start gap-x-12 gap-y-7 px-2 pt-8 pb-2 md:px-7 md:py-10 lg:grid-cols-[4fr_7fr] lg:py-14 xl:gap-x-16">
          <div className="max-md:px-3 lg:sticky lg:top-28">
            <Rise text="Contact us" />
            <p className="focus-now mt-3 max-w-[32ch] text-lg text-pretty">Three short steps. Then we will contact you to discuss it.</p>
            <div className="focus-now mt-8 overflow-hidden rounded-2xl bg-card shadow-lg shadow-foreground/5 max-lg:hidden">
              <ModePhoto mode={c.mode} sizes="26rem" className="aspect-[5/2]" />
              <div className="p-6"><h2 className="title-3">Your project so far</h2>
                <dl className="mt-3 grid gap-2.5">{chosen.map(([k, v]) => <div key={k} className="flex justify-between gap-6"><dt className="text-muted-foreground">{k}</dt><dd key={v} className="fresh text-right font-medium text-heading">{v}</dd></div>)}</dl></div>
            </div>
            <div className="focus-now mt-8 max-lg:hidden">{children}</div>
          </div>
          <form onSubmit={submit} noValidate className="min-w-0">
            <div ref={card} className="scroll-mt-24 rounded-[1.4rem] bg-card p-5 shadow-xl shadow-foreground/8 sm:p-8 lg:rounded-3xl lg:p-10">
              <ol className="mb-8 grid grid-cols-3 gap-2 sm:gap-3 lg:mb-10">{STEPS.map(([name], n) => (
                <li key={name}><button type="button" onClick={() => go(n)} aria-current={n === step ? "step" : undefined} className="group/step grid w-full gap-3 rounded-md text-left outline-offset-4">
                  <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-secondary"><span className={`block h-full origin-left rounded-full bg-primary transition-transform duration-500 ease-out ${n <= step ? "" : "scale-x-0"}`} /></span>
                  <span className={`flex items-center gap-2 text-sm sm:text-base ${n === step ? "font-semibold text-heading" : "text-muted-foreground group-hover/step:text-heading"}`}><span aria-hidden="true" className={`hidden size-6 place-items-center rounded-full text-sm sm:grid ${n <= step ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{n < step ? <Check className="size-3.5" strokeWidth={3} /> : n + 1}</span>{name}</span></button></li>))}</ol>

              <div {...panel(0)}>{title(0)}
                <fieldset className="min-w-0"><legend className="sr-only">Type of project</legend><div className="grid grid-cols-2 gap-3 sm:gap-5">{KINDS.map(([mode, name, line, photo]) => (
                  <label key={mode} className={`${CARD} overflow-hidden`}><input type="radio" name="mode" value={mode} checked={c.mode === mode} onChange={() => set({ mode })} className="absolute inset-0 z-10 size-full cursor-pointer appearance-none opacity-0" />
                    <span className="relative block aspect-[4/3] overflow-hidden bg-secondary"><Image src={photo} alt="" fill sizes="(min-width: 1024px) 20rem, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /><Tick className="absolute top-3 right-3 size-8 shadow-md" /></span>
                    <span className="block p-4 sm:p-5"><span className="title-3 block text-heading">{name}</span><span className="mt-0.5 block text-[0.95rem] text-muted-foreground sm:text-base">{line}</span></span></label>))}</div></fieldset>
                {build ? <Pills legend="Type of work" name="work" options={WORK} value={c.work} onChange={(work) => set({ work })} />
                  : <fieldset><legend className="mb-3 font-medium">What should we include? <span className="font-normal text-muted-foreground">Choose any</span></legend><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{ROOMS_AND_FITTINGS.map((a) => (
                    <label key={a} className="flex cursor-pointer items-center gap-3 rounded-2xl border bg-card p-3.5 transition duration-300 hover:border-primary has-data-checked:border-primary has-data-checked:bg-secondary"><Checkbox className="size-5" checked={c.addons.includes(a)} onCheckedChange={(on) => set({ addons: on ? [...c.addons, a] : c.addons.filter((y) => y !== a) })} />{a}</label>))}</div></fieldset>}
                <Choice label="Service" name="type" options={services} value={service} onChange={setPicked} />
              </div>

              <div {...panel(1)}>{title(1)}
                <Tiles legend="Property" name="property" options={PROPERTIES} value={c.property} onChange={(property) => set({ property })} picture={(_, i) => { const Icon = PROPERTY_ICONS[i]; return <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />; }} />
                <Pills legend="Location" name="city" options={AREAS[c.mode]} value={c.location} onChange={(location) => set({ location })} />
                <AreaField label={build ? "Plot area" : "Area"} value={c.area} onChange={(area) => set({ area })} />
                {build ? <Stepper label="Floors" value={c.floors} limits={LIMITS.floors} show={floorName} onChange={(floors) => set({ floors })} /> : <Stepper label="Bedrooms" value={c.bedrooms} limits={LIMITS.bedrooms} onChange={(bedrooms) => set({ bedrooms })} />}
                <Tiles legend="Plan" name="pack" options={PACKS[c.mode]} value={c.pack} onChange={(pack) => set({ pack })} className={build ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 min-[420px]:grid-cols-3"}
                  picture={(_, i) => <span aria-hidden="true" className="flex items-end gap-1">{PACKS[c.mode].map((p, n) => <span key={p} className={`w-1.5 rounded-full ${n <= i ? "bg-honey" : "bg-border"}`} style={{ height: `${0.6 + n * 0.35}rem` }} />)}</span>} />
              </div>

              <div {...panel(2)}>{title(2)}
                <div className="grid items-start gap-6 sm:grid-cols-2">{contact("Full name", "name", { autoComplete: "name", required: true })}{contact("Phone", "phone", { type: "tel", autoComplete: "tel", required: true })}</div>
                <Pills legend="When do you want to start?" name="when" options={START} value={c.start} onChange={(start) => set({ start })} />
                <label className="grid gap-2 font-medium">Message (optional)<Textarea name="description" rows={3} maxLength={3000} placeholder="Tell us about your project" className="min-h-28 py-3 font-normal" /></label>
                <details ref={more} className="group/more rounded-2xl border"><summary className="flex list-none items-center justify-between rounded-2xl px-5 py-4 font-medium outline-offset-2 [&::-webkit-details-marker]:hidden">{files ? "Add email, meeting time or photo" : "Add email or meeting time"}<ChevronDown aria-hidden="true" className="size-5 transition-transform group-open/more:rotate-180" /></summary>
                  <div className="grid gap-6 px-5 pt-1 pb-5">
                    <div className="grid items-start gap-6 sm:grid-cols-2">{contact("Email", "email", { type: "email", autoComplete: "email" })}{contact("Meeting time", "meeting", { type: "datetime-local" })}</div>
                    {files ? <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-input bg-background p-4 font-medium transition-colors hover:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring"><span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary"><ImagePlus className="size-5" /></span><span className="grid">{build ? "Add a photo of your site or building" : "Add a photo of your space"}<span className="font-normal [overflow-wrap:anywhere] text-muted-foreground">{fileNote}</span>
                      <input type="file" name="file" className="sr-only" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={async (e) => { const input = e.target; if (input.files?.[0]) setFileNote("Preparing your file"); const f = await shrinkPhoto(input, 2400); setFileNote(f ? `${f.name}, ${(f.size / 1048576).toFixed(1)} MB` : HINT); setErrors((x) => ({ ...x, file: undefined })); }} />
                      {errors.file && <span role="alert" className="font-normal text-destructive">{errors.file}</span>}</span></label> : <p className="text-muted-foreground">You can add photos in the WhatsApp chat.</p>}
                  </div></details>
              </div>

              <input type="hidden" name="requirements" value={toQuery(c)} />
              <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              {errors.form && <p role="alert" className="mt-6 text-destructive">{errors.form}</p>}
              <div className="mt-8 flex gap-3 border-t pt-6 lg:mt-10">
                {step > 0 && <Button type="button" variant="outline" size="lg" onClick={() => go(step - 1)} className="max-sm:w-12 max-sm:px-0"><ArrowLeft className="size-4" /><span className="max-sm:sr-only">Back</span></Button>}
                <Button type="submit" size="lg" disabled={busy} className="min-w-0 grow sm:ml-auto sm:min-w-52 sm:grow-0">{!last ? <>Next<ArrowRight className="size-4" /></> : busy ? "Sending" : whatsapp ? <><WhatsAppLogo className="size-5" />Send on WhatsApp</> : "Send"}</Button>
              </div>
              {last && <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-right">{whatsapp && "WhatsApp opens with your details. Press send there. "}We will only use this to contact you about your project.</p>}
            </div>
          </form>
          <div className="px-3 pt-1 pb-6 md:px-0 lg:hidden">{children}</div>
        </div>
      </div>
    </section>
  );
}
