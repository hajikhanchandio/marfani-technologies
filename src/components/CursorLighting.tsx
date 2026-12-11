import {useEffect, useRef, useState} from 'react';
import {useAccentTheme} from '../context/ThemeContext';

export function CursorLighting() {
  const {theme} = useAccentTheme();
  const primaryGlowRef = useRef<HTMLDivElement | null>(null);
  const secondaryGlowRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse), (hover: none)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(!coarseQuery.matches && !motionQuery.matches);
    };
    evaluate();

    coarseQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);
    return () => {
      coarseQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = window.innerWidth * 0.6;
    let targetY = window.innerHeight * 0.4;
    let x1 = targetX;
    let y1 = targetY;
    let x2 = targetX;
    let y2 = targetY;
    let rafId = 0;
    let active = true;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      if (!active) return;
      x1 += (targetX - x1) * 0.1;
      y1 += (targetY - y1) * 0.1;
      x2 += (targetX - x2) * 0.045;
      y2 += (targetY - y2) * 0.045;

      if (primaryGlowRef.current) {
        primaryGlowRef.current.style.transform = `translate3d(${x1 - 280}px, ${y1 - 280}px, 0)`;
      }
      if (secondaryGlowRef.current) {
        secondaryGlowRef.current.style.transform = `translate3d(${x2 - 380}px, ${y2 - 380}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    rafId = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      <div
        ref={secondaryGlowRef}
        className="absolute top-0 left-0 w-[760px] h-[760px] rounded-full will-change-transform transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${theme.glowRgba} 0%, transparent 65%)`,
          opacity: 0.72,
        }}
      />
      <div
        ref={primaryGlowRef}
        className="absolute top-0 left-0 w-[560px] h-[560px] rounded-full will-change-transform"
        style={{
          background: `radial-gradient(circle, ${theme.secondary}18 0%, transparent 62%)`,
          opacity: 0.85,
        }}
      />
    </div>
  );
}
