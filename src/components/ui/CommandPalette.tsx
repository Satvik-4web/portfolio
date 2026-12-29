import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, FileText, Mail, Github, Linkedin, Layers, Compass, Check } from 'lucide-react';
import { profile } from '../../data/profile';
import { featuredProjects } from '../../data/projects';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandAction {
  id: string;
  group: 'Sections' | 'Featured Projects' | 'Actions';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const actions: CommandAction[] = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    };

    return [
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'About Me',
        subtitle: 'TIET Computer Engineering, Agency CTO & focus areas',
        icon: <Compass className="w-4 h-4 text-[#5EEAD4]" />,
        run: () => jump('about'),
      },
      {
        id: 'sec-build',
        group: 'Sections',
        title: 'What I Build',
        subtitle: 'GenAI/RAG, CV, Full-Stack, OBE Systems & Unity VR',
        icon: <Layers className="w-4 h-4 text-[#8AA2FF]" />,
        run: () => jump('services'),
      },
      {
        id: 'sec-exp',
        group: 'Sections',
        title: 'Experience & Internships',
        subtitle: 'NBA SAR Intern (TIET DSAI), Agency CTO, DRDO DIA-CoE, Samsung PRISM',
        icon: <ArrowRight className="w-4 h-4 text-[#F5C26B]" />,
        run: () => jump('experience'),
      },
      {
        id: 'sec-proj',
        group: 'Sections',
        title: 'Featured Projects',
        subtitle: 'SceneNav AI, COFRAME, Sovara AI, RALLY 3.0, Amazon ML 2026, CampusVerse',
        icon: <Layers className="w-4 h-4 text-[#5EEAD4]" />,
        run: () => jump('projects'),
      },
      {
        id: 'sec-stack',
        group: 'Sections',
        title: 'Tech Stack',
        subtitle: 'PyTorch, XGBoost, Ollama, Qdrant, FastAPI, React, PL/SQL',
        icon: <Layers className="w-4 h-4 text-[#FB7185]" />,
        run: () => jump('stack'),
      },
      ...featuredProjects.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Featured Projects' as const,
        title: `${p.number} — ${p.name}`,
        subtitle: p.category,
        icon: <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />,
        run: () => jump(`project-${p.slug}`),
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        title: 'Download Resume (PDF)',
        subtitle: 'Opens Satvik Ganda Resume PDF',
        icon: <FileText className="w-4 h-4 text-[#5EEAD4]" />,
        run: () => {
          window.open(`${import.meta.env.BASE_URL}resume.pdf`, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        title: copied ? 'Email Copied!' : `Copy Email (${profile.email})`,
        subtitle: 'Copy direct contact email to clipboard',
        icon: copied ? <Check className="w-4 h-4 text-[#5EEAD4]" /> : <Mail className="w-4 h-4 text-[#8AA2FF]" />,
        run: () => {
          navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/Satvik-4web',
        icon: <Github className="w-4 h-4 text-[#D7E2EA]" />,
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/satvik-ganda',
        icon: <Linkedin className="w-4 h-4 text-[#8AA2FF]" />,
        run: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [copied, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Navigation Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#11161D] border border-[#1E2733] shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1E2733]">
              <Search className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to jump to projects, sections, or actions..."
                className="w-full bg-transparent text-sm text-[#D7E2EA] placeholder:text-white/40 focus:outline-none font-mono"
              />
              <kbd className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161D28] border border-[#1E2733] text-white/50">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-white/40">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-[#161D28] border border-[#5EEAD4]/40'
                          : 'border border-transparent hover:bg-[#161D28]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-[#0C0C0C] border border-[#1E2733] shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="font-sans text-sm font-semibold text-[#D7E2EA] truncate">
                            {item.title}
                          </div>
                          <div className="font-mono text-[11px] text-white/50 truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[#5EEAD4]/80 uppercase shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-[#1E2733] bg-[#0C0C0C]/60 flex items-center justify-between font-mono text-[10px] text-white/40">
              <span>↑↓ navigate · ↵ select</span>
              <span>~/satvik/command-palette</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
