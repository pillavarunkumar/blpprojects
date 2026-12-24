import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectView } from "@/presenters/project";
import { cn } from "@/lib/utils";
import { Sample } from "./bits";

export function ProjectCard({ p, shape = "aspect-[4/3]", sizes = "(min-width: 768px) 50vw, 100vw", className }: { p: ProjectView; shape?: string; sizes?: string; className?: string }) {
  return (
    <Link href={p.href} className={cn("group block rounded-2xl outline-offset-8", className)}>
      <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
        <div className={cn("relative overflow-hidden rounded-2xl bg-secondary", shape)}>
          <Image src={p.photo} alt="" fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05]" />
        </div>
      </ViewTransition>
      <div className="mt-4 flex items-start justify-between gap-4"><h3 className="title-3"><span className="bg-[linear-gradient(var(--honey),var(--honey))] bg-[length:0_2px] [background-position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">{p.name}</span></h3>{p.sample && <Sample />}</div>
      <p className="mt-0.5 text-muted-foreground">{p.line}</p>
    </Link>
  );
}
