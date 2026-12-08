import { ArticleSummary } from './article-summary.model';

export interface Article extends ArticleSummary {
  content: string;
}