import type { Metadata } from "next";
import { modeOf } from "@/models/content";
import { normalise } from "@/models/requirements";
import { SAVES } from "@/models/server/db";
import { getStudio } from "@/models/server/settings";
import { waLink } from "@/presenters/whatsapp";
import { PageHead } from "@/views/bits";
import { ContactForm } from "@/views/contact-form";
import { ContactLines } from "@/views/footer";
export const metadata: Metadata = { title: "Contact us", description: "Tell BLP Luxury Projects what you need for your construction or interior project, and we will contact you.", alternates: { canonical: "/contact" } };
/** Links can preselect the type of work, the area or a service. */
export default async function Page({ searchParams }: PageProps<"/contact">) {
  const q = await searchParams, service = typeof q.type === "string" ? q.type : "", mode = modeOf(service);
  const start = normalise(mode ? { ...q, mode } : q);
  return <><PageHead title="Contact us"><p>Tell us what you need. We will contact you to discuss it.</p><ContactLines /></PageHead><ContactForm key={service + start.mode} start={start} service={service} whatsapp={!!waLink((await getStudio()).whatsapp)} files={SAVES} /></>;
}
