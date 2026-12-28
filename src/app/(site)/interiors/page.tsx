import { pageMeta } from "@/presenters/seo";
import { MAKEOVER } from "@/models/content";
import { Title } from "@/views/arrive";
import { Compare } from "@/views/compare";
import { Rooms } from "@/views/rooms";
import { WorkPage } from "@/views/work-page";
export const metadata = pageMeta({ title: "Interior Design in Visakhapatnam", description: "Interior design, modular kitchens, wardrobes, false ceilings and 3D views by BLP Luxury Projects in Visakhapatnam, Vijayawada and Hyderabad.", path: "/interiors", photo: "/photos/blp-living-4k.jpg" });
export default async function Page({ searchParams }: PageProps<"/interiors">) {
  return (
    <WorkPage mode="interiors" service={(await searchParams).service}>
      <section className="section bg-muted"><div className="wrap"><Title text="Before and after" tint={2} /><p className="mt-2 mb-7 text-muted-foreground lg:text-lg">One living room. Drag to compare.</p><Compare {...MAKEOVER} /></div></section>
      <section className="wrap section pb-0"><Title text="Room by room" tint={2} /><p className="mt-2 mb-7 text-muted-foreground lg:text-lg">Choose a room to open it.</p><Rooms first="bedroom" /></section>
    </WorkPage>
  );
}
