"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** What a visitor picked before opening the Contact page. */
export interface Choice { type?: string; mode?: string; area?: number }
let picked: Choice | null = null;
/** The form reads this as it opens, then forgets it, so a later visit starts fresh. */
export const readChoice = () => picked;
export const forgetChoice = () => { picked = null; };

/** Opens the Contact page with the visitor's choice filled in. The choice is handed over in memory, so the address stays plain /contact. */
export function ContactLink({ choice, button, className, children }: { choice?: Choice; button?: "default" | "outline"; className?: string; children: React.ReactNode }) {
  return <Link href="/contact" onNavigate={() => { picked = choice ?? null; }} className={button ? cn(buttonVariants({ variant: button, size: "lg" }), className) : className}>{children}</Link>;
}
