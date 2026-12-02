import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Crosshair, Satellite, ShieldCheck, AlertTriangle } from 'lucide-react';

export const SceneNavScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ lat: 30.3534, lon: 76.3619, alt: 420.5 });
  const [ekfEnabled, setEkfEnabled] = useState(true);
  const [confidence, setConfidence] = useState(0.91);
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
      setCoords((prev) => ({
        lat: Number((prev.lat + (Math.random() * 0.0004 - 0.0002)).toFixed(4)),
        lon: Number((prev.lon + (Math.random() * 0.0004 - 0.0002)).toFixed(4)),
        alt: Number((420 + Math.sin(Date.now() / 2000) * 8).toFixed(1)),
      }));
      setConfidence(Number((0.88 + Math.random() * 0.09).toFixed(2)));
    }, 1300);
    return () => clearInterval(interval);
  }, [isVisible, reducedMotion]);

  const drift = ekfEnabled ? (1.4 + (1 - confidence) * 4).toFixed(2) : (11.8 + (1 - confidence) * 20).toFixed(2);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
    >
      {/* Top Header telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 text-xs text-[#D7E2EA]/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
          <span className="text-[#5EEAD4]">SCENENAV // GEOTIFF SAN PIPELINE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#FB7185] bg-[#FB7185]/10 px-2 py-0.5 rounded border border-[#FB7185]/30 text-[10px]">
            GPS: DENIED
          </span>
          <span className="text-[#8AA2FF] text-[10px]">DRDO DIA-CoE</span>
        </div>
      </div>

      {/* Center Visual Radar / Camera Viewport */}
      <div className="relative h-52 rounded-2xl bg-[#090D14] border border-[#1E2733] overflow-hidden flex items-center justify-center">
        {/* Terrain Orthoimagery Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(#5EEAD4 1px, transparent 1px), linear-gradient(90deg, #5EEAD4 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Sweep Scan Line */}
        {!reducedMotion && (
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#5EEAD4] to-transparent shadow-[0_0_12px_#5EEAD4] z-10"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Simulated CNN Keypoint Detections */}
        <div className="absolute inset-0 pointer-events-none">
          {[
            { top: '24%', left: '26%', label: 'KP-01 (0.94)' },
            { top: '68%', left: '20%', label: 'KP-02 (0.89)' },
            { top: '38%', left: '72%', label: 'KP-03 (0.92)' },
            { top: '76%', left: '64%', label: 'KP-04 (0.90)' },
            { top: '18%', left: '78%', label: 'KP-05 (0.87)' },
          ].map((pt, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1"
              style={{ top: pt.top, left: pt.left }}
            >
              <span className="w-2.5 h-2.5 rounded-full border border-[#5EEAD4] bg-[#5EEAD4]/35 animate-ping" />
              <span className="text-[8px] text-[#5EEAD4]/85 hidden sm:inline">{pt.label}</span>
            </div>
          ))}
        </div>

        {/* Reticle / Crosshair */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <Crosshair className="w-12 h-12 text-[#5EEAD4]/80" />
          <div className="text-[10px] text-[#D7E2EA] bg-[#0C0C0C]/85 px-3 py-1 rounded-full border border-[#1E2733] mt-1.5">
            VISUAL FIX: {coords.lat}° N, {coords.lon}° E
          </div>
        </div>

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 text-[9px] text-[#5EEAD4] bg-[#11161D]/85 px-2.5 py-1 rounded border border-[#1E2733]">
          <ShieldCheck className="w-3 h-3" />
          <span>MULTI-SIGNAL CONF: {confidence}</span>
        </div>

        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[9px] text-[#8AA2FF] bg-[#11161D]/85 px-2.5 py-1 rounded border border-[#1E2733]">
          <Satellite className="w-3 h-3" />
          <span>GEOTIFF RASTER LOCK</span>
        </div>
      </div>

      {/* Interactive EKF Filter Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733] text-xs">
        <span className="text-white/70 text-[11px]">
          Test Sensor Fusion Stability:
        </span>
        <button
          type="button"
          onClick={() => setEkfEnabled((v) => !v)}
          className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors ${
            ekfEnabled
              ? 'bg-[#5EEAD4]/15 border-[#5EEAD4] text-[#5EEAD4]'
              : 'bg-[#F5C26B]/15 border-[#F5C26B] text-[#F5C26B]'
          }`}
        >
          {ekfEnabled ? 'EKF + IMU FUSION: ON (STABLE)' : 'RAW VISUAL ONLY (NOISY)'}
        </button>
      </div>

      {/* Bottom Sensor Fusion Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">POS DRIFT ERROR</span>
          <span className={`font-bold text-sm ${ekfEnabled ? 'text-[#5EEAD4]' : 'text-[#FB7185] flex items-center gap-1'}`}>
            {!ekfEnabled && <AlertTriangle className="w-3 h-3 inline" />} ±{drift}m
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">ALTITUDE (AGL)</span>
          <span className="text-[#D7E2EA] font-bold text-sm">{coords.alt}m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">CONFIDENCE GATE</span>
          <span className="text-[#8AA2FF] font-bold text-sm">{confidence > 0.85 ? 'VERIFIED' : 'FLAGGED'}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">BACKBONE</span>
          <span className="text-[#F5C26B] font-bold text-sm">PyTorch CNN</span>
        </div>
      </div>
    </div>
  );
};
