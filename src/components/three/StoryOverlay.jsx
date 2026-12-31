import React from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  EXHIBITION_PROJECTS,
  STORY_CHAPTERS,
  getChapterShift,
  getChapterWeight,
} from '../../data/storyChapters';

function layerStyle(weight, shift, xOffset = 0, yOffset = 24) {
  return {
    opacity: weight,
    transform: `translate3d(${(shift * xOffset).toFixed(2)}px, ${(shift * yOffset).toFixed(2)}px, 0)`,
    pointerEvents: weight > 0.45 ? 'auto' : 'none',
    willChange: 'transform, opacity',
  };
}

/**
 * Minimal architectural film overlays synchronized 1:1 with the continuous 3D camera.
 * Keeps Axiaa Avenue and the Exhibition Court commanding the viewport with sleek
 * hairline-anchored editorial typography and soft atmospheric edge scrims.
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

  const topMilestones = (
    milestones.length >= 4
      ? milestones
      : [
          { value: '15+', label: 'Projects Delivered' },
          { value: '12+', label: 'Ongoing Projects' },
          { value: '1.52 M+', label: 'Sq. Ft. Developed' },
          { value: '2007', label: 'Founded in Surat' },
        ]
  ).slice(0, 4);

  const scrollCueOpacity = Math.max(0, 1 - scrollProgress * 18);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none">
      {/* Ultra-subtle cinematic vignette framing the 3D architectural film */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 84% at 50% 48%, rgba(10,8,7,0) 56%, rgba(9,7,6,0.42) 100%)',
        }}
      />

      {/* Soft horizon-balanced top/bottom legibility gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,8,7,0.44) 0%, rgba(10,8,7,0.08) 24%, rgba(10,8,7,0) 60%, rgba(10,8,7,0.72) 100%)',
        }}
      />

      {/* ==================== 00: HERO ESTABLISHING ==================== */}
      {wHero > 0.01 && (
        <section
          aria-label="Hero"
          style={layerStyle(wHero, sHero, 0, -28)}
          className="absolute inset-0 flex flex-col justify-between px-6 sm:px-10 md:px-16 pt-24 sm:pt-28 pb-24 sm:pb-24"
        >
          {/* Soft upper-left atmospheric halo keeping sky readable over sunset clouds */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 52% 36% at 14% 20%, rgba(9,7,6,0.42) 0%, rgba(9,7,6,0.12) 56%, rgba(9,7,6,0) 84%)',
            }}
          />

          {/* Top-left editorial lockup resting gracefully in open sky above the building */}
          <div className="max-w-2xl relative">
            <p
              className="flex items-center gap-3 text-[10px] sm:text-[11px] tracking-[0.42em] uppercase text-[#f5d592] mb-2.5 sm:mb-3"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,0.72)' }}
            >
              <span className="inline-block w-9 h-[1px] bg-[#e2ba70]" />
              Shakti Corporation · Vesu, Surat
            </p>
            <h1
              className="font-display text-[clamp(3.1rem,6.6vw,5.75rem)] font-light tracking-[0.04em] leading-[0.88] text-[#fffaf2]"
              style={{
                textShadow: '0 12px 42px rgba(0,0,0,0.62), 0 2px 14px rgba(0,0,0,0.48)',
              }}
            >
              AXIAA
              <span className="block text-[#f5d48e] font-light tracking-[0.12em] text-[0.58em] mt-1.5">
                AVENUE
              </span>
            </h1>
          </div>

          {/* Bottom balanced row: poetic tagline left, minimal CTA right */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 w-full relative">
            <div className="max-w-sm" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.75)' }}>
              <p className="font-display italic text-2xl sm:text-[1.95rem] text-[#faf5ec] leading-tight">
                Where Business Finds Its Value.
              </p>
              <p className="mt-1.5 text-[11px] sm:text-xs tracking-[0.18em] uppercase text-white/75 font-light">
                An Interactive Architectural Film
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => onJumpToChapter?.(architecture.scrollTarget)}
                className="group pointer-events-auto inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.26em] uppercase hover:bg-[#f2d8a7] transition-all duration-300 shadow-[0_10px_34px_rgba(0,0,0,0.45)] whitespace-nowrap cursor-pointer"
              >
                <span>Begin Journey</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection?.('portfolio')}
                className="pointer-events-auto inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 bg-[#0a0908]/40 backdrop-blur-md text-[10px] tracking-[0.24em] uppercase text-white/90 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Delicate center scroll cue (disappears smoothly once visitor scrolls) */}
          {scrollCueOpacity > 0.02 && (
            <div
              className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
              style={{ opacity: scrollCueOpacity }}
            >
              <span className="text-[9px] tracking-[0.34em] uppercase text-white/65">
                Scroll to Explore
              </span>
              <span className="scroll-cue-line block w-[1px] h-7 bg-gradient-to-b from-[#e2ba70] to-transparent" />
              <ArrowDown className="w-3 h-3 text-[#e2ba70]/85 -mt-1.5" />
            </div>
          )}
        </section>
      )}

      {/* ==================== 01: ARCHITECTURE ==================== */}
      {wArch > 0.01 && (
        <section
          aria-label="Architecture"
          style={layerStyle(wArch, sArch, 0, -24)}
          className="absolute inset-0 flex items-end md:items-center px-6 sm:px-10 md:px-16 pb-24 md:pb-0"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(90deg, rgba(9,7,6,0.82) 0%, rgba(9,7,6,0.48) 38%, rgba(9,7,6,0) 68%)',
            }}
          />
          <div
            className="max-w-sm border-l border-[#e2ba70]/75 pl-6 sm:pl-8"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.68)' }}
          >
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-3">
              01 — Architecture
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[3.75rem] font-light text-[#fffaf2] leading-[0.94] mb-4">
              A Landmark Shaped in Light.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-7 max-w-sm">
              Rhythmic dark-bronze vertical blade fins, deeply recessed glazing bays, and warm
              golden-hour cove illumination compose a serene architectural presence along Vesu&apos;s
              boulevard.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 border-t border-white/20">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#f5d48e] leading-none tabular-nums">
                  2,67,000
                </p>
                <p className="text-[9px] tracking-[0.22em] uppercase text-white/60 mt-1.5">Sq. Ft.</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#f5d48e] leading-none tabular-nums">
                  20
                </p>
                <p className="text-[9px] tracking-[0.22em] uppercase text-white/60 mt-1.5">Units</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#f5d48e] leading-none">
                  Vesu
                </p>
                <p className="text-[9px] tracking-[0.22em] uppercase text-white/60 mt-1.5">Surat</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 02: TOWER & CRAFT CLOSE-UP ==================== */}
      {wClose > 0.01 && (
        <section
          aria-label="Architectural Close-Up"
          style={layerStyle(wClose, sClose, 0, -22)}
          className="absolute inset-0 flex items-end md:items-center justify-start px-6 sm:px-10 md:px-16 pb-24 md:pb-0"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(90deg, rgba(9,7,6,0.74) 0%, rgba(9,7,6,0.34) 36%, rgba(9,7,6,0) 64%)',
            }}
          />
          <div
            className="max-w-md border-l border-[#e2ba70]/75 pl-6 sm:pl-8"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.62)' }}
          >
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-3">
              02 — Facade &amp; Craft
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[3.75rem] font-light text-[#fffaf2] leading-[0.94] mb-4">
              Every Detail Built to Endure.
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-6 max-w-sm">
              Carved terracotta jali relief crowns the signature corner tower with brushed-gold
              AXIAA signage, reflective solar glazing, and luminous double-height flagship retail.
            </p>
            <ul className="space-y-2.5 text-[10px] tracking-[0.2em] uppercase text-white/85">
              <li className="flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#e2ba70]" />
                Carved Terracotta Jali Monolith
              </li>
              <li className="flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#e2ba70]" />
                Brushed-Gold AXIAA Crown Signage
              </li>
              <li className="flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#e2ba70]" />
                Granite Promenade &amp; Flagship Showrooms
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* ==================== 03: PROJECT EXHIBITION (Minimal floating gallery plates) ==================== */}
      {EXHIBITION_PROJECTS.map((proj) => {
        const w = getChapterWeight(scrollProgress, proj);
        const s = reducedMotion ? 0 : getChapterShift(scrollProgress, proj);
        if (w <= 0.01) return null;
        return (
          <section
            key={proj.id}
            aria-label={`Showcase: ${proj.name}`}
            style={layerStyle(w, s, -18, 0)}
            className="absolute inset-0 flex items-end justify-between px-6 sm:px-10 md:px-16 pb-20 sm:pb-24"
          >
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 -z-10"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9,7,6,0) 0%, rgba(9,7,6,0.58) 55%, rgba(9,7,6,0.86) 100%)',
              }}
            />
            <div
              className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/15 pt-5"
              style={{ textShadow: '0 2px 16px rgba(0,0,0,0.68)' }}
            >
              <div>
                <p className="flex items-center gap-2.5 text-[10px] tracking-[0.36em] uppercase text-[#f0ce86] mb-1.5">
                  <span className="tabular-nums">{proj.index} / 03</span>
                  <span className="w-6 h-[1px] bg-[#e2ba70]/70" />
                  <span>{proj.status} · {proj.year}</span>
                </p>
                <h2 className="font-display text-3xl sm:text-5xl md:text-[3.4rem] font-light text-[#fffaf2] leading-none">
                  {proj.name}
                </h2>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-white/80 mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#e2ba70] shrink-0" />
                    {proj.location}
                  </span>
                  <span className="text-white/35">·</span>
                  <span className="text-white/75">{proj.type}</span>
                  <span className="text-white/35">·</span>
                  <span className="text-[#f5d48e]">{proj.specs}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onJumpToSection?.('portfolio')}
                className="pointer-events-auto self-start sm:self-end inline-flex items-center gap-2 pb-1 border-b border-[#e2ba70]/60 text-[10px] tracking-[0.26em] uppercase text-[#f5d48e] hover:border-[#f5d48e] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        );
      })}

      {/* ==================== 04: BRAND STORY ==================== */}
      {wStory > 0.01 && (
        <section
          aria-label="Brand Story"
          style={layerStyle(wStory, sStory, 0, -20)}
          className="absolute inset-0 flex items-end px-6 sm:px-10 md:px-16 pb-20 sm:pb-24"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 18% 82%, rgba(9,7,6,0.82) 0%, rgba(9,7,6,0.44) 48%, rgba(9,7,6,0) 78%), linear-gradient(180deg, rgba(9,7,6,0) 36%, rgba(9,7,6,0.62) 66%, rgba(9,7,6,0.9) 100%)',
            }}
          />
          <div
            className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.65)' }}
          >
            <div className="max-w-xl">
              <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-3">
                <span className="w-8 h-[1px] bg-[#e2ba70]" />
                04 — Shakti Corporation · Since 2007
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[4.25rem] font-light text-[#fffaf2] leading-[0.92] mb-3">
                We Make Land Matter.
              </h2>
              <p className="text-xs sm:text-sm text-white/82 font-light leading-relaxed max-w-lg">
                Thoughtfully planned commercial, residential, industrial, and hospitality landmarks
                across Gujarat — shaped for enduring community and investor value.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-7 gap-y-4 lg:border-l lg:border-white/20 lg:pl-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/15 shrink-0">
              {topMilestones.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-2xl sm:text-3xl text-[#f5d48e] leading-none tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-[9px] tracking-[0.18em] uppercase text-white/65 mt-1.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 05: FINAL ENQUIRY VISTA ==================== */}
      {wCont > 0.01 && (
        <section
          aria-label="Contact Call to Action"
          style={layerStyle(wCont, sCont, 0, -12)}
          className="absolute inset-0 flex items-end justify-center px-6 sm:px-10 md:px-16 pb-20 sm:pb-24"
        >
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-64 -z-10"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,7,6,0) 0%, rgba(9,7,6,0.62) 48%, rgba(9,7,6,0.9) 100%)',
            }}
          />
          <div className="pointer-events-auto w-full max-w-6xl border-t border-[#e2ba70]/40 pt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div style={{ textShadow: '0 2px 18px rgba(0,0,0,0.7)' }}>
              <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-2">
                05 — Begin a Conversation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-none">
                Shape What Comes Next.
              </h2>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/85 mt-3">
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

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection?.('company')}
                className="px-6 py-3.5 rounded-full border border-white/25 bg-[#0a0908]/45 backdrop-blur-md text-white/90 text-[10px] tracking-[0.22em] uppercase hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors whitespace-nowrap cursor-pointer"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => onJumpToChapter?.(0)}
                className="text-[9px] tracking-[0.26em] uppercase text-white/60 hover:text-[#f2d397] transition-colors px-2 py-2 cursor-pointer whitespace-nowrap"
              >
                Replay Film
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default StoryOverlay;
