import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { Article } from '../../models/article.model';
import { ArticleService } from '../../services/article.service';

type State =
  | { status: 'loading' }
  | { status: 'ready'; article: Article }
  | { status: 'notFound' }
  | { status: 'error' };

@Component({
  selector: 'app-article-detail',
  imports: [RouterLink, DatePipe, MarkdownComponent],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.css',
})
export class ArticleDetail {
  private readonly articleService = inject(ArticleService);

  readonly slug = input.required<string>();

  readonly state = toSignal(
    toObservable(this.slug).pipe(
      switchMap(slug =>
        this.articleService.getBySlug(slug).pipe(
          map((article): State => ({ status: 'ready', article })),
          catchError((err: HttpErrorResponse) =>
            of<State>({ status: err.status === 404 ? 'notFound' : 'error' }),
          ),
          startWith<State>({ status: 'loading' }),
        ),
      ),
    ),
    { initialValue: { status: 'loading' } as State },
  );

  readonly article = computed(() => {
    const s = this.state();
    return s.status === 'ready' ? s.article : null;
  });

  readonly topicName = computed(() => {
    const a = this.article();
    return a ? this.articleService.getTopicName(a.topic) : '';
  });
}