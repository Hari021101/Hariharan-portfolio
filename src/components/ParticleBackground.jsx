import React, { useEffect, useRef } from 'react';

/**
 * ParticleBackground
 * Retina-sharp (devicePixelRatio-aware) ambient interactive backgrounds:
 * 1. 'constellation' - (Default) Interactive Neural Constellation with glowing nodes & gradient mesh links
 * 2. 'aurora'        - Flowing translucent silk aurora ribbons reacting softly to cursor position
 * 3. 'antigravity'   - Upgraded Google Antigravity streamlines with visible ambient wave field & cursor glow
 * 4. 'dust'          - Multi-depth parallax bokeh stardust with twinkling depth opacity
 * 5. 'none'          - Plain static background
 */
export default function ParticleBackground({ mode = 'constellation', isDark = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (mode === 'none') return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const isMobile = width < 768;

    const palette = isDark
      ? {
          cyan: '#22d3ee',
          blue: '#3b82f6',
          sky: '#60a5fa',
          indigo: '#6366f1',
          violet: '#a78bfa',
          purple: '#c084fc',
          lineRgb: '96, 165, 250',
          accentLineRgb: '167, 139, 250',
        }
      : {
          cyan: '#0284c7',
          blue: '#2563eb',
          sky: '#3b82f6',
          indigo: '#4f46e5',
          violet: '#7c3aed',
          purple: '#9333ea',
          lineRgb: '37, 99, 235',
          accentLineRgb: '124, 58, 237',
        };

    const colors = [palette.cyan, palette.sky, palette.blue, palette.indigo, palette.violet];

    // Smooth cursor tracking
    const mouse = {
      x: width * 0.5,
      y: height * 0.38,
      targetX: width * 0.5,
      targetY: height * 0.38,
      active: false,
      energy: 0,
      targetEnergy: 0,
    };

    let idleTimer = null;

    const onPointerMove = (x, y) => {
      mouse.targetX = x;
      mouse.targetY = y;
      mouse.active = true;
      mouse.targetEnergy = 1;

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        mouse.targetEnergy = 0;
      }, 3200);
    };

    const handleMouseMove = (e) => onPointerMove(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetEnergy = 0;
      if (idleTimer) clearTimeout(idleTimer);
    };

    // Initialize particles per mode
    let particles = [];

    const initParticles = () => {
      particles = [];

      if (mode === 'constellation') {
        const count = Math.min(isMobile ? 42 : 92, Math.floor((width * height) / 14500));
        for (let i = 0; i < count; i++) {
          const depth = 0.45 + Math.random() * 0.75;
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.32 * depth,
            vy: (Math.random() - 0.5) * 0.32 * depth,
            radius: 1.5 + depth * 1.45,
            depth,
            pulsePhase: Math.random() * Math.PI * 2,
            color: colors[i % colors.length],
          });
        }
      } else if (mode === 'aurora') {
        // 4 flowing translucent silk ribbons
        const ribbonConfigs = [
          { yFrac: 0.24, amp: 58, freq: 0.0022, speed: 0.38, width: 110, color: isDark ? 'rgba(59, 130, 246, 0.13)' : 'rgba(37, 99, 235, 0.09)', phase: 0 },
          { yFrac: 0.42, amp: 74, freq: 0.0018, speed: -0.28, width: 140, color: isDark ? 'rgba(139, 92, 246, 0.12)' : 'rgba(124, 58, 237, 0.08)', phase: 1.7 },
          { yFrac: 0.62, amp: 62, freq: 0.0025, speed: 0.32, width: 120, color: isDark ? 'rgba(34, 211, 238, 0.09)' : 'rgba(2, 132, 199, 0.07)', phase: 3.1 },
          { yFrac: 0.78, amp: 48, freq: 0.002, speed: -0.24, width: 96, color: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(79, 70, 229, 0.07)', phase: 4.6 },
        ];
        particles = ribbonConfigs;
      } else if (mode === 'antigravity') {
        const cols = isMobile ? 14 : 26;
        const rows = isMobile ? 18 : 20;
        const baseAngle = -Math.PI / 5.2;

        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const normX = (c + 0.5) / cols;
            const normY = (r + 0.5) / rows;
            const baseX = normX * width + (Math.random() - 0.5) * (width / cols * 0.65);
            const baseY = normY * height + (Math.random() - 0.5) * (height / rows * 0.65);
            const colorIdx = Math.min(
              colors.length - 1,
              Math.floor((normX * 0.75 + normY * 0.25) * colors.length)
            );

            particles.push({
              baseX,
              baseY,
              x: baseX,
              y: baseY,
              vx: 0,
              vy: 0,
              angle: baseAngle + (Math.random() - 0.5) * 0.16,
              phase: Math.random() * Math.PI * 2,
              freq: 0.55 + Math.random() * 0.4,
              amp: 3 + Math.random() * 4,
              length: 6 + Math.random() * 8,
              thickness: 1.7 + Math.random() * 1.1,
              color: colors[colorIdx],
            });
          }
        }
      } else if (mode === 'dust') {
        const count = isMobile ? 55 : 115;
        for (let i = 0; i < count; i++) {
          const depth = 0.25 + Math.random() * 0.85;
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.18 * depth,
            vy: (-0.08 - Math.random() * 0.22) * depth,
            radius: 1.2 + Math.pow(depth, 2) * 5.2,
            depth,
            twinklePhase: Math.random() * Math.PI * 2,
            twinkleSpeed: 0.6 + Math.random() * 1.1,
            color: colors[i % colors.length],
          });
        }
      }
    };

    initParticles();

    const handleResize = () => {
      const prevW = width || 1;
      const prevH = height || 1;
      resizeCanvas();

      if (mode === 'antigravity') {
        const sx = width / prevW;
        const sy = height / prevH;
        for (let i = 0; i < particles.length; i++) {
          particles[i].baseX *= sx;
          particles[i].baseY *= sy;
          particles[i].x *= sx;
          particles[i].y *= sy;
        }
      } else if (mode !== 'aurora') {
        initParticles();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    let lastTime = performance.now();
    let elapsed = 0;

    const drawFrame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;
      if (!reducedMotion) {
        elapsed += dt;
      }

      // Smooth cursor & energy easing
      mouse.x += (mouse.targetX - mouse.x) * Math.min(1, 5.5 * dt);
      mouse.y += (mouse.targetY - mouse.y) * Math.min(1, 5.5 * dt);
      const energyRate = mouse.targetEnergy > mouse.energy ? 1.8 : 0.7;
      mouse.energy += (mouse.targetEnergy - mouse.energy) * Math.min(1, energyRate * dt);

      ctx.clearRect(0, 0, width, height);

      if (mode === 'constellation') {
        const linkDist = isMobile ? 105 : 148;
        const mouseLinkDist = isMobile ? 145 : 210;
        const nodeAlphaBase = isDark ? 0.58 : 0.52;

        // Update positions
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!reducedMotion) {
            p.x += p.vx * (dt * 60);
            p.y += p.vy * (dt * 60);

            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
          }
        }

        // Draw connecting mesh filaments
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];

          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);

            if (dist < linkDist) {
              const strength = 1 - dist / linkDist;
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const cursorBoost =
                mouse.energy > 0.02
                  ? Math.max(0, 1 - Math.hypot(midX - mouse.x, midY - mouse.y) / 260) * mouse.energy
                  : 0;

              const alpha = strength * ((isDark ? 0.16 : 0.13) + cursorBoost * 0.28);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(${cursorBoost > 0.25 ? palette.accentLineRgb : palette.lineRgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8 + cursorBoost * 0.7;
              ctx.stroke();
            }
          }

          // Connect directly to cursor with luminous lines
          if (mouse.energy > 0.02) {
            const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
            if (md < mouseLinkDist) {
              const mStrength = (1 - md / mouseLinkDist) * mouse.energy;
              const grad = ctx.createLinearGradient(a.x, a.y, mouse.x, mouse.y);
              grad.addColorStop(0, `rgba(${palette.lineRgb}, ${(mStrength * 0.48).toFixed(3)})`);
              grad.addColorStop(1, `rgba(${palette.accentLineRgb}, ${(mStrength * 0.12).toFixed(3)})`);

              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.15;
              ctx.stroke();
            }
          }
        }

        // Draw crisp glowing nodes on top
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const pulse = 0.78 + 0.22 * Math.sin(elapsed * 1.4 + p.pulsePhase);
          const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          const boost = mouse.energy > 0.02 ? Math.max(0, 1 - md / 220) * mouse.energy : 0;
          const r = p.radius * (1 + boost * 0.75);

          ctx.save();
          ctx.globalAlpha = Math.min(1, (nodeAlphaBase * pulse + boost * 0.42));
          ctx.fillStyle = p.color;
          if (isDark && (boost > 0.1 || p.depth > 0.85)) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8 + boost * 10;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (mode === 'aurora') {
        const cursorShiftX = (mouse.x / width - 0.5) * 40 * (0.4 + 0.6 * mouse.energy);
        const cursorShiftY = (mouse.y / height - 0.5) * 45 * (0.4 + 0.6 * mouse.energy);

        ctx.save();
        ctx.filter = 'blur(42px)';
        for (let i = 0; i < particles.length; i++) {
          const r = particles[i];
          const baseY = height * r.yFrac + cursorShiftY * (i % 2 === 0 ? 1 : -0.7);
          ctx.beginPath();
          ctx.lineWidth = r.width;
          ctx.strokeStyle = r.color;
          ctx.lineCap = 'round';

          const step = Math.max(40, width / 18);
          for (let x = -step; x <= width + step; x += step) {
            const wave =
              Math.sin(x * r.freq + elapsed * r.speed + r.phase + cursorShiftX * 0.015) * r.amp +
              Math.cos(x * r.freq * 0.55 - elapsed * r.speed * 0.7) * (r.amp * 0.45);
            const y = baseY + wave;
            if (x === -step) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      } else if (mode === 'antigravity') {
        const influenceRadius = isMobile ? 210 : 310;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.baseX - mouse.x;
          const dy = p.baseY - mouse.y;
          const dist = Math.hypot(dx, dy);

          // Traveling wave across the field (always subtly alive!)
          const wavePhase = elapsed * p.freq - dist * 0.0045 + p.phase;
          const wave = Math.sin(wavePhase) * p.amp;

          // Gentle smooth repulsion near cursor
          let pushX = 0;
          let pushY = 0;
          let focus = 0;
          if (dist < influenceRadius && dist > 0) {
            focus = Math.cos((dist / influenceRadius) * (Math.PI / 2)) * mouse.energy;
            const force = focus * 18;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }

          const targetX = p.baseX + Math.cos(p.angle) * wave + pushX;
          const targetY = p.baseY + Math.sin(p.angle) * wave + pushY;

          p.vx = (p.vx + (targetX - p.x) * 0.1) * 0.84;
          p.vy = (p.vy + (targetY - p.y) * 0.1) * 0.84;
          p.x += p.vx;
          p.y += p.vy;

          const angle = p.angle + Math.max(-0.22, Math.min(0.22, (p.vx - p.vy) * 0.025));
          const half = (p.length * (1 + focus * 0.55)) * 0.5;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);

          // Always visible at sleek ambient alpha, brighter near cursor wave
          const alpha = (isDark ? 0.18 : 0.16) + 0.12 * (0.5 + 0.5 * Math.sin(wavePhase)) + focus * 0.58;

          ctx.beginPath();
          ctx.moveTo(p.x - cos * half, p.y - sin * half);
          ctx.lineTo(p.x + cos * half, p.y + sin * half);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.thickness + focus * 0.8;
          ctx.lineCap = 'round';
          ctx.globalAlpha = Math.min(0.95, alpha);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else if (mode === 'dust') {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!reducedMotion) {
            const parallaxX = (mouse.x / width - 0.5) * 0.35 * p.depth;
            p.x += p.vx * (dt * 60) - parallaxX * mouse.energy;
            p.y += p.vy * (dt * 60);

            if (p.y < -20) {
              p.y = height + 20;
              p.x = Math.random() * width;
            }
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
          }

          const twinkle = 0.55 + 0.45 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase);
          const alpha = (isDark ? 0.32 : 0.24) * p.depth * twinkle;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          if (isDark) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10 * p.depth;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    animationFrameId = requestAnimationFrame(drawFrame);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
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
