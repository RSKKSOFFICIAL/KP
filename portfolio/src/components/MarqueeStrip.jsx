export default function MarqueeStrip({ items, dark = false }) {
  const repeated = [...items, ...items]; // doubled for seamless loop

  return (
    <div style={{
      overflow: 'hidden',
      background: dark ? 'var(--color-ink-800)' : 'var(--color-gold-400)',
      padding: '0.9rem 0',
      borderTop: dark ? '1px solid rgba(255,255,255,0.06)' : 'none',
      borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : 'none',
    }}>
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} style={{
            fontFamily: dark ? 'var(--font-serif)' : 'var(--font-sans)',
            fontSize: dark ? '0.85rem' : '0.65rem',
            fontStyle: dark ? 'italic' : 'normal',
            letterSpacing: dark ? '0.05em' : '0.25em',
            textTransform: dark ? 'none' : 'uppercase',
            color: dark ? 'rgba(237,224,204,0.35)' : 'var(--color-ink-900)',
            fontWeight: dark ? 300 : 500,
            padding: '0 2.5rem',
          }}>
            {item}
            <span style={{ marginLeft: '2.5rem', opacity: 0.4 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
