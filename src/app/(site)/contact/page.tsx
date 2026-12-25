import type { Metadata } from "next";
import { modeOf } from "@/models/content";
import { normalise } from "@/models/requirements";
import { SAVES } from "@/models/server/db";
import { getStudio } from "@/models/server/settings";
import { waLink } from "@/presenters/whatsapp";
import { Title } from "@/views/arrive";
import { ButtonLink, PageHead } from "@/views/bits";
import { ContactForm } from "@/views/contact-form";
import { ContactLines, mapLink } from "@/views/footer";
export const metadata: Metadata = { title: "Contact us", description: "Tell BLP Luxury Projects what you need for your construction or interior project, and we will contact you.", alternates: { canonical: "/contact" } };
/** Links can preselect the type of work, the area or a service. */
export default async function Page({ searchParams }: PageProps<"/contact">) {
  const q = await searchParams, s = await getStudio(), service = typeof q.type === "string" ? q.type : "", mode = modeOf(service);
  const start = normalise(mode ? { ...q, mode } : q);
  return <><PageHead title="Contact us" photo="blp-living" position="50% 62%"><p>Tell us what you need. We will contact you to discuss it.</p><ContactLines /></PageHead><ContactForm key={service + start.mode} start={start} service={service} whatsapp={!!waLink(s.whatsapp)} files={SAVES} />
    <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5"><div className="relative overflow-hidden rounded-[1.75rem] bg-secondary lg:rounded-[2.25rem]">
      <iframe title="Map to our office" src={`${mapLink(s.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer" className="block h-96 w-full border-0 lg:h-[30rem]" />
      <div className="bg-card p-6 lg:absolute lg:top-16 lg:left-8 lg:max-w-88 lg:rounded-2xl lg:p-8 lg:shadow-xl lg:shadow-foreground/15"><Title text="Visit us" tint={1} /><p className="mt-3 mb-6 text-pretty">{s.address}</p><ButtonLink href={mapLink(s.address)} target="_blank" rel="noopener">Get directions</ButtonLink></div>
    </div></section></>;
}
