import { Injectable } from '@angular/core';
import { ARTICLES } from '../data/articles.data';
import { TOPICS } from '../data/topics.data';
import { Article } from '../models/article.model';
import { Topic } from '../models/topic.model';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  getTopics(): Topic[] {
    return TOPICS;
  }

  getTopicName(slug: string): string {
    return TOPICS.find(t => t.slug === slug)?.name ?? slug;
  }

  getLatest(limit = 6): Article[] {
    return [...ARTICLES]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, limit);
  }

  getByTopic(topicSlug: string): Article[] {
    return this.getLatest(ARTICLES.length).filter(a => a.topic === topicSlug);
  }

  getBySlug(slug: string): Article | undefined {
    return ARTICLES.find(a => a.slug === slug);
  }
}