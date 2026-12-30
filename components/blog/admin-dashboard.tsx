'use client';

import { useState, useTransition } from 'react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ExternalLink, Eye, EyeOff, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  adminLogoutAction,
  createPostAction,
  deletePostAction,
  togglePostPublishedAction,
  updatePostAction,
} from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { postSchema, type PostFormValues } from '@/lib/validation/post';
import type { BlogPost } from '@/types/blog';

const EMPTY_DEFAULTS: PostFormValues = {
  title: '',
  category: '',
  read_time: '',
  author: '',
  summary: '',
  content: '',
  published: true,
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function AdminDashboard({ initialPosts }: { initialPosts: BlogPost[] }) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: EMPTY_DEFAULTS,
  });

  const startEditing = (post: BlogPost) => {
    setEditingPost(post);
    reset({
      title: post.title,
      category: post.category,
      read_time: post.read_time,
      author: post.author,
      summary: post.summary,
      content: post.content,
      published: post.published,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditing = () => {
    setEditingPost(null);
    reset(EMPTY_DEFAULTS);
  };

  const onSubmit = async (values: PostFormValues) => {
    const result = editingPost
      ? await updatePostAction(editingPost.id, values)
      : await createPostAction(values);

    if (!result.ok) {
      if (result.fieldErrors) {
        for (const [key, msg] of Object.entries(result.fieldErrors)) {
          if (msg) setError(key as keyof PostFormValues, { message: msg });
        }
      }
      toast.error(result.message);
      return;
    }

    if (result.post) {
      const saved = result.post;
      if (editingPost) {
        setPosts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
        toast.success('Post updated.');
        setEditingPost(null);
      } else {
        setPosts((prev) => [saved, ...prev]);
        toast.success('Post created.');
      }
      reset(EMPTY_DEFAULTS);
    }
  };

  const handleTogglePublished = (post: BlogPost) => {
    startTransition(async () => {
      const result = await togglePostPublishedAction(post.id, !post.published);
     if (!result.ok) {
        toast.error(result.message);
        return;
      }
      if (!result.post) {
        toast.error('Could not update visibility. Please try again.');
        return;
      }
      const updated = result.post;
      setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      toast.success(updated.published ? 'Post published.' : 'Post hidden.');
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    startTransition(async () => {
      const result = await deletePostAction(target.id);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      setPosts((prev) => prev.filter((p) => p.id !== target.id));
      if (editingPost?.id === target.id) cancelEditing();
      setDeleteTarget(null);
      toast.success('Post deleted.');
    });
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0E2A20]/12 pb-6">
        <Button asChild variant="outline" size="sm" className="rounded-full">
          <Link href="/blog">
            <span>View public blog</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Button>
        <form action={adminLogoutAction}>
          <Button type="submit" variant="outlineDark" size="sm" className="rounded-full">
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </Button>
        </form>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] p-6 shadow-[var(--shadow-soft-md)] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#0E2A20]/10 pb-4">
              <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
                {editingPost ? 'Edit post' : 'New post'}
              </h2>
              {editingPost ? (
                <Button type="button" variant="ghostDark" size="sm" onClick={cancelEditing}>
                  Cancel edit
                </Button>
              ) : null}
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="post-title">Title</Label>
                <Input id="post-title" className="rounded-[16px]" {...register('title')} />
                {errors.title ? <p className="text-xs text-[#8C2D19]">{errors.title.message}</p> : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="post-category">Category</Label>
                  <Input id="post-category" className="rounded-[16px]" {...register('category')} />
                  {errors.category ? <p className="text-xs text-[#8C2D19]">{errors.category.message}</p> : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-read-time">Read time</Label>
                  <Input id="post-read-time" placeholder="5 min read" className="rounded-[16px]" {...register('read_time')} />
                  {errors.read_time ? <p className="text-xs text-[#8C2D19]">{errors.read_time.message}</p> : null}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="post-author">Author</Label>
                <Input id="post-author" className="rounded-[16px]" {...register('author')} />
                {errors.author ? <p className="text-xs text-[#8C2D19]">{errors.author.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="post-summary">Summary</Label>
                <Textarea id="post-summary" rows={3} className="rounded-[16px]" {...register('summary')} />
                {errors.summary ? <p className="text-xs text-[#8C2D19]">{errors.summary.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="post-content">Full content</Label>
                <Textarea
                  id="post-content"
                  rows={8}
                  placeholder="Separate paragraphs with a blank line."
                  className="rounded-[16px]"
                  {...register('content')}
                />
                {errors.content ? <p className="text-xs text-[#8C2D19]">{errors.content.message}</p> : null}
              </div>

              <div className="flex items-center gap-3 rounded-[16px] border border-[#0E2A20]/12 bg-[#F9F4EE] p-4">
                <Controller
                  name="published"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      id="post-published"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(checked === true)}
                    />
                  )}
                />
                <Label htmlFor="post-published" className="cursor-pointer text-sm font-normal text-[#0E2A20]">
                  Publish immediately
                </Label>
              </div>

              <Button type="submit" variant="solid" size="lg" disabled={isSubmitting} className="h-12 w-full rounded-full">
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Saving...' : editingPost ? 'Save changes' : 'Create post'}</span>
              </Button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[24px] border border-[#0E2A20]/14 bg-[#FFFFFF] p-6 shadow-[var(--shadow-soft-md)] sm:p-8">
            <h2 className="mb-6 border-b border-[#0E2A20]/10 pb-4 font-[family-name:var(--font-poppins)] text-xl font-semibold text-[#0E2A20]">
              Posts ({posts.length})
            </h2>

            {posts.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[#0E2A20]/20 bg-[#F9F4EE] p-8 text-center text-sm text-[#224F3B]">
                No blog posts yet. Add your first post using the form.
              </div>
            ) : (
              <ul className="space-y-4">
                {posts.map((post) => (
                  <li key={post.id} className="rounded-[16px] border border-[#0E2A20]/12 bg-[#F9F4EE] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#224F3B]">
                        {post.category} · {post.read_time}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          post.published ? 'bg-[#224F3B] text-[#F9F4EE]' : 'bg-[#DCE5DA] text-[#0E2A20]'
                        }`}
                      >
                        {post.published ? 'Published' : 'Hidden'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-poppins)] text-base font-semibold text-[#0E2A20]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#224F3B]/80">
                      /{post.slug} · {post.author} · {formatDate(post.created_at)}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0E2A20]/10 pt-3">
                      <Button type="button" variant="outlineDark" size="sm" onClick={() => startEditing(post)} className="rounded-full">
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outlineDark"
                        size="sm"
                        disabled={isPending}
                        onClick={() => handleTogglePublished(post)}
                        className="rounded-full"
                      >
                        {post.published ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{post.published ? 'Hide' : 'Show'}</span>
                      </Button>
                      <Button
                        type="button"
                        variant="ghostDark"
                        size="sm"
                        disabled={isPending}
                        onClick={() => setDeleteTarget(post)}
                        className="rounded-full text-[#8C2D19] hover:bg-[#8C2D19]/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Delete</span>
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <Dialog open={Boolean(deleteTarget)} onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}>
        <DialogContent className="rounded-[24px]">
          <DialogTitle className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
            Delete post?
          </DialogTitle>
          <DialogDescription>
            {deleteTarget ? `"${deleteTarget.title}" will be permanently removed.` : ''}
          </DialogDescription>
          <div className="mt-4 flex justify-end gap-3">
            <Button type="button" variant="outlineDark" size="sm" onClick={() => setDeleteTarget(null)} className="rounded-full">
              Cancel
            </Button>
            <Button
              type="button"
              variant="dark"
              size="sm"
              disabled={isPending}
              onClick={handleConfirmDelete}
              className="rounded-full bg-[#8C2D19] text-[#F9F4EE] hover:bg-[#6E2112]"
            >
              {isPending ? 'Deleting...' : 'Delete post'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}