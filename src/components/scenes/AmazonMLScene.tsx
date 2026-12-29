import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Database, Filter, Cpu, CheckCircle2, FileSpreadsheet, Sparkles } from 'lucide-react';

const STAGES = [
  {
    id: 'extract',
    label: '01 Extract',
    title: 'Structured Dataset Extraction',
    detail: 'Streamed parquet/CSV partitions, normalized missing schema fields & enforced deterministic dtype memory caps.',
    stats: [
      { k: 'MEM FOOTPRINT', v: '-62% downcast' },
      { k: 'SCHEMA CHECK', v: 'PASS' },
    ],
  },
  {
    id: 'features',
    label: '02 Features',
    title: 'Domain Feature Engineering',
    detail: 'Generated numeric ratio interactions, token overlap distances, TF-IDF cosine norms & entity group aggregations.',
    stats: [
      { k: 'ENGINEERED', v: '48 Signals' },
      { k: 'LEAK GUARD', v: 'Strict OOF' },
    ],
  },
  {
    id: 'blocking',
    label: '03 Blocking',
    title: 'Candidate Blocking Strategy',
    detail: 'Pruned intractable pair combinations via deterministic key blocking before feeding candidates to gradient boosting.',
    stats: [
      { k: 'SEARCH PRUNED', v: '94.6%' },
      { k: 'RECALL', v: '99.2% kept' },
    ],
  },
  {
    id: 'xgb',
    label: '04 XGBoost',
    title: 'XGBoost Training & Validation',
    detail: 'Trained stratified K-fold XGBoost ensemble with early stopping, depth regularization & threshold calibration.',
    stats: [
      { k: 'BOOSTER', v: 'hist / GPU' },
      { k: 'CV FOLDS', v: '5-Fold Strat' },
    ],
  },
  {
    id: 'submit',
    label: '05 Submit',
    title: 'Validated Competition Prediction',
    detail: 'Generated final ensemble inference with strict ID alignment, NaN assertions & competition schema validation.',
    stats: [
      { k: 'NULL ROWS', v: '0' },
      { k: 'SUBMISSION', v: 'VALIDATED' },
    ],
  },
];

const FEATURE_WEIGHTS = [
  { name: 'tfidf_char_cosine_sim', weight: 92, color: '#5EEAD4' },
  { name: 'block_group_freq_ratio', weight: 78, color: '#8AA2FF' },
  { name: 'normalized_token_jaccard', weight: 71, color: '#F5C26B' },
  { name: 'numeric_magnitude_delta', weight: 58, color: '#FB7185' },
];

export const AmazonMLScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [stageIdx, setStageIdx] = useState(3);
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
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [isVisible, reducedMotion]);

  const active = STAGES[stageIdx];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 text-xs text-[#D7E2EA]/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
          <span className="text-[#5EEAD4]">AMAZON ML 2026 // XGBOOST PIPELINE</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#5EEAD4]/10 border border-[#5EEAD4]/30 text-[#5EEAD4]">
          END-TO-END OWNED
        </span>
      </div>

      {/* Stage Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`p-2 rounded-xl border text-left transition-all ${
              stageIdx === idx
                ? 'bg-[#161D28] border-[#5EEAD4] text-[#5EEAD4]'
                : 'bg-[#0C0C0C]/60 border-[#1E2733] text-white/55 hover:text-white'
            }`}
          >
            <span className="text-[10px] font-bold block truncate">{st.label}</span>
          </button>
        ))}
      </div>

      {/* Active Stage Inspector */}
      <div className="p-4 rounded-2xl bg-[#090D14] border border-[#1E2733] space-y-3">
        <div className="flex items-center justify-between text-[10px] text-[#8AA2FF]">
          <span className="flex items-center gap-1.5">
            {stageIdx === 0 && <Database className="w-3.5 h-3.5" />}
            {stageIdx === 1 && <Sparkles className="w-3.5 h-3.5" />}
            {stageIdx === 2 && <Filter className="w-3.5 h-3.5" />}
            {stageIdx === 3 && <Cpu className="w-3.5 h-3.5" />}
            {stageIdx === 4 && <FileSpreadsheet className="w-3.5 h-3.5" />}
            ACTIVE PIPELINE NODE
          </span>
          <span className="text-[#5EEAD4]">STAGE 0{stageIdx + 1} / 05</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="space-y-2"
          >
            <div className="text-sm font-bold text-[#D7E2EA]">{active.title}</div>
            <p className="font-sans text-xs text-[#D7E2EA]/75 leading-relaxed">{active.detail}</p>
          </motion.div>
        </AnimatePresence>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#1E2733]/70">
          {active.stats.map((s) => (
            <div key={s.k} className="p-2 rounded-lg bg-[#11161D] border border-[#1E2733]">
              <span className="text-[9px] text-white/40 block">{s.k}</span>
              <span className="text-xs font-bold text-[#5EEAD4]">{s.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* XGBoost Feature Importance Bars */}
      <div className="p-3.5 rounded-xl bg-[#0C0C0C]/75 border border-[#1E2733] space-y-2">
        <div className="flex items-center justify-between text-[10px] text-white/50">
          <span>TOP SIGNAL IMPORTANCE (GAIN)</span>
          <span className="text-[#F5C26B]">XGBOOST TREES</span>
        </div>
        <div className="space-y-1.5">
          {FEATURE_WEIGHTS.map((fw) => (
            <div key={fw.name} className="space-y-0.5 text-[10px]">
              <div className="flex justify-between text-[#D7E2EA]/80">
                <span>{fw.name}</span>
                <span style={{ color: fw.color }}>{fw.weight}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#161D28] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${fw.weight}%`, backgroundColor: fw.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between text-[10px] text-white/50">
        <span>BLOCKING + FEATURE ENGINEERING + XGB</span>
        <span className="text-[#5EEAD4] flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> SUBMISSION VALIDATED
        </span>
      </div>
    </div>
  );
};
