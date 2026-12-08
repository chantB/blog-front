import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';

import { ArticleCard } from '../../components/article-card/article-card';
import { TopicChip } from '../../components/topic-chip/topic-chip';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-topic-page',
  imports: [RouterLink, ArticleCard, TopicChip],
  templateUrl: './topic-page.html',
  styleUrl: './topic-page.css',
})
export class TopicPage {
  private readonly articleService = inject(ArticleService);

  readonly slug = input.required<string>();

  readonly topics = this.articleService.getTopics();
  readonly topicName = computed(() => this.articleService.getTopicName(this.slug()));

  readonly articles = toSignal(
    toObservable(this.slug).pipe(
      switchMap(slug =>
        this.articleService.getByTopic(slug).pipe(catchError(() => of([]))),
      ),
    ),
  );

  topicNameOf(slug: string): string {
    return this.articleService.getTopicName(slug);
  }
}