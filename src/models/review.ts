/** What a client said, in their own words. */
export interface Review { id: string; text: string; name: string; place: string; /** 1 to 5, or 0 when the client gave no rating. */ stars: number; /** A square picture of the client, in /public. */ photo?: string }
export const RATINGS = ["No rating", "5 stars", "4 stars", "3 stars", "2 stars", "1 star"] as const;
export const ratingOf = (stars: number) => RATINGS.find((r) => stars > 0 && r.startsWith(String(stars))) ?? RATINGS[0];
export const starsOf = (rating: string) => (RATINGS.includes(rating as never) ? Number.parseInt(rating) || 0 : 0);

export function checkReview(r: Omit<Review, "id">, agreed: boolean): string | null {
  if (r.text.length < 10) return "Enter what the client said.";
  if (r.name.length < 2) return "Enter the client’s name.";
  return agreed ? null : "Tick the box to confirm this is a real review.";
}
/** Adds a review at the top, or changes the one with the same id. */
export const putReview = (list: Review[], r: Review): Review[] =>
  list.some((x) => x.id === r.id) ? list.map((x) => (x.id === r.id ? r : x)) : [r, ...list];
