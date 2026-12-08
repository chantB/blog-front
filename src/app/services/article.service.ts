import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject  } from '@angular/core';
import { Observable } from 'rxjs';

import { TOPICS } from '../data/topics.data';
import { Article } from '../models/article.model';
import { Topic } from '../models/topic.model';
import { CreateArticleRequest } from '../models/create-article-request.model';
import { ArticleSummary } from '../models/article-summary.model';

@Injectable({ providedIn: 'root' })
export class ArticleService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/articles';

  getTopics(): Topic[] {
    return TOPICS;
  }

  getTopicName(slug: string): string {
    return TOPICS.find(t => t.slug === slug)?.name ?? slug;
  }

  getLatest(limit = 6): Observable<ArticleSummary[]> {
    const params = new HttpParams().set('limit', limit);
    return this.http.get<ArticleSummary[]>(this.apiUrl, { params });
  }

  getByTopic(topicSlug: string): Observable<ArticleSummary[]> {
    const params = new HttpParams().set('topic', topicSlug).set('limit', 50);
    return this.http.get<ArticleSummary[]>(this.apiUrl, { params });
  }

  getBySlug(slug: string): Observable<Article> {
    return this.http.get<Article>(`${this.apiUrl}/${encodeURIComponent(slug)}`);
  }

  create(request: CreateArticleRequest): Observable<Article> {
    return this.http.post<Article>(this.apiUrl, request);
  }
}