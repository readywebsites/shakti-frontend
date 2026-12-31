import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import {
  COMPANY_INFO as DEFAULT_COMPANY_INFO,
  DEVELOPMENT_PROCESS,
  LEADERSHIP as DEFAULT_LEADERSHIP,
  MILESTONES as DEFAULT_MILESTONES,
  STORY_TIMELINE,
  STRENGTHS,
} from '../../data/shaktiProfile';

/**
 * Counts verified milestone values smoothly when visible, keeping exact final
 * values immediately for prefers-reduced-motion.
 */
function AnimatedMetric({ value, active = true }) {
  const prefersReduced = useReducedMotion();
  const match = String(value || '').match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const numTarget = match ? parseFloat(match[2]) : NaN;
  const suffix = match ? match[3] : '';
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!active || prefersReduced || Number.isNaN(numTarget)) return undefined;
    let rafId;
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = numTarget * eased;
      const numStr = decimals > 0 ? cur.toFixed(decimals) : Math.round(cur).toString();
      setDisplay(`${prefix}${numStr}${suffix}`);
      if (p < 1) rafId = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, prefersReduced, numTarget, prefix, suffix, decimals, value]);

  return <span className="tabular-nums">{prefersReduced || !match ? value : display}</span>;
}

/**
 * ACT II & III — Continuous Cinematic About, Floating Metrics, Chairman's Film Still,
 * Visual Legacy Timeline, Leadership Portraits, and Distilled Craft Ribbon.
 *
 * Floats directly over the LIVE slowly orbiting 3D golden-hour Axiaa Avenue world
 * using translucent bronze-dusk atmospheric scrims — zero conventional corporate boxes.
 */
