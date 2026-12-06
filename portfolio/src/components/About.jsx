import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { profile } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const quoteRef   = useRef(null);
  const headRef    = useReveal(0.1);
  const textRef    = useReveal(0.1);

  // Animated horizontal line behind quote
  useEffect(() => {
    if (!quoteRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-quote-line', {
        scaleX: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: quoteRef.current, start: 'top 80%' },
      });
      gsap.from('.about-quote-text', {
        y: 40, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: quoteRef.current, start: 'top 75%' },
        delay: 0.3,
      });
    }, quoteRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" style={{ background: 'var(--color-ink-900)', padding: 'clamp(5rem,12vw,10rem) clamp(1rem,5vw,2rem)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Pull quote */}
        <div ref={quoteRef} style={{ marginBottom: 'clamp(4rem,10vw,8rem)', position: 'relative' }}>
          <div className="about-quote-line" style={{
            position: 'absolute', top: '50%', left: 0, right: 0, height: '1px',
            background: 'rgba(201,168,76,0.08)',
            transformOrigin: 'left',
          }} />
          <blockquote className="about-quote-text" style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem,5vw,3.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.3,
            color: 'var(--color-cream-100)',
            maxWidth: '900px',
            position: 'relative', zIndex: 1,
            padding: '2rem 0',
          }}>
            "A well-designed space doesn't just look beautiful -
            <span style={{ color: 'var(--color-gold-400)' }}> it changes how you feel</span> the moment you walk in."
          </blockquote>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,300px),1fr))', gap: 'clamp(3rem,8vw,6rem)', alignItems: 'start' }}>

          {/* Left - about text */}
          <div ref={headRef} className="reveal">
            <p className="label" style={{ marginBottom: '1rem' }}>About Me</p>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem,5vw,3rem)',
              fontWeight: 300,
              color: 'var(--color-cream-100)',
              lineHeight: 1.15, marginBottom: '1.5rem',
            }}>
              Kalyani<br />
              <em style={{ color: 'var(--color-gold-400)' }}>Kumari</em>
            </h2>
            <div className="gold-line" style={{ marginBottom: '1.5rem' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <MapPin size={12} color="var(--color-gold-500)" />
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}>
                {profile.location}
              </span>
            </div>
            {profile.bio.split('\n\n').map((para, i) => (
              <p key={i} style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.85rem,2vw,0.95rem)',
                lineHeight: 1.95, color: 'rgba(245,237,216,0.55)',
                marginBottom: '1.1rem',
              }}>{para}</p>
            ))}
          </div>

          {/* Right - education + photo placeholder */}
          <div ref={textRef} className="reveal" style={{ transitionDelay: '0.15s' }}>

            {/* Education */}
            <p className="label" style={{ marginBottom: '1.5rem' }}>Education</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', marginBottom: '3rem' }}>
              {profile.education.map((edu, i) => (
                <div key={i} style={{
                  borderLeft: '1px solid var(--color-gold-500)',
                  paddingLeft: '1.25rem',
                }}>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1rem,2.5vw,1.1rem)', color: 'var(--color-cream-100)', marginBottom: '0.2rem' }}>
                    {edu.institution}
                  </p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.76rem', color: 'var(--color-gold-500)', letterSpacing: '0.03em', marginBottom: edu.period ? '0.2rem' : 0 }}>
                    {edu.degree}
                  </p>
                  {(edu.period || edu.note) && (
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)' }}>
                      {[edu.period, edu.note].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(201,168,76,0.1)' }}>
              {[
                { n: '4+',   l: 'Projects Completed' },
                { n: '13',   l: 'Rooms Designed' },
                { n: '100%', l: 'Dedication' },
                { n: '6th',  l: 'Semester' },
              ].map((s) => (
                <div key={s.l} style={{
                  background: 'var(--color-ink-800)',
                  padding: '1.5rem',
                  transition: 'background 0.3s',
                }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-ink-700)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-ink-800)')}
                >
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 300, color: 'var(--color-gold-400)', lineHeight: 1 }}>{s.n}</p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginTop: '0.4rem' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
