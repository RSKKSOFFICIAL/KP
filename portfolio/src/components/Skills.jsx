import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

const SOFTWARE_META = {
  'AutoCAD':   { icon: '📐', level: 90 },
  'SketchUp':  { icon: '📦', level: 85 },
  '3ds Max':   { icon: '🎲', level: 75 },
  'V-Ray':     { icon: '✦',  level: 80 },
  'Enscape':   { icon: '◈',  level: 70 },
  'Photoshop': { icon: '⬡',  level: 78 },
};

function SkillBar({ name, level, delay }) {
  const barRef = useRef(null);
  const meta = SOFTWARE_META[name] ?? { icon: '◇', level };

  useEffect(() => {
    if (!barRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(barRef.current, {
        width: '0%', duration: 1.4, ease: 'power3.out',
        delay: delay * 0.12,
        scrollTrigger: { trigger: barRef.current, start: 'top 85%' },
      });
    });
    return () => ctx.revert();
  }, [delay]);

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span style={{ fontSize: '1rem' }}>{meta.icon}</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'var(--color-cream-100)', letterSpacing: '0.03em' }}>{name}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', color: 'var(--color-gold-500)' }}>{meta.level}%</span>
      </div>
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', position: 'relative', overflow: 'hidden' }}>
        <div ref={barRef} style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: `${meta.level}%`,
          background: 'linear-gradient(to right, var(--color-gold-500), var(--color-gold-300))',
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const headRef = useReveal(0.1);
  const leftRef = useReveal(0.1);
  const rightRef = useReveal(0.1);

  return (
    <section id="skills" style={{ background: 'var(--color-ink-800)', padding: 'clamp(5rem,12vw,10rem) clamp(1rem,5vw,2rem)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div ref={headRef} className="reveal" style={{ marginBottom: 'clamp(3rem,8vw,5rem)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <p className="label" style={{ marginBottom: '0.75rem' }}>Expertise</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem,6vw,4rem)', fontWeight: 300, color: 'var(--color-cream-100)', lineHeight: 1.05 }}>
              Skills &amp;<br /><em style={{ color: 'var(--color-gold-400)' }}>Tools</em>
            </h2>
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.35)', maxWidth: '320px', lineHeight: 1.8 }}>
            From technical drafting to photorealistic visualization - every tool in service of better design.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,320px),1fr))', gap: 'clamp(3rem,8vw,6rem)', alignItems: 'start' }}>

          {/* Software bars */}
          <div ref={leftRef} className="reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="label" style={{ marginBottom: '2rem' }}>Software</p>
            {skills.software.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={SOFTWARE_META[s.name]?.level ?? 80} delay={i} />
            ))}
          </div>

          {/* Design skills - card grid */}
          <div ref={rightRef} className="reveal" style={{ transitionDelay: '0.2s' }}>
            <p className="label" style={{ marginBottom: '2rem' }}>Design Skills</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'rgba(255,255,255,0.05)' }}>
              {skills.design.map((skill, i) => (
                <div key={skill}
                  style={{
                    background: 'var(--color-ink-900)',
                    padding: '1.1rem 1.25rem',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.78rem',
                    color: 'rgba(245,237,216,0.5)',
                    letterSpacing: '0.02em',
                    transition: 'background 0.3s, color 0.3s',
                    borderLeft: i % 2 === 0 ? '2px solid transparent' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-ink-800)';
                    e.currentTarget.style.color = 'var(--color-gold-300)';
                    if (i % 2 === 0) e.currentTarget.style.borderLeftColor = 'var(--color-gold-400)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--color-ink-900)';
                    e.currentTarget.style.color = 'rgba(245,237,216,0.5)';
                    if (i % 2 === 0) e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