const CompanySection = ({
  companyInfo = DEFAULT_COMPANY_INFO,
  milestones = DEFAULT_MILESTONES,
  leadership = DEFAULT_LEADERSHIP,
  testimonials = [],
}) => {
  const prefersReduced = useReducedMotion();
  const pinnedRef = useRef(null);
  const legacyRef = useRef(null);
  const [actStep, setActStep] = useState(0); // 0 manifesto, 1 metrics A, 2 metrics B, 3 chairman
  const [legacyIdx, setLegacyIdx] = useState(0);
  const [craftTab, setCraftTab] = useState('process');

  const { scrollYProgress: pinnedProgress } = useScroll({
    target: pinnedRef,
    offset: ['start start', 'end end'],
  });
  useMotionValueEvent(pinnedProgress, 'change', (v) => {
    if (prefersReduced) return;
    const next = v < 0.30 ? 0 : v < 0.56 ? 1 : v < 0.80 ? 2 : 3;
    setActStep((prev) => (prev === next ? prev : next));
  });

  const { scrollYProgress: legacyProgress } = useScroll({
    target: legacyRef,
    offset: ['start start', 'end end'],
  });
  useMotionValueEvent(legacyProgress, 'change', (v) => {
    if (prefersReduced) return;
    const idx = Math.min(STORY_TIMELINE.length - 1, Math.floor(v * STORY_TIMELINE.length));
    setLegacyIdx((prev) => (prev === idx ? prev : idx));
  });

  const panoParallax = useTransform(
    legacyProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-3%', '3%']
  );

  const metricsA = milestones.slice(0, 3);
  const metricsB = milestones.slice(3, 6);
  const activeLegacy = STORY_TIMELINE[legacyIdx] || STORY_TIMELINE[0];
  const activeCraftItems = craftTab === 'process' ? DEVELOPMENT_PROCESS : STRENGTHS;

  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="relative z-20 scroll-mt-20 text-[#faf7f2] overflow-x-clip"
    >
      {/* Seamless atmospheric fade bridging the end of the 3D tour into Act II */}
      <div
        className="pointer-events-none h-24 sm:h-32 w-full"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,9,8,0) 0%, rgba(11,9,8,0.42) 100%)',
        }}
      />

      {/* ==================== PINNED CINEMATIC ABOUT STAGE (Over Live 3D World) ==================== */}
      {prefersReduced ? (
        <div className="px-6 sm:px-10 md:px-16 py-24 space-y-24 bg-[#0b0908]/68 backdrop-blur-[2px]">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <p className="text-[10px] tracking-[0.42em] uppercase text-[#e2ba70]">
              Shakti Corporation · Since {companyInfo.since}
            </p>
            <h2
              id="company-heading"
              className="font-display text-[clamp(3.2rem,8vw,7.4rem)] font-light leading-[0.9] text-[#fffaf2]"
            >
              {companyInfo.tagline}
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-light max-w-2xl mx-auto leading-relaxed">
              {companyInfo.overviewText}
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 border-t border-white/15 pt-14">
            {milestones.map((m) => (
              <div key={m.label} className="border-b border-white/12 pb-6">
                <p className="font-display text-4xl sm:text-5xl text-[#f5d48e] font-light">
                  {m.value}
                </p>
                <p className="text-[10px] tracking-[0.26em] uppercase text-white/90 mt-3">
                  {m.label}
                </p>
                <p className="text-xs text-white/55 mt-1">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div ref={pinnedRef} className="relative h-[340vh]">
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6 sm:px-10 md:px-16">
            {/* Translucent twilight atmosphere keeping the live 3D Axiaa Avenue alive behind typography */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 84% 78% at 50% 48%, rgba(11,9,8,0.62) 0%, rgba(11,9,8,0.78) 72%, rgba(11,9,8,0.92) 100%)',
              }}
            />

            {/* Beat 0 — Monumental Editorial Manifesto */}
            <motion.div
              animate={{
                opacity: actStep === 0 ? 1 : 0,
                y: actStep === 0 ? 0 : -34,
                scale: actStep === 0 ? 1 : 0.985,
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl w-full text-center pointer-events-none"
              style={{ textShadow: '0 8px 40px rgba(0,0,0,0.72)' }}
            >
              <p className="flex items-center justify-center gap-4 text-[10px] sm:text-[11px] tracking-[0.46em] uppercase text-[#f0ce86] mb-6">
                <span className="w-10 h-[1px] bg-[#e2ba70]/80" />
                Est. {companyInfo.since} · Surat, Gujarat
                <span className="w-10 h-[1px] bg-[#e2ba70]/80" />
              </p>
              <h2
                id="company-heading"
                className="font-display text-[clamp(3.3rem,8.8vw,8.2rem)] font-light text-[#fffaf2] leading-[0.88] tracking-[-0.02em]"
              >
                {companyInfo.tagline}
              </h2>
              <p className="font-display italic text-[clamp(1.25rem,2.4vw,2rem)] text-[#f5d48e] mt-5">
                {companyInfo.overviewHeading}
              </p>
              <p className="text-xs sm:text-sm text-white/80 font-light max-w-xl mx-auto mt-6 leading-relaxed">
                {companyInfo.overviewText}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-9 text-[10px] tracking-[0.3em] uppercase text-white/65">
                {companyInfo.sectors.map((s, i) => (
                  <span key={s} className="inline-flex items-center gap-4">
                    {i > 0 && <span className="w-1 h-1 rounded-full bg-[#e2ba70]/60" />}
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Beat 1 — Subtle Floating Statistics Overlay I (Delivered & Scale) */}
            <motion.div
              animate={{
                opacity: actStep === 1 ? 1 : 0,
                y: actStep === 1 ? 0 : actStep < 1 ? 38 : -38,
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 px-6 sm:px-10 md:px-16 pointer-events-none"
              style={{ textShadow: '0 6px 32px rgba(0,0,0,0.8)' }}
            >
              <div className="max-w-6xl mx-auto">
                <p className="text-center text-[10px] tracking-[0.42em] uppercase text-[#f0ce86] mb-12">
                  Proven Footprint · 2007 — Present
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-10 text-center">
                  {metricsA.map((m) => (
                    <div key={m.label} className="border-t border-[#e2ba70]/45 pt-7">
                      <p className="font-display text-[clamp(3.2rem,6vw,5.6rem)] font-light text-[#f5d48e] leading-none">
                        <AnimatedMetric value={m.value} active={actStep === 1} />
                      </p>
                      <p className="text-[11px] tracking-[0.28em] uppercase text-[#fffaf2] mt-4">
                        {m.label}
                      </p>
                      <p className="text-xs text-white/60 font-light mt-1.5">{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Beat 2 — Subtle Floating Statistics Overlay II (Growth & Plots) */}
            <motion.div
              animate={{
                opacity: actStep === 2 ? 1 : 0,
                y: actStep === 2 ? 0 : actStep < 2 ? 38 : -38,
              }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 px-6 sm:px-10 md:px-16 pointer-events-none"
              style={{ textShadow: '0 6px 32px rgba(0,0,0,0.8)' }}
            >
              <div className="max-w-6xl mx-auto">
                <p className="text-center text-[10px] tracking-[0.42em] uppercase text-[#f0ce86] mb-12">
                  Active Horizon · Across Gujarat
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-10 text-center">
                  {metricsB.map((m) => (
                    <div key={m.label} className="border-t border-[#e2ba70]/45 pt-7">
                      <p className="font-display text-[clamp(3.2rem,6vw,5.6rem)] font-light text-[#f5d48e] leading-none">
                        <AnimatedMetric value={m.value} active={actStep === 2} />
                      </p>
                      <p className="text-[11px] tracking-[0.28em] uppercase text-[#fffaf2] mt-4">
                        {m.label}
                      </p>
                      <p className="text-xs text-white/60 font-light mt-1.5">{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Beat 3 — Chairman's Film Still over Live Dusk Scene */}
            <motion.div
              animate={{
                opacity: actStep === 3 ? 1 : 0,
                y: actStep === 3 ? 0 : 34,
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 px-6 sm:px-10 md:px-16 pointer-events-none"
              style={{ textShadow: '0 4px 28px rgba(0,0,0,0.8)' }}
            >
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div className="lg:col-span-5 hidden sm:block">
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#e2ba70]/30 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                    <img
                      src={companyInfo.assets.sketch}
                      alt="Shakti Corporation architectural illustration"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/60 via-transparent to-transparent" />
                  </div>
                </div>
                <blockquote className="lg:col-span-7 border-l border-[#e2ba70]/75 pl-7 sm:pl-10">
                  <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-5">
                    Chairman&apos;s Note
                  </p>
                  <div className="space-y-4 font-display italic text-[clamp(1.35rem,2.4vw,2.05rem)] text-[#fffaf2] font-light leading-[1.42]">
                    {companyInfo.chairmanMessage.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <footer className="mt-7 pt-4 border-t border-white/15 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <span className="font-display text-2xl text-[#f5d48e]">
                      {companyInfo.chairmanSignoff}
                    </span>
                    <span className="text-[10px] tracking-[0.26em] uppercase text-white/60">
                      {companyInfo.chairmanTitle}
                    </span>
                  </footer>
                </blockquote>
              </div>
            </motion.div>

            {/* Whisper-quiet bottom stage indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 pointer-events-none">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`block h-[1.5px] transition-all duration-500 ${
                    actStep === i ? 'w-10 bg-[#e2ba70]' : 'w-3 bg-white/28'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== ACT III: VISUAL LEGACY & STORY HORIZON ==================== */}
      <div
        id="story-legacy"
        ref={legacyRef}
        className={prefersReduced ? 'relative bg-[#0b0908]/92 py-24 px-6 sm:px-10 md:px-16' : 'relative h-[280vh]'}
      >
        {prefersReduced ? (
          <div className="max-w-6xl mx-auto space-y-12">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70]">
              Our Legacy · From 2007 to Tomorrow
            </p>
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {STORY_TIMELINE.map((item) => (
                <div key={item.step} className="py-6 flex flex-col sm:flex-row gap-4 sm:items-baseline">
                  <span className="font-display text-3xl text-[#e2ba70] w-16 shrink-0">{item.step}</span>
                  <div>
                    <h3 className="font-display text-2xl text-[#fffaf2]">{item.title}</h3>
                    <p className="text-sm text-white/70 font-light mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-16 py-24 sm:py-28 bg-[#090807]">
            {/* Full-bleed atmospheric architectural panorama drifting softly on scroll */}
            <motion.img
              src={companyInfo.assets.visionPanorama}
              alt="Shakti Corporation architectural horizon"
              loading="lazy"
              style={{ x: panoParallax, scale: 1.09 }}
              className="absolute inset-0 w-full h-full object-cover opacity-42 pointer-events-none"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9,8,7,0.88) 0%, rgba(9,8,7,0.52) 45%, rgba(9,8,7,0.92) 100%)',
              }}
            />

            {/* Top chapter line */}
            <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between">
              <p className="flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[#f0ce86]">
                <span className="w-8 h-[1px] bg-[#e2ba70]" />
                The Story Behind The Vision
              </p>
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/55 tabular-nums">
                {activeLegacy.step} / 05
              </span>
            </div>

            {/* Center monumental watermark + active story frame */}
            <div className="relative z-10 max-w-6xl w-full mx-auto my-auto">
              <span
                aria-hidden="true"
                className="font-display text-[clamp(7rem,22vw,19rem)] font-light leading-none text-[#e2ba70]/[0.08] absolute -top-16 sm:-top-28 -left-3 sm:-left-6 select-none pointer-events-none"
              >
                {activeLegacy.step}
              </span>
              <motion.div
                key={activeLegacy.step}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-3xl"
              >
                <p className="text-[11px] tracking-[0.34em] uppercase text-[#e2ba70] mb-4">
                  Chapter {activeLegacy.step}
                </p>
                <h3 className="font-display text-[clamp(2.8rem,6.6vw,5.6rem)] font-light text-[#fffaf2] leading-[0.94] mb-5">
                  {activeLegacy.title}
                </h3>
                <p className="text-base sm:text-xl text-white/80 font-light leading-relaxed max-w-xl">
                  {activeLegacy.description}
                </p>
              </motion.div>
            </div>

            {/* Bottom minimal clickable chapter timeline rail */}
            <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-5 gap-3 sm:gap-6 border-t border-white/15 pt-5">
              {STORY_TIMELINE.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setLegacyIdx(idx)}
                  className={`text-left transition-opacity cursor-pointer ${
                    idx === legacyIdx ? 'opacity-100' : 'opacity-38 hover:opacity-75'
                  }`}
                >
                  <span
                    className={`block h-[1.5px] w-full mb-3 transition-colors duration-500 ${
                      idx === legacyIdx ? 'bg-[#e2ba70]' : 'bg-white/25'
                    }`}
                  />
                  <span className="text-[10px] tracking-[0.24em] text-[#f5d48e] tabular-nums block">
                    {item.step}
                  </span>
                  <span className="hidden md:block text-[11px] text-white/85 font-light mt-1 truncate">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================== LEADERSHIP & DISTILLED CRAFT RIBBON ==================== */}
      <div className="relative bg-[#0b0908]/88 backdrop-blur-[2px] border-t border-white/10 py-24 sm:py-32 px-6 sm:px-10 md:px-16">
        <div className="max-w-7xl mx-auto space-y-24 sm:space-y-28">
          {/* Leadership Film Portraits — unframed, clean, monumental */}
          <div>
            <p className="flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-4">
              <span className="w-8 h-[1px] bg-[#e2ba70]" />
              Leadership
            </p>
            <h3 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] mb-12">
              The People Behind the Journey
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl">
              {leadership.map((leader) => (
                <article key={leader.name} className="group">
                  <div className="relative aspect-[4/4.6] overflow-hidden bg-[#171310] mb-5">
                    <img
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <p className="text-[10px] tracking-[0.34em] uppercase text-[#f0ce86] mb-1.5">
                        {leader.role}
                      </p>
                      <h4 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] leading-tight">
                        {leader.name}
                      </h4>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Distilled Interactive Process / Strengths Ribbon (zero corporate checklist clutter) */}
          <div className="border-t border-white/10 pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
                  Our Craft
                </p>
                <h3 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2]">
                  {craftTab === 'process' ? 'A Seamless Journey' : 'Built on Experience'}
                </h3>
              </div>

              <div className="flex items-center gap-7 text-[10px] tracking-[0.26em] uppercase">
                {[
                  { id: 'process', label: 'Process (06)' },
                  { id: 'strengths', label: 'Strengths (06)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCraftTab(tab.id)}
                    className={`relative pb-1.5 transition-colors cursor-pointer ${
                      craftTab === tab.id ? 'text-[#f5d48e]' : 'text-white/45 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                        craftTab === tab.id ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8 border-t border-white/10 pt-8">
              {activeCraftItems.map((item) => (
                <div key={item.step} className="flex items-baseline gap-5 pb-6 border-b border-white/8">
                  <span className="font-display text-2xl text-[#e2ba70]/85 tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-display text-2xl font-light text-[#fffaf2] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/60 font-light mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Client Voices (rendered only when Django API provides testimonials) */}
          {testimonials.length > 0 && (
            <div className="border-t border-white/10 pt-16">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-8">
                Client Voices
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {testimonials.map((t) => (
                  <blockquote key={t.id} className="border-l border-[#e2ba70]/50 pl-6">
                    <p className="font-display italic text-xl text-white/85 font-light leading-relaxed">
                      &ldquo;{t.review}&rdquo;
                    </p>
                    <footer className="mt-5 text-[10px] tracking-[0.22em] uppercase text-[#f5d48e]">
                      {t.customer_name}
                      {t.designation ? ` · ${t.designation}` : ''}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CompanySection;
