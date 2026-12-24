import Image from "next/image";
import Link from "next/link";
import { SERVICE_GROUPS } from "@/models/content";

const PHOTOS: Record<string, string> = { Construction: "/photos/blp-scaffold-4k.jpg", Interiors: "/photos/blp-kitchen-4k.jpg" };
/** The two things we do, and where. */
export function ServicePanels({ photos = PHOTOS }: { photos?: Record<string, string> }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {SERVICE_GROUPS.map((g) => (
        <Link key={g.title} href={`/services?show=${g.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-secondary outline-offset-4 lg:aspect-[3/2]">
          <Image src={photos[g.title]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]" />
          <span className="absolute right-4 bottom-4 left-4 rounded-xl bg-background px-5 py-4 lg:right-auto">
            <span className="title-2 block font-heading leading-tight text-heading">{g.title}</span><span className="mt-1 block text-muted-foreground">{g.areas.join(", ")}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
