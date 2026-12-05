import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { getImg } from '../data/projects';

export default function Hero() {
  const containerRef = useRef(null);
  const imgRef       = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      if (imgRef.current) {
        imgRef.current.style.transform = `translateY(${window.scrollY * 0.28}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP entrance
  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.from('.hero-eyebrow',  { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.hero-name-1',   { y: 80, opacity: 0, duration: 1,   ease: 'power3.out' }, '-=0.4')
        .from('.hero-name-2',   { y: 80, opacity: 0, duration: 1,   ease: 'power3.out' }, '-=0.7')
        .from('.hero-line',     { scaleX: 0, duration: 0.7, ease: 'power2.out' },        '-=0.4')
        .from('.hero-sub',      { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' },'-=0.3')
        .from('.hero-cta',      { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' },'-=0.4')
        .from('.hero-scroll',   { opacity: 0, duration: 0.8, ease: 'power2.out' },       '-=0.2')
        .from('.hero-counter',  { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out', stagger: 0.1 }, '-=0.5');
    }, containerRef);
    return () => ctx.revert();
  }, [loaded]);

  return (
    <section ref={containerRef} id="hero" style={{
      position: 'relative', minHeight: '100svh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Background image with parallax */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          ref={imgRef}
          src={getImg('1/1 - Copy.png')}
          alt=""
          onLoad={() => setLoaded(true)}
          style={{
            width: '100%', height: '115%',
            objectFit: 'cover', objectPosition: 'center',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 1.5s ease',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Multi-layer overlay for depth */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(14,13,9,0.75) 0%, rgba(14,13,9,0.4) 50%, rgba(14,13,9,0.8) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,13,9,0.95) 0%, transparent 50%)' }} />

      {/* Decorative corner lines */}
      <div style={{ position: 'absolute', top: '6rem', left: 'clamp(1rem,5vw,3rem)', width: '60px', height: '60px', borderTop: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
      <div style={{ position: 'absolute', top: '6rem', right: 'clamp(1rem,5vw,3rem)', width: '60px', height: '60px', borderTop: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />
      <div style={{ position: 'absolute', bottom: '4rem', left: 'clamp(1rem,5vw,3rem)', width: '60px', height: '60px', borderBottom: '1px solid rgba(201,168,76,0.4)', borderLeft: '1px solid rgba(201,168,76,0.4)' }} />
      <div style={{ position: 'absolute', bottom: '4rem', right: 'clamp(1rem,5vw,3rem)', width: '60px', height: '60px', borderBottom: '1px solid rgba(201,168,76,0.4)', borderRight: '1px solid rgba(201,168,76,0.4)' }} />

      {/* Main content */}
      <div style={{
        position: 'relative', zIndex: 2, textAlign: 'center',
        padding: '0 clamp(1rem,8vw,6rem)', width: '100%', maxWidth: '1000px',
      }}>
        <p className="hero-eyebrow" style={{
          fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.58rem,1.5vw,0.68rem)',
          letterSpacing: '0.4em', textTransform: 'uppercase',
          color: 'var(--color-gold-400)', marginBottom: '1.5rem', opacity: 0,
        }}>
          Interior Designer &nbsp;·&nbsp; 3D Visualizer &nbsp;·&nbsp; Ranchi, India
        </p>

        <div style={{ overflow: 'hidden', marginBottom: '0.3rem' }}>
          <h1 className="hero-name-1" style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(4rem,14vw,10rem)',
            fontWeight: 300, lineHeight: 0.9,
            color: 'var(--color-cream-100)',
            letterSpacing: '-0.01em',
            opacity: 0,
          }}>
            Kalyani
          </h1>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '2rem' }}>
          <h1 className="hero-name-2" style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(4rem,14vw,10rem)',
            fontWeight: 300, lineHeight: 0.9,
            fontStyle: 'italic',
            color: 'var(--color-gold-300)',
            letterSpacing: '-0.01em',
            opacity: 0,
          }}>
            Kumari
          </h1>
        </div>

        <div className="hero-line" style={{
          width: '80px', height: '1px',
          background: 'linear-gradient(to right, var(--color-gold-500), var(--color-gold-300))',
          margin: '0 auto 2rem',
          transformOrigin: 'center',
          opacity: 0,
        }} />

        <p className="hero-sub" style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.8rem,2vw,1rem)',
          fontWeight: 300,
          color: 'rgba(245,237,216,0.6)',
          maxWidth: '480px', margin: '0 auto 2.5rem',
          lineHeight: 1.8, letterSpacing: '0.02em',
          opacity: 0,
        }}>
          Crafting spaces that feel as good as they look - from hand-drawn plans to photorealistic renders.
        </p>

        <div className="hero-cta" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', opacity: 0 }}>
          <a href="#projects"
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.68rem',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--color-ink-900)',
              background: 'var(--color-gold-400)',
              padding: '0.9rem 2.5rem', textDecoration: 'none',
              transition: 'background 0.3s, transform 0.3s',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-gold-300)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-gold-400)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            View Work
          </a>
          <a href="#contact"
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.68rem',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--color-gold-400)',
              border: '1px solid rgba(201,168,76,0.5)',
              padding: '0.9rem 2.5rem', textDecoration: 'none',
              transition: 'border-color 0.3s, color 0.3s, transform 0.3s',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-gold-400)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.color = 'var(--color-gold-400)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2,
        display: 'flex', justifyContent: 'center',
        borderTop: '1px solid rgba(201,168,76,0.12)',
        background: 'rgba(14,13,9,0.6)',
        backdropFilter: 'blur(12px)',
        padding: '1.25rem clamp(1rem,5vw,3rem)',
        gap: 'clamp(2rem,8vw,5rem)',
        flexWrap: 'wrap',
      }}>
        {[
          { num: '4+',  label: 'Projects' },
          { num: '2',   label: 'Years Learning' },
          { num: '5th', label: 'Semester' },
          { num: '∞',   label: 'Passion' },
        ].map((s) => (
          <div key={s.label} className="hero-counter" style={{ textAlign: 'center', opacity: 0 }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem,4vw,2rem)', fontWeight: 300, color: 'var(--color-gold-300)', lineHeight: 1 }}>
              {s.num}
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginTop: '0.3rem' }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll" style={{
        position: 'absolute', right: 'clamp(1rem,3vw,2rem)', top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        opacity: 0,
      }}>
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: '0.55rem',
          letterSpacing: '0.3em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
          writingMode: 'vertical-rl', marginBottom: '8px',
        }}>
          Scroll
        </span>
        <div style={{
          width: '1px', height: '60px',
          background: 'linear-gradient(to bottom, var(--color-gold-500), transparent)',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%,100% { opacity: 0.3; transform: scaleY(0.8); }
          50%      { opacity: 1;   transform: scaleY(1); }
        }
      `}</style>
    </section>
  );
}
