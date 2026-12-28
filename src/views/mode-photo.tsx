"use client";
import Image from "next/image";
import type { Mode } from "@/models/requirements";
import { cn } from "@/lib/utils";
/** Fades between a building and a room as the type of work changes. */
export function ModePhoto({ mode, className, sizes }: { mode: Mode; className?: string; sizes: string }) {
  return <div aria-hidden="true" className={cn("relative overflow-hidden bg-secondary", className)}>{([["construction", "/photos/contact-villa-4k.jpg"], ["interiors", "/photos/contact-living-4k.jpg"]] as const).map(([m, src]) => <Image key={m} src={src} alt="" fill sizes={sizes} loading="eager" className={cn("object-cover transition-opacity duration-700", m === mode ? "opacity-100" : "opacity-0")} />)}</div>;
}
