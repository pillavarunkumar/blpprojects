import Link from "next/link";
import { ratingOf } from "@/models/review";
import { requireAdmin } from "@/models/server/auth";
import { savedReviews } from "@/models/server/reviews";
import { AdminHead } from "@/views/admin-head";
import { ButtonLink } from "@/views/bits";
export default async function Page({ searchParams }: PageProps<"/admin/reviews">) {
  await requireAdmin();
  const list = await savedReviews();
  return <><AdminHead title="Reviews" query={await searchParams}><ButtonLink href="/admin/reviews/new" size="default">Add review</ButtonLink></AdminHead>
    {list.length ? <><p className="mb-6">These show on the home page, newest first.</p><ul className="divide-y border-y">{list.map((r) => <li key={r.id} className="py-4"><div className="flex flex-wrap justify-between gap-x-6"><Link href={`/admin/reviews/${r.id}`} className="textlink text-lg">{r.name}</Link><span>{ratingOf(r.stars)}</span></div><p className="mt-1 line-clamp-2 max-w-[70ch] text-muted-foreground">{r.text}</p></li>)}</ul></>
      : <p className="max-w-[60ch] text-lg">No reviews yet. When a client sends you one, add it here in their own words.</p>}</>;
}
