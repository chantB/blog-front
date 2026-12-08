import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
  },
  {
    path: 'topics/:slug',
    loadComponent: () => import('./pages/topic-page/topic-page').then(m => m.TopicPage),
  },
  {
    path: 'articles/:slug',
    loadComponent: () =>
      import('./pages/article-detail/article-detail').then(m => m.ArticleDetail),
  },
  {
    path: 'admin/articles/new',
    loadComponent: () =>
      import('./pages/create-article/create-article').then(m => m.CreateArticle),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound),
  },
];