import {
  createSupabasePostsAdminClient,
  createSupabasePostsPublicClient,
} from '@/lib/supabase/posts';
import type { BlogPost, PublicBlogPostSummary } from '@/types/blog';

export async function getPublishedPosts(): Promise<PublicBlogPostSummary[]> {
  const supabase = createSupabasePostsPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('posts')
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('blog_public_list_error', error.code || 'unknown');
    return [];
  }

  return (data ?? []) as PublicBlogPostSummary[];
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createSupabasePostsPublicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('posts')
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary, content, published')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('blog_public_detail_error', error.code || 'unknown');
    return null;
  }

  return (data as BlogPost | null) ?? null;
}

export async function getPublishedPostsForSitemap(): Promise<
  Pick<BlogPost, 'slug' | 'created_at' | 'updated_at'>[]
> {
  const supabase = createSupabasePostsPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('posts')
    .select('slug, created_at, updated_at')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('blog_sitemap_error', error.code || 'unknown');
    return [];
  }

  return (data ?? []) as Pick<BlogPost, 'slug' | 'created_at' | 'updated_at'>[];
}

export async function getAllPostsForAdmin(): Promise<BlogPost[]> {
  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('posts')
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary, content, published')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('blog_admin_list_error', error.code || 'unknown');
    return [];
  }

  return (data ?? []) as BlogPost[];
}