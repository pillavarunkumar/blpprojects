/** The welcome poppers run through 1 January 2027, 11:59 PM in India, then stop by themselves. */
export const WELCOME_ENDS = Date.parse("2027-01-02T00:00:00+05:30");
export const WELCOME_KEY = "blp-welcomed";
/** Whether to welcome this visitor: only before the end, and only if they have not been welcomed. */
export const shouldWelcome = (now: number, seen: string | null) => now < WELCOME_ENDS && !seen;
