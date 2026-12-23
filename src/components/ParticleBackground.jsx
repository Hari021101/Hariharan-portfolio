import React, { useEffect, useRef } from 'react';

/**
 * Advanced Generative Particle & 3D Canvas Engine (HiDPI / 60fps, zero deps)
 *
 * Modes:
 * - 'flowfield'     : (Default) Silk Curl-Flow Vector Ribbons with luminous fading trails (Stripe/generative art aesthetic)
 * - 'constellation' : Neural Graph with traveling synaptic sparks & click repulsion bursts
 * - 'aurora'        : Prismatic multi-layer translucent aurora curtains
 * - 'antigravity'   : Precision streamline dash field with harmonic waves & cursor deflection
 * - 'none'          : Plain static background
 */
export default function ParticleBackground({ mode = 'flowfield', isDark = true }) {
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

    // Theme palettes
    const pal = isDark
      ? {
          cyan: '#22d3ee',
          sky: '#38bdf8',
          blue: '#3b82f6',
          indigo: '#6366f1',
          violet: '#a78bfa',
          pink: '#ec4899',
          lineRgb: '96, 165, 250',
          accentRgb: '167, 139, 250',
          cyanRgb: '34, 211, 238',
          pinkRgb: '236, 72, 153',
          fadeTrail: 'rgba(7, 9, 15, 0.14)',
        }
      : {
          cyan: '#0284c7',
          sky: '#0ea5e9',
          blue: '#2563eb',
          indigo: '#4f46e5',
          violet: '#7c3aed',
          pink: '#db2777',
          lineRgb: '37, 99, 235',
          accentRgb: '124, 58, 237',
          cyanRgb: '2, 132, 199',
          pinkRgb: '219, 39, 119',
          fadeTrail: 'rgba(246, 248, 252, 0.18)',
        };

    const colors = [pal.cyan, pal.sky, pal.blue, pal.indigo, pal.violet, pal.pink];

    // Pointer, scroll & click shockwaves
    const mouse = {
      x: width * 0.5,
      y: height * 0.42,
      targetX: width * 0.5,
      targetY: height * 0.42,
      energy: 0,
      targetEnergy: 0,
    };
    const shockwaves = [];
    let idleTimer = null;

    const onPointerMove = (x, y) => {
      mouse.targetX = x;
      mouse.targetY = y;
      mouse.targetEnergy = 1;
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        mouse.targetEnergy = 0;
      }, 3600);
    };

    const onPointerDown = (e) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: Math.min(width, height) * 0.65,
        life: 1,
      });
      if (shockwaves.length > 4) shockwaves.shift();
      onPointerMove(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => onPointerMove(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handleMouseLeave = () => {
      mouse.targetEnergy = 0;
      if (idleTimer) clearTimeout(idleTimer);
    };

    // Scene data containers
    let nodes = [];
    let ribbons = [];
    let dashes = [];

    const initScene = () => {
      ctx.clearRect(0, 0, width, height);
      nodes = [];
      ribbons = [];
      dashes = [];

      if (mode === 'flowfield') {
        const count = isMobile ? 55 : 120;
        for (let i = 0; i < count; i++) {
          ribbons.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: 0,
            vy: 0,
            life: Math.random() * 240,
            maxLife: 160 + Math.random() * 180,
            speed: 1.0 + Math.random() * 1.25,
            color: colors[i % colors.length],
            width: 1.1 + Math.random() * 1.3,
          });
        }
      } else if (mode === 'constellation') {
        const count = Math.min(isMobile ? 42 : 88, Math.floor((width * height) / 15000));
        for (let i = 0; i < count; i++) {
          const depth = 0.45 + Math.random() * 0.75;
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.34 * depth,
            vy: (Math.random() - 0.5) * 0.34 * depth,
            radius: 1.6 + depth * 1.5,
            depth,
            pulsePhase: Math.random() * Math.PI * 2,
            color: colors[i % 5],
            isHub: i % 9 === 0,
          });
        }
      } else if (mode === 'aurora') {
        ribbons = [
          { yFrac: 0.24, amp: 66, freq: 0.0021, speed: 0.34, width: 120, color: isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.09)', phase: 0 },
          { yFrac: 0.43, amp: 80, freq: 0.0017, speed: -0.25, width: 155, color: isDark ? 'rgba(139, 92, 246, 0.13)' : 'rgba(124, 58, 237, 0.08)', phase: 1.8 },
          { yFrac: 0.62, amp: 68, freq: 0.0024, speed: 0.29, width: 130, color: isDark ? 'rgba(236, 72, 153, 0.08)' : 'rgba(219, 39, 119, 0.05)', phase: 3.1 },
          { yFrac: 0.78, amp: 54, freq: 0.002, speed: -0.22, width: 110, color: isDark ? 'rgba(59, 130, 246, 0.11)' : 'rgba(37, 99, 235, 0.07)', phase: 4.5 },
        ];
      } else if (mode === 'antigravity') {
        const cols = isMobile ? 14 : 28;
        const rows = isMobile ? 16 : 20;
        const baseAngle = -Math.PI / 5.2;
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            const nx = (c + 0.5) / cols;
            const ny = (r + 0.5) / rows;
            const bx = nx * width + (Math.random() - 0.5) * (width / cols * 0.6);
            const by = ny * height + (Math.random() - 0.5) * (height / rows * 0.6);
            dashes.push({
              bx,
              by,
              x: bx,
              y: by,
              vx: 0,
              vy: 0,
              angle: baseAngle + (Math.random() - 0.5) * 0.16,
              phase: Math.random() * Math.PI * 2,
              freq: 0.6 + Math.random() * 0.35,
              amp: 3.5 + Math.random() * 4,
              len: 6 + Math.random() * 9,
              thick: 1.7 + Math.random() * 1.1,
              color: colors[Math.min(colors.length - 1, Math.floor((nx * 0.7 + ny * 0.3) * colors.length))],
            });
          }
        }
      }
    };

    initScene();

    const handleResize = () => {
      resizeCanvas();
      initScene();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    let lastTime = performance.now();
    let elapsed = 0;

    // ---------------------------------------------------------
    // MODE 1: Silk Curl-Flow Vector Ribbons (Fading Trails)
    // ---------------------------------------------------------
    const renderFlowField = (dt) => {
      ctx.fillStyle = pal.fadeTrail;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < ribbons.length; i++) {
        const p = ribbons[i];
        const prevX = p.x;
        const prevY = p.y;

        // Smooth trigonometric curl angle field
        const angle =
          Math.sin(p.x * 0.0028 + elapsed * 0.25) * Math.PI +
          Math.cos(p.y * 0.0028 - elapsed * 0.2) * Math.PI;

        let vx = Math.cos(angle) * p.speed;
        let vy = Math.sin(angle) * p.speed;

        // Smooth cursor swirl repulsion
        if (mouse.energy > 0.02) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const md = Math.hypot(dx, dy);
          if (md < 180 && md > 0) {
            const pull = (1 - md / 180) * 2.2 * mouse.energy;
            vx += (-dy / md) * pull + (dx / md) * pull * 0.5;
            vy += (dx / md) * pull + (dy / md) * pull * 0.5;
          }
        }

        p.x += vx * (dt * 60);
        p.y += vy * (dt * 60);
        p.life += 1;

        const lifeRatio = Math.sin((p.life / p.maxLife) * Math.PI);
        if (p.life > p.maxLife || p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
          p.life = 0;
          continue;
        }

        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.width;
        ctx.lineCap = 'round';
        ctx.globalAlpha = Math.max(0, lifeRatio * (isDark ? 0.55 : 0.42));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    // ---------------------------------------------------------
    // MODE 3: Advanced Neural Graph with Traveling Sparks
    // ---------------------------------------------------------
    const renderConstellation = (dt) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = isMobile ? 110 : 155;
      const mouseLinkDist = isMobile ? 150 : 220;

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!reducedMotion) {
          p.x += p.vx * (dt * 60);
          p.y += p.vy * (dt * 60);
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        // Click shockwave gentle push
        for (let w = 0; w < shockwaves.length; w++) {
          const sw = shockwaves[w];
          const dx = p.x - sw.x;
          const dy = p.y - sw.y;
          const wd = Math.hypot(dx, dy);
          if (Math.abs(wd - sw.radius) < 40 && wd > 0) {
            p.x += (dx / wd) * sw.life * 2.5;
            p.y += (dy / wd) * sw.life * 2.5;
          }
        }
      }

      // Draw edges + live synaptic pulses
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const boost =
              mouse.energy > 0.02
                ? Math.max(0, 1 - Math.hypot(midX - mouse.x, midY - mouse.y) / 260) * mouse.energy
                : 0;

            const alpha = strength * ((isDark ? 0.17 : 0.13) + boost * 0.34);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${boost > 0.2 ? pal.cyanRgb : pal.lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8 + boost * 0.8;
            ctx.stroke();

            // Periodic traveling synaptic spark on strong edges
            if ((i + j) % 11 === 0 && strength > 0.32) {
              const t = (elapsed * 0.55 + (i * 0.17 + j * 0.11)) % 1;
              const sx = a.x + (b.x - a.x) * t;
              const sy = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(sx, sy, 1.7 + boost * 1.2, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${pal.cyanRgb}, ${(0.75 * strength).toFixed(3)})`;
              ctx.fill();
            }
          }
        }

        if (mouse.energy > 0.02) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < mouseLinkDist) {
            const mStrength = (1 - md / mouseLinkDist) * mouse.energy;
            const grad = ctx.createLinearGradient(a.x, a.y, mouse.x, mouse.y);
            grad.addColorStop(0, `rgba(${pal.cyanRgb}, ${(mStrength * 0.58).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${pal.accentRgb}, ${(mStrength * 0.14).toFixed(3)})`);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      // Draw crisp glowing nodes (with pulsing radar halo on hub nodes)
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        const pulse = 0.78 + 0.22 * Math.sin(elapsed * 1.6 + p.pulsePhase);
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const boost = mouse.energy > 0.02 ? Math.max(0, 1 - md / 230) * mouse.energy : 0;
        const r = p.radius * (1 + boost * 0.85);

        if (p.isHub) {
          const halo = 0.5 + 0.5 * Math.sin(elapsed * 1.4 + p.pulsePhase);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 4 + halo * 5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${pal.cyanRgb}, ${(0.25 * (1 - halo) + boost * 0.25).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.save();
        ctx.globalAlpha = Math.min(1, (isDark ? 0.62 : 0.54) * pulse + boost * 0.42);
        ctx.fillStyle = p.color;
        if (isDark) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 9 + boost * 12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    // ---------------------------------------------------------
    // MODE 4: Prismatic Silk Aurora Ribbons
    // ---------------------------------------------------------
    const renderAurora = () => {
      ctx.clearRect(0, 0, width, height);
      const sx = (mouse.x / width - 0.5) * 44 * (0.4 + 0.6 * mouse.energy);
      const sy = (mouse.y / height - 0.5) * 48 * (0.4 + 0.6 * mouse.energy);

      ctx.save();
      ctx.filter = 'blur(46px)';
      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        const baseY = height * r.yFrac + sy * (i % 2 === 0 ? 1 : -0.7);
        ctx.beginPath();
        ctx.lineWidth = r.width;
        ctx.strokeStyle = r.color;
        ctx.lineCap = 'round';
        const step = Math.max(40, width / 18);
        for (let x = -step; x <= width + step; x += step) {
          const wave =
            Math.sin(x * r.freq + elapsed * r.speed + r.phase + sx * 0.015) * r.amp +
            Math.cos(x * r.freq * 0.55 - elapsed * r.speed * 0.7) * (r.amp * 0.45);
          if (x === -step) ctx.moveTo(x, baseY + wave);
          else ctx.lineTo(x, baseY + wave);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    // ---------------------------------------------------------
    // MODE 5: Harmonic Streamline Dashes
    // ---------------------------------------------------------
    const renderAntigravity = () => {
      ctx.clearRect(0, 0, width, height);
      const inf = isMobile ? 210 : 320;
      for (let i = 0; i < dashes.length; i++) {
        const p = dashes[i];
        const dx = p.bx - mouse.x;
        const dy = p.by - mouse.y;
        const dist = Math.hypot(dx, dy);
        const wp = elapsed * p.freq - dist * 0.0045 + p.phase;
        const wave = Math.sin(wp) * p.amp;

        let px = 0;
        let py = 0;
        let focus = 0;
        if (dist < inf && dist > 0) {
          focus = Math.cos((dist / inf) * (Math.PI / 2)) * mouse.energy;
          px = (dx / dist) * focus * 20;
          py = (dy / dist) * focus * 20;
        }

        // Click shockwave burst
        for (let w = 0; w < shockwaves.length; w++) {
          const sw = shockwaves[w];
          const wd = Math.hypot(p.bx - sw.x, p.by - sw.y);
          if (Math.abs(wd - sw.radius) < 55 && wd > 0) {
            const wf = (1 - Math.abs(wd - sw.radius) / 55) * sw.life;
            px += ((p.bx - sw.x) / wd) * wf * 24;
            py += ((p.by - sw.y) / wd) * wf * 24;
            focus = Math.min(1, focus + wf * 0.8);
          }
        }

        p.vx = (p.vx + (p.bx + Math.cos(p.angle) * wave + px - p.x) * 0.11) * 0.84;
        p.vy = (p.vy + (p.by + Math.sin(p.angle) * wave + py - p.y) * 0.11) * 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const a = p.angle + Math.max(-0.24, Math.min(0.24, (p.vx - p.vy) * 0.025));
        const half = p.len * (1 + focus * 0.6) * 0.5;
        ctx.beginPath();
        ctx.moveTo(p.x - Math.cos(a) * half, p.y - Math.sin(a) * half);
        ctx.lineTo(p.x + Math.cos(a) * half, p.y + Math.sin(a) * half);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.thick + focus * 0.8;
        ctx.lineCap = 'round';
        ctx.globalAlpha = Math.min(0.95, (isDark ? 0.2 : 0.18) + 0.12 * Math.sin(wp) + focus * 0.6);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    // Main render loop
    const frame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;
      if (!reducedMotion) elapsed += dt;

      mouse.x += (mouse.targetX - mouse.x) * Math.min(1, 5.5 * dt);
      mouse.y += (mouse.targetY - mouse.y) * Math.min(1, 5.5 * dt);
      const eRate = mouse.targetEnergy > mouse.energy ? 2.1 : 0.75;
      mouse.energy += (mouse.targetEnergy - mouse.energy) * Math.min(1, eRate * dt);

      // Advance active click shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += dt * 420;
        sw.life = Math.max(0, 1 - sw.radius / sw.maxRadius);
        if (sw.life <= 0) shockwaves.splice(i, 1);
      }

      if (mode === 'flowfield') renderFlowField(dt);
      else if (mode === 'constellation') renderConstellation(dt);
      else if (mode === 'aurora') renderAurora();
      else if (mode === 'antigravity') renderAntigravity();

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(frame);
      }
    };

    animationFrameId = requestAnimationFrame(frame);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointerdown', onPointerDown);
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
