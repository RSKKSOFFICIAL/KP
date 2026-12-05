import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const leftRef    = useReveal(0.1);
  const rightRef   = useReveal(0.1);

  // Animated big email text
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-big-text', {
        y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      });
      gsap.from('.contact-line', {
        scaleX: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        delay: 0.3,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef}
      style={{ background: 'var(--color-ink-800)', padding: 'clamp(5rem,12vw,10rem) clamp(1rem,5vw,2rem)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background decorative */}
      <div style={{
        position: 'absolute', bottom: '-4rem', right: '-4rem',
        fontFamily: 'var(--font-serif)', fontSize: 'clamp(8rem,20vw,18rem)',
        fontWeight: 300, color: 'rgba(255,255,255,0.025)',
        userSelect: 'none', lineHeight: 1, pointerEvents: 'none',
      }}>
        Hello
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Top - big animated heading */}
        <div style={{ marginBottom: 'clamp(3rem,8vw,6rem)', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 'clamp(2rem,5vw,4rem)' }}>
          <p className="label" style={{ marginBottom: '1rem' }}>Get In Touch</p>
          <div className="contact-big-text" style={{ overflow: 'hidden' }}>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem,8vw,6rem)',
              fontWeight: 300, lineHeight: 1.0,
              color: 'var(--color-cream-100)',
            }}>
              Let's create<br />
              <em style={{ color: 'var(--color-gold-400)' }}>something beautiful</em>
            </h2>
          </div>
          <div className="contact-line" style={{
            height: '1px', marginTop: '2rem',
            background: 'linear-gradient(to right, var(--color-gold-400), transparent)',
            transformOrigin: 'left',
          }} />
        </div>

        {/* Two column */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,280px),1fr))', gap: 'clamp(3rem,8vw,6rem)', alignItems: 'start' }}>

          {/* Left - info */}
          <div ref={leftRef} className="reveal">
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.85rem,2vw,0.95rem)', color: 'rgba(245,237,216,0.45)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
              Open to internships, freelance projects and creative collaborations.
              I bring the same energy to every project - whether it is a full home design or a single room study.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {profile.email && (
                <a href={`mailto:${profile.email}`} style={linkStyle}
                  onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                  <Mail size={15} color="var(--color-gold-500)" />
                  <span>{profile.email}</span>
                  <ArrowUpRight size={14} style={{ marginLeft: 'auto', opacity: 0.4 }} />
                </a>
              )}
              {profile.phone && (
                <a href={`tel:${profile.phone}`} style={linkStyle}
                  onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                  <Phone size={15} color="var(--color-gold-500)" />
                  <span>{profile.phone}</span>
                  <ArrowUpRight size={14} style={{ marginLeft: 'auto', opacity: 0.4 }} />
                </a>
              )}
              <div style={{ ...linkStyle, cursor: 'default', pointerEvents: 'none' }}>
                <MapPin size={15} color="var(--color-gold-500)" />
                <span>{profile.location}</span>
              </div>
            </div>

            {!profile.email && !profile.phone && (
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.2)' }}>
                Contact details coming soon.
              </p>
            )}
          </div>

          {/* Right - availability card */}
          <div ref={rightRef} className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div style={{
              border: '1px solid rgba(201,168,76,0.15)',
              padding: 'clamp(2rem,5vw,3rem)',
              background: 'rgba(14,13,9,0.5)',
              position: 'relative',
            }}>
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: '2rem', right: '2rem', height: '2px', background: 'linear-gradient(to right, var(--color-gold-500), transparent)' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80' }} />
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                  Available for work
                </span>
              </div>

              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.3rem,3vw,1.8rem)', fontWeight: 300, color: 'var(--color-cream-100)', lineHeight: 1.4, marginBottom: '2rem' }}>
                Currently open to internships and freelance design projects.
              </p>

              {profile.email ? (
                <a href={`mailto:${profile.email}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.65rem',
                    fontFamily: 'var(--font-sans)', fontSize: '0.68rem',
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: 'var(--color-ink-900)',
                    background: 'var(--color-gold-400)',
                    padding: '0.9rem 2rem',
                    textDecoration: 'none',
                    transition: 'background 0.3s, transform 0.3s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-gold-300)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-gold-400)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Say Hello <ArrowUpRight size={14} />
                </a>
              ) : (
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}>
                  Add your email to projects.js to enable this button.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const linkStyle = {
  display: 'flex', alignItems: 'center', gap: '0.75rem',
  fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.78rem,2vw,0.85rem)',
  color: 'rgba(245,237,216,0.5)', textDecoration: 'none',
  padding: '0.75rem 0',
  borderBottom: '1px solid rgba(255,255,255,0.05)',
  transition: 'color 0.2s',
  letterSpacing: '0.03em',
};
function hoverIn(e)  { e.currentTarget.style.color = 'var(--color-gold-300)'; }
function hoverOut(e) { e.currentTarget.style.color = 'rgba(245,237,216,0.5)'; }
