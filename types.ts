import { Timestamp } from 'firebase/firestore';

export interface Article {
  id: string;
  title: string;
  summary: string;
  body: string;
  imageUrl: string;
  author: string;
  publishedDate: Timestamp;
  views: number;
  category: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  content: string;
  timestamp: Timestamp;
}