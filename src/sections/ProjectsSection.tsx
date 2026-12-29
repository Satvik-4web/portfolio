import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProjects, secondaryProjects, extraRepos } from '../data/projects';
import { ProjectCard } from '../components/ui/ProjectCard';
import { FadeIn } from '../components/ui/FadeIn';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { Github, ExternalLink, Code2, Layers, Sparkles, Star, Eye, X } from 'lucide-react';

type FilterDomain = 'All' | 'AI & ML' | 'Full-Stack & DB';

interface LiveRepoMeta {
  language: string | null;
  stars: number;
  updatedAt: string;
  description: string | null;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#F5C26B',
  TypeScript: '#8AA2FF',
  JavaScript: '#F5C26B',
  PHP: '#8AA2FF',
  'C#': '#5EEAD4',
  'C++': '#FB7185',
};

function formatShortDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
}

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterDomain>('All');
  const [repoMetaMap, setRepoMetaMap] = useState<Record<string, LiveRepoMeta>>({});
  const [liveModalProject, setLiveModalProject] = useState<{ name: string; url: string } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/Satvik-4web/repos?sort=updated&per_page=100', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return;
        const map: Record<string, LiveRepoMeta> = {};
        for (const r of repos) {
          if (r && typeof r.name === 'string') {
            map[r.name.toLowerCase()] = {
              language: r.language || null,
              stars: Number(r.stargazers_count) || 0,
              updatedAt: r.pushed_at || r.updated_at || '',
              description: r.description || null,
            };
          }
        }
        setRepoMetaMap(map);
      })
      .catch(() => {
        // Silent graceful fallback to static repo configuration
      });

    return () => controller.abort();
  }, []);

  const filteredSecondary = useMemo(() => {
    if (filter === 'All') return secondaryProjects;
    return secondaryProjects.filter((p) => p.domain === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-28 md:pt-36 pb-24 px-4 sm:px-6 md:px-10 z-10"
      aria-label="Featured Engineering Projects"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#5EEAD4] bg-[#11161D] border border-[#1E2733] px-3.5 py-1.5 rounded-full mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>04 // FEATURED CODEBASES</span>
          </div>

          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center select-none"
            style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
          >
            Projects
          </h2>
          <p className="font-mono text-xs sm:text-sm text-[#5EEAD4] mt-4 tracking-wider uppercase">
            ~/satvik/selected-work · 5 Major Resume Systems + ELC CampusVerse (Live Previews &amp; Interactive Sims)
          </p>
        </FadeIn>

        {/* Category A: Sticky Stacking Project Cards */}
        <div className="relative w-full space-y-10 sm:space-y-14">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              totalCards={featuredProjects.length}
            />
          ))}
        </div>

        {/* Category B: Additional Engineering & ML Builds with Filter Pills */}
        <div className="mt-32 sm:mt-40 pt-16 border-t border-[#1E2733]">
          <FadeIn delay={0.1} y={30} className="mb-10 sm:mb-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="font-mono text-xs text-[#8AA2FF] uppercase tracking-widest flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#8AA2FF]" />
                  <span>Category B // ML Pipelines, Research &amp; Institutional Platforms</span>
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl text-[#D7E2EA] tracking-tight mt-2">
                  Competition ML, Research &amp; Institutional Systems
                </h3>
              </div>

              {/* Filter Bar */}
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#11161D] border border-[#1E2733] self-start lg:self-auto">
                {(['All', 'AI & ML', 'Full-Stack & DB'] as FilterDomain[]).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs uppercase transition-colors ${
                        active ? 'text-[#0C0C0C] font-bold' : 'text-[#D7E2EA]/70 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="projectFilterPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#5EEAD4] -z-0"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSecondary.map((item) => (
              <motion.div
                layout
                id={`project-${item.slug}`}
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="h-full p-6 sm:p-7 rounded-3xl bg-[#11161D] border border-[#1E2733] hover:border-[#8AA2FF]/60 transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs mb-3">
                      <span className="text-white/40">{item.number}</span>
                      <span className="text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-[#161D28] border border-[#1E2733] text-[#8AA2FF]">
                        {item.statusTag}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] text-[#5EEAD4] uppercase tracking-wider block font-semibold">
                      {item.category}
                    </span>
                    <h4 className="font-sans font-bold text-xl text-[#D7E2EA] group-hover:text-white transition-colors mt-1">
                      {item.name}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#D7E2EA]/70 font-light mt-3 leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#1E2733]/60 pt-3">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="font-mono text-xs text-[#D7E2EA]/70 flex items-start gap-2 leading-relaxed">
                          <span className="text-[#5EEAD4] shrink-0">↳</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1E2733]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161D28] text-[#D7E2EA]/75 border border-[#1E2733]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
                      {item.liveUrl && (
                        <button
                          type="button"
                          onClick={() => setLiveModalProject({ name: item.name, url: item.liveUrl! })}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8AA2FF] hover:text-white transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Live Preview</span>
                        </button>
                      )}
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5EEAD4] hover:underline"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Extra Public Repositories: "also on GitHub" with Live API metadata */}
        {extraRepos.length > 0 && (
          <FadeIn delay={0.2} y={30} className="mt-28 pt-12 border-t border-[#1E2733]">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="font-mono text-xs text-[#5EEAD4] uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>~/github/repositories</span>
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl text-[#D7E2EA] tracking-tight mt-1">
                  Also on GitHub
                </h3>
              </div>
              <a
                href="https://github.com/Satvik-4web?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#8AA2FF] hover:underline underline-offset-4"
              >
                <span>explore all repositories</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {extraRepos.map((repo) => {
                const live = repoMetaMap[repo.name.toLowerCase()];
                const langColor = (live?.language && LANGUAGE_COLORS[live.language]) || '#5EEAD4';

                return (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 rounded-2xl bg-[#11161D] border border-[#1E2733] hover:border-[#5EEAD4]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#D7E2EA] font-semibold group-hover:text-[#5EEAD4] transition-colors truncate">
                          {repo.name}
                        </span>
                        <Github className="w-4 h-4 text-white/40 group-hover:text-white shrink-0 ml-2" />
                      </div>
                      <p className="text-xs text-[#D7E2EA]/60 font-light mt-2 line-clamp-2 leading-relaxed">
                        {repo.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-3 border-t border-[#1E2733]/50 font-mono text-[10px] flex items-center justify-between gap-2">
                      <span className="text-[#5EEAD4] flex items-center gap-1 opacity-85 group-hover:opacity-100">
                        <span>↳ explore repo</span>
                      </span>

                      <div className="flex items-center gap-2.5 text-white/50">
                        {live?.language && (
                          <span className="inline-flex items-center gap-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: langColor }}
                            />
                            <span>{live.language}</span>
                          </span>
                        )}
                        {live && live.stars > 0 && (
                          <span className="inline-flex items-center gap-0.5 text-[#F5C26B]">
                            <Star className="w-3 h-3" /> {live.stars}
                          </span>
                        )}
                        {live?.updatedAt && (
                          <span className="hidden sm:inline text-white/35">
                            {formatShortDate(live.updatedAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </FadeIn>
        )}
      </div>

      {/* Live Website Embed Preview Modal for Deployed Category B Platforms */}
      <AnimatePresence>
        {liveModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLiveModalProject(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${liveModalProject.name} live preview`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl h-[82vh] rounded-3xl bg-[#11161D] border border-[#1E2733] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1E2733] font-mono text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5EEAD4] animate-pulse shrink-0" />
                  <span className="text-[#D7E2EA] font-bold truncate">{liveModalProject.name}</span>
                  <span className="text-white/40 hidden sm:inline truncate">{liveModalProject.url}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={liveModalProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5EEAD4]/15 border border-[#5EEAD4]/40 text-[#5EEAD4] hover:bg-[#5EEAD4] hover:text-[#0C0C0C] font-bold transition-colors"
                  >
                    <span>Open New Tab</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLiveModalProject(null)}
                    className="p-1.5 rounded-full bg-[#161D28] border border-[#1E2733] text-white/80 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={liveModalProject.url}
                title={`${liveModalProject.name} Live Preview`}
                className="w-full flex-1 bg-[#0C0C0C] border-0"
                loading="lazy"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
