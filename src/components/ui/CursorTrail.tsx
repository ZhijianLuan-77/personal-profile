'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const particles: Particle[] = [];
    let frame: number | null = null;
    let previousTime = 0;
    let width = 0;
    let height = 0;

    function clear() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      particles.length = 0;
      context!.clearRect(0, 0, width, height);
    }

    function resize() {
      clear();
      canvas!.hidden = !finePointer.matches || reducedMotion.matches;
      if (canvas!.hidden) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(time: number) {
      frame = null;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      context!.clearRect(0, 0, width, height);
      context!.globalCompositeOperation = 'lighter';
      const theme = document.documentElement.dataset.theme;
      context!.fillStyle = theme === 'dark' ? 'rgb(235, 240, 255)' : theme === 'reading' ? 'rgb(164, 135, 86)' : 'rgb(120, 140, 220)';
      for (let index = particles.length - 1; index >= 0; index--) {
        const particle = particles[index];
        particle.life -= delta * 1.4;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += 18 * delta;
        context!.globalAlpha = particle.life * 0.8;
        context!.beginPath();
        context!.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2);
        context!.fill();
      }
      if (particles.length) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches || document.hidden) return;
      for (let index = 0; index < 2; index++) {
        particles.push({ x: event.clientX, y: event.clientY, vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40 - 10, size: 0.8 + Math.random() * 1.8, life: 0.6 + Math.random() * 0.5 });
      }
      if (particles.length > 120) particles.splice(0, particles.length - 120);
      if (frame === null) {
        previousTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);
    finePointer.addEventListener('change', resize);
    reducedMotion.addEventListener('change', resize);
    return () => {
      clear();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
      finePointer.removeEventListener('change', resize);
      reducedMotion.removeEventListener('change', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-trail" aria-hidden="true" hidden />;
}
