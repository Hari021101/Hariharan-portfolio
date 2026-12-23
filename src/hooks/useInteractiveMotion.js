import { useEffect } from 'react';

/**
 * High-performance global pointer tracker for:
 * 1. Specular radial border & surface spotlight (--mx, --my) on `.glass-panel`
 * 2. Subtle 3D perspective tilt on `.tilt-card`
 * 3. Magnetic button pull on `.btn-magnetic`
 *
 * Uses a single passive pointermove listener + rAF batching and disables automatically
 * on touch devices or when `prefers-reduced-motion: reduce` is enabled.
 */
export default function useInteractiveMotion() {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return undefined;

    let activeCard = null;
    let activeMagnet = null;
    let rafId = null;
    let lastX = 0;
    let lastY = 0;

    const resetCard = (el) => {
      if (!el) return;
      el.style.removeProperty('--tilt-x');
      el.style.removeProperty('--tilt-y');
      el.style.setProperty('--spot-opacity', '0');
    };

    const resetMagnet = (el) => {
      if (!el) return;
      el.style.removeProperty('--mag-x');
      el.style.removeProperty('--mag-y');
    };

    const update = () => {
      rafId = null;
      const target = document.elementFromPoint(lastX, lastY);

      // Specular glass spotlight + subtle 3D tilt
      const card = target ? target.closest('.glass-panel') : null;
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
      }
      activeCard = card;

      if (card) {
        const rect = card.getBoundingClientRect();
        const relX = lastX - rect.left;
        const relY = lastY - rect.top;
        card.style.setProperty('--mx', `${relX.toFixed(1)}px`);
        card.style.setProperty('--my', `${relY.toFixed(1)}px`);
        card.style.setProperty('--spot-opacity', '1');

        if (card.classList.contains('tilt-card')) {
          const normX = relX / rect.width - 0.5;
          const normY = relY / rect.height - 0.5;
          const maxTilt = 4.5;
          card.style.setProperty('--tilt-x', `${(-normY * maxTilt * 2).toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${(normX * maxTilt * 2).toFixed(2)}deg`);
        }
      }

      // Magnetic button gravity pull
      const magnet = target ? target.closest('.btn-magnetic') : null;
      if (activeMagnet && activeMagnet !== magnet) {
        resetMagnet(activeMagnet);
      }
      activeMagnet = magnet;

      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = lastX - (rect.left + rect.width / 2);
        const dy = lastY - (rect.top + rect.height / 2);
        magnet.style.setProperty('--mag-x', `${(dx * 0.2).toFixed(1)}px`);
        magnet.style.setProperty('--mag-y', `${(dy * 0.26).toFixed(1)}px`);
      }
    };

    const handlePointerMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handlePointerLeave = () => {
      resetCard(activeCard);
      resetMagnet(activeMagnet);
      activeCard = null;
      activeMagnet = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resetCard(activeCard);
      resetMagnet(activeMagnet);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);
}

