import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mic, Terminal, Cpu, CheckCircle2, Volume2, Zap } from 'lucide-react';

const COMMANDS = [
  {
    id: 'cmd-1',
    short: 'Launch Workspace',
    voice: '"Open VS Code in Satvik portfolio and start dev server"',
    intent: 'OS_PROCESS_SPAWN + SHELL_EXEC',
    model: 'ollama/llama3.2:local',
    latency: '142ms',
    vram: '4.1 GB',
    action: 'Spawned code.exe & npm run dev (PID 14820)',
  },
  {
    id: 'cmd-2',
    short: 'Summarize PDF',
    voice: '"Summarize latest SceneNav GeoTIFF calibration report"',
    intent: 'LOCAL_FILE_READ + OLLAMA_SYNTHESIS',
    model: 'ollama/qwen2.5:7b',
    latency: '188ms',
    vram: '5.3 GB',
    action: 'Synthesized 4 metrics offline (0 bytes uploaded)',
  },
  {
    id: 'cmd-3',
    short: 'Windows Bridge',
    voice: '"Toggle Bluetooth audio & dim external display to 40%"',
    intent: 'WINDOWS_POWERSHELL_BRIDGE',
    model: 'ollama/llama3.2:local',
    latency: '96ms',
    vram: '3.9 GB',
    action: 'Executed WMI brightness + WinRT device action',
  }
];

export const RallyScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cmdIdx, setCmdIdx] = useState(0);
  const [isListeningBoost, setIsListeningBoost] = useState(false);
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
      setCmdIdx((prev) => (prev + 1) % COMMANDS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isVisible, reducedMotion]);

  const current = COMMANDS[cmdIdx];
  const bars = [22, 38, 56, 30, 72, 46, 80, 42, 64, 28, 52, 36, 68, 26, 48, 34];

  const handleTestTrigger = () => {
    setIsListeningBoost(true);
    setCmdIdx((prev) => (prev + 1) % COMMANDS.length);
    setTimeout(() => setIsListeningBoost(false), 750);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-3.5 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 text-xs text-[#D7E2EA]/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F5C26B] animate-pulse" />
          <span className="text-[#F5C26B]">RALLY 3.0 // WINDOWS VOICE AGENT</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#F5C26B]/10 border border-[#F5C26B]/30 text-[#F5C26B]">
          ELECTRON + FASTAPI + OLLAMA
        </span>
      </div>

      {/* Live Voice Waveform HUD */}
      <div className="flex-1 p-4 rounded-2xl bg-[#090D14] border border-[#1E2733] flex flex-col items-center justify-between gap-3">
        <div className="flex items-center justify-between w-full text-[10px] text-white/50">
          <span className="flex items-center gap-1.5 text-[#5EEAD4]">
            <Mic className="w-3.5 h-3.5" /> ON-DEVICE AUDIO STREAM
          </span>
          <span className="text-[#8AA2FF]">16kHz · ZERO CLOUD STT</span>
        </div>

        <div className="flex items-center justify-center gap-1.5 h-20 my-auto">
          {bars.map((h, i) => {
            const amp = isListeningBoost ? Math.min(100, h * 1.25) : h;
            return (
              <motion.div
                key={i}
                className="w-1.5 sm:w-2 rounded-full bg-gradient-to-t from-[#5EEAD4] via-[#8AA2FF] to-[#F5C26B]"
                animate={
                  reducedMotion || !isVisible
                    ? { height: `${amp * 0.6}%` }
                    : { height: [`${Math.max(18, amp * 0.3)}%`, `${amp}%`, `${Math.max(18, amp * 0.38)}%`] }
                }
                transition={{
                  duration: isListeningBoost ? 0.35 : 0.9 + (i % 4) * 0.18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="w-full text-center text-xs text-[#D7E2EA] bg-[#11161D] px-3 py-2.5 rounded-xl border border-[#1E2733]"
          >
            {current.voice}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Command Presets + Trigger Button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {COMMANDS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCmdIdx(idx)}
              className={`text-[10px] px-2.5 py-1 rounded-lg border transition-colors ${
                cmdIdx === idx
                  ? 'bg-[#F5C26B]/15 border-[#F5C26B] text-[#F5C26B]'
                  : 'bg-[#0C0C0C]/60 border-[#1E2733] text-white/60 hover:text-white'
              }`}
            >
              {c.short}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleTestTrigger}
          className="text-[10px] px-3 py-1 rounded-full bg-[#5EEAD4]/15 border border-[#5EEAD4]/50 text-[#5EEAD4] hover:bg-[#5EEAD4] hover:text-[#0C0C0C] font-bold transition-colors flex items-center gap-1"
        >
          <Zap className="w-3 h-3" />
          <span>Run Next</span>
        </button>
      </div>

      {/* Execution Trace & Telemetry */}
      <div className="p-3.5 rounded-xl bg-[#0C0C0C]/80 border border-[#1E2733] space-y-2 text-[11px]">
        <div className="flex items-center justify-between text-[#8AA2FF]">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> {current.model}
          </span>
          <span className="text-[10px] text-white/50">{current.intent}</span>
        </div>
        <div className="flex items-center justify-between text-[#5EEAD4] pt-1.5 border-t border-[#1E2733]/60">
          <span className="flex items-center gap-1.5 truncate">
            <Terminal className="w-3.5 h-3.5 shrink-0" /> {current.action}
          </span>
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 ml-2" />
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        <div className="p-2 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] flex items-center justify-between">
          <span className="text-white/40">DISPATCH</span>
          <span className="text-[#5EEAD4] font-bold">{current.latency}</span>
        </div>
        <div className="p-2 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] flex items-center justify-between">
          <span className="text-white/40">VRAM</span>
          <span className="text-[#F5C26B] font-bold">{current.vram}</span>
        </div>
        <div className="p-2 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] flex items-center justify-between">
          <span className="text-white/40">CLOUD</span>
          <span className="text-[#8AA2FF] font-bold flex items-center gap-1">
            <Volume2 className="w-3 h-3" /> 0 B
          </span>
        </div>
      </div>
    </div>
  );
};
