import { useEffect } from 'react';

/**
 * Scroll-choreographed reveal observer:
 * - Elements smoothly animate in ONLY once they enter the readable viewport.
 * - Elements strictly below the viewport gently reset so scrolling down again replays the entrance,
 *   while content already scrolled above never flickers out.
 * - Also observes dynamically mounted `.reveal-on-scroll` nodes.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          // Never hide pinned hero content
          if (el.hasAttribute('data-reveal-static')) {
            el.classList.add('is-revealed');
            observer.unobserve(el);
            return;
          }

          if (entry.isIntersecting) {
            el.classList.add('is-revealed');
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            // Only reset elements pushed back below the bottom of the screen
            el.classList.remove('is-revealed');
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -70px 0px',
      }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();

    // Watch for newly inserted sections (e.g., conditional renders)
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Subtle scroll-linked parallax offset for ambient orbs
    let rafId = null;
    const updateScrollVars = () => {
      rafId = null;
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY.toFixed(0)}px`);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScrollVars);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollVars();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);
}
