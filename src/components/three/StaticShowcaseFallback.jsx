import React from 'react';
import { EXHIBITION_PROJECTS, getChapterWeight } from '../../data/storyChapters';

/**
 * Graceful scroll-driven architectural fallback using real rendered Axiaa Avenue
 * imagery AND real project photography (The Capital, Shakti Lake City, Shakti House).
 * Preserves the exact same continuous 6-chapter storytelling on devices with weak GPUs,
 * no WebGL, or lost WebGL contexts.
 */
const StaticShowcaseFallback = ({ scrollProgress = 0, onRetry3D }) => {
  const detailWeight = Math.max(0, Math.min(1, 1 - Math.abs(scrollProgress - 0.36) / 0.14));
  const elevWeight = Math.max(0, Math.min(1, 1 - Math.abs(scrollProgress - 0.81) / 0.16));

  const projectWeights = EXHIBITION_PROJECTS.map((p) => getChapterWeight(scrollProgress, p));
  const maxProjW = Math.max(0, ...projectWeights);

  const heroScale = 1.0 + Math.min(scrollProgress, 0.35) * 0.14;
  const heroShiftX = -Math.min(scrollProgress, 0.35) * 4;
  const baseHeroOpacity = Math.max(0, 1 - detailWeight * 0.9 - elevWeight * 0.9 - maxProjW);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #b89f92 0%, #c4aea2 22%, #5c493d 72%, #181310 100%)',
      }}
      aria-hidden="true"
    >
      {/* Primary Hero Architectural Render */}
      <img
        src="/textures/axiaa/fallback_hero.jpg"
        alt="Axiaa Avenue Vesu Surat golden hour perspective"
        className="absolute inset-x-0 bottom-0 w-full h-[calc(100%-78px)] object-contain object-bottom md:object-cover md:object-[center_bottom] transition-transform duration-300 ease-out"
        style={{
          transformOrigin: 'center bottom',
          transform: `scale(${heroScale.toFixed(3)}) translate3d(${heroShiftX.toFixed(2)}%, 0, 0)`,
          opacity: baseHeroOpacity,
        }}
      />

      {/* Tower & Jali Facade Close-Up */}
      <img
        src="/textures/axiaa/fallback_detail.jpg"
        alt="Axiaa Avenue terracotta jali tower detail"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
        style={{
          transform: `scale(${(1.04 + (scrollProgress - 0.25) * 0.08).toFixed(3)})`,
          opacity: detailWeight * (1 - maxProjW),
        }}
      />

      {/* Project Showcase Crossfades: The Capital, Shakti Lake City, Shakti House */}
      {EXHIBITION_PROJECTS.map((proj, i) => (
        <img
          key={proj.id}
          src={proj.image}
          alt={proj.name}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
          style={{
            transform: `scale(${(1.02 + projectWeights[i] * 0.04).toFixed(3)})`,
            opacity: projectWeights[i],
          }}
        />
      ))}

      {/* Brand Story / Final Vista Elevation */}
      <img
        src="/textures/axiaa/fallback_elevation.jpg"
        alt="Axiaa Avenue full front elevation"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
        style={{
          transform: `scale(${(1.02 + (scrollProgress - 0.72) * 0.05).toFixed(3)})`,
          opacity: elevWeight * (1 - maxProjW),
        }}
      />

      {/* Warm golden-hour atmospheric vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 25% 30%, rgba(255,198,128,0.12) 0%, rgba(16,11,9,0.28) 100%)',
        }}
      />

      {onRetry3D && (
        <button
          type="button"
          onClick={onRetry3D}
          className="fixed top-20 right-6 z-30 pointer-events-auto px-3 py-1.5 rounded-full bg-[#0a0908]/65 backdrop-blur-md border border-white/15 text-[9px] tracking-[0.2em] uppercase text-white/75 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors cursor-pointer"
        >
          Enable 3D Mode
        </button>
      )}
    </div>
  );
};

export default StaticShowcaseFallback;
