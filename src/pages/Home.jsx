import { useCallback, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import IntroAnimation from '../animations/IntroAnimation';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Education from '../sections/Education';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Certificates from '../sections/Certificates';
import Contact from '../sections/Contact';

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <div className="bg-studio-texture relative min-h-screen text-white">
      {/* Subtle non-blocking film grain texture */}
      <div className="noise-overlay fixed inset-0 z-0" aria-hidden="true" />

      {/* Opening intro animation (~1.15s) */}
      <IntroAnimation onComplete={handleIntroComplete} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[#36B9E9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0E1318]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero introComplete={introComplete} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
