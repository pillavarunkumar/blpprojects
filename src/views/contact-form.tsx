"use client";
import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Building2, Sofa } from "lucide-react";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactStart, modeOf, OFFERS } from "@/models/content";
import { readEnquiry, validateEnquiry, type EnquiryErrors } from "@/models/enquiry";
import { AREAS, normalise, PACKS, PROPERTIES, ROOMS_AND_FITTINGS, START, toQuery, type Requirements } from "@/models/requirements";
import { floorName, homeSize } from "@/presenters/requirements";
import { Rise } from "./bits";
import { forgetChoice, readChoice } from "./contact-link";
import { Choice, PillChecks, Pills, Tiles } from "./controls";
import { Offers } from "./offers";
import { WA_KEY } from "./whatsapp-button";
import { WhatsAppLogo } from "./whatsapp-logo";

const UNSURE = "Not sure", FLOORS = Array.from({ length: 11 }, (_, i) => floorName(i + 1)), HOMES = [1, 2, 3, 4, 5].map(homeSize);
const Optional = () => <span className="font-normal text-muted-foreground"> (optional)</span>;

/** One short form on one screen: what, where, and how to reach the client. Construction offers sit beside it; interiors get a room photo instead. */
export function ContactForm({ start: linkStart, service: linkService, whatsapp, children }: { start: Requirements; service: string; whatsapp: boolean; children?: React.ReactNode }) {
  const router = useRouter();
  const [{ start, service }] = useState(() => { const choice = readChoice(); return choice ? contactStart({ ...choice }) : { start: linkStart, service: linkService }; });
  const [c, setC] = useState(start), [busy, startTransition] = useTransition();
  const [area, setArea] = useState(start.area ? String(start.area) : "");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const set = (patch: Partial<Requirements>) => setC((x) => normalise({ ...x, ...patch }));
  // Older links still carry choices in the address. Once the form has them, the address goes back to plain /contact.
  useEffect(() => {
    forgetChoice();
    const url = new URL(window.location.href);
    for (const k of ["type", "mode", "location", "property", "area", "work", "floors", "bedrooms", "addons", "pack", "start"]) url.searchParams.delete(k);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }, []);
  const about = modeOf(service) === c.mode ? service : "";
  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget, data = new FormData(form);
    const fail = (e: EnquiryErrors) => { setErrors(e); ([...form.elements].find((x) => (x as HTMLInputElement).name in e) as HTMLElement | undefined)?.focus(); };
    const found = validateEnquiry(readEnquiry((k) => data.get(k)));
    if (!c.property) found.property = "Choose the type of property.";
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
  const contact = (label: string, name: "name" | "phone", props: React.ComponentProps<"input">) => (
    <label className="grid gap-2 font-medium">{label}
      <Input name={name} required maxLength={200} aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `e-${name}` : undefined} className="font-normal" onChange={() => errors[name] && setErrors((e) => ({ ...e, [name]: undefined }))} {...props} />
      {errors[name] && <span id={`e-${name}`} role="alert" className="font-normal text-destructive">{errors[name]}</span>}
    </label>
  );
  return (
    <section className="mx-auto max-w-[96rem] px-3 pt-3 pb-3 md:px-5 md:pt-4 md:pb-5">
      <div className="hero-open rounded-[1.75rem] bg-accent lg:rounded-[2.25rem]">
        <div className="mx-auto grid w-full max-w-[75.5rem] gap-3 p-2 md:gap-5 md:px-7 md:py-7 lg:grid-cols-[6fr_5fr] ">
          <form onSubmit={submit} noValidate className="order-2 grid min-w-0 content-start gap-6 rounded-[1.4rem] bg-card p-5 shadow-xl shadow-foreground/5 sm:p-8 lg:order-1 lg:rounded-3xl lg:px-10 lg:py-9">
            <div><Rise text="Tell us what you need" /><p className="focus-now mt-2 text-lg">{about ? <>About <strong className="font-semibold text-heading">{about}</strong>. We will contact you.</> : "It takes a minute. We will contact you."}</p></div>
            <Tiles legend="Type of project" name="mode" options={["Construction", "Interiors"]} value={c.mode === "interiors" ? "Interiors" : "Construction"} onChange={(m) => set({ mode: m === "Interiors" ? "interiors" : "construction" })}
              picture={(o) => { const Icon = o === "Interiors" ? Sofa : Building2; return <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />; }} />
            <div className="grid items-start gap-5 sm:grid-cols-2">{contact("Your name", "name", { autoComplete: "name" })}{contact("Phone number", "phone", { type: "tel", autoComplete: "tel" })}</div>
            <Pills legend="Where?" name="city" options={AREAS[c.mode]} value={c.location} onChange={(location) => set({ location })} />
            <Pills legend="What is it for?" name="property" options={PROPERTIES} value={c.property ?? ""} error={errors.property} onChange={(property) => { set({ property }); setErrors((e) => ({ ...e, property: undefined })); }} />
            {c.mode === "interiors" && <PillChecks legend={<>What should we include?<Optional /></>} name="include" options={ROOMS_AND_FITTINGS} value={c.addons ?? []} onChange={(addons) => set({ addons })} />}
            <div className="grid grid-cols-2 items-start gap-x-3 gap-y-5 sm:gap-x-5">
              {c.mode === "construction" ? <Choice label="Floors" name="floors" options={[UNSURE, ...FLOORS]} value={c.floors ? floorName(c.floors) : UNSURE} onChange={(f) => set({ floors: FLOORS.indexOf(f) + 1 || undefined })} />
                : c.property !== "Retail" && <Choice label="Home size" name="bhk" options={[UNSURE, ...HOMES]} value={c.bedrooms ? homeSize(c.bedrooms) : UNSURE} onChange={(h) => set({ bedrooms: HOMES.indexOf(h) + 1 || undefined })} />}
              <label className={`grid gap-2 font-medium ${c.mode === "interiors" && c.property === "Retail" ? "col-span-2" : ""}`}>Area (sq yards)<Input name="yards" inputMode="numeric" autoComplete="off" value={area} placeholder="Like 200" className="font-normal" onChange={(e) => setArea(e.target.value.replace(/\D/g, "").slice(0, 6))} /></label>
              <div className="max-sm:col-span-2"><Choice label="Plan" name="pack" options={[UNSURE, ...PACKS[c.mode]]} value={c.pack || UNSURE} onChange={(pack) => set({ pack })} /></div>
              <div className="max-sm:col-span-2"><Choice label="When do you want to start?" name="start-when" options={START} value={c.start ?? START[0]} onChange={(when) => set({ start: when })} /></div>
            </div>
            <label className="grid gap-2 font-medium"><span>Anything else?<Optional /></span><Textarea name="description" rows={1} maxLength={3000} placeholder="Rooms, budget or your idea" className="min-h-12 py-2.5 font-normal" /></label>
            <input type="hidden" name="type" value={about} />
            <input type="hidden" name="requirements" value={toQuery({ ...c, area: Number(area) || undefined })} />
            <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            {errors.form && <p role="alert" className="text-destructive">{errors.form}</p>}
            <div><Button type="submit" size="lg" disabled={busy} className="w-full">{busy ? "Sending" : whatsapp ? <><WhatsAppLogo className="size-5" />Send on WhatsApp</> : "Send"}</Button>
              {whatsapp && <p className="mt-3 text-center text-base text-muted-foreground">WhatsApp opens with your details. Press send there.</p>}</div>
          </form>
          <div className="order-1 flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:order-2 lg:self-start">
            {c.mode === "interiors" ? <div className="relative h-44 overflow-hidden rounded-[1.4rem] bg-secondary sm:h-60 lg:aspect-square lg:h-auto lg:rounded-3xl"><Image src="/photos/contact-living-4k.jpg" alt="" fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover" /></div>
              : OFFERS.length > 0 && <Offers offers={OFFERS} sizes="(min-width: 1024px) 34rem, 100vw" className="w-full rounded-[1.4rem] max-lg:mx-auto max-lg:max-w-lg lg:rounded-3xl" />}
            <div className="rounded-3xl bg-card p-6 max-lg:hidden">{children}</div>
          </div>
          <div className="order-3 px-3 pt-3 pb-5 lg:hidden">{children}</div>
        </div>
      </div>
    </section>
  );
}
