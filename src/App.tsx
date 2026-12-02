import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection } from './sections/MarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TechStackSection } from './sections/TechStackSection';
import { FooterSection } from './sections/FooterSection';
import { AmbientFX } from './components/ui/AmbientFX';
import { CommandPalette } from './components/ui/CommandPalette';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Disable Lenis smooth scrolling if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip">
      {/* Ambient Scroll Progress, Pointer Spotlight & Floating Quick Nav */}
      <AmbientFX onOpenCommandPalette={() => setCommandOpen(true)} />

      {/* Developer Command Palette (Cmd/Ctrl + K) */}
      <CommandPalette isOpen={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* 1. Hero Section */}
      <HeroSection onOpenCommandPalette={() => setCommandOpen(true)} />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. What I Build (Services Section) */}
      <ServicesSection />

      {/* 5. Experience / Chronology Section */}
      <ExperienceSection />

      {/* 6. Projects Section (Featured + Additional + GitHub) */}
      <ProjectsSection />

      {/* 7. Tech Stack Section */}
      <TechStackSection />

      {/* 8. Footer & Contact Section */}
      <FooterSection />
    </div>
  );
}
