export interface CreateArticleRequest {
    title: string;
    slug?: string;        
    summary: string;
    topic: string;
    coverImage?: string;
    coverAlt?: string;
    content: string;
}