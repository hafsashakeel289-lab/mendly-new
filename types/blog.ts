export interface BlogPost {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  read_time: string;
  summary: string;
  content: string;
  published: boolean;
}

export type PublicBlogPostSummary = Pick<
  BlogPost,
  'id' | 'created_at' | 'updated_at' | 'title' | 'slug' | 'category' | 'author' | 'read_time' | 'summary'
>;