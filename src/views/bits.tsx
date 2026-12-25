import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Title } from "./arrive";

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
/** The top of a page: its name in warm light, beside a real photo that fills the other side. */
export function PageHead({ title, children, photo }: { title: string; children?: React.ReactNode; photo: string }) {
  return (
    <section className="mx-auto mb-10 max-w-[96rem] px-3 pt-3 md:px-5 md:pt-4 lg:mb-14">
      <div className="hero-open sunbeam grid overflow-hidden rounded-[1.75rem] bg-accent md:grid-cols-2 lg:min-h-80 lg:rounded-[2.25rem]">
        <div className="self-center px-5 pt-8 pb-8 md:py-12 md:pr-8 md:pl-10 lg:pl-[max(3rem,calc((100vw-72rem)/2-1.25rem))] min-[96rem]:pl-[10.75rem]"><Rise text={title} className="max-w-[24ch]" />{children && <div className="focus-now mt-4 text-lg">{children}</div>}</div>
        <div className="relative h-48 overflow-hidden rounded-tl-[4rem] bg-secondary md:h-auto md:min-h-64 lg:rounded-tl-[7rem]"><Image src={`/photos/${photo}-4k.jpg`} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" preload className="object-cover" /></div>
      </div>
    </section>
  );
}
/** The last word on a page: what to do next, beside a photo that is left clear. */
export function Invite({ title, text = "Share a few details and we will contact you.", photo = "/photos/blp-anakapalli-4k.jpg", alt = "" }: { title: string; text?: string; photo?: string; alt?: string }) {
  return (
    <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5">
      <div className="sunbeam grid overflow-hidden rounded-[1.75rem] bg-secondary lg:grid-cols-[5fr_7fr] lg:rounded-[2.25rem]">
        <div className="order-2 flex flex-col justify-center p-6 py-9 md:p-10 lg:order-1 lg:py-14 lg:pr-10 lg:pl-[max(3rem,calc((100vw-72rem)/2-1.25rem))] min-[96rem]:pl-[10.75rem]">
          <Title text={title} tint={title.split(" ").length > 3 ? 2 : 1} className="title-1 max-w-[14ch]" />
          <p className="mt-4 max-w-[34ch] text-lg">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/contact">Contact us</ButtonLink><ButtonLink href="/projects" look="outline">See projects</ButtonLink></div>
        </div>
        <Photo src={photo} alt={alt} sizes="(min-width: 1024px) 42rem, 100vw" className="order-1 aspect-[4/3] rounded-none rounded-bl-[4rem] md:aspect-[2/1] lg:order-2 lg:aspect-auto lg:min-h-[25rem] lg:rounded-bl-none lg:rounded-tl-[7rem]" />
      </div>
    </section>
  );
}
