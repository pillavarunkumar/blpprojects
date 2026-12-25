import { connection } from "next/server";
import { ButtonLink, PageHead } from "@/views/bits";
import SiteLayout from "./(site)/layout";
export default async function NotFound() {
  await connection(); // The footer shows the latest studio details.
  return <SiteLayout><div className="min-h-[50svh]"><PageHead title="Page not found" photo="blp-indhu"><p>This page has moved or was never built.</p><div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/">Home</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div></PageHead></div></SiteLayout>;
}
