'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading } from '@/components/ui/heading';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('route_error_boundary', error.digest || 'unknown');
  }, [error.digest]);

  return (
    <main className="flex min-h-screen items-center bg-[#0E2A20] py-24 text-[#F9F4EE]">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <Eyebrow tone="dark">Something went wrong</Eyebrow>
          <Heading as="h1" size="h1" tone="dark" className="mt-3">
            We hit a temporary error.
          </Heading>
          <p className="mt-4 text-sm leading-relaxed text-[#DCE5DA]/82">
            Please try again or return to the home page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="primary"
              size="default"
              className="rounded-full"
              onClick={() => reset()}
            >
              Try again
            </Button>
            <Button
              asChild
              variant="outline"
              size="default"
              className="rounded-full border-[#F9F4EE]/30 text-[#F9F4EE]"
            >
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
