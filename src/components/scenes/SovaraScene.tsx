import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Terminal, Cpu, CheckCircle2, Database, Sparkles } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'plan',
    label: 'Multi-Step Tool Plan',
    prompt: 'Analyze Qdrant cluster metrics and synthesize grounded optimization plan',
    chunks: [
      { id: 'doc_14#p2', score: 0.94, snippet: 'HNSW ef_construct=128 reduces p99 latency under cosine similarity.' },
      { id: 'doc_03#p8', score: 0.89, snippet: 'Ollama q4_K_M quantization keeps 8B inference local in 5.2GB VRAM.' },
      { id: 'tool_02', score: 0.85, snippet: 'Plan step: execute vector_stats() → synthesize citation-locked summary.' }
    ],
    latency: '38ms',
  },
  {
    id: 'rag',
    label: 'Local RAG Grounding',
    prompt: 'Extract DRDO DIA-CoE GeoTIFF calibration bounds without external APIs',
    chunks: [
      { id: 'san_spec#4', score: 0.96, snippet: 'Sentinel-2 orthoimagery tiles normalized at 10m/pixel GSD baseline.' },
      { id: 'ekf_notes#1', score: 0.91, snippet: 'Confidence gating rejects ambiguous urban canyon visual fixes.' },
      { id: 'sensor_cfg', score: 0.87, snippet: 'IMU dead-reckoning covariance matrix calibrated @ 100Hz rate.' }
    ],
    latency: '42ms',
  },
  {
    id: 'verify',
    label: 'Citation Lock Check',
    prompt: 'Verify schema trigger bounds for Oracle 19c 3NF compliance report',
    chunks: [
      { id: 'trg_cap.sql', score: 0.95, snippet: 'BEFORE INSERT enforces load_kg <= vehicle.max_capacity_kg.' },
      { id: 'norm_3nf.md', score: 0.90, snippet: 'All transitive dependencies separated into lookup entities.' },
      { id: 'audit_log', score: 0.84, snippet: '100% claim overlap verified against retrieved corpus chunks.' }
    ],
    latency: '34ms',
  }
];

const PIPELINE = [
  { label: 'INGEST', detail: 'Chunking & dense local embeddings' },
  { label: 'PLANNER', detail: 'Multi-step tool & query decomposition' },
  { label: 'QDRANT', detail: 'Cosine similarity vector retrieval' },
  { label: 'OLLAMA', detail: 'On-device quantized LLM reasoning' },
  { label: 'VERIFY', detail: 'Citation grounding & hallucination lock' },
];

export const SovaraScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(2);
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
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isVisible, reducedMotion]);

  const scenario = SCENARIOS[scenarioIdx];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none"
    >
      {/* Top Header telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 font-mono text-xs text-[#D7E2EA]/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
          <span className="text-[#5EEAD4]">SOVARA // MODULAR RAG ORCHESTRATOR</span>
        </div>
        <span className="text-[#5EEAD4] bg-[#5EEAD4]/10 px-2 py-0.5 rounded border border-[#5EEAD4]/30 text-[10px]">
          LOCAL OLLAMA + QDRANT
        </span>
      </div>

      {/* Interactive Scenario Selector */}
      <div className="flex flex-wrap gap-1.5">
        {SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setScenarioIdx(idx);
              setActiveStep(0);
            }}
            className={`font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg border transition-all duration-200 ${
              scenarioIdx === idx
                ? 'bg-[#5EEAD4]/15 border-[#5EEAD4] text-[#5EEAD4]'
                : 'bg-[#0C0C0C]/60 border-[#1E2733] text-[#D7E2EA]/60 hover:text-white hover:border-white/25'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Prompt Input Stream */}
      <div className="p-3.5 rounded-xl bg-[#0C0C0C]/80 border border-[#1E2733] font-mono text-xs text-[#D7E2EA]">
        <div className="flex items-center justify-between text-white/40 text-[10px] uppercase mb-1">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-[#5EEAD4]" />
            <span>Active Task Query</span>
          </span>
          <span className="text-[#8AA2FF]">click stages below</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-[#D7E2EA] flex items-start gap-1.5 leading-snug"
          >
            <span className="text-[#5EEAD4] shrink-0">&gt;</span>
            <span>{scenario.prompt}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pipeline Interactive Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PIPELINE.map((step, idx) => {
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`text-left p-2.5 rounded-xl border transition-all duration-300 flex flex-col justify-between ${
                isCurrent
                  ? 'bg-[#161D28] border-[#5EEAD4] shadow-[0_0_15px_rgba(94,234,212,0.18)]'
                  : isDone
                  ? 'bg-[#11161D] border-[#5EEAD4]/40 text-white/80'
                  : 'bg-[#0E131A] border-[#1E2733]/60 text-white/40 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className="font-mono text-[9px] uppercase">0{idx + 1}</span>
                {isDone ? (
                  <CheckCircle2 className="w-3 h-3 text-[#5EEAD4]" />
                ) : isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-ping" />
                ) : null}
              </div>
              <div className="font-mono text-[10px] font-bold tracking-tight text-[#D7E2EA]">
                {step.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Qdrant Retrieved Chunks Density Panel (fills body cleanly!) */}
      <div className="p-3.5 rounded-xl bg-[#090D14] border border-[#1E2733] space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#8AA2FF] border-b border-[#1E2733]/70 pb-1.5">
          <span className="flex items-center gap-1.5">
            <Database className="w-3 h-3" />
            QDRANT RETRIEVED EVIDENCE CHUNKS
          </span>
          <span className="text-[#5EEAD4]">COSINE TOP-3</span>
        </div>

        <div className="space-y-1.5">
          {scenario.chunks.map((chunk) => (
            <div
              key={chunk.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#11161D]/80 border border-[#1E2733]/60 font-mono text-[10px]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[#5EEAD4] font-semibold shrink-0">{chunk.id}</span>
                <span className="text-[#D7E2EA]/70 truncate">{chunk.snippet}</span>
              </div>
              <span className="text-[#F5C26B] shrink-0 font-bold">
                sim: {chunk.score.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Telemetry Footer */}
      <div className="p-3 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="font-mono text-xs text-[#D7E2EA]/90 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#8AA2FF] shrink-0" />
          <span>
            <strong className="text-[#5EEAD4]">{PIPELINE[activeStep].label}:</strong>{' '}
            {PIPELINE[activeStep].detail}
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0 font-mono text-[10px] text-white/60">
          <span className="flex items-center gap-1 text-[#8AA2FF]">
            <Sparkles className="w-3 h-3" /> {scenario.latency}
          </span>
          <span className="text-[#5EEAD4] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            ON-DEVICE
          </span>
        </div>
      </div>
    </div>
  );
};
