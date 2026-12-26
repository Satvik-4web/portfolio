import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Command, FileText } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Build' },
  { id: 'experience', label: 'Exp' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

interface AmbientFXProps {
  onOpenCommandPalette: () => void;
}

export const AmbientFX: React.FC<AmbientFXProps> = ({ onOpenCommandPalette }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const reducedMotion = useReducedMotion();

  const [showDock, setShowDock] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowDock(window.scrollY > window.innerHeight * 0.55);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    DOCK_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Subtle global ambient spotlight (disabled on coarse touch or reduced-motion)
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Top Mint-Periwinkle Reading Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#5EEAD4] via-[#8AA2FF] to-[#F5C26B] z-50 pointer-events-none"
      />

      {/* 2. Ultra-Subtle Global Pointer Glow */}
      {!reducedMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0 opacity-[0.06] hidden md:block transition-transform duration-75 ease-out"
          style={{
            background: 'radial-gradient(circle, #5EEAD4 0%, #8AA2FF 35%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      )}

      {/* 3. Subtle Tactical Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-40 opacity-[0.025]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(215, 226, 234, 0.8) 0.5px, transparent 0.5px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* 4. Floating Glassmorphic Section Pill Dock (auto-tucks cleanly when Contact footer is active) */}
      <AnimatePresence>
        {showDock && activeSection !== 'contact' && (
          <motion.nav
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, x: '-50%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Floating Quick Navigation"
            className="fixed bottom-4 sm:bottom-6 left-1/2 z-40 max-w-[94vw] flex items-center gap-1 p-1.5 rounded-full bg-[#11161D]/85 backdrop-blur-xl border border-[#1E2733] shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
              {DOCK_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full font-mono text-[10px] sm:text-xs uppercase tracking-wider transition-colors whitespace-nowrap ${
                      isActive ? 'text-[#0C0C0C] font-bold' : 'text-[#D7E2EA]/75 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeDockPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#5EEAD4] -z-10"
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="h-4 w-px bg-[#1E2733] mx-1 hidden sm:block" />

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Open Quick Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#161D28] border border-[#1E2733] hover:border-[#8AA2FF] text-[#8AA2FF] font-mono text-[10px] uppercase transition-colors shrink-0"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            {/* Quick Resume Icon */}
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download="Satvik_Ganda_Resume.pdf"
              title="Download Resume PDF"
              className="inline-flex items-center justify-center p-1.5 sm:px-2.5 sm:py-1.5 rounded-full bg-[#161D28] border border-[#5EEAD4]/40 text-[#5EEAD4] hover:bg-[#5EEAD4] hover:text-[#0C0C0C] transition-colors shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
