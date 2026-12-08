import { Article } from '../models/article.model';

export const ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'getting-started-with-angular',
    title: 'Getting started with Angular 21',
    summary: 'What I learned setting up my first Angular project.',
    topic: 'angular-web',
    publishedAt: '2026-10-10',
    coverImage: '/images/covers/lawrence-darabie.jpg',
    coverAlt: 'Angular logo on a dark background',
    content: `Angular 21 ships with standalone components, signals and zoneless change detection by default.

## Creating the project

Run this command:

\`\`\`bash
npx @angular/cli@21 new my-app
\`\`\`

## What surprised me

- Almost no boilerplate
- Signals instead of RxJS for simple state

> Tip: keep components small and dumb.
`,
  },
  {
    id: '2',
    slug: 'vector-databases-explained',
    title: 'Vector databases, explained simply',
    summary: 'What a vector database is and why it matters for AI search.',
    topic: 'ai-data',
    publishedAt: '2026-10-05',
    coverImage: '/images/covers/lawrence-darabie.jpg',
    coverAlt: 'Abstract points connected in space',
    content: `A vector database stores data as numbers that capture meaning.

## Why it matters

Searching by meaning instead of keywords.
`,
  },
];