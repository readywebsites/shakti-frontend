import React from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  EXHIBITION_PROJECTS,
  STORY_CHAPTERS,
  getChapterShift,
  getChapterWeight,
} from '../../data/storyChapters';

function layerStyle(weight, shift, xOffset = 0, yOffset = 28) {
  return {
    opacity: weight,
    transform: `translate3d(${(shift * xOffset).toFixed(2)}px, ${(shift * yOffset).toFixed(2)}px, 0)`,
    pointerEvents: weight > 0.45 ? 'auto' : 'none',
    willChange: 'transform, opacity',
  };
}

/**
 * Minimal luxury editorial overlays synchronized 1:1 with the continuous 3D camera.
 * Keeps Axiaa Avenue and the Project Exhibition Court breathing unobstructed across
 * the full viewport with subtle atmospheric scrims only where text sits.
 */
const StoryOverlay = ({
  scrollProgress = 0,
  onJumpToChapter,
  onJumpToSection,
  onOpenEnquiry,
  milestones = [],
  companyInfo,
  reducedMotion = false,
}) => {
  const [hero, architecture, closeup, , story, contact] = STORY_CHAPTERS;

  const wHero = getChapterWeight(scrollProgress, hero);
  const wArch = getChapterWeight(scrollProgress, architecture);
  const wClose = getChapterWeight(scrollProgress, closeup);
  const wStory = getChapterWeight(scrollProgress, story);
  const wCont = getChapterWeight(scrollProgress, contact);

  const sHero = reducedMotion ? 0 : getChapterShift(scrollProgress, hero);
  const sArch = reducedMotion ? 0 : getChapterShift(scrollProgress, architecture);
  const sClose = reducedMotion ? 0 : getChapterShift(scrollProgress, closeup);
  const sStory = reducedMotion ? 0 : getChapterShift(scrollProgress, story);
  const sCont = reducedMotion ? 0 : getChapterShift(scrollProgress, contact);

  const phoneDisplay = companyInfo?.contact?.phoneDisplay || '74349 10000';
  const phoneHref = companyInfo?.contact?.phoneHref || 'tel:7434910000';
  const email = companyInfo?.contact?.email || 'info@shaktigroups.net';
  const emailHref = companyInfo?.contact?.emailHref || 'mailto:info@shaktigroups.net';

  const topMilestones = (milestones.length >= 4 ? milestones : [
    { value: '15+', label: 'Projects Delivered' },
    { value: '12+', label: 'Ongoing Projects' },
    { value: '1.52 M+', label: 'Sq. Ft. Developed' },
    { value: '2007', label: 'Founded in Surat' },
  ]).slice(0, 4);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none">
      {/* Subtle atmospheric top/bottom gradients for razor-sharp light typography */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,8,7,0.42) 0%, rgba(10,8,7,0.06) 26%, rgba(10,8,7,0.0) 64%, rgba(10,8,7,0.68) 100%)',
        }}
      />

      {/* ==================== 00: HERO ==================== */}
      {wHero > 0.01 && (
        <section
          aria-label="Hero"
          style={layerStyle(wHero, sHero, 0, -32)}
          className="absolute inset-0 flex flex-col justify-between px-6 sm:px-10 md:px-14 pt-24 sm:pt-28 pb-24 sm:pb-24"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 46% 38% at 14% 24%, rgba(9,7,6,0.48) 0%, rgba(9,7,6,0.18) 52%, rgba(9,7,6,0) 80%)',
            }}
          />

          <div className="max-w-xl relative">
            <p
              className="flex items-center gap-3 text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-[#f5d592] mb-2.5 sm:mb-3.5"
              style={{ textShadow: '0 2px 12px rgba(0,0,0,0.65)' }}
            >
              <span className="inline-block w-8 h-[1px] bg-[#e2ba70]" />
              Shakti Corporation · Surat
            </p>
            <h1
              className="font-display text-[clamp(2.85rem,6vw,5.15rem)] font-light tracking-[0.015em] leading-[0.92] text-[#fffaf2]"
              style={{ textShadow: '0 10px 36px rgba(0,0,0,0.64), 0 2px 14px rgba(0,0,0,0.52)' }}
            >
              AXIAA
              <span className="block text-[#f5d48e] tracking-[0.035em] mt-0.5">AVENUE</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 max-w-6xl w-full relative">
            <div className="max-w-md" style={{ textShadow: '0 2px 14px rgba(0,0,0,0.68)' }}>
              <p className="font-display italic text-2xl sm:text-3xl text-[#faf5ec] leading-tight">
                Where Business Finds Its Value.
              </p>
              <p className="mt-1.5 text-xs sm:text-sm tracking-[0.06em] text-white/90 font-light">
                Signature Commercial Architecture in Vesu, Surat.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => onJumpToChapter?.(architecture.scrollTarget)}
                className="group pointer-events-auto inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[11px] font-semibold tracking-[0.22em] uppercase hover:bg-[#f2d8a7] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.45)] whitespace-nowrap cursor-pointer"
              >
                <span>Begin Tour</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection?.('portfolio')}
                className="pointer-events-auto inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 bg-[#0a0908]/45 backdrop-blur-md text-[10px] tracking-[0.22em] uppercase text-white/90 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 01: ARCHITECTURE ==================== */}
      {wArch > 0.01 && (
        <section
          aria-label="Architecture"
          style={layerStyle(wArch, sArch, 0, -28)}
          className="absolute inset-0 flex items-end md:items-center px-5 sm:px-10 md:px-14 pb-24 md:pb-0"
        >
          <div
            className="max-w-md p-5 sm:p-8 rounded-sm border-l border-[#e2ba70]/80"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,9,8,0.82) 0%, rgba(10,9,8,0.52) 70%, rgba(10,9,8,0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              01 — Architecture
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.96] mb-4">
              A Landmark Shaped in Light.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-6">
              Axiaa Avenue pairs a bold rhythmic elevation with dark-bronze vertical blade fins,
              recessed glazing bays, and warm golden-hour cove illumination in Vesu&apos;s premier
              commercial corridor.
            </p>
            <div className="flex flex-wrap gap-x-7 gap-y-3 pt-4 border-t border-white/20">
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">2,67,000</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">Sq. Ft.</p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">20</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">
                  Signature Units
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#f2d397] leading-none">Vesu</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-white/65 mt-1">
                  Surat, Gujarat
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 02: CLOSE-UP ==================== */}
      {wClose > 0.01 && (
        <section
          aria-label="Architectural Close-Up"
          style={layerStyle(wClose, sClose, 0, -24)}
          className="absolute inset-0 flex items-end md:items-center justify-start px-5 sm:px-10 md:px-14 pb-24 md:pb-0"
        >
          <div
            className="max-w-md p-5 sm:p-8 rounded-sm border-l border-[#e2ba70]/80"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,9,8,0.82) 0%, rgba(10,9,8,0.52) 70%, rgba(10,9,8,0) 100%)',
              textShadow: '0 2px 14px rgba(0,0,0,0.45)',
            }}
          >
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684] mb-3">
              02 — Facade &amp; Craft
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#faf7f2] leading-[0.96] mb-4">
              Every Detail Built to Endure.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-5">
              A carved terracotta jali feature tower anchors the corner volume, crowned by brushed
              gold signage, deep structural reveals, solar-reflective curtain-wall windows, and
              luminous double-height flagship showrooms.
            </p>
            <ul className="space-y-2 text-[11px] tracking-[0.12em] uppercase text-white/85">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Carved Terracotta Jali Monolith
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Recessed Solar Curtain-Wall Glazing
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e2ba70]" />
                Granite Promenade &amp; Flagship Retail
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* ==================== 03: PROJECT SHOWCASE (The Capital, Shakti Lake City, Shakti House) ==================== */}
      {EXHIBITION_PROJECTS.map((proj) => {
        const w = getChapterWeight(scrollProgress, proj);
        const s = reducedMotion ? 0 : getChapterShift(scrollProgress, proj);
        if (w <= 0.01) return null;
        return (
          <section
            key={proj.id}
            aria-label={`Showcase: ${proj.name}`}
            style={layerStyle(w, s, -22, 0)}
            className="absolute inset-0 flex items-end justify-between px-5 sm:px-10 md:px-14 pb-20 sm:pb-24"
          >
            <div className="max-w-lg w-full bg-[#0a0908]/72 backdrop-blur-md border border-[#e2ba70]/28 rounded-sm p-5 sm:p-7 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className="text-[10px] tracking-[0.34em] uppercase text-[#e8c684]">
                  03 — Signature Portfolio · {proj.index}/03
                </p>
                <span className="px-2.5 py-0.5 rounded-full border border-[#e2ba70]/40 text-[9px] tracking-[0.18em] uppercase text-[#f5d48e] whitespace-nowrap shrink-0">
                  {proj.status} · {proj.year}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                {proj.name}
              </h2>
              <p className="flex items-center gap-1.5 text-xs sm:text-sm text-white/75 mt-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#e2ba70] shrink-0" />
                <span>{proj.location}</span>
                <span className="text-white/30 px-1">·</span>
                <span className="text-white/80">{proj.type}</span>
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/15">
                <p className="text-xs sm:text-sm text-[#f2d397] tracking-[0.06em]">{proj.specs}</p>
                <button
                  type="button"
                  onClick={() => onJumpToSection?.('portfolio')}
                  className="pointer-events-auto inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-white/90 hover:text-[#f2d397] transition-colors cursor-pointer"
                >
                  <span>Full Portfolio</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e2ba70]" />
                </button>
              </div>
            </div>
          </section>
        );
      })}

      {/* ==================== 04: BRAND STORY ==================== */}
      {wStory > 0.01 && (
        <section
          aria-label="Brand Story"
          style={layerStyle(wStory, sStory, 0, -24)}
          className="absolute inset-0 flex items-end md:items-end justify-start px-5 sm:px-10 md:px-14 pb-20 sm:pb-24"
        >
          <div className="max-w-2xl w-full bg-[#0a0908]/72 backdrop-blur-md border-l-2 border-[#e2ba70] p-6 sm:p-8 rounded-r-sm shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e8c684] mb-2.5">
              04 — Shakti Corporation · Since 2007
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.96] mb-3">
              We Make Land Matter.
            </h2>
            <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-xl mb-6">
              From our founding vision in Surat to landmark commercial, residential, industrial,
              and hospitality destinations across Gujarat — every development is planned for
              enduring community and investor value.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/15">
              {topMilestones.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-2xl sm:text-3xl text-[#f5d48e] leading-none tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-white/65 mt-1.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 05: FINAL CTA ==================== */}
      {wCont > 0.01 && (
        <section
          aria-label="Contact Call to Action"
          style={layerStyle(wCont, sCont, 0, -14)}
          className="absolute inset-0 flex items-end justify-center px-5 sm:px-10 pb-20 sm:pb-20"
        >
          <div className="pointer-events-auto max-w-4xl w-full bg-[#0b0908]/74 backdrop-blur-md border border-[#e2ba70]/35 px-6 sm:px-10 py-6 sm:py-7 rounded-sm shadow-[0_24px_70px_rgba(0,0,0,0.52)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="text-left">
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#e8c684] mb-1.5">
                05 — Begin a Conversation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.85rem] font-light text-[#fffaf2] leading-none">
                Shape What Comes Next.
              </h2>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-white/85 mt-3">
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#f2d397] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#e2ba70]" />
                  {phoneDisplay}
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#f2d397] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#e2ba70]" />
                  {email}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection?.('portfolio')}
                className="px-6 py-3 rounded-full border border-white/25 text-white/90 text-[10px] tracking-[0.22em] uppercase hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Projects
              </button>
              <button
                type="button"
                onClick={() => onJumpToChapter?.(0)}
                className="text-[9px] tracking-[0.24em] uppercase text-white/55 hover:text-[#f2d397] transition-colors px-2 py-2 cursor-pointer whitespace-nowrap"
              >
                Replay
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default StoryOverlay;
