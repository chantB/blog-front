export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  topic: string;
  publishedAt: string;
  coverImage: string | null;
  coverAlt: string | null;
}