import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { GitBranch, ShieldAlert, CheckCircle2, Bot, UserCheck, Sparkles } from 'lucide-react';

type ViewMode = 'nova' | 'pixel' | 'guard';

export const CoframeScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mode, setMode] = useState<ViewMode>('nova');
  const [approved, setApproved] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || reducedMotion) return;
    const modes: ViewMode[] = ['nova', 'pixel', 'guard'];
    const timer = setInterval(() => {
      setMode((prev) => {
        const next = (modes.indexOf(prev) + 1) % modes.length;
        return modes[next];
      });
    }, 3600);
    return () => clearInterval(timer);
  }, [isVisible, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 text-xs text-[#D7E2EA]/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8AA2FF] animate-pulse" />
          <span className="text-[#8AA2FF]">COFRAME // HUMAN–AI CO-EDITING ENGINE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#161D28] border border-[#1E2733] text-[#5EEAD4]">
            REV: v2.14-sync
          </span>
        </div>
      </div>

      {/* Agent Role Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setMode('nova')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            mode === 'nova'
              ? 'bg-[#5EEAD4]/15 border-[#5EEAD4] text-[#5EEAD4]'
              : 'bg-[#0C0C0C]/60 border-[#1E2733] text-[#D7E2EA]/60 hover:text-white'
          }`}
        >
          <div className="text-[9px] uppercase opacity-75">Agent 01</div>
          <div className="text-xs font-bold flex items-center gap-1.5 mt-0.5">
            <Bot className="w-3.5 h-3.5" /> NOVA (PRD)
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode('pixel')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            mode === 'pixel'
              ? 'bg-[#8AA2FF]/15 border-[#8AA2FF] text-[#8AA2FF]'
              : 'bg-[#0C0C0C]/60 border-[#1E2733] text-[#D7E2EA]/60 hover:text-white'
          }`}
        >
          <div className="text-[9px] uppercase opacity-75">Agent 02</div>
          <div className="text-xs font-bold flex items-center gap-1.5 mt-0.5">
            <Sparkles className="w-3.5 h-3.5" /> PIXEL (Plan)
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode('guard')}
          className={`p-2.5 rounded-xl border text-left transition-all ${
            mode === 'guard'
              ? 'bg-[#F5C26B]/15 border-[#F5C26B] text-[#F5C26B]'
              : 'bg-[#0C0C0C]/60 border-[#1E2733] text-[#D7E2EA]/60 hover:text-white'
          }`}
        >
          <div className="text-[9px] uppercase opacity-75">Reliability</div>
          <div className="text-xs font-bold flex items-center gap-1.5 mt-0.5">
            <ShieldAlert className="w-3.5 h-3.5" /> GUARD
          </div>
        </button>
      </div>

      {/* Shared Live Artifact Canvas */}
      <div className="flex-1 rounded-2xl bg-[#090D14] border border-[#1E2733] p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-[#1E2733]/70 pb-2">
          <span className="flex items-center gap-1.5">
            <GitBranch className="w-3 h-3 text-[#5EEAD4]" />
            SHARED ARTIFACT: /specs/checkout-flow.md
          </span>
          <span className="text-[#5EEAD4]">REAL-TIME SUPABASE SYNC</span>
        </div>

        {/* Versioned Context Stream */}
        <div className="grid grid-cols-3 gap-2 text-[9px] text-white/60">
          <div className="px-2.5 py-1.5 rounded-lg bg-[#11161D] border border-[#1E2733]">
            <span className="text-[#5EEAD4] block font-bold">v2.12 · NOVA</span>
            <span>PRD constraints</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-lg bg-[#11161D] border border-[#1E2733]">
            <span className="text-[#8AA2FF] block font-bold">v2.13 · PIXEL</span>
            <span>API DAG plan</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-lg bg-[#11161D] border border-[#5EEAD4]/40">
            <span className="text-[#F5C26B] block font-bold">v2.14 · HUMAN</span>
            <span>Lock verified</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'nova' && (
            <motion.div
              key="nova"
              initial={reducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 text-[11px]"
            >
              <div className="text-[#5EEAD4] font-bold">## [NOVA] Problem Analysis & PRD Draft</div>
              <div className="p-2.5 rounded-lg bg-[#5EEAD4]/5 border-l-2 border-[#5EEAD4] text-[#D7E2EA]/85 leading-relaxed">
                + Defined 3 functional acceptance criteria for optimistic lock writes
                <br />+ Extracted schema boundaries for concurrent contributor sessions
              </div>
              <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                <span>AI Review Score: 0.96</span>
                <span className="text-[#5EEAD4]">Ready for Human Approval Gate</span>
              </div>
            </motion.div>
          )}

          {mode === 'pixel' && (
            <motion.div
              key="pixel"
              initial={reducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 text-[11px]"
            >
              <div className="text-[#8AA2FF] font-bold">## [PIXEL] Implementation Execution DAG</div>
              <div className="p-2.5 rounded-lg bg-[#8AA2FF]/5 border-l-2 border-[#8AA2FF] text-[#D7E2EA]/85 leading-relaxed">
                1. FastAPI WebSocket diff broadcaster + version vector checks
                <br />
                2. Optimistic client state hydration with conflict merge resolver
              </div>
              <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                <span>Context Hash: #8f9a1c</span>
                <span className="text-[#8AA2FF]">Zero Stale-Read Drift</span>
              </div>
            </motion.div>
          )}

          {mode === 'guard' && (
            <motion.div
              key="guard"
              initial={reducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 text-[11px]"
            >
              <div className="text-[#F5C26B] font-bold">## [SYSTEM] Conflict & Stale-Change Guard</div>
              <div className="p-2.5 rounded-lg bg-[#F5C26B]/5 border-l-2 border-[#F5C26B] text-[#D7E2EA]/85 leading-relaxed">
                [OK] Artifact version v2.14 verified against base SHA
                <br />
                [RECOVERY] Controlled retry queue armed on partial agent timeout
              </div>
              <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                <span>Lock Contention: 0</span>
                <span className="text-[#F5C26B]">Deterministic Rollback Safe</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Human Approval Gate Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E2733]/70">
          <span className="text-[10px] text-white/60 flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-[#5EEAD4]" />
            Human-in-the-loop Gate:
          </span>
          <button
            type="button"
            onClick={() => setApproved((a) => !a)}
            className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors ${
              approved
                ? 'bg-[#5EEAD4]/15 border-[#5EEAD4] text-[#5EEAD4]'
                : 'bg-[#FB7185]/15 border-[#FB7185] text-[#FB7185]'
            }`}
          >
            {approved ? 'APPROVED · MERGE UNLOCKED' : 'HOLD · REVIEW REQUIRED'}
          </button>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="p-3 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] flex items-center justify-between text-[10px] text-white/60">
        <span>STACK: REACT · FASTAPI · SUPABASE</span>
        <span className="text-[#5EEAD4] flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> CONFLICT-SAFE CO-EDITING
        </span>
      </div>
    </div>
  );
};
