'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Fondo global: red de nodos conectados, muy sutil, fija detrás de todo el sitio.
 * - DPR-aware para nitidez en pantallas retina.
 * - Se pausa cuando la pestaña no está visible.
 * - Respeta prefers-reduced-motion.
 */
export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let isPaused = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    // Ajusta densidad según el ancho de pantalla
    const density = width < 768 ? 28 : width < 1280 ? 48 : 64;
    const maxDistance = width < 768 ? 110 : 150;
    const maxDistanceSq = maxDistance * maxDistance;

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      pulse: number;
    }

    const nodes: Node[] = Array.from({ length: density }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.4 + 0.6,
      pulse: 0,
    }));

    const mouse = { x: -9999, y: -9999, radius: 180 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleResize = () => {
      setSize();
      for (const node of nodes) {
        node.x = Math.min(node.x, width);
        node.y = Math.min(node.y, height);
      }
    };

    function loop() {
      if (isPaused || !ctx) return;

      ctx.clearRect(0, 0, width, height);

      // Actualizar nodos
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 1) {
          const force = (mouse.radius - dist) / mouse.radius;
          node.x -= (dx / dist) * force * 0.6;
          node.y -= (dy / dist) * force * 0.6;
          node.pulse = Math.min(node.pulse + 0.04, 1);
        } else {
          node.pulse *= 0.94;
        }
      }

      // Dibujar conexiones (usando distancia al cuadrado para ahorrar Math.sqrt)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistanceSq) {
            const opacity = (1 - Math.sqrt(distSq) / maxDistance) * 0.14;
            const pulse = Math.max(a.pulse, b.pulse);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(91, 124, 250, ${opacity + pulse * 0.25})`;
            ctx.lineWidth = 0.6 + pulse * 1.2;
            ctx.stroke();
          }
        }
      }

      // Dibujar nodos
      for (const node of nodes) {
        const radius = node.r + node.pulse * 1.5;

        if (node.pulse > 0.1) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius * 4, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            node.x,
            node.y,
            0,
            node.x,
            node.y,
            radius * 4
          );
          gradient.addColorStop(0, `rgba(91, 124, 250, ${0.15 * node.pulse})`);
          gradient.addColorStop(1, 'rgba(91, 124, 250, 0)');
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          node.pulse > 0.2
            ? `rgba(91, 124, 250, ${0.5 + node.pulse * 0.4})`
            : 'rgba(154, 164, 178, 0.35)';
        ctx.fill();
      }

      animationId = requestAnimationFrame(loop);
    }

    const handleVisibility = () => {
      isPaused = document.hidden;
      cancelAnimationFrame(animationId);
      if (!isPaused) loop();
    };

    loop();

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-70"
    />
  );
}