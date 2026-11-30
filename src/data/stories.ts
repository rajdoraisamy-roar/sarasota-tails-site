/**
 * Long-form stories for this market. This array stays empty until a human
 * has re-checked the facts the same day a piece is published. Unpublished
 * drafts are not site content and must not be committed here.
 */
export interface Story {
  slug: string;
  title: string;
  date: string;
  summary: string;
  /** Lead with a named place, person, or animal when one is verified. */
  place?: string;
  bodyHtml: string;
  verified: boolean;
}

export const stories: Story[] = [];
