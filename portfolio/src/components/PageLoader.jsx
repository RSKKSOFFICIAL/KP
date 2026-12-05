import { useEffect, useRef, useState } from 'react';

export default function PageLoader({ onDone }) {
  const lineRef   = useRef(null);
  const overlayRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame;
    let start = null;
    const duration = 1800;

    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      // ease out expo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setPct(Math.round(eased * 100));

      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${eased})`;
      }

      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        // Slide overlay up and out
        setTimeout(() => {
          if (overlayRef.current) {
            overlayRef.current.style.transform = 'translateY(-100%)';
          }
          setTimeout(onDone, 700);
        }, 300);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: 'var(--color-ink-900)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        transition: 'transform 0.7s cubic-bezier(0.76,0,0.24,1)',
        willChange: 'transform',
      }}
    >
      {/* Logo */}
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(2rem, 6vw, 3.5rem)',
        fontWeight: 300,
        color: 'var(--color-cream-100)',
        letterSpacing: '0.08em',
        marginBottom: '3rem',
      }}>
        Kalyani <em style={{ color: 'var(--color-gold-400)' }}>Kumari</em>
      </p>

      {/* Progress bar */}
      <div style={{ width: 'clamp(200px, 40vw, 320px)', height: '1px', background: 'rgba(255,255,255,0.1)', position: 'relative' }}>
        <div
          ref={lineRef}
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, var(--color-gold-500), var(--color-gold-300))',
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Percentage */}
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '0.65rem',
        letterSpacing: '0.25em',
        color: 'rgba(255,255,255,0.3)',
        marginTop: '1.25rem',
      }}>
        {pct}%
      </p>
    </div>
  );
}
