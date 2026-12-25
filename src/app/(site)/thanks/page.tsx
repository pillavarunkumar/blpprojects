import type { Metadata } from "next";
import { ButtonLink, PageHead } from "@/views/bits";
import { WhatsAppButton } from "@/views/whatsapp-button";
export const metadata: Metadata = { title: "Your enquiry", robots: { index: false } };
export default async function Page({ searchParams }: PageProps<"/thanks">) {
  const { ref } = await searchParams, ok = typeof ref === "string" && /^BLP-[0-9A-F]{8}$/.test(ref);
  return <div className="min-h-[50svh]"><PageHead title={ok ? "Thank you" : "One last step"} art={ok ? "done" : "contact"}><p>{ok ? "We will contact you soon." : "Press send in WhatsApp so your details reach us."}</p>{ok && <p>Reference <strong className="font-medium text-foreground">{ref}</strong></p>}<div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton /><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div></PageHead></div>;
}
