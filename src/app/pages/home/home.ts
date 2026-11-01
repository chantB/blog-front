import { Component, inject } from '@angular/core';
import { ArticleCard } from '../../components/article-card/article-card';
import { TopicChip } from '../../components/topic-chip/topic-chip';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-home',
  imports: [TopicChip, ArticleCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly articleService = inject(ArticleService);

  readonly topics = this.articleService.getTopics();
  readonly articles = this.articleService.getLatest(6);

  topicName(slug: string): string {
    return this.articleService.getTopicName(slug);
  }
}