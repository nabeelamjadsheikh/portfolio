'use client';

import { useState } from 'react';

export function CopyButton({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      aria-live="polite"
    >
      {done ? 'Copied' : children}
    </button>
  );
}
