import { Component, inject } from '@angular/core';
import { ArticleCard } from '../../components/article-card/article-card';
import { TopicChip } from '../../components/topic-chip/topic-chip';
import { ArticleService } from '../../services/article.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [TopicChip, ArticleCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly articleService = inject(ArticleService);

  readonly topics = this.articleService.getTopics();

  readonly articles = toSignal(
    this.articleService.getLatest(6).pipe(catchError(() => of([]))),
  );

  topicName(slug: string): string {
    return this.articleService.getTopicName(slug);
  }
}