'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#0E2A20] p-8 text-center text-[#F9F4EE]">
        <h1 className="text-3xl font-semibold">We hit a temporary error.</h1>
        <p className="mt-3 max-w-md text-sm text-[#DCE5DA]">
          Please refresh the page or try again in a moment.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-full bg-[#EFB748] px-6 py-3 text-sm font-semibold text-[#0E2A20]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
