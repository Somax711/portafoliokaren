'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseAlpha: number;
  pulsePhase: number;
  isLetter: boolean;
}

export function KBMonogram() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // ============================================================
    // 1. Sample "KB" from an offscreen canvas
    // ============================================================
    const offscreen = document.createElement('canvas');
    const offW = 400;
    const offH = 200;
    offscreen.width = offW;
    offscreen.height = offH;
    const offCtx = offscreen.getContext('2d');

    const letterPoints: Point3D[] = [];

    if (offCtx) {
      offCtx.fillStyle = '#FFFFFF';
      offCtx.font =
        'bold 170px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillText('KB', offW / 2, offH / 2 + 6);

      const imageData = offCtx.getImageData(0, 0, offW, offH);
      const step = 3;
      const scaleX = 2.4 / offW;
      const scaleY = 2.4 / offH;

      for (let y = 0; y < offH; y += step) {
        for (let x = 0; x < offW; x += step) {
          const i = (y * offW + x) * 4;
          const alpha = imageData.data[i + 3];

          if (alpha > 100) {
            const px = (x - offW / 2) * scaleX;
            const py = (y - offH / 2) * scaleY;
            // Slight z depth variation
            const pz = (Math.random() - 0.5) * 0.18;

            letterPoints.push({
              x: px,
              y: py,
              z: pz,
              baseAlpha: 0.5 + Math.random() * 0.5,
              pulsePhase: Math.random() * Math.PI * 2,
              isLetter: true,
            });
          }
        }
      }
    }

    // ============================================================
    // 2. Orbital rings (2 rings, different tilts)
    // ============================================================
    const orbitalPoints: Point3D[] = [];

    const addRing = (
      count: number,
      radius: number,
      tiltX: number,
      tiltY: number
    ) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;

        // Position on ring (before tilt)
        const rx = Math.cos(a) * radius;
        const ry = 0;
        const rz = Math.sin(a) * radius;

        // Apply tilt around X
        const cosX = Math.cos(tiltX);
        const sinX = Math.sin(tiltX);
        const ry1 = ry * cosX - rz * sinX;
        const rz1 = ry * sinX + rz * cosX;

        // Apply tilt around Y
        const cosY = Math.cos(tiltY);
        const sinY = Math.sin(tiltY);
        const rx2 = rx * cosY - rz1 * sinY;
        const rz2 = rx * sinY + rz1 * cosY;

        orbitalPoints.push({
          x: rx2,
          y: ry1,
          z: rz2,
          baseAlpha: 0.4 + Math.random() * 0.4,
          pulsePhase: Math.random() * Math.PI * 2,
          isLetter: false,
        });
      }
    };

    addRing(48, 1.6, 0, 0);
    addRing(48, 1.85, Math.PI / 3, Math.PI / 5);

    // ============================================================
    // 3. Ambient floating particles
    // ============================================================
    const ambientPoints: Point3D[] = [];

    for (let i = 0; i < 40; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.1 + Math.random() * 0.6;

      ambientPoints.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseAlpha: 0.2 + Math.random() * 0.3,
        pulsePhase: Math.random() * Math.PI * 2,
        isLetter: false,
      });
    }

    const allPoints = [...letterPoints, ...orbitalPoints, ...ambientPoints];

    // ============================================================
    // 4. Rotation state
    // ============================================================
    let rotX = -0.1;
    let rotY = 0;
    let targetRotX = -0.1;
    let targetRotY = 0;
    let autoSpeed = 0.0035;

    const mouse = { x: 0, y: 0, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;

      mouse.x = Math.max(-1, Math.min(1, dx * 2));
      mouse.y = Math.max(-1, Math.min(1, dy * 2));
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    // ============================================================
    // 5. Visibility pause
    // ============================================================
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    // ============================================================
    // 6. Projection + draw loop
    // ============================================================
    const project = (p: Point3D) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y1 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const baseRadius = Math.min(width, height) * 0.28;
      const fov = 3.2;
      const scale = fov / (fov - z2 * 0.6);

      return {
        x: x1 * baseRadius * scale + width / 2,
        y: y1 * baseRadius * scale + height / 2,
        z: z2,
        scale,
        depth: (z2 + 1.5) / 3, // 0..1
      };
    };

    let time = 0;
    let animationId = 0;

    const draw = () => {
      if (!isVisible) {
        animationId = requestAnimationFrame(draw);
        return;
      }

      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Rotation update
      targetRotY += autoSpeed;
      if (mouse.active) {
        targetRotX = -0.1 + mouse.y * 0.4;
        targetRotY += mouse.x * 0.015;
      } else {
        targetRotX = -0.1;
      }

      rotX += (targetRotX - rotX) * 0.06;
      rotY += (targetRotY - rotY) * 0.06;

      // Project + sort by depth
      const projected = allPoints
        .map((p) => ({ ...project(p), original: p }))
        .sort((a, b) => a.z - b.z);

      // ============================================================
      // Draw points
      // ============================================================
      for (const p of projected) {
        const depth = Math.max(0, Math.min(1, p.depth));

        // Pulse effect for letters
        let pulseBoost = 0;
        if (p.original.isLetter) {
          const pulse =
            Math.sin(time * 2 + p.original.pulsePhase) * 0.5 + 0.5;
          pulseBoost = pulse * 0.6;
        }

        // Color: interpolate from primary (blue) to accent (green)
        // based on x position within the shape
        const colorMix = depth;
        const r = Math.round(91 + (32 - 91) * colorMix);
        const g = Math.round(124 + (201 - 124) * colorMix);
        const b = Math.round(250 + (151 - 250) * colorMix);

        const alpha = (p.original.baseAlpha + pulseBoost) * (0.3 + depth * 0.7);

        const size = p.original.isLetter
          ? 0.9 + depth * 1.3 + pulseBoost * 1.2
          : 0.7 + depth * 1.0;

        // Glow for closer/pulsing points
        if (depth > 0.65 || pulseBoost > 0.3) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 4, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            size * 4
          );
          gradient.addColorStop(
            0,
            `rgba(${r}, ${g}, ${b}, ${alpha * 0.25})`
          );
          gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Main dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="text-center">
          <div className="font-display text-5xl font-bold text-gradient lg:text-7xl">
            KB
          </div>
          <div className="mt-3 font-mono text-[10px] tracking-[0.3em] text-muted">
            KAREN_BUSTAMANTE
          </div>
        </div>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}