import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useProgress } from '@react-three/drei';

/**
 * Premium asset-aware loading screen with real percentage progress.
 * Reads Three.js DefaultLoadingManager progress via @react-three/drei useProgress.
 */
const Loader = ({ webglSupported = true, onComplete }) => {
  const { progress, active, total } = useProgress();
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    const target = !webglSupported
      ? 100
      : total === 0
      ? 18
      : Math.min(100, Math.round(progress));

    const id = requestAnimationFrame(() => {
      setDisplayPct((prev) => {
        if (target >= 100 && prev >= 97) return 100;
        return Math.max(prev, prev + Math.max(1, Math.ceil((target - prev) * 0.22)));
      });
    });
    return () => cancelAnimationFrame(id);
  }, [progress, total, webglSupported, displayPct]);

  useEffect(() => {
    // Safety release if WebGL finishes fast or has no network items pending
    if (!webglSupported || (total > 0 && !active && progress >= 100)) {
      const doneTimer = setTimeout(() => {
        setDisplayPct(100);
        setTimeout(() => onComplete?.(), 360);
      }, 280);
      return () => clearTimeout(doneTimer);
    }
    const fallbackTimer = setTimeout(() => {
      setDisplayPct(100);
      onComplete?.();
    }, 6500);
    return () => clearTimeout(fallbackTimer);
  }, [webglSupported, total, active, progress, onComplete]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading Axiaa Avenue 3D experience, ${displayPct} percent`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090807] text-[#faf7f2] px-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="mb-6"
      >
        <img
          src="/vector.svg"
          alt="Shakti Corporation"
          className="w-14 h-14 sm:w-16 sm:h-16 object-contain opacity-95"
        />
      </motion.div>

      <p className="text-[10px] tracking-[0.42em] uppercase text-[#e2ba70] mb-2">
        Shakti Corporation
      </p>
      <h1 className="font-display text-3xl sm:text-5xl tracking-[0.14em] uppercase font-light text-center">
        Axiaa Avenue
      </h1>
      <p className="text-[11px] tracking-[0.26em] uppercase text-white/45 mt-2">
        Vesu, Surat
      </p>

      {/* Hairline progress rail + numeric percentage */}
      <div className="w-56 sm:w-64 mt-10">
        <div className="h-[1px] w-full bg-white/15 overflow-hidden relative">
          <div
            className="h-full bg-[#e2ba70] transition-all duration-150 ease-out"
            style={{ width: `${displayPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] tracking-[0.28em] uppercase text-white/55 tabular-nums">
          <span>Preparing 3D World</span>
          <span className="text-[#f2d8a7]">{displayPct}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
