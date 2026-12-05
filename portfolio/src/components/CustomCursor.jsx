import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos     = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const ring    = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const raf     = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const circle = ringRef.current;
    if (!dot || !circle) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
    };

    const onDown = () => {
      dot.classList.add('clicking');
      circle.classList.add('clicking');
    };
    const onUp = () => {
      dot.classList.remove('clicking');
      circle.classList.remove('clicking');
    };

    // Hover detection — interactive elements
    const selectors = 'a, button, [data-cursor]';
    const addHover = (e) => {
      const target = e.target.closest(selectors);
      if (target) {
        dot.classList.add('hovering');
        circle.classList.add('hovering');
        // Show label if data-cursor attr
        const label = target.dataset.cursor;
        if (label) dot.dataset.label = label;
      }
    };
    const removeHover = (e) => {
      const target = e.target.closest(selectors);
      if (target) {
        dot.classList.remove('hovering');
        circle.classList.remove('hovering');
        delete dot.dataset.label;
      }
    };

    // Smooth ring follow
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.12);
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.12);
      circle.style.left = ring.current.x + 'px';
      circle.style.top  = ring.current.y + 'px';
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', addHover);
    document.addEventListener('mouseout', removeHover);

    return () => {
      cancelAnimationFrame(raf.current);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', addHover);
      document.removeEventListener('mouseout', removeHover);
    };
  }, []);

  // Hide on mobile
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <div ref={dotRef}  className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
