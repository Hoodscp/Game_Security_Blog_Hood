export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  author: string;
  coverImage?: string;
  featured?: boolean;
  readingTime: string;
}

export interface TableOfContentItem {
  id: string;
  text: string;
  level: number;
}

export interface CategoryTreeNode {
  name: string;
  count: number;
  posts: { slug: string; title: string }[];
}

export interface PostDetail extends PostMetadata {
  contentHtml: string;
  toc: TableOfContentItem[];
}
