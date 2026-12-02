import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mic, Terminal, Cpu, CheckCircle2, Volume2 } from 'lucide-react';

const COMMANDS = [
  {
    voice: '"Open VS Code in Satvik portfolio and start dev server"',
    intent: 'OS_PROCESS_SPAWN + SHELL_EXEC',
    model: 'ollama/llama3.2:local',
    action: 'Spawned code.exe & npm run dev (PID 14820)',
  },
  {
    voice: '"Summarize latest SceneNav GeoTIFF calibration report"',
    intent: 'LOCAL_FILE_READ + OLLAMA_SYNTHESIS',
    model: 'ollama/qwen2.5:7b',
    action: 'Synthesized 4 metrics offline (0 bytes uploaded)',
  },
  {
    voice: '"Toggle Bluetooth audio & dim external display to 40%"',
    intent: 'WINDOWS_POWERSHELL_BRIDGE',
    model: 'ollama/llama3.2:local',
    action: 'Executed WMI brightness + WinRT device action',
  }
];

export const RallyScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cmdIdx, setCmdIdx] = useState(0);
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
    }, 3400);
    return () => clearInterval(timer);
  }, [isVisible, reducedMotion]);

  const current = COMMANDS[cmdIdx];
  const bars = [18, 34, 52, 28, 64, 44, 72, 38, 56, 26, 48, 32, 60, 24];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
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
      <div className="p-4 rounded-2xl bg-[#090D14] border border-[#1E2733] flex flex-col items-center justify-center gap-3">
        <div className="flex items-center justify-between w-full text-[10px] text-white/50">
          <span className="flex items-center gap-1.5 text-[#5EEAD4]">
            <Mic className="w-3.5 h-3.5" /> ON-DEVICE AUDIO STREAM
          </span>
          <span>16kHz · ZERO CLOUD STT</span>
        </div>

        <div className="flex items-center justify-center gap-1.5 h-16 my-1">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-[#5EEAD4] to-[#F5C26B]"
              animate={
                reducedMotion || !isVisible
                  ? { height: `${h * 0.6}%` }
                  : { height: [`${Math.max(20, h * 0.35)}%`, `${h}%`, `${Math.max(20, h * 0.4)}%`] }
              }
              transition={{
                duration: 0.9 + (i % 4) * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="w-full text-center text-xs text-[#D7E2EA] bg-[#11161D] px-3 py-2 rounded-xl border border-[#1E2733]">
          {current.voice}
        </div>
      </div>

      {/* Command Presets */}
      <div className="flex flex-wrap gap-1.5">
        {COMMANDS.map((c, idx) => (
          <button
            key={c.intent}
            type="button"
            onClick={() => setCmdIdx(idx)}
            className={`text-[10px] px-2.5 py-1 rounded-lg border transition-colors ${
              cmdIdx === idx
                ? 'bg-[#F5C26B]/15 border-[#F5C26B] text-[#F5C26B]'
                : 'bg-[#0C0C0C]/60 border-[#1E2733] text-white/60 hover:text-white'
            }`}
          >
            Preset 0{idx + 1}
          </button>
        ))}
      </div>

      {/* Execution Trace */}
      <div className="p-3.5 rounded-xl bg-[#0C0C0C]/80 border border-[#1E2733] space-y-2 text-[11px]">
        <div className="flex items-center justify-between text-[#8AA2FF]">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> {current.model}
          </span>
          <span className="text-[10px] text-white/50">{current.intent}</span>
        </div>
        <div className="flex items-center justify-between text-[#5EEAD4] pt-1 border-t border-[#1E2733]/60">
          <span className="flex items-center gap-1.5 truncate">
            <Terminal className="w-3.5 h-3.5 shrink-0" /> {current.action}
          </span>
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 ml-2" />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between text-[10px] text-white/50">
        <span className="flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-[#5EEAD4]" /> DESKTOP OS BRIDGE ACTIVE
        </span>
        <span className="text-[#5EEAD4]">100% LOCAL INFERENCE</span>
      </div>
    </div>
  );
};
