import React from 'react';
import { ArrowDownRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { STORY_CHAPTERS, getChapterShift, getChapterWeight } from '../../data/storyChapters';

function layerStyle(weight, shift, xOffset = 0, yOffset = 28) {
  return {
    opacity: weight,
    transform: `translate3d(${(shift * xOffset).toFixed(2)}px, ${(shift * yOffset).toFixed(2)}px, 0)`,
    pointerEvents: weight > 0.45 ? 'auto' : 'none',
    willChange: 'transform, opacity',
  };
}

/**
 * Minimal editorial typography overlays inspired by Tiny Villa.
 * Positioned in open negative space with subtle soft scrims so the 3D
 * Axiaa Avenue centerpiece always breathes across the full viewport.
 */
const StoryOverlay = ({ scrollProgress = 0, onJumpToChapter, reducedMotion = false }) => {
  const [hero, overview, architecture, spaces, location, contact] = STORY_CHAPTERS;

  const wHero = getChapterWeight(scrollProgress, hero);
  const wOver = getChapterWeight(scrollProgress, overview);
  const wArch = getChapterWeight(scrollProgress, architecture);
  const wSpac = getChapterWeight(scrollProgress, spaces);
  const wLoc = getChapterWeight(scrollProgress, location);
  const wCont = getChapterWeight(scrollProgress, contact);

  const sHero = reducedMotion ? 0 : getChapterShift(scrollProgress, hero);
  const sOver = reducedMotion ? 0 : getChapterShift(scrollProgress, overview);
  const sArch = reducedMotion ? 0 : getChapterShift(scrollProgress, architecture);
  const sSpac = reducedMotion ? 0 : getChapterShift(scrollProgress, spaces);
  const sLoc = reducedMotion ? 0 : getChapterShift(scrollProgress, location);
  const sCont = reducedMotion ? 0 : getChapterShift(scrollProgress, contact);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none">
      {/* Subtle atmospheric edge gradients so light typography stays razor-sharp over sky & ground */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,10,9,0.34) 0%, rgba(12,10,9,0.06) 28%, rgba(12,10,9,0.0) 64%, rgba(10,9,8,0.62) 100%)',
        }}
      />

      {/* ==================== SECTION 1: HERO ==================== */}
      {wHero > 0.01 && (
        <section
          aria-label="Hero"
          style={layerStyle(wHero, sHero, 0, -34)}
          className="absolute inset-0 flex flex-col justify-between px-6 sm:px-10 md:px-14 pt-24 sm:pt-28 pb-24 sm:pb-24"
        >
          {/* Soft radial dark scrim behind Hero headline (full-width so zero clipped edge) */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 46% 40% at 13% 28%, rgba(10,8,7,0.44) 0%, rgba(10,8,7,0.18) 48%, rgba(10,8,7,0.0) 78%)',
            }}
          />

          <div className="max-w-lg lg:max-w-xl relative">
            <p
              className="flex items-center gap-3 text-[10px] sm:text-[11px] tracking-[0.38em] uppercase text-[#f5d592] mb-2.5 sm:mb-3.5"
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.65)' }}
            >
              <span className="inline-block w-8 h-[1px] bg-[#e2ba70]" />
              Shakti Corporation
            </p>
            <h1
              className="font-display text-[clamp(2.55rem,5.4vw,4.65rem)] font-light tracking-[0.015em] leading-[0.94] text-[#fffaf2]"
              style={{ textShadow: '0 8px 34px rgba(0,0,0,0.64), 0 2px 14px rgba(0,0,0,0.52)' }}
            >
              AXIAA
              <span className="block text-[#f5d48e] tracking-[0.03em] mt-0.5">AVENUE</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 max-w-6xl w-full relative">
            <div className="max-w-md" style={{ textShadow: '0 2px 14px rgba(0,0,0,0.65)' }}>
              <p className="font-display italic text-2xl sm:text-3xl text-[#faf5ec] leading-tight">
                Where Business Finds Its Value.
              </p>
              <p className="mt-1.5 text-xs sm:text-sm tracking-[0.06em] text-white/90 font-light">
                Premium Commercial Spaces in Vesu, Surat.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onJumpToChapter?.(overview.scrollTarget)}
              className="group pointer-events-auto self-start sm:self-auto inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[11px] font-semibold tracking-[0.22em] uppercase hover:bg-[#f2d8a7] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.42)] whitespace-nowrap cursor-pointer"
            >
              <span>Explore Project</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== SECTION 2: PROJECT INTRODUCTION ==================== */}
      {wOver > 0.01 && (
        <section
          aria-label="Project Introduction"
          style={layerStyle(wOver, sOver, 0, -28)}
          className="absolute inset-0 flex items-end md:items-center px-5 sm:px-10 md:px-14 pb-20 md:pb-0"
        >
          <div
            className="max-w-md p-5 sm:p-8 rounded-sm border-l border-[#e2ba70]/75"
            style={{
              background: 'linear-gradient(90deg, rgba(11,10,9,0.78) 0%, rgba(11,10,9,0.52) 68%, rgba(11,10,9,0.0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              01 — Project Introduction
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.98] mb-4">
              A New Landmark for Business.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-6">
              Conceived by Shakti Corporation, Axiaa Avenue unites bold architectural presence
              with timeless commercial permanence in Vesu&apos;s fastest-rising corridor.
            </p>
            <div className="flex flex-wrap gap-x-7 gap-y-3 pt-4 border-t border-white/20">
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">2,67,000</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">Sq. Ft.</p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">20</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">Signature Units</p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">Vesu</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">Surat, Gujarat</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== SECTION 3: ARCHITECTURE ==================== */}
      {wArch > 0.01 && (
        <section
          aria-label="Architecture"
          style={layerStyle(wArch, sArch, 0, -28)}
          className="absolute inset-0 flex items-end md:items-center px-5 sm:px-10 md:px-14 pb-20 md:pb-0"
        >
          <div
            className="max-w-md p-5 sm:p-8 rounded-sm border-l border-[#e2ba70]/75"
            style={{
              background: 'linear-gradient(90deg, rgba(11,10,9,0.80) 0%, rgba(11,10,9,0.54) 68%, rgba(11,10,9,0.0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              02 — Architecture
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.98] mb-4">
              Designed to Stand Apart.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-5">
              A sculpted terracotta jali tower anchors the corner elevation, balanced by rhythmic
              dark-bronze fins, deep structural reveals, and expansive solar-reflective glass.
            </p>
            <ul className="space-y-2 text-[11px] tracking-[0.12em] uppercase text-white/80">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Carved Terracotta Feature Tower
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Reflective Curtain-Wall Glazing
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Architectural Warm Cove Lighting
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* ==================== SECTION 4: COMMERCIAL SPACES ==================== */}
      {wSpac > 0.01 && (
        <section
          aria-label="Commercial Spaces"
          style={layerStyle(wSpac, sSpac, 0, -28)}
          className="absolute inset-0 flex items-end md:items-end justify-end px-5 sm:px-10 md:px-14 md:pr-36 pb-20 sm:pb-24"
        >
          <div
            className="max-w-md text-left md:text-right p-5 sm:p-8 rounded-sm border-l md:border-l-0 md:border-r border-[#e2ba70]/75"
            style={{
              background: 'linear-gradient(270deg, rgba(11,10,9,0.80) 0%, rgba(11,10,9,0.54) 68%, rgba(11,10,9,0.0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              03 — Commercial Spaces
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.98] mb-4">
              Spaces That Inspire Business.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-5">
              High-visibility ground-floor flagship storefronts open directly onto a landscaped
              granite promenade, crowned by luminous multi-level commercial offices above.
            </p>
            <div className="flex flex-wrap md:justify-end gap-4 text-[10px] tracking-[0.2em] uppercase text-[#f2d397]">
              <span className="border-b border-[#e2ba70]/50 pb-1">Flagship Showrooms</span>
              <span className="border-b border-[#e2ba70]/50 pb-1">Premium Offices</span>
              <span className="border-b border-[#e2ba70]/50 pb-1">Wide Boulevard Frontage</span>
            </div>
          </div>
        </section>
      )}

      {/* ==================== SECTION 5: LOCATION ==================== */}
      {wLoc > 0.01 && (
        <section
          aria-label="Location"
          style={layerStyle(wLoc, sLoc, 0, -28)}
          className="absolute inset-0 flex items-start md:items-end justify-start px-6 sm:px-10 md:px-14 pt-28 md:pt-0 pb-24 sm:pb-20"
        >
          <div
            className="max-w-lg p-6 sm:p-8 rounded-sm border-l border-[#e2ba70]/75"
            style={{
              background: 'linear-gradient(90deg, rgba(11,10,9,0.80) 0%, rgba(11,10,9,0.52) 68%, rgba(11,10,9,0.0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="flex items-center gap-2 text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              <MapPin className="w-3.5 h-3.5" />
              04 — Location
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.98] mb-4">
              At the Heart of Vesu, Surat.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-5">
              Positioned along Surat&apos;s premier lifestyle and commercial boulevard, surrounded by
              thriving residential catchments, seamless arterial access, and curated greenery.
            </p>
            <p className="text-[11px] tracking-[0.16em] uppercase text-white/70">
              Vesu • Surat • Gujarat
            </p>
          </div>
        </section>
      )}

      {/* ==================== SECTION 6: FINAL CTA ==================== */}
      {wCont > 0.01 && (
        <section
          aria-label="Contact"
          style={layerStyle(wCont, sCont, 0, -20)}
          className="absolute inset-0 flex items-center justify-center px-5 sm:px-10 pb-10 sm:pb-0"
        >
          <div className="pointer-events-auto max-w-xl w-full text-center bg-[#0c0a09]/68 backdrop-blur-md border border-[#e2ba70]/35 p-6 sm:p-12 rounded-sm shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e8c684] mb-3">
              05 — Shakti Corporation
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.98] mb-3">
              Your Next Business Destination.
            </h2>
            <p className="font-display italic text-xl text-[#f2d397] mb-6">
              Axiaa Avenue — Vesu, Surat
            </p>
            <p className="text-xs text-white/75 leading-relaxed mb-7 max-w-md mx-auto">
              Block No. 215, NH-8, Opp. DGVCL, Moje Palsana, Choryasi, Surat, 394315.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/90 mb-8">
              <a
                href="tel:7434910000"
                className="inline-flex items-center gap-2 hover:text-[#f2d397] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#e2ba70]" />
                74349 10000
              </a>
              <a
                href="mailto:info@shaktigroups.net"
                className="inline-flex items-center gap-2 hover:text-[#f2d397] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#e2ba70]" />
                info@shaktigroups.net
              </a>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:7434910000"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#f2d8a7] transition-colors whitespace-nowrap"
              >
                <span>Contact Shakti Corporation</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
              <button
                type="button"
                onClick={() => onJumpToChapter?.(0)}
                className="px-6 py-3.5 rounded-full border border-white/25 text-white/85 text-[11px] tracking-[0.2em] uppercase hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                Replay Tour
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default StoryOverlay;
