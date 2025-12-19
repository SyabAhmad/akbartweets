export interface Post {
  _id: string;
  title?: string;
  content: string;
  author: string;
  type: 'text' | 'link' | 'image';
  tags: string[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
