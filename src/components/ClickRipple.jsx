import React, { useEffect, useRef } from 'react';

/**
 * Renders subtle expanding neon pulse rings at pointer click coordinates.
 * Purely decorative, zero pointer blocking, automatically disabled for reduced motion.
 */
export default function ClickRipple() {
  const containerRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const handlePointerDown = (e) => {
      const container = containerRef.current;
      if (!container) return;

      const ring = document.createElement('span');
      ring.className = 'click-ripple-ring';
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      container.appendChild(ring);

      ring.addEventListener(
        'animationend',
        () => {
          ring.remove();
        },
        { once: true }
      );
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return <div ref={containerRef} className="click-ripple-layer" aria-hidden="true" />;
}

