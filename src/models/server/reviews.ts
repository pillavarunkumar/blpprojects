import "server-only";
import { FIRST_REVIEWS } from "../client-reviews";
import { putReview, type Review } from "../review";
import { getSetting, savedStudio, setSetting } from "./settings";

/** Newest first. A review saved in Studio details before this list existed is kept. */
export async function savedReviews(): Promise<Review[]> {
  const list = await getSetting<Review[] | null>("reviews", null);
  if (list) return list;
  const { review, reviewBy } = await savedStudio();
  return review ? [{ id: "first", text: review, name: reviewBy || "BLP client", place: "", stars: 0 }, ...FIRST_REVIEWS] : FIRST_REVIEWS;
}
/** For the website, which still opens if the database cannot be reached. */
export const listReviews = () => savedReviews().catch((e: Error): Review[] => { console.error("Reviews not read:", e.message); return []; });
export const saveReview = async (r: Review) => setSetting("reviews", putReview(await savedReviews(), r));
export const deleteReview = async (id: string) => setSetting("reviews", (await savedReviews()).filter((r) => r.id !== id));
