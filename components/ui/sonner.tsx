'use client';

import { Toaster as Sonner } from 'sonner';

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#0E2A20',
          color: '#F9F4EE',
          border: '1px solid rgba(249, 244, 238, 0.16)',
          borderRadius: '16px',
          fontFamily: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif',
        },
      }}
    />
  );
}
