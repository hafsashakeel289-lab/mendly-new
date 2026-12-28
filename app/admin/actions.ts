'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { slugifyTitle } from '@/lib/blog/slug';
import {
  clearAdminSessionCookie,
  clearFailedAdminLogins,
  isAdminAuthenticated,
  isAdminLoginRateLimited,
  recordFailedAdminLogin,
  setAdminSessionCookie,
  verifyAdminPassword,
} from '@/lib/security/admin-auth';
import { extractClientIp } from '@/lib/security/form-guard';
import { createSupabasePostsAdminClient } from '@/lib/supabase/posts';
import {
  adminLoginSchema,
  postSchema,
  type PostFormValues,
} from '@/lib/validation/post';
import type { BlogPost } from '@/types/blog';

export type AdminLoginResult = { ok: true } | { ok: false; message: string };

export type PostActionResult =
  | { ok: true; post?: BlogPost }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<keyof PostFormValues, string>>;
    };

export async function adminLoginAction(raw: {
  password: string;
}): Promise<AdminLoginResult> {
  const headerStore = await headers();
  const ip = extractClientIp((name) => headerStore.get(name)) ?? 'unknown';

  if (isAdminLoginRateLimited(ip)) {
    return { ok: false, message: 'Too many failed attempts. Please try again later.' };
  }

  const parsed = adminLoginSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? 'Enter your password.' };
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    recordFailedAdminLogin(ip);
    return { ok: false, message: 'Invalid password.' };
  }

  const setOk = await setAdminSessionCookie();
  if (!setOk) {
    return { ok: false, message: 'Unable to sign in right now. Please try again.' };
  }

  clearFailedAdminLogins(ip);
  return { ok: true };
}

export async function adminLogoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect('/admin/login');
}

async function generateUniqueSlug(title: string): Promise<string | null> {
  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return null;

  const base = slugifyTitle(title);
  const { data, error } = await supabase
    .from('posts')
    .select('slug')
    .ilike('slug', `${base}%`);

  if (error) {
    console.error('blog_slug_lookup_error', error.code || 'unknown');
    return null;
  }

  const existing = new Set((data ?? []).map((row: { slug: string }) => row.slug));
  if (!existing.has(base)) return base;

  let counter = 2;
  while (existing.has(`${base}-${counter}`)) counter += 1;
  return `${base}-${counter}`;
}

export async function createPostAction(
  rawInput: PostFormValues,
): Promise<PostActionResult> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: 'Session expired. Please sign in again.' };
  }

  const parsed = postSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof PostFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof PostFormValues | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: 'Please review the highlighted fields.', fieldErrors };
  }

  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return { ok: false, message: 'Unable to save post right now.' };

  const slug = await generateUniqueSlug(parsed.data.title);
  if (!slug) return { ok: false, message: 'Unable to save post right now.' };

  const { data, error } = await supabase
    .from('posts')
    .insert({ ...parsed.data, slug })
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary, content, published')
    .single();

  if (error || !data) {
    console.error('blog_create_error', error?.code || 'unknown');
    return { ok: false, message: 'Could not save the post. Please try again.' };
  }

  const created = data as BlogPost;
  revalidatePath('/blog');
  revalidatePath(`/blog/${created.slug}`);
  revalidatePath('/admin');
  return { ok: true, post: created };
}

export async function updatePostAction(
  id: string,
  rawInput: PostFormValues,
): Promise<PostActionResult> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: 'Session expired. Please sign in again.' };
  }

  const parsed = postSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof PostFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof PostFormValues | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, message: 'Please review the highlighted fields.', fieldErrors };
  }

  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return { ok: false, message: 'Unable to update post right now.' };

  const { data, error } = await supabase
    .from('posts')
    .update({ ...parsed.data })
    .eq('id', id)
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary, content, published')
    .single();

  if (error || !data) {
    console.error('blog_update_error', error?.code || 'unknown');
    return { ok: false, message: 'Could not update the post. Please try again.' };
  }

  const updated = data as BlogPost;
  revalidatePath('/blog');
  revalidatePath(`/blog/${updated.slug}`);
  revalidatePath('/admin');
  return { ok: true, post: updated };
}

export async function togglePostPublishedAction(
  id: string,
  nextPublished: boolean,
): Promise<PostActionResult> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: 'Session expired. Please sign in again.' };
  }

  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return { ok: false, message: 'Unable to update visibility right now.' };

  const { data, error } = await supabase
    .from('posts')
    .update({ published: nextPublished })
    .eq('id', id)
    .select('id, created_at, updated_at, title, slug, category, author, read_time, summary, content, published')
    .single();

  if (error || !data) {
    console.error('blog_toggle_error', error?.code || 'unknown');
    return { ok: false, message: 'Could not update visibility. Please try again.' };
  }

  const updated = data as BlogPost;
  revalidatePath('/blog');
  revalidatePath(`/blog/${updated.slug}`);
  revalidatePath('/admin');
  return { ok: true, post: updated };
}

export async function deletePostAction(id: string): Promise<PostActionResult> {
  if (!(await isAdminAuthenticated())) {
    return { ok: false, message: 'Session expired. Please sign in again.' };
  }

  const supabase = createSupabasePostsAdminClient();
  if (!supabase) return { ok: false, message: 'Unable to delete post right now.' };

  const { data: existing } = await supabase
    .from('posts')
    .select('slug')
    .eq('id', id)
    .maybeSingle();

  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) {
    console.error('blog_delete_error', error.code || 'unknown');
    return { ok: false, message: 'Could not delete the post. Please try again.' };
  }

  revalidatePath('/blog');
  if (existing && typeof existing.slug === 'string') {
    revalidatePath(`/blog/${existing.slug}`);
  }
  revalidatePath('/admin');
  return { ok: true };
}