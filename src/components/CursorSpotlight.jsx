import React, { useEffect, useState, useRef } from 'react';

export default function CursorSpotlight() {
  const [visible, setVisible] = useState(false);
  const spotlightRef = useRef(null);
  const targetPos = useRef({ x: -200, y: -200 });
  const currentPos = useRef({ x: -200, y: -200 });
  const animFrameId = useRef(null);

  useEffect(() => {
    // Only enable on pointer devices that support hover
    if (window.matchMedia('(hover: none)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth lerp (linear interpolation) for fluid spotlight movement
    const updatePosition = () => {
      const ease = 0.15;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      animFrameId.current = requestAnimationFrame(updatePosition);
    };

    animFrameId.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [visible]);

  return (
    <div 
      className={`cursor-spotlight-wrapper ${visible ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <div ref={spotlightRef} className="cursor-spotlight-orb" />
    </div>
  );
}
