'use client';

import { useEffect } from 'react';

/**
 * Attaches scroll-reveal behaviour to every `.reveal` element in the rendered
 * document. Keeping this as one controller preserves the authored markup
 * (no wrapper divs) while still scoping observers to the client.
 */
export default function RevealController() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' }
    );

    items.forEach((item, index) => {
      item.style.transitionDelay = `${(index % 4) * 0.06}s`;
      observer.observe(item);
    });

    const fallback = () => {
      items.forEach((item) => {
        if (
          !item.classList.contains('is-visible') &&
          item.getBoundingClientRect().top < window.innerHeight &&
          item.getBoundingClientRect().bottom > 0
        ) {
          item.classList.add('is-visible');
        }
      });
    };

    fallback();
    document.documentElement.classList.add('reveal-ready');
    window.addEventListener('load', fallback);
    window.addEventListener('scroll', fallback, { passive: true });
    window.addEventListener('resize', fallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('load', fallback);
      window.removeEventListener('scroll', fallback);
      window.removeEventListener('resize', fallback);
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return null;
}
