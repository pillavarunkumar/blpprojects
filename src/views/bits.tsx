import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { PHOTO_ALT } from "@/models/content";
import { cn } from "@/lib/utils";
import { Title } from "./arrive";
import { ContactLink, type Choice } from "./contact-link";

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
/** The top of a page: its name on warm sand, with a real photo that melts into it. Same build as the Home and About tops, only shorter. */
export function PageHead({ title, children, photo, position }: { title: string; children?: React.ReactNode; photo: string; position?: string }) {
  return (
    <section className="mx-auto mb-10 max-w-[96rem] px-3 pt-3 md:px-5 md:pt-4 lg:mb-14">
      <div className="hero-open relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-accent lg:min-h-[26rem] lg:rounded-[2.25rem]">
        <div className="hero-photo head-photo absolute -z-10 overflow-hidden"><Image src={`/photos/${photo}-4k.jpg`} alt={PHOTO_ALT[`/photos/${photo}-4k.jpg`] ?? ""} fill sizes="(min-width: 1024px) 70vw, 100vw" preload className="closer object-cover" style={{ objectPosition: position }} /></div>
        <span aria-hidden="true" className="hero-light head-light absolute inset-0 -z-10" />
        <div className="mx-auto flex w-full max-w-[75.5rem] grow flex-col justify-center px-5 pt-56 pb-8 md:px-7 lg:py-12"><Rise text={title} className="max-w-[24ch]" />{children && <div className="focus-now mt-4 text-lg text-pretty lg:max-w-[40ch]">{children}</div>}</div>
      </div>
    </section>
  );
}
/** The last word on a page: what to do next, beside a photo that is left clear. */
export function Invite({ title, text = "Share a few details and we will contact you.", photo = "/photos/blp-anakapalli-4k.jpg", alt = PHOTO_ALT[photo] ?? "", choice, more = ["/projects", "See projects"] }: { title: string; text?: string; photo?: string; alt?: string; choice?: Choice; more?: [href: string, label: string] }) {
  return (
    <section className="mx-auto max-w-[96rem] px-3 pb-3 md:px-5 md:pb-5">
      <div className="sunbeam @container grid overflow-hidden rounded-[1.75rem] bg-secondary lg:grid-cols-[5fr_7fr] lg:rounded-[2.25rem]">
        <div className="order-2 flex flex-col justify-center px-5 py-9 md:px-7 md:py-10 lg:order-1 lg:py-14 lg:pr-10 lg:pl-[max(1.75rem,calc((100cqw-72rem)/2))]">
          <Title text={title} tint={title.split(" ").length > 3 ? 2 : 1} className="title-1 max-w-[14ch]" />
          <p className="mt-4 max-w-[34ch] text-lg">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3"><ContactLink button="default" choice={choice}>Contact us</ContactLink><ButtonLink href={more[0]} look="outline">{more[1]}</ButtonLink></div>
        </div>
        <Photo src={photo} alt={alt} sizes="(min-width: 1024px) 42rem, 100vw" className="order-1 aspect-[4/3] rounded-none rounded-bl-[4rem] md:aspect-[2/1] lg:order-2 lg:aspect-auto lg:min-h-[25rem] lg:rounded-bl-none lg:rounded-tl-[7rem]" />
      </div>
    </section>
  );
}
