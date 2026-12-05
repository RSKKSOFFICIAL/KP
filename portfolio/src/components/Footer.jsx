export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-ink-900)',
      borderTop: '1px solid rgba(255,255,255,0.04)',
      padding: 'clamp(1.5rem,4vw,2.5rem) clamp(1rem,5vw,2rem)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: '1rem',
    }}>
      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.08em' }}>
        KK <span style={{ color: 'var(--color-gold-500)' }}>·</span> Studio
      </span>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em', textAlign: 'center' }}>
        © {new Date().getFullYear()} Kalyani Kumari · Interior Designer & 3D Visualizer
      </p>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.08em' }}>
        Ranchi, India
      </span>
    </footer>
  );
}
