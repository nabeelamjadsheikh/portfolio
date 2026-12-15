'use client';

import { useEffect } from 'react';

/**
 * Scroll reveals without a flash: elements already on screen stay as rendered, the rest
 * are armed (hidden) and then released once, as they enter the viewport.
 * With JS off or reduced motion, nothing is ever hidden.
 */
export function Reveals() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.setAttribute('data-armed', '');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
