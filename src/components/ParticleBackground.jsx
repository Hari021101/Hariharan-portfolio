import React, { useEffect, useRef } from 'react';

/**
 * ParticleBackground
 * High-performance multi-mode particle system with slow, balanced transitions:
 * 1. 'antigravity'   - Google Antigravity wave streamlines (cyan & electric blue dashes)
 * 2. 'constellation' - Neural Plexus network with dynamic connecting lines & cursor links
 * 3. 'dust'          - Fluid magnetic stardust drifting weightlessly
 * 4. 'matrix'        - Cyber binary code streams & developer syntax
 * 5. 'none'          - Plain blank background
 *
 * Tuned with:
 * - Slow, cinematic transitions (calm fade-in and long, gradual fade-out)
 * - Slow, balanced spread expansion (smoothly blooms outward from the cursor surface)
 * - Harmonious, balanced opacity curve (cosine falloff prevents harsh dropoffs or hotspots)
 */
export default function ParticleBackground({ mode = 'antigravity', isDark = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (mode === 'none') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Color palettes
    const bluePalette = isDark
      ? ['#38bdf8', '#60a5fa', '#3b82f6', '#2563eb', '#6366f1', '#818cf8']
      : ['#0284c7', '#2563eb', '#1d4ed8', '#4f46e5', '#7c3aed'];

    const cyanPalette = isDark
      ? ['#06b6d4', '#22d3ee', '#38bdf8', '#67e8f9', '#a5f3fc']
      : ['#0891b2', '#06b6d4', '#0284c7'];

    const greenPalette = isDark
      ? ['#10b981', '#34d399', '#6ee7b7', '#059669', '#3b82f6']
      : ['#059669', '#10b981', '#047857'];

    const isMobile = window.innerWidth < 768;

    // Build particles based on mode
    let particles = [];

    if (mode === 'antigravity') {
      const cols = isMobile ? 18 : 30;
      const rows = isMobile ? 24 : 34;
      const baseFlowAngle = -Math.PI / 4.8;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const normX = (c + 0.5) / cols;
          const normY = (r + 0.5) / rows;
          const baseX = normX * width + (Math.random() - 0.5) * (width / cols * 0.75);
          const baseY = normY * height + (Math.random() - 0.5) * (height / rows * 0.75);

          particles.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
            orientation: baseFlowAngle + (Math.random() - 0.5) * 0.18,
            phase: Math.random() * Math.PI * 2,
            waveFreq: 0.35 + Math.random() * 0.25, // Slow, peaceful wave oscillation
            waveAmp: 2.5 + Math.random() * 3,
            length: 5 + Math.random() * 6,
            thickness: 1.8 + Math.random() * 1.2,
            alphaMod: 0.8 + Math.random() * 0.2,
            color: bluePalette[Math.floor(Math.random() * bluePalette.length)],
          });
        }
      }
    } else if (mode === 'constellation') {
      const count = isMobile ? 65 : 120;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 1.8 + Math.random() * 2,
          color: bluePalette[Math.floor(Math.random() * bluePalette.length)],
        });
      }
    } else if (mode === 'dust') {
      const count = isMobile ? 120 : 240;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          vx: 0,
          vy: 0,
          radius: 1.2 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.2 + Math.random() * 0.35,
          color: cyanPalette[Math.floor(Math.random() * cyanPalette.length)],
        });
      }
    } else if (mode === 'matrix') {
      const glyphs = ['0', '1', '{', '}', '<', '>', '/', ';', '=', '+'];
      const count = isMobile ? 70 : 130;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          speedY: 0.3 + Math.random() * 0.5,
          char: glyphs[Math.floor(Math.random() * glyphs.length)],
          size: 11 + Math.floor(Math.random() * 6),
          color: greenPalette[Math.floor(Math.random() * greenPalette.length)],
        });
      }
    }

    // Dynamic Activity Controller (Initial Stage is 100% Plain)
    let currentActivity = 0;
    let targetActivity = 0;
    let spreadRadius = 0;
    let targetSpreadRadius = 0;
    let hasMoved = false;
    let idleTimer = null;

    // Generous, balanced spreading radius across the pointing surface
    const maxSpread = isMobile ? 290 : 420;

    const mouse = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      prevX: width * 0.5,
      prevY: height * 0.5,
      vx: 0,
      vy: 0,
      speed: 0,
    };

    const wakeUp = (clientX, clientY) => {
      hasMoved = true;
      mouse.targetX = clientX;
      mouse.targetY = clientY;
      targetActivity = 1;
      targetSpreadRadius = maxSpread;

      // Lingers comfortably for 5 seconds before beginning slow, gentle fade
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetActivity = 0;
        targetSpreadRadius = 0;
      }, 5000);
    };

    const handleMouseMove = (e) => wakeUp(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) wakeUp(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handleMouseLeave = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetActivity = 0;
        targetSpreadRadius = 0;
      }, 1500);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let lastTime = performance.now();
    let globalTime = 0;

    // Main Render Loop
    const render = (currentTime) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      globalTime += dt;

      // SLOW, CALM TRANSITION SPEED:
      // Fade in over ~2.5s and gentle, slow fade out over ~4.5s
      const lerpSpeed = targetActivity > currentActivity ? 0.45 : 0.22;
      currentActivity += (targetActivity - currentActivity) * (lerpSpeed * dt);

      // SLOW, BALANCED SPREAD EXPANSION:
      // Blooms outward slowly across the surface (~2.8s) and gently contracts (~4.5s)
      const spreadSpeed = targetSpreadRadius > spreadRadius ? 0.35 : 0.2;
      spreadRadius += (targetSpreadRadius - spreadRadius) * (spreadSpeed * dt);

      // Plain background when idle
      if (!hasMoved || (currentActivity < 0.002 && spreadRadius < 10)) {
        ctx.clearRect(0, 0, width, height);
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Smooth, gentle mouse tracking easing
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
      mouse.x += (mouse.targetX - mouse.x) * (4.5 * dt);
      mouse.y += (mouse.targetY - mouse.y) * (4.5 * dt);
      mouse.vx = mouse.x - mouse.prevX;
      mouse.vy = mouse.y - mouse.prevY;
      mouse.speed = Math.hypot(mouse.vx, mouse.vy);

      ctx.clearRect(0, 0, width, height);

      // Render based on selected particle mode
      if (mode === 'antigravity') {
        // --- 1. GOOGLE ANTIGRAVITY WAVE STREAMLINES ---
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.baseX - mouse.x;
          const dy = p.baseY - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist > spreadRadius) continue;

          // Gentle, slow traveling ripple wave along streamline
          const ripplePhase = globalTime * p.waveFreq - (dist * 0.0035) + p.phase;
          const waveOffset = Math.sin(ripplePhase) * p.waveAmp;

          // Balanced gentle push around cursor
          const pushRadius = isMobile ? 140 : 190;
          let pushX = 0;
          let pushY = 0;
          if (dist < pushRadius && dist > 0) {
            const pushForce = Math.pow((pushRadius - dist) / pushRadius, 2) * (8 + Math.min(mouse.speed * 0.4, 12));
            pushX = (dx / dist) * pushForce;
            pushY = (dy / dist) * pushForce;
          }

          const targetX = p.baseX + Math.cos(p.orientation) * waveOffset + pushX;
          const targetY = p.baseY + Math.sin(p.orientation) * waveOffset + pushY;

          // Slower, smooth floating physics
          p.vx = (p.vx + (targetX - p.x) * 0.07) * 0.88;
          p.vy = (p.vy + (targetY - p.y) * 0.07) * 0.88;
          p.x += p.vx;
          p.y += p.vy;

          const deflection = Math.max(-0.15, Math.min(0.15, (p.vx - p.vy) * 0.02));
          const effectiveAngle = p.orientation + deflection;

          const halfLen = p.length / 2;
          const cosA = Math.cos(effectiveAngle);
          const sinA = Math.sin(effectiveAngle);

          // Perfectly balanced spread falloff: smooth cosine curve across the entire spread
          const normDist = dist / spreadRadius;
          const spreadBalance = Math.cos(normDist * (Math.PI / 2)); // 1 at center, gently curves to 0 at perimeter
          const waveLuminosity = 0.6 + 0.4 * Math.sin(ripplePhase);

          // Balanced effective alpha across the spread zone
          const effectiveAlpha = Math.min(
            1,
            currentActivity * p.alphaMod * (0.35 + 0.65 * spreadBalance) * waveLuminosity
          );

          if (effectiveAlpha <= 0.005) continue;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p.x - cosA * halfLen, p.y - sinA * halfLen);
          ctx.lineTo(p.x + cosA * halfLen, p.y + sinA * halfLen);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.thickness;
          ctx.lineCap = 'round';
          ctx.globalAlpha = effectiveAlpha;

          if (isDark) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 3 * currentActivity * spreadBalance;
          }

          ctx.stroke();
          ctx.restore();
        }
      } else if (mode === 'constellation') {
        // --- 2. NEURAL NETWORK / PLEXUS CONSTELLATION ---
        const connectionDist = isMobile ? 85 : 125;
        const mouseConnectionDist = isMobile ? 130 : 190;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          const distToMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (distToMouse > spreadRadius) continue;

          // Balanced spread curve
          const normDist = distToMouse / spreadRadius;
          const spreadBalance = Math.cos(normDist * (Math.PI / 2));
          const alpha = currentActivity * (0.35 + 0.65 * spreadBalance);

          // Draw node
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          if (isDark) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 4;
          }
          ctx.fill();
          ctx.restore();

          // Connect to cursor
          if (distToMouse < mouseConnectionDist) {
            const lineAlpha = (1 - distToMouse / mouseConnectionDist) * alpha;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.2;
            ctx.globalAlpha = lineAlpha * 0.85;
            ctx.stroke();
            ctx.restore();
          }

          // Connect to nearby nodes
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const d = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (d < connectionDist) {
              const d2Mouse = Math.hypot(p2.x - mouse.x, p2.y - mouse.y);
              if (d2Mouse > spreadRadius) continue;

              const lineAlpha = (1 - d / connectionDist) * alpha * 0.45;
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = p.color;
              ctx.lineWidth = 0.8;
              ctx.globalAlpha = lineAlpha;
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      } else if (mode === 'dust') {
        // --- 3. FLUID MAGNETIC DUST ---
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const distToMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);

          if (distToMouse > spreadRadius) continue;

          // Slow, gentle fluid swirl
          const angle = Math.atan2(p.y - mouse.y, p.x - mouse.x) + Math.PI / 2;
          const swirlForce = Math.max(0, 1 - distToMouse / spreadRadius) * 1.0;

          p.vx += Math.cos(angle) * swirlForce * 0.03;
          p.vy += Math.sin(angle) * swirlForce * 0.03;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.x += p.vx + Math.sin(globalTime + p.phase) * 0.25;
          p.y += p.vy + Math.cos(globalTime + p.phase) * 0.25;

          const normDist = distToMouse / spreadRadius;
          const spreadBalance = Math.cos(normDist * (Math.PI / 2));
          const alpha = currentActivity * (0.35 + 0.65 * spreadBalance) * 0.85;

          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          if (isDark) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 4;
          }
          ctx.fill();
          ctx.restore();
        }
      } else if (mode === 'matrix') {
        // --- 4. CYBER BINARY & CODE STREAM ---
        ctx.font = '12px monospace';
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y += p.speedY;
          if (p.y > height) p.y = -10;

          const distToMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (distToMouse > spreadRadius) continue;

          const normDist = distToMouse / spreadRadius;
          const spreadBalance = Math.cos(normDist * (Math.PI / 2));
          const alpha = currentActivity * (0.35 + 0.65 * spreadBalance) * 0.85;

          ctx.save();
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          if (isDark) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 4;
          }
          ctx.fillText(p.char, p.x, p.y);
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, isDark]);

  if (mode === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      className="antigravity-particles-canvas"
      aria-hidden="true"
    />
  );
}
