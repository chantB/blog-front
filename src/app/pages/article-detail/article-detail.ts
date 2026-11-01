import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { ArticleService } from '../../services/article.service';

@Component({
  selector: 'app-article-detail',
  imports: [RouterLink, DatePipe, MarkdownComponent],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.css',
})
export class ArticleDetail {
  private readonly articleService = inject(ArticleService);

  readonly slug = input.required<string>();

  readonly article = computed(() => this.articleService.getBySlug(this.slug()));

  readonly topicName = computed(() => {
    const a = this.article();
    return a ? this.articleService.getTopicName(a.topic) : '';
  });
}