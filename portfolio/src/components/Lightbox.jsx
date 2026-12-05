import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getImg } from '../data/projects';

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const current = images[index];
  const hasNext = index < images.length - 1;
  const hasPrev = index > 0;

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape')     onClose();
    if (e.key === 'ArrowLeft')  hasPrev && onPrev();
    if (e.key === 'ArrowRight') hasNext && onNext();
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  const btnStyle = {
    position: 'absolute', top: '50%', transform: 'translateY(-50%)',
    background: 'rgba(14,13,9,0.6)', border: '1px solid rgba(201,168,76,0.2)',
    color: 'rgba(255,255,255,0.6)', padding: '0.75rem',
    cursor: 'pointer', display: 'flex', transition: 'all 0.2s',
  };

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(8,7,4,0.97)',
      backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fade-in 0.25s ease forwards',
    }}>
      {/* Close */}
      <button onClick={onClose} aria-label="Close" style={{
        position: 'absolute', top: '1.5rem', right: '1.5rem',
        background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)',
        cursor: 'pointer', transition: 'color 0.2s',
      }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
      >
        <X size={22} />
      </button>

      {hasPrev && (
        <button onClick={(e) => { e.stopPropagation(); onPrev(); }} style={{ ...btnStyle, left: '1.5rem' }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold-400)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
        >
          <ChevronLeft size={28} />
        </button>
      )}
      {hasNext && (
        <button onClick={(e) => { e.stopPropagation(); onNext(); }} style={{ ...btnStyle, right: '1.5rem' }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold-400)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
        >
          <ChevronRight size={28} />
        </button>
      )}

      <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 'min(90vw,1100px)', gap: '1rem' }}>
        <img key={current.src} src={getImg(current.src)} alt={current.caption}
          style={{ maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain', animation: 'fade-in 0.3s ease forwards' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          {current.caption && (
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
              {current.caption}
            </p>
          )}
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)' }}>
            {index + 1} / {images.length}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}
