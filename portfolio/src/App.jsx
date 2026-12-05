import { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import CustomCursor  from './components/CustomCursor';
import PageLoader    from './components/PageLoader';
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import MarqueeStrip  from './components/MarqueeStrip';
import About         from './components/About';
import Skills        from './components/Skills';
import Projects      from './components/Projects';
import Contact       from './components/Contact';
import Footer        from './components/Footer';

const MARQUEE_ITEMS = [
  'Interior Design', '3D Visualization', 'Space Planning',
  'AutoCAD', 'SketchUp', 'V-Ray', 'Lighting Design',
  'Residential', 'Furniture Design', 'Material Selection',
];

const MARQUEE_DARK = [
  'Kalyani Kumari', 'Designing with intention', 'From plan to reality',
  'Every space tells a story', 'St. Xavier\'s College, Ranchi',
  'Crafted with care', 'Interior Designer & 3D Visualizer',
];

export default function App() {
  const [loading, setLoading] = useState(true);

  // Init Lenis smooth scroll after loader is done
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [loading]);

  return (
    <>
      <CustomCursor />

      {loading && <PageLoader onDone={() => setLoading(false)} />}

      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <MarqueeStrip items={MARQUEE_ITEMS} dark={false} />
          <About />
          <MarqueeStrip items={MARQUEE_DARK} dark={true} />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
