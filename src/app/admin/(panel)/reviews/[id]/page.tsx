import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/models/server/auth";
import { savedReviews } from "@/models/server/reviews";
import { DeleteButton, ReviewForm } from "@/views/admin";
import { AdminHead } from "@/views/admin-head";
import { removeReview } from "../../../actions";
export default async function Page({ params }: PageProps<"/admin/reviews/[id]">) {
  await requireAdmin();
  const { id } = await params, r = id === "new" ? null : (await savedReviews()).find((x) => x.id === id);
  if (id !== "new" && !r) notFound();
  return <><Link href="/admin/reviews" className="textlink mb-5 inline-block">All reviews</Link><AdminHead title={r ? r.name : "Add review"} query={{}} /><ReviewForm r={r ?? null} />{r && <div className="mt-10"><DeleteButton what="review" detail="This removes it from the website for good." action={removeReview.bind(null, r.id)} /></div>}</>;
}
