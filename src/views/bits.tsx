import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LinkButton = React.ComponentProps<typeof Link> & { look?: "default" | "outline" | "secondary"; size?: "default" | "lg" };
export const ButtonLink = ({ look = "default", size = "lg", className, ...p }: LinkButton) => <Link {...p} className={cn(buttonVariants({ variant: look, size }), className)} />;
export const Sample = ({ children = "Sample" }: { children?: React.ReactNode }) => <Badge variant="secondary" className="h-auto px-2.5 py-0.5 text-sm font-normal">{children}</Badge>;

/** A photo that opens up as it scrolls into view. The parent decides the shape. */
export function Photo({ src, alt, sizes = "100vw", className, preload }: { src: string; alt: string; sizes?: string; className?: string; preload?: boolean }) {
  return <div className={cn("unveil relative overflow-hidden rounded-2xl bg-secondary", className)}><Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" /></div>;
}
export function Rise({ text, className }: { text: string; className?: string }) {
  return <h1 className={cn("rise title-1", className)} aria-label={text}>{text.split(" ").map((w, i) => <span key={i} aria-hidden="true"><span style={{ "--i": i } as React.CSSProperties}>{w}&nbsp;</span></span>)}</h1>;
}
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return <section className="wrap pt-10 pb-8 md:pt-14 md:pb-10"><Rise text={title} className="max-w-[24ch]" />{children && <div className="mt-4 text-lg text-muted-foreground">{children}</div>}</section>;
}
/** The last word on a page: what to do next, beside a photo that is left clear. */
export function Invite({ title, text = "Share a few details and we will contact you.", photo = "/photos/blp-anakapalli-4k.jpg", alt = "" }: { title: string; text?: string; photo?: string; alt?: string }) {
  return (
    <section className="wrap section pt-0">
      <div className="grid overflow-hidden rounded-2xl bg-secondary lg:grid-cols-[5fr_7fr]">
        <div className="order-2 flex flex-col justify-center p-6 py-9 md:p-10 lg:order-1 lg:p-14">
          <h2 className="font-heading text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.12] text-balance text-heading">{title}</h2>
          <p className="mt-4 max-w-[34ch] text-lg">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
        <Photo src={photo} alt={alt} sizes="(min-width: 1024px) 42rem, 100vw" className="order-1 aspect-[4/3] rounded-none rounded-bl-[4rem] md:aspect-[2/1] lg:order-2 lg:aspect-auto lg:min-h-[25rem] lg:rounded-bl-none lg:rounded-tl-[7rem]" />
      </div>
    </section>
  );
}
