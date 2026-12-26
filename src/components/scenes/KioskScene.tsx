import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Compass, Box } from 'lucide-react';
import * as THREE from 'three';

const ZONES = [
  {
    id: 'quad',
    label: 'Central Quad',
    waypoint: 'WAYPOINT: ELC_CENTRAL_QUAD',
    targetRot: 0.4,
    telemetry: '02 min walk · 1:1 WebGL Mesh',
    highlightColor: '#5EEAD4',
  },
  {
    id: 'vrlab',
    label: 'Unity VR Lab',
    waypoint: 'WAYPOINT: UNITY_VR_SIMULATOR_B2',
    targetRot: 2.1,
    telemetry: 'Immersive Hardware Tour Active',
    highlightColor: '#F5C26B',
  },
  {
    id: 'academic',
    label: 'CS / Academic Wing',
    waypoint: 'WAYPOINT: TIET_CS_BLOCK_L3',
    targetRot: 4.0,
    telemetry: 'Shortest-Path Graph Routed',
    highlightColor: '#8AA2FF',
  },
];

const IsometricCampusMesh: React.FC<{
  reducedMotion: boolean;
  targetRot: number;
  highlightColor: string;
}> = ({ reducedMotion, targetRot, highlightColor }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.rotation.y = targetRot;
      return;
    }
    groupRef.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={groupRef} rotation={[0.48, targetRot, 0]} scale={1.12}>
      {/* Central campus building pavilion */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.9, 1.05, 1.45]} />
        <meshStandardMaterial color={highlightColor} wireframe transparent opacity={0.78} />
      </mesh>

      {/* Adjacent Quad Wing */}
      <mesh position={[1.45, -0.22, 0.52]}>
        <boxGeometry args={[1.25, 0.65, 0.95]} />
        <meshStandardMaterial color="#8AA2FF" wireframe transparent opacity={0.65} />
      </mesh>

      {/* Innovation ELC Tower */}
      <mesh position={[-1.25, 0.42, -0.4]}>
        <cylinderGeometry args={[0.42, 0.52, 1.85, 8]} />
        <meshStandardMaterial color="#F5C26B" wireframe transparent opacity={0.85} />
      </mesh>

      {/* Spatial Ground Grid Ring */}
      <mesh position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.85, 2.5, 28]} />
        <meshBasicMaterial color={highlightColor} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
};

export const KioskScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [zoneIdx, setZoneIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const activeZone = ZONES[zoneIdx];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#11161D]/90 border border-[#1E2733] rounded-[32px] overflow-hidden select-none font-mono"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2733]/80 pb-3 text-xs text-[#D7E2EA]/70 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
          <span className="text-[#5EEAD4]">CAMPUSVERSE // SPATIAL TWIN &amp; VR KIOSK</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#F5C26B]/10 border border-[#F5C26B]/30 text-[#F5C26B]">
          INR 1.1 LAKH ELC GRANT
        </span>
      </div>

      {/* Interactive Campus Zone Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex flex-wrap gap-1.5">
          {ZONES.map((z, idx) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZoneIdx(idx)}
              className={`text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg border transition-all duration-200 flex items-center gap-1.5 ${
                zoneIdx === idx
                  ? 'bg-[#5EEAD4]/15 border-[#5EEAD4] text-[#5EEAD4]'
                  : 'bg-[#0C0C0C]/60 border-[#1E2733] text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>{z.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[10px] text-white/40 hidden sm:inline">SWITCH SECTOR</span>
      </div>

      {/* Kiosk Display Window filling available height */}
      <div className="relative flex-1 min-h-[250px] w-full rounded-2xl bg-[#090C11] border border-[#1E2733] overflow-hidden flex items-center justify-center">
        {isVisible && (
          <Canvas
            camera={{ position: [0, 1.4, 4.3], fov: 42 }}
            dpr={Math.min(window.devicePixelRatio || 1, 1.5)}
            frameloop={reducedMotion ? 'demand' : 'always'}
            className="w-full h-full"
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[4, 5, 2]} intensity={1.5} color={activeZone.highlightColor} />
            <IsometricCampusMesh
              reducedMotion={Boolean(reducedMotion)}
              targetRot={activeZone.targetRot}
              highlightColor={activeZone.highlightColor}
            />
          </Canvas>
        )}

        {/* Scanline Sweep */}
        {!reducedMotion && (
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-[#5EEAD4] shadow-[0_0_15px_#5EEAD4] pointer-events-none z-20"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Subtle CRT scanline texture */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4) 1px, transparent 1px, transparent 2px)',
          }}
        />

        {/* Floating HUD Telemetry */}
        <div className="absolute top-3 left-3 z-30 text-[9px] text-[#5EEAD4] bg-[#0C0C0C]/85 px-2.5 py-1 rounded border border-[#5EEAD4]/30 backdrop-blur">
          {activeZone.waypoint}
        </div>
        <div className="absolute bottom-3 left-3 z-30 text-[9px] text-[#8AA2FF] bg-[#0C0C0C]/85 px-2.5 py-1 rounded border border-[#1E2733] backdrop-blur flex items-center gap-1.5">
          <Compass className="w-3 h-3" /> {activeZone.telemetry}
        </div>
        <div className="absolute bottom-3 right-3 z-30 text-[9px] text-white/60 bg-[#0C0C0C]/85 px-2.5 py-1 rounded border border-white/15 backdrop-blur">
          UNITY VR + WEBGL
        </div>
      </div>

      {/* Bottom Spatial Specs Strip */}
      <div className="grid grid-cols-3 gap-2 text-[10px] z-10">
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">TIET ELC FUNDING</span>
          <span className="text-[#F5C26B] font-bold">INR 1.1 Lakh</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">VR SIMULATOR</span>
          <span className="text-[#5EEAD4] font-bold flex items-center gap-1">
            <Box className="w-3 h-3" /> Unity Lab
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#0C0C0C]/70 border border-[#1E2733]">
          <span className="text-[9px] text-white/40 block">DEPLOYMENT</span>
          <span className="text-[#8AA2FF] font-bold">Touch Kiosk / Web</span>
        </div>
      </div>
    </div>
  );
};
