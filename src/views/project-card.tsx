import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectView } from "@/presenters/project";
import { cn } from "@/lib/utils";
import { Sample } from "./bits";

/** A photo with its name on it. The parent can set the shape. */
export function ProjectCard({ p, shape = "aspect-[4/3]", sizes = "(min-width: 768px) 50vw, 100vw", className }: { p: ProjectView; shape?: string; sizes?: string; className?: string }) {
  return (
    <Link href={p.href} className={cn("group relative block overflow-hidden rounded-2xl bg-secondary outline-offset-4 transition-shadow duration-500 hover:shadow-xl hover:shadow-foreground/15 lg:rounded-3xl", shape, className)}>
      <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
        <div className="absolute inset-0 overflow-hidden"><Image src={p.photo} alt="" fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]" /></div>
      </ViewTransition>
      <span aria-hidden="true" className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-honey text-heading opacity-0 transition-[opacity,rotate] duration-500 group-hover:-rotate-45 group-hover:opacity-100 group-focus-visible:opacity-100"><ArrowRight className="size-4.5" /></span>
      <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-xl bg-background/95 px-4 py-3 lg:bottom-4 lg:left-4"><span className="flex items-center gap-3"><h3 className="title-3">{p.name}</h3>{p.sample && <Sample />}</span><span className="block text-muted-foreground">{p.line}</span></span>
    </Link>
  );
}
