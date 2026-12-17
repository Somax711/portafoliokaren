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

function createGlowSprite(r: number, g: number, b: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = 32;
  sprite.height = 32;
  const gctx = sprite.getContext('2d');
  if (gctx) {
    const gradient = gctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    gctx.fillStyle = gradient;
    gctx.fillRect(0, 0, 32, 32);
  }
  return sprite;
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

    const glowPrimary = createGlowSprite(91, 124, 250);
    const glowAccent = createGlowSprite(32, 201, 151);

    //  Sample "KB"  canvas offscreen
    const offscreen = document.createElement('canvas');
    const offW = 400;
    const offH = 200;
    offscreen.width = offW;
    offscreen.height = offH;
    const offCtx = offscreen.getContext('2d');

    const letterPoints: Point3D[] = [];
    const step = window.innerWidth < 768 ? 5 : 4;

    if (offCtx) {
      offCtx.fillStyle = '#FFFFFF';
      offCtx.font =
        'bold 170px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillText('KB', offW / 2, offH / 2 + 6);

      const imageData = offCtx.getImageData(0, 0, offW, offH);
      const scaleX = 2.4 / offW;
      const scaleY = 2.4 / offH;

      for (let y = 0; y < offH; y += step) {
        for (let x = 0; x < offW; x += step) {
          const i = (y * offW + x) * 4;
          const alpha = imageData.data[i + 3];

          if (alpha > 100) {
            letterPoints.push({
              x: (x - offW / 2) * scaleX,
              y: (y - offH / 2) * scaleY,
              z: (Math.random() - 0.5) * 0.18,
              baseAlpha: 0.5 + Math.random() * 0.5,
              pulsePhase: Math.random() * Math.PI * 2,
              isLetter: true,
            });
          }
        }
      }
    }

    // Orbital rings
    const orbitalPoints: Point3D[] = [];
    const addRing = (
      count: number,
      radius: number,
      tiltX: number,
      tiltY: number
    ) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const rx = Math.cos(a) * radius;
        const rz = Math.sin(a) * radius;

        const cosX = Math.cos(tiltX);
        const sinX = Math.sin(tiltX);
        const ry1 = -rz * sinX;
        const rz1 = rz * cosX;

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

    //  Ambient floating particles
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

    //  Rotation state
    let rotX = -0.1;
    let rotY = 0;
    let targetRotX = -0.1;
    let targetRotY = 0;
    const autoSpeed = 0.0035;

    const mouse = { x: 0, y: 0, active: false };
    let isVisible = true;
    let animationId: number | null = null;
    let time = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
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
        depth: (z2 + 1.5) / 3,
      };
    };

    const draw = () => {
      animationId = null;
      if (!isVisible || document.hidden) return;

      if (width > 0 && height > 0) {
        time += 0.016;
        ctx.clearRect(0, 0, width, height);

        targetRotY += autoSpeed;
        if (mouse.active) {
          targetRotX = -0.1 + mouse.y * 0.4;
          targetRotY += mouse.x * 0.015;
        } else {
          targetRotX = -0.1;
        }

        rotX += (targetRotX - rotX) * 0.06;
        rotY += (targetRotY - rotY) * 0.06;

        const projected = allPoints
          .map((p) => ({ ...project(p), original: p }))
          .sort((a, b) => a.z - b.z);

        for (const p of projected) {
          const depth = Math.max(0, Math.min(1, p.depth));

          let pulseBoost = 0;
          if (p.original.isLetter) {
            const pulse = Math.sin(time * 2 + p.original.pulsePhase) * 0.5 + 0.5;
            pulseBoost = pulse * 0.6;
          }

          const r = Math.round(91 + (32 - 91) * depth);
          const g = Math.round(124 + (201 - 124) * depth);
          const b = Math.round(250 + (151 - 250) * depth);

          const alpha = Math.max(
            0,
            Math.min(1, (p.original.baseAlpha + pulseBoost) * (0.3 + depth * 0.7))
          );

          const size = p.original.isLetter
            ? 0.9 + depth * 1.3 + pulseBoost * 1.2
            : 0.7 + depth * 1.0;

          if (depth > 0.65 || pulseBoost > 0.3) {
            const glowRadius = size * 4;
            ctx.globalAlpha = alpha * 0.25;
            ctx.drawImage(
              depth > 0.5 ? glowAccent : glowPrimary,
              p.x - glowRadius,
              p.y - glowRadius,
              glowRadius * 2,
              glowRadius * 2
            );
            ctx.globalAlpha = 1;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (animationId === null && isVisible && !document.hidden) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const stopLoop = () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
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

  return <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />;
}