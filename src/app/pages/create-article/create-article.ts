import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';

import { Article } from '../../models/article.model';
import { CreateArticleRequest } from '../../models/create-article-request.model';
import { ArticleService } from '../../services/article.service';

type FieldName =
  | 'title' | 'slug' | 'summary' | 'topic'
  | 'coverImage' | 'coverAlt' | 'content';

@Component({
  selector: 'app-create-article',
  imports: [ReactiveFormsModule, RouterLink, MarkdownComponent],
  templateUrl: './create-article.html',
  styleUrl: './create-article.css',
})
export class CreateArticle {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly articleService = inject(ArticleService);

  readonly topics = this.articleService.getTopics();

  readonly submitting = signal(false);
  readonly serverError = signal('');
  readonly created = signal<Article | null>(null);

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    slug: ['', [Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
    summary: ['', [Validators.required, Validators.maxLength(500)]],
    topic: ['', [Validators.required]],
    coverImage: ['', [Validators.maxLength(500)]],
    coverAlt: ['', [Validators.maxLength(200)]],
    content: ['', [Validators.required]],
  });

  fieldError(name: FieldName): string {
    const control = this.form.controls[name];
    if (!control.touched || !control.errors) return '';

    if (control.errors['required']) return 'This field is required.';
    if (control.errors['maxlength']) {
      return `Maximum ${control.errors['maxlength'].requiredLength} characters.`;
    }
    if (control.errors['pattern']) {
      return 'Lowercase letters, digits and hyphens only (e.g. my-first-article).';
    }
    if (control.errors['server']) return control.errors['server'];
    return '';
  }

  submit(): void {
    this.serverError.set('');
    this.created.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    const request: CreateArticleRequest = {
      title: v.title.trim(),
      slug: v.slug.trim() || undefined,
      summary: v.summary.trim(),
      topic: v.topic,
      coverImage: v.coverImage.trim() || undefined,
      coverAlt: v.coverAlt.trim() || undefined,
      content: v.content,
    };

    this.submitting.set(true);

    this.articleService.create(request).subscribe({
      next: article => {
        this.submitting.set(false);
        this.created.set(article);
        this.form.reset();
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.handleError(err);
      },
    });
  }

  private handleError(err: HttpErrorResponse): void {
    if (err.status === 400 && err.error?.fields) {
      for (const [field, message] of Object.entries<string>(err.error.fields)) {
        this.form.get(field)?.setErrors({ server: message });
      }
      this.form.markAllAsTouched();
    } else if (err.status === 409) {
      this.form.controls.slug.setErrors({ server: 'This slug is already used.' });
      this.form.controls.slug.markAsTouched();
    } else if (err.status === 0) {
      this.serverError.set('Cannot reach the server. Is the API running?');
    } else {
      this.serverError.set('Something went wrong. Please try again.');
    }
  }
}