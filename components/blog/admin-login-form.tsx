'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { adminLoginAction } from '@/app/admin/actions';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { adminLoginSchema, type AdminLoginValues } from '@/lib/validation/post';

export function AdminLoginForm() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const [serverError, setServerError] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { password: '' },
  });

  const onSubmit = async (values: AdminLoginValues) => {
    setServerError(null);
    const result = await adminLoginAction(values);
    if (result.ok) {
      router.replace('/admin');
      router.refresh();
      return;
    }
    setServerError(result.message);
  };

  return (
    <>
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={prefersReduced ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
      >
        <GlowCard className="border border-[#0E2A20]/14 bg-[#F9F4EE] text-[#0E2A20] shadow-[var(--shadow-soft-dark)] hover:border-[#EFB748]/60">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-7 sm:p-9">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#0E2A20] text-[#EFB748]">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
                  Sign in
                </h2>
                <p className="text-xs text-[#224F3B]">
                  Enter the admin password to manage posts.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    className="text-xs font-medium text-[#224F3B] underline-offset-4 hover:text-[#0E2A20] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    className="rounded-[16px] bg-[#FFFFFF] pr-12"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#224F3B] transition-colors hover:bg-[#DCE5DA] hover:text-[#0E2A20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {errors.password ? (
                  <p className="text-xs text-[#8C2D19]">{errors.password.message}</p>
                ) : null}
              </div>

              {serverError ? (
                <p
                  role="alert"
                  className="rounded-[14px] border border-[#8C2D19]/30 bg-[#8C2D19]/8 px-4 py-3 text-sm text-[#6E2112]"
                >
                  {serverError}
                </p>
              ) : null}

              <Button
                type="submit"
                variant="solid"
                size="lg"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full"
              >
                {isSubmitting ? 'Signing in...' : 'Sign in'}
              </Button>
            </div>
          </form>
        </GlowCard>
      </motion.div>

      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent className="rounded-[24px]">
          <DialogTitle className="font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#0E2A20]">
            Reset admin password
          </DialogTitle>
          <DialogDescription className="space-y-2 text-sm leading-relaxed text-[#224F3B]">
            <span className="block">
              For security, the admin password cannot be reset from this page.
            </span>
            <span className="block">
              To set a new password, update it in your hosting dashboard (or contact the site owner) and redeploy the site. All previous sessions will sign out automatically.
            </span>
          </DialogDescription>
          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              variant="solid"
              size="sm"
              onClick={() => setForgotOpen(false)}
              className="rounded-full"
            >
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}