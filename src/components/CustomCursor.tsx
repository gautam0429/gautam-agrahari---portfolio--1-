import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<'normal' | 'pointer' | 'hidden'>('normal');

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const updatePosition = () => {
      // Linear interpolation (lerp) for smooth trailing delay
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      if (cursor) {
        cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }
      requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animId = requestAnimationFrame(updatePosition);

    // Track active interactions
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Find closest element with data-cursor or button/link elements
      const interactiveEl = target.closest('[data-cursor], a, button');
      if (interactiveEl) {
        const cursorValue = interactiveEl.getAttribute('data-cursor');
        if (cursorValue === 'disable') {
          setHoverState('hidden');
        } else {
          setHoverState('pointer');
        }
      } else {
        setHoverState('normal');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (hoverState === 'hidden') return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-primary pointer-events-none -translate-x-1/2 -translate-y-1/2 z-50 transition-all duration-150 ease-out hidden md:block ${
        hoverState === 'pointer'
          ? 'scale-150 bg-primary/25 border-accent'
          : 'scale-100 bg-transparent'
      }`}
      style={{
        mixBlendMode: 'difference',
      }}
    />
  );
}
