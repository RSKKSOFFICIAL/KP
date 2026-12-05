import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { useReveal } from '../hooks/useReveal';

export default function Projects() {
  const headRef = useReveal(0.1);

  return (
    <section id="projects" style={{ background: 'var(--color-ink-900)', padding: 'clamp(5rem,12vw,10rem) clamp(1rem,5vw,2rem)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div ref={headRef} className="reveal" style={{ marginBottom: 'clamp(3rem,8vw,6rem)' }}>
          <p className="label" style={{ marginBottom: '0.75rem' }}>Portfolio</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem,7vw,5rem)',
              fontWeight: 300, lineHeight: 1.0,
              color: 'var(--color-cream-100)',
            }}>
              Selected<br /><em style={{ color: 'var(--color-gold-400)' }}>Work</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)', maxWidth: '340px', lineHeight: 1.8 }}>
              Residential, institutional and room studies - each documented from 2D plans to finished 3D renders.
            </p>
          </div>
          <div style={{ marginTop: '2rem', height: '1px', background: 'linear-gradient(to right, var(--color-gold-500), transparent)' }} />
        </div>

        <div>
          {projects.map((project, i) => (
            <div key={project.id}>
              <ProjectCard project={project} index={i} />
              {i < projects.length - 1 && (
                <div style={{
                  margin: 'clamp(3rem,8vw,6rem) 0',
                  height: '1px',
                  background: 'rgba(255,255,255,0.05)',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
