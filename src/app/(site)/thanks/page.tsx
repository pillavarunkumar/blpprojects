import type { Metadata } from "next";
import { ButtonLink, PageHead } from "@/views/bits";
import { WhatsAppButton } from "@/views/whatsapp-button";
export const metadata: Metadata = { title: "Enquiry sent", robots: { index: false } };
export default async function Page({ searchParams }: PageProps<"/thanks">) {
  const { ref } = await searchParams, ok = typeof ref === "string" && /^BLP-[0-9A-F]{8}$/.test(ref);
  return <div className="min-h-[60svh]"><PageHead title="Thank you"><p>We will contact you soon.</p>{ok && <p>Reference <strong className="font-medium text-foreground">{ref}</strong></p>}<div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton /><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div></PageHead></div>;
}
