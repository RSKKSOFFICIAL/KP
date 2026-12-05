import { useEffect, useRef, useState } from 'react';

// Trail dot count
const TRAIL_LENGTH = 10;

export default function CustomCursor() {
  const cursorRef   = useRef(null);
  const ringRef     = useRef(null);
  const trailRefs   = useRef([]);
  const canvasRef   = useRef(null);
  const stateRef    = useRef('default'); // 'default' | 'hover' | 'click' | 'text'

  const pos         = useRef({ x: -200, y: -200 });
  const ring        = useRef({ x: -200, y: -200 });
  const trail       = useRef(Array(TRAIL_LENGTH).fill({ x: -200, y: -200 }));
  const raf         = useRef(null);
  const inkPoints   = useRef([]); // for canvas ink trail

  // isMobile check — hide on touch devices
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  if (isMobile) return null;

  useEffect(() => {
    const cursor  = cursorRef.current;
    const ring2   = ringRef.current;
    const canvas  = canvasRef.current;
    if (!cursor || !ring2 || !canvas) return;

    // Size canvas to viewport
    const resizeCanvas = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const ctx = canvas.getContext('2d');

    // ── Mouse move ──────────────────────────────────────────────────────────
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };

      // push ink points
      inkPoints.current.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (inkPoints.current.length > 60) inkPoints.current.shift();
    };

    // ── Hover detection ─────────────────────────────────────────────────────
    const INTERACTIVE = 'a, button, [data-cursor], input, textarea, select, label';
    const onOver = (e) => {
      const el = e.target.closest(INTERACTIVE);
      if (!el) return;
      const tag = el.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea') {
        stateRef.current = 'text';
      } else {
        stateRef.current = 'hover';
      }
    };
    const onOut = (e) => {
      const el = e.target.closest(INTERACTIVE);
      if (el) stateRef.current = 'default';
    };

    const onDown = () => { stateRef.current = 'click'; };
    const onUp   = () => {
      // revert to hover if still over interactive
      const el = document.querySelector(':hover');
      stateRef.current = el?.closest(INTERACTIVE) ? 'hover' : 'default';
    };

    document.addEventListener('mousemove',  onMove);
    document.addEventListener('mouseover',  onOver);
    document.addEventListener('mouseout',   onOut);
    document.addEventListener('mousedown',  onDown);
    document.addEventListener('mouseup',    onUp);

    // ── Lerp helper ──────────────────────────────────────────────────────────
    const lerp = (a, b, t) => a + (b - a) * t;

    // ── Main RAF loop ─────────────────────────────────────────────────────────
    const animate = () => {
      const { x, y } = pos.current;
      const state     = stateRef.current;

      // Smooth ring position
      ring.current.x = lerp(ring.current.x, x, 0.1);
      ring.current.y = lerp(ring.current.y, y, 0.1);

      // Update trail — each dot chases the one before it
      const newTrail = [{ x, y }];
      for (let i = 1; i < TRAIL_LENGTH; i++) {
        newTrail.push({
          x: lerp(trail.current[i]?.x ?? x, newTrail[i - 1].x, 0.35),
          y: lerp(trail.current[i]?.y ?? y, newTrail[i - 1].y, 0.35),
        });
      }
      trail.current = newTrail;

      // ── Style dot cursor ─────────────────────────────────────────────────
      cursor.style.left = x + 'px';
      cursor.style.top  = y + 'px';

      if (state === 'hover') {
        cursor.style.width  = '14px';
        cursor.style.height = '14px';
        cursor.style.background = 'var(--color-gold-300)';
        cursor.style.borderRadius = '50%';
        cursor.style.transform = 'translate(-50%,-50%) scale(1.4)';
        cursor.style.mixBlendMode = 'normal';
      } else if (state === 'click') {
        cursor.style.width  = '8px';
        cursor.style.height = '8px';
        cursor.style.background = '#fff';
        cursor.style.borderRadius = '50%';
        cursor.style.transform = 'translate(-50%,-50%) scale(0.6)';
        cursor.style.mixBlendMode = 'difference';
      } else if (state === 'text') {
        cursor.style.width  = '2px';
        cursor.style.height = '20px';
        cursor.style.background = 'var(--color-gold-400)';
        cursor.style.borderRadius = '1px';
        cursor.style.transform = 'translate(-50%,-50%)';
        cursor.style.mixBlendMode = 'normal';
      } else {
        // default — small sharp dot
        cursor.style.width  = '6px';
        cursor.style.height = '6px';
        cursor.style.background = 'var(--color-gold-400)';
        cursor.style.borderRadius = '50%';
        cursor.style.transform = 'translate(-50%,-50%)';
        cursor.style.mixBlendMode = 'normal';
      }

      // ── Style ring ───────────────────────────────────────────────────────
      ring2.style.left = ring.current.x + 'px';
      ring2.style.top  = ring.current.y + 'px';

      if (state === 'hover') {
        ring2.style.width   = '52px';
        ring2.style.height  = '52px';
        ring2.style.opacity = '0.5';
        ring2.style.borderColor = 'var(--color-gold-300)';
        ring2.style.transform   = 'translate(-50%,-50%)';
      } else if (state === 'click') {
        ring2.style.width   = '24px';
        ring2.style.height  = '24px';
        ring2.style.opacity = '0.9';
        ring2.style.borderColor = '#fff';
        ring2.style.transform   = 'translate(-50%,-50%)';
      } else if (state === 'text') {
        ring2.style.width   = '30px';
        ring2.style.height  = '30px';
        ring2.style.opacity = '0.2';
        ring2.style.borderColor = 'var(--color-gold-400)';
        ring2.style.transform   = 'translate(-50%,-50%) rotate(45deg)';
      } else {
        ring2.style.width   = '36px';
        ring2.style.height  = '36px';
        ring2.style.opacity = '0.45';
        ring2.style.borderColor = 'var(--color-gold-500)';
        ring2.style.transform   = 'translate(-50%,-50%)';
      }

      // ── Trail dots ───────────────────────────────────────────────────────
      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = trail.current[i] ?? { x, y };
        const scale = 1 - i / TRAIL_LENGTH;
        const alpha = (1 - i / TRAIL_LENGTH) * 0.5;
        el.style.left    = t.x + 'px';
        el.style.top     = t.y + 'px';
        el.style.opacity = alpha.toFixed(2);
        el.style.width   = (4 * scale) + 'px';
        el.style.height  = (4 * scale) + 'px';
        el.style.transform = 'translate(-50%,-50%)';
      });

      // ── Canvas ink stroke ────────────────────────────────────────────────
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Age all points
      inkPoints.current.forEach((p) => { p.age += 1; });
      // Remove old ones
      inkPoints.current = inkPoints.current.filter((p) => p.age < 55);

      if (inkPoints.current.length > 2) {
        ctx.beginPath();
        ctx.moveTo(inkPoints.current[0].x, inkPoints.current[0].y);
        for (let i = 1; i < inkPoints.current.length - 1; i++) {
          const mx = (inkPoints.current[i].x + inkPoints.current[i + 1].x) / 2;
          const my = (inkPoints.current[i].y + inkPoints.current[i + 1].y) / 2;
          ctx.quadraticCurveTo(inkPoints.current[i].x, inkPoints.current[i].y, mx, my);
        }

        // Gradient along path based on age
        const first = inkPoints.current[0];
        const last  = inkPoints.current[inkPoints.current.length - 1];
        const grad  = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
        grad.addColorStop(0,   'rgba(201,168,76,0)');
        grad.addColorStop(0.4, 'rgba(201,168,76,0.08)');
        grad.addColorStop(1,   'rgba(232,201,122,0.28)');

        ctx.strokeStyle = grad;
        ctx.lineWidth   = state === 'hover' ? 2.5 : 1.5;
        ctx.lineCap     = 'round';
        ctx.lineJoin    = 'round';
        ctx.stroke();
      }

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('resize',     resizeCanvas);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout',  onOut);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup',   onUp);
    };
  }, []);

  const sharedStyle = {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: 99999,
    borderRadius: '50%',
    willChange: 'transform, left, top',
  };

  return (
    <>
      {/* Canvas for ink stroke trail */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed', inset: 0,
          zIndex: 99990,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />

      {/* Trail dots */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          style={{
            ...sharedStyle,
            width: '4px', height: '4px',
            background: 'var(--color-gold-400)',
            zIndex: 99991 + i,
            transition: 'opacity 0.1s',
          }}
        />
      ))}

      {/* Outer ring */}
      <div
        ref={ringRef}
        style={{
          ...sharedStyle,
          width: '36px', height: '36px',
          border: '1px solid var(--color-gold-500)',
          background: 'transparent',
          zIndex: 99997,
          transition:
            'width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease, border-color 0.3s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      {/* Core dot */}
      <div
        ref={cursorRef}
        style={{
          ...sharedStyle,
          width: '6px', height: '6px',
          background: 'var(--color-gold-400)',
          zIndex: 99999,
          transition:
            'width 0.2s ease, height 0.2s ease, background 0.2s ease, border-radius 0.2s ease',
        }}
      />

      {/* Pen nib SVG that follows cursor tip exactly */}
      <PenNib posRef={pos} stateRef={stateRef} />
    </>
  );
}

// ── Pen nib icon that shows only on default state ─────────────────────────────
function PenNib({ posRef, stateRef }) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const loop = () => {
      if (el) {
        const { x, y } = posRef.current;
        const state = stateRef.current;
        el.style.left    = (x + 10) + 'px';
        el.style.top     = (y + 10) + 'px';
        el.style.opacity = (state === 'default') ? '0.7' : '0';
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  return (
    <svg
      ref={ref}
      width="18" height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 99998,
        transition: 'opacity 0.3s ease',
        willChange: 'left, top',
      }}
    >
      {/* Pen / nib shape */}
      <path
        d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"
        stroke="#c9a84c"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(201,168,76,0.08)"
      />
      <path
        d="m15 5 4 4"
        stroke="#c9a84c"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
