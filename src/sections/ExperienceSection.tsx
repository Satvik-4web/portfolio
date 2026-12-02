import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { experiences } from '../data/experience';
import { FadeIn } from '../components/ui/FadeIn';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { Briefcase, Milestone, Github } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.75', 'end 0.75'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-28 md:pt-36 pb-20 px-5 sm:px-8 md:px-12 z-10"
      aria-label="Experience and Trajectory"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6 border-b border-[#1E2733] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#5EEAD4] mb-3">
              <Milestone className="w-3.5 h-3.5 text-[#5EEAD4]" />
              <span>03 // EXPERIENCE &amp; TRAJECTORY</span>
            </div>
            <FadeIn delay={0} y={30}>
              <h2
                className="hero-heading font-black uppercase text-[#D7E2EA] leading-none tracking-tight select-none"
                style={{ fontSize: 'clamp(2.8rem, 10vw, 130px)' }}
              >
                Experience
              </h2>
            </FadeIn>
          </div>

          <p className="font-mono text-xs sm:text-sm text-[#D7E2EA]/60 max-w-md leading-relaxed">
            Interning on NBA accreditation analytics at DSAI TIET, leading engineering architecture as agency CTO, executing DRDO-aligned vision research, and building INR 1.1L ELC grant platforms.
          </p>
        </div>

        {/* Scroll-Drawn Timeline */}
        <div ref={listRef} className="relative ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-10 sm:space-y-14">
          {/* Static Background Track */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#1E2733]" aria-hidden="true" />
          {/* Animated Scroll-Drawn Glowing Line */}
          {!reducedMotion && (
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
              className="absolute left-[-0.5px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#5EEAD4] via-[#8AA2FF] to-[#F5C26B] shadow-[0_0_12px_rgba(94,234,212,0.5)]"
              aria-hidden="true"
            />
          )}

          {experiences.map((exp, index) => (
            <FadeIn
              key={`${exp.role}-${index}`}
              delay={index * 0.06}
              y={24}
              className="relative group"
            >
              {/* Timeline Node Indicator */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-[#11161D] border-2 border-[#5EEAD4] group-hover:scale-125 group-hover:bg-[#5EEAD4] group-hover:shadow-[0_0_12px_#5EEAD4] transition-all duration-300 z-10" />

              <SpotlightCard className="p-6 sm:p-8 rounded-3xl bg-[#11161D] border border-[#1E2733] group-hover:border-[#5EEAD4]/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                {/* Meta Row: Period + Badge + Optional Repo Link */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs text-[#5EEAD4] font-semibold tracking-wide">
                    {exp.period}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#161D28] border border-[#1E2733] text-[#8AA2FF]">
                      {exp.badge}
                    </span>
                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#0C0C0C] border border-[#1E2733] text-[#D7E2EA]/80 hover:text-[#5EEAD4] hover:border-[#5EEAD4]/60 transition-colors"
                      >
                        <Github className="w-3 h-3" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Role & Org */}
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#D7E2EA] tracking-tight">
                  {exp.role}
                </h3>
                <div className="font-mono text-xs sm:text-sm text-[#D7E2EA]/70 mt-1 flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0" />
                  <span>{exp.organization}</span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#D7E2EA]/80 font-light mt-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights Bullet List */}
                <ul className="mt-4 space-y-2 border-t border-[#1E2733]/60 pt-4">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="font-mono text-xs text-[#D7E2EA]/70 flex items-start gap-2 leading-relaxed">
                      <span className="text-[#5EEAD4] shrink-0 font-bold">↳</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mt-5 pt-3 border-t border-[#1E2733]/40">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full bg-[#161D28] text-[#D7E2EA]/80 border border-[#1E2733]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
