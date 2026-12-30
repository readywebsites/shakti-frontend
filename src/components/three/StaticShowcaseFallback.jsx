import React from 'react';

/**
 * Graceful scroll-driven architectural fallback using the real rendered Axiaa Avenue
 * hero, elevation, and tower-detail visuals. Keeps the exact same 6 storytelling
 * chapters, GSAP/ScrollTrigger/Lenis progress, and Shakti Corporation branding on
 * devices with weak GPUs, no WebGL, or lost WebGL contexts.
 */
const StaticShowcaseFallback = ({ scrollProgress = 0, onRetry3D }) => {
  // Smooth crossfade & subtle Ken Burns dolly across the 6 chapters
  const detailWeight = Math.max(
    0,
    Math.min(1, 1 - Math.abs(scrollProgress - 0.42) / 0.16)
  );
  const elevWeight = Math.max(
    0,
    Math.min(1, 1 - Math.abs(scrollProgress - 0.78) / 0.22)
  );
  const heroScale = 1.0 + scrollProgress * 0.06;
  const heroShiftX = -scrollProgress * 1.8;

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #b89f92 0%, #c4aea2 22%, #6d584b 72%, #201a16 100%)',
      }}
      aria-hidden="true"
    >
      {/* Primary Hero Architectural Render (anchored low so AXIAA sign clears navbar CONTACT button) */}
      <img
        src="/textures/axiaa/fallback_hero.jpg"
        alt="Axiaa Avenue Vesu Surat golden hour perspective"
        className="absolute inset-x-0 bottom-0 w-full h-[calc(100%-78px)] object-contain object-bottom md:object-cover md:object-[center_bottom] transition-transform duration-300 ease-out"
        style={{
          transformOrigin: 'center bottom',
          transform: `scale(${heroScale.toFixed(3)}) translate3d(${heroShiftX.toFixed(2)}%, 0, 0)`,
          opacity: Math.max(0, 1 - detailWeight * 0.85 - elevWeight * 0.85),
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 4%, black 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 4%, black 100%)',
        }}
      />

      {/* Tower & Jali Facade Close-Up */}
      <img
        src="/textures/axiaa/fallback_detail.jpg"
        alt="Axiaa Avenue terracotta jali tower detail"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
        style={{
          transform: `scale(${(1.06 + (scrollProgress - 0.3) * 0.08).toFixed(3)})`,
          opacity: detailWeight,
        }}
      />

      {/* Full Boulevard Elevation Vista */}
      <img
        src="/textures/axiaa/fallback_elevation.jpg"
        alt="Axiaa Avenue full front elevation"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
        style={{
          transform: `scale(${(1.03 + (scrollProgress - 0.6) * 0.06).toFixed(3)})`,
          opacity: elevWeight,
        }}
      />

      {/* Subtle warm atmospheric golden-hour wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 25% 30%, rgba(255,198,128,0.12) 0%, rgba(18,12,9,0.22) 100%)',
        }}
      />

      {/* Optional discreet button if the device actually supports WebGL */}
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
