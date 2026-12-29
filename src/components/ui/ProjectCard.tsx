import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Workflow, CheckCircle, Cpu, ArrowRight, Eye, Sparkles, Maximize2, X } from 'lucide-react';
import { Project } from '../../data/projects';
import { GhostButton } from './GhostButton';
import { SovaraScene } from '../scenes/SovaraScene';
import { CoframeScene } from '../scenes/CoframeScene';
import { SceneNavScene } from '../scenes/SceneNavScene';
import { RallyScene } from '../scenes/RallyScene';
import { AmazonMLScene } from '../scenes/AmazonMLScene';
import { KioskScene } from '../scenes/KioskScene';

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const hasPreview = Boolean(project.previewAssets && project.previewAssets.length > 0);

  const [activeTab, setActiveTab] = useState<'architecture' | 'highlights'>('architecture');
  const [selectedDagIdx, setSelectedDagIdx] = useState<number>(0);
  const [showcaseMode, setShowcaseMode] = useState<'preview' | 'simulator'>(
    hasPreview ? 'preview' : 'simulator'
  );
  const [previewIdx, setPreviewIdx] = useState<number>(0);
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);

  const targetScale = 1 - (totalCards - 1 - index) * 0.02;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const renderScene = () => {
    switch (project.slug) {
      case 'scenenav-ai':
        return <SceneNavScene />;
      case 'coframe':
        return <CoframeScene />;
      case 'sovara-ai':
        return <SovaraScene />;
      case 'rally':
        return <RallyScene />;
      case 'amazon-ml-2026':
        return <AmazonMLScene />;
      case 'campusverse':
        return <KioskScene />;
      default:
        return <SovaraScene />;
    }
  };

  const activeAsset =
    project.previewAssets && project.previewAssets[previewIdx]
      ? project.previewAssets[previewIdx]
      : null;

  return (
    <>
      <div
        ref={containerRef}
        id={`project-${project.slug}`}
        className="relative md:sticky h-auto min-h-0 md:min-h-[82vh] flex items-center justify-center my-6 sm:my-8"
        style={{
          top: `calc(3.75rem + ${index * 16}px)`,
        }}
      >
        <motion.div
          style={{
            scale: reducedMotion ? 1 : scale,
            transformOrigin: 'top center',
          }}
          className="w-full bg-[#0C0C0C] border-2 border-[#D7E2EA]/85 hover:border-[#5EEAD4]/80 transition-colors duration-300 rounded-[32px] sm:rounded-[44px] md:rounded-[52px] p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.88)]"
        >
          {/* Top Row: Number, Category, Title, Description, and Action Buttons */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1E2733] pb-5 mb-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5">
              <span className="font-black text-4xl sm:text-5xl text-[#D7E2EA] select-none font-mono">
                {project.number}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5EEAD4]">
                  <span className="uppercase tracking-wider">{project.pathLabel}</span>
                  {project.statusTag && (
                    <span className="text-[10px] bg-[#161D28] px-2.5 py-0.5 rounded-full border border-[#1E2733] text-[#8AA2FF]">
                      {project.statusTag}
                    </span>
                  )}
                </div>

                <h3 className="font-black uppercase text-xl sm:text-2xl md:text-3xl text-[#D7E2EA] tracking-tight mt-1">
                  {project.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#D7E2EA]/75 max-w-2xl font-light mt-1 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
              {project.liveUrl && (
                <GhostButton href={project.liveUrl} icon={<ExternalLink className="w-4 h-4" />}>
                  Live Platform
                </GhostButton>
              )}

              {project.repoUrl && (
                <GhostButton
                  href={project.repoUrl}
                  icon={<Github className="w-4 h-4" />}
                  className={project.liveUrl ? 'px-4 sm:px-5' : ''}
                >
                  {project.liveUrl ? '' : 'View Source'}
                </GhostButton>
              )}
            </div>
          </div>

          {/* Bottom Row: Left (Specs & Interactive Architecture) + Right (Live Preview + Interactive Sim) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column (5 cols on lg) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Top Spec Card */}
              <div className="rounded-3xl bg-[#11161D] border border-[#1E2733] p-5 flex flex-col justify-between gap-3.5">
                <div className="flex items-center justify-between font-mono text-xs text-[#5EEAD4] border-b border-[#1E2733] pb-2">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#5EEAD4]" />
                    TECH STACK &amp; SPECS
                  </span>
                  <span>{project.stack.length} DEPS</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#161D28] border border-[#1E2733] text-[#D7E2EA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.metrics && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#1E2733]/60">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="p-2 rounded-xl bg-[#0C0C0C]/60 border border-[#1E2733]/70 text-center">
                        <span className="font-mono text-[9px] text-[#D7E2EA]/50 block uppercase">
                          {metric.label}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#5EEAD4]">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Spec Card: Pipeline Architecture vs Highlights */}
              <div className="rounded-3xl bg-[#11161D] border border-[#1E2733] p-5 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#1E2733] pb-2.5 mb-3">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('architecture')}
                      className={`relative font-mono text-xs uppercase px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
                        activeTab === 'architecture' ? 'text-[#5EEAD4]' : 'text-[#D7E2EA]/50 hover:text-white'
                      }`}
                    >
                      {activeTab === 'architecture' && (
                        <motion.span
                          layoutId={`tab-${project.slug}`}
                          className="absolute inset-0 rounded-md bg-[#161D28] border border-[#5EEAD4]/40 -z-0"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <Workflow className="w-3 h-3 relative z-10" />
                      <span className="relative z-10">Architecture</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('highlights')}
                      className={`relative font-mono text-xs uppercase px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
                        activeTab === 'highlights' ? 'text-[#8AA2FF]' : 'text-[#D7E2EA]/50 hover:text-white'
                      }`}
                    >
                      {activeTab === 'highlights' && (
                        <motion.span
                          layoutId={`tab-${project.slug}`}
                          className="absolute inset-0 rounded-md bg-[#161D28] border border-[#8AA2FF]/40 -z-0"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <CheckCircle className="w-3 h-3 relative z-10" />
                      <span className="relative z-10">Highlights</span>
                    </button>
                  </div>

                  <span className="font-mono text-[10px] text-white/40 hidden sm:inline">
                    {activeTab === 'architecture' ? '5-STAGE DAG' : 'VERIFIED'}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'architecture' ? (
                    <motion.div
                      key="arch"
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2 my-auto py-1"
                    >
                      {project.architectureSteps.map((stepNode, sIdx) => {
                        const selected = selectedDagIdx === sIdx;
                        return (
                          <button
                            key={stepNode.step}
                            type="button"
                            onClick={() => setSelectedDagIdx(sIdx)}
                            className={`w-full p-2.5 rounded-xl border flex items-start gap-2.5 text-left transition-all duration-200 ${
                              selected
                                ? 'bg-[#161D28] border-[#5EEAD4]/60 shadow-[0_0_16px_rgba(94,234,212,0.08)]'
                                : 'bg-[#0C0C0C]/60 border-[#1E2733] hover:border-white/25'
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] font-bold shrink-0 mt-0.5 px-1.5 py-0.5 rounded ${
                                selected ? 'bg-[#5EEAD4] text-[#0C0C0C]' : 'bg-[#5EEAD4]/10 text-[#5EEAD4]'
                              }`}
                            >
                              {stepNode.step}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="font-mono text-xs font-semibold text-[#D7E2EA] flex items-center gap-1.5">
                                <span>{stepNode.name}</span>
                                {sIdx < project.architectureSteps.length - 1 && (
                                  <ArrowRight className="w-2.5 h-2.5 text-white/30 hidden sm:inline" />
                                )}
                              </div>
                              <p className="font-sans text-[11px] text-[#D7E2EA]/65 leading-tight mt-0.5">
                                {stepNode.detail}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  ) : (
                    <motion.ul
                      key="high"
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5 my-auto py-1"
                    >
                      {project.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="font-mono text-xs text-[#D7E2EA]/85 flex items-start gap-2 leading-relaxed p-2 rounded-lg bg-[#0C0C0C]/50 border border-[#1E2733]/50"
                        >
                          <span className="text-[#8AA2FF] shrink-0 font-bold">↳</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                <div className="font-mono text-[10px] text-white/40 pt-3 mt-2 border-t border-[#1E2733]/60 flex items-center justify-between">
                  <span>SYSTEM ARCHITECTURE</span>
                  <span className="text-[#5EEAD4]">
                    {hasPreview ? 'LIVE PREVIEW + SIM →' : 'INTERACTIVE SIMULATOR →'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols on lg): Live App Preview / Interactive Simulator */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {/* Showcase Mode Toggle (only shown when real live screenshots exist) */}
              {hasPreview && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[#11161D] border border-[#1E2733]">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowcaseMode('preview')}
                      className={`font-mono text-[11px] uppercase px-3 py-1 rounded-full transition-colors flex items-center gap-1.5 ${
                        showcaseMode === 'preview'
                          ? 'bg-[#5EEAD4] text-[#0C0C0C] font-bold'
                          : 'text-[#D7E2EA]/65 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live App Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowcaseMode('simulator')}
                      className={`font-mono text-[11px] uppercase px-3 py-1 rounded-full transition-colors flex items-center gap-1.5 ${
                        showcaseMode === 'simulator'
                          ? 'bg-[#8AA2FF] text-[#0C0C0C] font-bold'
                          : 'text-[#D7E2EA]/65 hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Interactive Sim</span>
                    </button>
                  </div>

                  {showcaseMode === 'preview' && project.previewAssets && project.previewAssets.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      {project.previewAssets.map((asset, aIdx) => (
                        <button
                          key={asset.label}
                          type="button"
                          onClick={() => setPreviewIdx(aIdx)}
                          className={`font-mono text-[10px] px-2.5 py-1 rounded-lg border transition-colors ${
                            previewIdx === aIdx
                              ? 'bg-[#161D28] border-[#5EEAD4] text-[#5EEAD4]'
                              : 'bg-[#0C0C0C]/60 border-[#1E2733] text-white/50 hover:text-white'
                          }`}
                        >
                          {asset.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Showcase Body */}
              <div className="flex-1 rounded-[32px] overflow-hidden flex flex-col">
                {showcaseMode === 'preview' && activeAsset ? (
                  <div className="relative w-full h-full min-h-[420px] p-4 sm:p-5 flex flex-col justify-between gap-3 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px]">
                    {/* Browser Chrome Header */}
                    <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-[#090D14] border border-[#1E2733] font-mono text-[11px]">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F5C26B]/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#5EEAD4]/80" />
                      </div>
                      <span className="text-[#D7E2EA]/70 truncate">
                        {project.liveUrl || project.repoUrl}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setZoomOpen(true)}
                          title="Inspect Fullscreen"
                          className="p-1 rounded hover:bg-white/10 text-[#5EEAD4] transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Open Live Site"
                            className="p-1 rounded hover:bg-white/10 text-[#8AA2FF] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Real UI Screenshot Viewport (uncropped full-frame view) */}
                    <div
                      onClick={() => setZoomOpen(true)}
                      className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden bg-[#090D14] border border-[#1E2733] cursor-zoom-in group flex items-center justify-center p-2"
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${activeAsset.src}`}
                        alt={`${project.name} - ${activeAsset.label}`}
                        className="w-full h-full max-h-[380px] object-contain rounded-xl transition-transform duration-500 group-hover:scale-[1.015]"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#0C0C0C]/90 border border-[#5EEAD4]/40 text-[#5EEAD4] backdrop-blur">
                        Click to Zoom ↗
                      </span>
                    </div>

                    {/* Caption Footer */}
                    <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] font-mono text-[11px] text-[#D7E2EA]/80">
                      <span className="truncate min-w-0">{activeAsset.caption}</span>
                      <span className="text-[#5EEAD4] shrink-0 text-[10px]">VERIFIED CAPTURE</span>
                    </div>
                  </div>
                ) : (
                  renderScene()
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Preview Modal */}
      <AnimatePresence>
        {zoomOpen && activeAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} live preview`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full rounded-3xl bg-[#11161D] border border-[#1E2733] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1E2733] font-mono text-xs">
                <span className="text-[#5EEAD4]">
                  {project.name} // {activeAsset.label}
                </span>
                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#8AA2FF] hover:underline"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    className="p-1.5 rounded-full bg-[#161D28] border border-[#1E2733] text-white/80 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="max-h-[78vh] overflow-auto bg-[#090D14]">
                <img
                  src={`${import.meta.env.BASE_URL}${activeAsset.src}`}
                  alt={activeAsset.caption}
                  className="w-full h-auto"
                />
              </div>
              <div className="px-5 py-3 border-t border-[#1E2733] font-mono text-xs text-[#D7E2EA]/75">
                {activeAsset.caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
