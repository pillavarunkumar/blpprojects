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
export function Invite({ title, text, photo = "/photos/blp-anakapalli-4k.jpg" }: { title: string; text?: string; photo?: string }) {
  return (
    <section className="wrap section pt-0">
      <div className="relative isolate overflow-hidden rounded-2xl">
        <Image src={photo} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="m-4 mt-40 rounded-xl bg-background p-6 md:m-6 md:mt-36 md:max-w-md md:p-8">
          <h2 className="title-2">{title}</h2>{text && <p className="mt-3 text-muted-foreground">{text}</p>}
          <div className="mt-5 flex flex-wrap gap-3"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}
