import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProject, listProjects } from "@/models/server/projects";
import { presentProject } from "@/presenters/project";
import { projectMeta, trailData } from "@/presenters/seo";
import { Title } from "@/views/arrive";
import { Invite, Rise, Sample } from "@/views/bits";
import { ContactLink } from "@/views/contact-link";
import { JsonLd } from "@/views/json-ld";
import { ProjectCard } from "@/views/project-card";

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await findProject((await params).slug);
  return p ? projectMeta(p) : {};
}
export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params, found = await findProject(slug);
  if (!found) notFound();
  const p = presentProject(found), all = await listProjects(), at = all.findIndex((x) => x.slug === slug);
  const more = [...all.slice(at + 1), ...all.slice(0, at)].slice(0, 3).map(presentProject);
  return (
    <>
      <JsonLd data={trailData(["Projects", "/projects"], [p.name, p.href])} />
      <article className="wrap grid gap-8 pt-6 pb-16 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pt-10 lg:pb-24">
        <ViewTransition name={`photo-${p.slug}`} share="morph" default="none"><div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-secondary lg:rounded-[2.25rem]"><Image src={p.photo} alt={`${p.name}, ${p.line}`} fill sizes="(min-width: 1024px) 58vw, 100vw" preload className="closer object-cover" /></div></ViewTransition>
        <div className="flex flex-col justify-center"><Rise text={p.name} /><p className="focus-now mt-4 text-lg text-muted-foreground">{p.summary}</p>
          <dl className="focus-now mt-6 divide-y border-y">{p.facts.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-4"><dt className="text-muted-foreground">{k}</dt><dd className="text-right">{v}</dd></div>)}</dl>{p.sample && <p className="mt-4"><Sample /></p>}
          <ContactLink button="default" choice={{ type: p.type }} className="mt-7 self-start">Start a similar project</ContactLink></div>
      </article>
      {more.length > 0 && <section className="wrap pb-20"><div className="mb-6 flex items-baseline justify-between lg:mb-8"><Title text="More projects" tint={1} /><Link href="/projects" className="textlink">All projects</Link></div><div className="grid gap-4 sm:grid-cols-2 lg:gap-5 lg:grid-cols-3">{more.map((m) => <ProjectCard key={m.slug} p={m} className="sm:max-lg:[&:nth-child(3)]:hidden" />)}</div></section>}
      <Invite title="Planning something similar?" photo="/photos/vizag-coast-4k.jpg" />
    </>
  );
}
