import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Work',     href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeSection, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        transition: 'background 0.6s ease, border-color 0.6s ease',
        background: scrolled ? 'rgba(14,13,9,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : '1px solid transparent',
      }}>
        <nav style={{
          maxWidth: '1200px', margin: '0 auto',
          padding: '1.25rem clamp(1rem,5vw,2rem)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Logo image */}
          <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <img
              src="/logo.svg"
              alt="Kalyani Kumari - Interior Designer"
              style={{
                height: scrolled ? '44px' : '52px',
                width: 'auto',
                transition: 'height 0.4s ease',
                filter: 'brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(5deg)',
              }}
            />
          </a>

          {/* Desktop links */}
          <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}
              className="hidden md:flex">
            {LINKS.map((l) => (
              <li key={l.label} style={{ position: 'relative' }}>
                <a
                  href={l.href}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(245,237,216,0.65)',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                    paddingBottom: '4px',
                    display: 'inline-block',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold-300)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(245,237,216,0.65)')}
                >
                  {l.label}
                </a>
                {/* Animated underline */}
                <span style={{
                  position: 'absolute', bottom: 0, left: 0,
                  width: '0%', height: '1px',
                  background: 'var(--color-gold-400)',
                  transition: 'width 0.35s ease',
                }} />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a href="#contact"
            className="hidden md:inline-flex"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-400)',
              border: '1px solid rgba(201,168,76,0.4)',
              padding: '0.55rem 1.25rem',
              textDecoration: 'none',
              transition: 'background 0.3s, color 0.3s, border-color 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-gold-400)';
              e.currentTarget.style.color = 'var(--color-ink-900)';
              e.currentTarget.style.borderColor = 'var(--color-gold-400)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-gold-400)';
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
            }}
          >
            Hire Me
          </a>

          {/* Burger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(v => !v)}
            style={{ background: 'none', border: 'none', color: 'var(--color-cream-100)', padding: '4px' }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 490,
        background: 'var(--color-ink-900)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '2.5rem',
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.5s cubic-bezier(0.76,0,0.24,1)',
      }}
        className="md:hidden"
      >
        {/* Background decorative text */}
        <span style={{
          position: 'absolute', bottom: '2rem', right: '2rem',
          fontFamily: 'var(--font-serif)', fontSize: '8rem', fontWeight: 300,
          color: 'rgba(255,255,255,0.03)', userSelect: 'none', lineHeight: 1,
        }}>KK</span>

        {LINKS.map((l, i) => (
          <a key={l.label} href={l.href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem,8vw,4rem)',
              fontWeight: 300,
              color: 'var(--color-cream-100)',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.5s ease ${i * 0.08 + 0.1}s, transform 0.5s ease ${i * 0.08 + 0.1}s, color 0.2s`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-gold-400)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-cream-100)')}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
