import { pageMeta, trailData } from "@/presenters/seo";
import { JsonLd } from "@/views/json-ld";
import { Mail, Phone } from "lucide-react";
import { modeOf } from "@/models/content";
import { normalise } from "@/models/requirements";
import { getStudio } from "@/models/server/settings";
import { showPhone, telLink, waLink } from "@/presenters/whatsapp";
import { Title } from "@/views/arrive";
import { ButtonLink } from "@/views/bits";
import { ContactForm } from "@/views/contact-form";
import { mapLink } from "@/views/footer";
export const metadata = pageMeta({ title: "Contact Us in Visakhapatnam", description: "Tell BLP Luxury Projects about your construction or interior project. Call, WhatsApp or visit our office in Gopalapatnam, Visakhapatnam.", path: "/contact", photo: "/photos/contact-villa-4k.jpg" });
/** Links can preselect the type of work, the area or a service. */
export default async function Page({ searchParams }: PageProps<"/contact">) {
  const q = await searchParams, s = await getStudio(), service = typeof q.type === "string" ? q.type : "", mode = modeOf(service);
  const start = normalise(mode ? { ...q, mode } : q);
  return <><JsonLd data={trailData(["Contact us", "/contact"])} /><ContactForm key={service + start.mode} start={start} service={service} whatsapp={!!waLink(s.whatsapp)}>
      <p className="title-3 text-heading">Prefer to talk?</p>
      <div className="mt-3 grid grid-cols-[3fr_2fr] gap-3 sm:flex">{s.phone && <ButtonLink href={telLink(s.phone)} look="outline" className="max-sm:px-3"><Phone aria-hidden="true" className="size-4" />{showPhone(s.phone)}</ButtonLink>}{s.email && <ButtonLink href={`mailto:${s.email}`} look="outline" className="max-sm:px-3"><Mail aria-hidden="true" className="size-4" />Email us</ButtonLink>}</div>
    </ContactForm>
    <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5"><div className="relative overflow-hidden rounded-[1.75rem] bg-secondary lg:rounded-[2.25rem]">
      <iframe title="Map to our office" src={`${mapLink(s.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer" className="block h-96 w-full border-0 lg:h-[30rem]" />
      <div className="bg-card p-6 lg:absolute lg:top-16 lg:left-8 lg:max-w-88 lg:rounded-2xl lg:p-8 lg:shadow-xl lg:shadow-foreground/15"><Title text="Visit us" tint={1} /><p className="mt-3 mb-6 text-pretty">{s.address}</p><ButtonLink href={mapLink(s.address)} target="_blank" rel="noopener">Get directions</ButtonLink></div>
    </div></section></>;
}
