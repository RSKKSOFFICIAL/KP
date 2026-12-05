import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getImg } from '../data/projects';
import Lightbox from './Lightbox';
import { useReveal } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

function TabBar({ active, setActive, hasRenders, hasDrawings }) {
  const tab = (key, label) => (
    <button onClick={() => setActive(key)} style={{
      fontFamily: 'var(--font-sans)', fontSize: '0.65rem',
      letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 500,
      padding: '0.6rem 0', marginRight: '2rem',
      background: 'none', border: 'none', cursor: 'pointer',
      color: active === key ? 'var(--color-cream-100)' : 'rgba(255,255,255,0.3)',
      borderBottom: active === key ? '1px solid var(--color-gold-400)' : '1px solid transparent',
      transition: 'color 0.25s, border-color 0.25s',
    }}>
      {label}
    </button>
  );
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '1.5rem' }}>
      {hasRenders  && tab('renders',  '3D Renders')}
      {hasDrawings && tab('drawings', '2D Drawings')}
    </div>
  );
}

function ImageGrid({ images, onOpen }) {
  if (!images?.length) return null;
  const [cover, ...rest] = images;

  if (images.length === 1) return (
    <div className="img-zoom project-cover" onClick={() => onOpen(0)}
      style={{ cursor: 'pointer', aspectRatio: '16/9', background: 'var(--color-ink-700)', position: 'relative', overflow: 'hidden' }}>
      <img src={getImg(cover.src)} alt={cover.caption} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div className="project-overlay">
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold-400)' }}>View Full Size</p>
      </div>
    </div>
  );

  if (images.length === 2) return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
      {images.map((img, i) => (
        <div key={i} className="img-zoom project-cover" onClick={() => onOpen(i)}
          style={{ cursor: 'pointer', aspectRatio: '4/3', background: 'var(--color-ink-700)', position: 'relative', overflow: 'hidden' }}>
          <img src={getImg(img.src)} alt={img.caption} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div className="project-overlay">
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.85rem,2vw,1rem)', color: '#fff', fontStyle: 'italic' }}>{img.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const showMore = rest.length > 4;
  const thumbs   = rest.slice(0, showMore ? 3 : 4);
  const extra    = rest.length - 3;

  return (
    <>
      <style>{`
        .proj-grid { display: grid; gap: 4px; grid-template-columns: 2fr 1fr; }
        .proj-grid-thumbs { display: grid; gap: 4px; grid-template-columns: repeat(3, 1fr); margin-top: 4px; }
        @media (max-width: 600px) {
          .proj-grid { grid-template-columns: 1fr; }
          .proj-grid-thumbs { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
      <div>
        <div className="proj-grid">
          <div className="img-zoom project-cover" onClick={() => onOpen(0)}
            style={{ cursor: 'pointer', aspectRatio: '16/9', background: 'var(--color-ink-700)', position: 'relative', overflow: 'hidden' }}>
            <img src={getImg(cover.src)} alt={cover.caption} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div className="project-overlay">
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(0.9rem,2vw,1.1rem)', color: '#fff', fontStyle: 'italic', marginBottom: '0.3rem' }}>{cover.caption}</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold-400)' }}>Click to enlarge</p>
            </div>
          </div>
          {rest[0] && (
            <div className="img-zoom project-cover" onClick={() => onOpen(1)}
              style={{ cursor: 'pointer', background: 'var(--color-ink-700)', position: 'relative', overflow: 'hidden' }}>
              <img src={getImg(rest[0].src)} alt={rest[0].caption} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="project-overlay">
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: '#fff', fontStyle: 'italic' }}>{rest[0].caption}</p>
              </div>
            </div>
          )}
        </div>

        {thumbs.length > 1 && (
          <div className="proj-grid-thumbs">
            {thumbs.slice(1).map((img, i) => (
              <div key={i} className="img-zoom project-cover" onClick={() => onOpen(i + 2)}
                style={{ cursor: 'pointer', aspectRatio: '4/3', background: 'var(--color-ink-700)', position: 'relative', overflow: 'hidden' }}>
                <img src={getImg(img.src)} alt={img.caption} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay" />
              </div>
            ))}
            {showMore && (
              <div onClick={() => onOpen(4)}
                style={{ aspectRatio: '4/3', background: 'var(--color-ink-700)', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.3s' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-gold-400)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)')}
              >
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-gold-400)', fontStyle: 'italic' }}>+{extra}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default function ProjectCard({ project, index }) {
  const hasDrawings = project.drawings?.length > 0;
  const hasRenders  = project.renders?.length  > 0;
  const defaultTab  = hasRenders ? 'renders' : 'drawings';
  const [tab, setTab]     = useState(defaultTab);
  const [lightbox, setLightbox] = useState(null);
  const activeImages = tab === 'renders' ? project.renders : project.drawings;
  const showTabs = hasRenders || hasDrawings;

  const headerRef = useReveal(0.1);
  const bodyRef   = useReveal(0.08);
  const galleryRef = useReveal(0.06);

  return (
    <article>
      {/* Number + meta */}
      <div ref={headerRef} className="reveal" style={{ transitionDelay: `${index * 0.04}s` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(3rem,8vw,5rem)',
            fontWeight: 300, color: 'rgba(255,255,255,0.06)',
            lineHeight: 1, userSelect: 'none', marginRight: '0.5rem',
          }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
              <span style={{
                fontFamily: 'var(--font-sans)', fontSize: '0.62rem',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--color-gold-500)',
                border: '1px solid rgba(168,135,46,0.3)', padding: '0.2rem 0.6rem',
              }}>
                {project.label}
              </span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)' }}>
                {project.year}
              </span>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.6rem,4vw,2.6rem)',
              fontWeight: 300, color: 'var(--color-cream-100)',
              lineHeight: 1.1,
            }}>
              {project.title}
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', marginTop: '0.25rem' }}>
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.6rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(201,168,76,0.7)',
              border: '1px solid rgba(201,168,76,0.2)',
              padding: '0.2rem 0.6rem',
              transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold-400)'; e.currentTarget.style.color = 'var(--color-gold-300)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.color = 'rgba(201,168,76,0.7)'; }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <div ref={bodyRef} className="reveal" style={{ transitionDelay: `${index * 0.04 + 0.1}s`, marginBottom: '2rem' }}>
        {project.description.split('\n\n').map((para, i) => (
          <p key={i} style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.82rem,2vw,0.9rem)',
            lineHeight: 1.95, color: 'rgba(245,237,216,0.45)',
            marginBottom: '0.9rem', maxWidth: '720px',
          }}>{para}</p>
        ))}
      </div>

      {/* Gallery */}
      <div ref={galleryRef} className="reveal" style={{ transitionDelay: `${index * 0.04 + 0.2}s` }}>
        {showTabs && (
          <TabBar active={tab} setActive={setTab} hasRenders={hasRenders} hasDrawings={hasDrawings} />
        )}
        <ImageGrid images={activeImages} onOpen={(i) => setLightbox({ images: activeImages, index: i })} />
      </div>

      {lightbox && (
        <Lightbox images={lightbox.images} index={lightbox.index}
          onClose={() => setLightbox(null)}
          onPrev={() => setLightbox(lb => ({ ...lb, index: lb.index - 1 }))}
          onNext={() => setLightbox(lb => ({ ...lb, index: lb.index + 1 }))}
        />
      )}
    </article>
  );
}
