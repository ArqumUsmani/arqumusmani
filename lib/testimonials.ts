import data from "@/data/testimonials.json";

/**
 * LinkedIn recommendations, shown word for word. Filled by
 *   node scripts/import-linkedin-recommendations.mjs <Recommendations_Received.csv>
 * from LinkedIn's data export (Settings → Data privacy → Get a copy of your
 * data → Recommendations). Hand edits survive a re-import: `linkedin`,
 * `featured` and `hidden` are kept for anyone already in the file.
 * Until the file has an entry, the section and its nav entry don't render.
 */
export type Testimonial = {
  id: string;
  name: string;
  /** Their job title when they wrote it. */
  title?: string;
  company?: string;
  /** e.g. "Managed Arqum directly" — optional, added by hand. */
  relationship?: string;
  /** ISO date the recommendation was written (YYYY-MM-DD). */
  date?: string;
  text: string;
  /** Their LinkedIn profile URL — optional, added by hand. */
  linkedin?: string;
  /** Shown first. */
  featured?: boolean;
  /** Kept in the file, not shown. */
  hidden?: boolean;
};

export const TESTIMONIALS: Testimonial[] = (data as Testimonial[])
  .filter((t) => !t.hidden && t.text?.trim() && t.name?.trim())
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (b.date ?? "").localeCompare(a.date ?? ""));
