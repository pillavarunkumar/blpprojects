import type { Review } from "./review";

/** The first reviews, as BLP supplied them. Once one is changed in the admin, the saved list is used instead. */
const FIRST: readonly (readonly [name: string, work: string, text: string])[] = [
  ["Dr. Malla Vijay Prasad Garu", "Ex-MLA", "Good work by BLP Luxury Projects. The interior work came out well. Overall, a good experience with the team."],
  ["Ganesh Reddy Garu", "Chairman, Kites Schools", "Had a good experience with BLP. They understood our requirements and worked accordingly. Happy with the interior work."],
  ["Adari Santosh Kumar Garu", "C.I., Police Department", "Nice work and good finishing. The team was approachable and responded whenever required. Satisfied with their work."],
  ["Naidu Garu", "Cement and iron business owner, Pinagadi", "I personally liked their design ideas. They have good options for interiors and the work was done nicely. Good experience."],
  ["Dr. Mounica Garu", "Director, Sri Vishnu Hospital", "Very happy with how the interiors turned out. The designs were nice and the final look was good. Thank you to the BLP team."],
  ["Dr. Venkat Garu", "MD, Ishan Hospital", "Good experience with BLP Luxury Projects. We discussed our requirements and they worked on the design accordingly. The overall outcome was good."],
  ["Srikakulam client", "Income Tax Department", "Recently got our home interiors done by BLP. The work looks good and we are happy with the overall result. Thank you."],
  ["LG Prasad Garu", "Owner, LG Photography", "Being in the photography field, I like things to look good aesthetically. I liked the interior design and the way the space turned out. Good work."],
  ["Gold Anna", "Financier, Rushikonda", "Good interior work. They gave us some nice suggestions and the final output was good. Happy with the experience."],
  ["Sunny", "Software employee, TCS", "Finally got our interiors done! Really liked the overall look. Good designs and nice work by the BLP team."],
  ["Manohar & Pavan", "Software engineers", "We were looking for simple and modern interiors. BLP helped us with the design and execution. Overall, happy with the work."],
  ["Sai & Anupuma", "Gold shop", "We wanted our interiors to look elegant and neat. BLP Luxury Projects helped us with the interiors and we liked the final look. Good experience."],
  ["Maddala Santhosh Kumar", "NRI, chemical engineer (construction)", "Being outside India, I was initially concerned about managing the construction work remotely. BLP Luxury Projects handled the construction project for us. It was good to see the work progressing towards completion. Overall, satisfied with the experience."],
  ["Maddala Raju Garu", "Airport employee (construction)", "Got our house construction done through BLP Luxury Projects. The overall experience was good and the team was supportive. Happy to see our house completed."],
  ["Vijayawada client", "Private employee", "Good experience with BLP Luxury Projects. We liked their interior designs and the way the work turned out. Would definitely consider them again."],
  ["Anakapalli client", "Electrical Department employee", "Got our interior work done by BLP. The designs were good and the final finishing looked nice. Overall, a satisfying experience."],
];
const PHOTOS: Record<string, string> = {
  "Dr. Malla Vijay Prasad Garu": "/clients/malla-vijay-prasad.jpg",
  "Ganesh Reddy Garu": "/clients/ganesh-reddy.jpg",
  "Adari Santosh Kumar Garu": "/clients/adari-santosh-kumar.jpg",
};
export const FIRST_REVIEWS: Review[] = FIRST.map(([name, place, text], i) => ({ id: `first-${i + 1}`, name, place, text, stars: 0, photo: PHOTOS[name] }));
