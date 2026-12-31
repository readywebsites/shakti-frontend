import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Award,
  Building,
  Compass,
  FileCheck2,
  Hammer,
  Layers,
  Lightbulb,
  MapPinned,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  COMPANY_INFO as DEFAULT_COMPANY_INFO,
  DEVELOPMENT_PROCESS,
  LEADERSHIP as DEFAULT_LEADERSHIP,
  MILESTONES as DEFAULT_MILESTONES,
  STORY_TIMELINE,
  STRENGTHS,
} from '../../data/shaktiProfile';

const PROCESS_ICONS = [MapPinned, Layers, FileCheck2, Building, Hammer, Award];
const STRENGTH_ICONS = [Building, TrendingUp, Lightbulb, Users, Layers, RefreshCw];

/**
 * Parses milestone strings like "15+", "1.52 M+", "1500+" into numeric + affix parts
 * and animates smoothly on scroll reveal while keeping exact final values for reduced-motion.
 */
function AnimatedStat({ value }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const match = String(value || '').match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const numTarget = match ? parseFloat(match[2]) : NaN;
  const suffix = match ? match[3] : '';
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced || Number.isNaN(numTarget)) {
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [prefersReduced, numTarget, value]);

  useEffect(() => {
    if (!started || prefersReduced || Number.isNaN(numTarget)) return undefined;
    let rafId;
    const duration = 1350;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numTarget * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, prefersReduced, numTarget, prefix, suffix, decimals, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReduced || !match ? value : display}
    </span>
  );
}

/**
 * Editorial luxury About / Company section derived verbatim from Shakti Corporation PDF
 * pages 01, 03, 04, 05, 06, 07, and 08 — dynamically hydrated from Django API when configured.
 */
const CompanySection = ({
  companyInfo = DEFAULT_COMPANY_INFO,
  milestones = DEFAULT_MILESTONES,
  leadership = DEFAULT_LEADERSHIP,
  testimonials = [],
}) => {
  const prefersReduced = useReducedMotion();
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  });
  const primaryY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [28, -28]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [54, -44]);

  const reveal = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  const COMPANY_INFO = companyInfo;
  const MILESTONES = milestones;
  const LEADERSHIP = leadership;

  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="relative z-20 scroll-mt-20 bg-[#0e0b09] border-t border-white/10 text-[#faf7f2] py-24 sm:py-36 px-6 sm:px-10 md:px-16 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-28 sm:space-y-36">
        {/* 1. EDITORIAL MANIFESTO + LAYERED ARCHITECTURAL IMAGERY */}
        <div>
          {/* Keep opening manifesto visible immediately so quick anchor jumps never flash blank */}
          <div className="mb-14 sm:mb-20">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-5">
              <span className="inline-block w-10 h-[1px] bg-[#e2ba70]" />
              About Shakti Corporation · Est. {COMPANY_INFO.since}
            </p>
            <h2
              id="company-heading"
              className="font-display text-[clamp(3.1rem,7.2vw,6.5rem)] font-light text-[#fffaf2] leading-[0.9] tracking-[-0.015em] max-w-5xl"
            >
              {COMPANY_INFO.tagline}
              <span className="block italic text-[#f2d397] text-[0.48em] tracking-[0.01em] mt-4">
                {COMPANY_INFO.overviewHeading}
              </span>
            </h2>
          </div>

          <div
            ref={visualRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            {/* Left column: overview + sectors + Chairman's quote */}
            <div className="lg:col-span-6 space-y-10">
              <p className="text-base sm:text-lg text-white/80 font-light leading-[1.75] max-w-xl">
                {COMPANY_INFO.overviewText}
              </p>

              {/* Refined minimal sector rail */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 pb-6 border-b border-white/10">
                {COMPANY_INFO.sectors.map((sector, idx) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-3 text-[11px] tracking-[0.26em] uppercase text-[#f2d8a7]"
                  >
                    {idx > 0 && <span className="w-1 h-1 rounded-full bg-[#e2ba70]/50" />}
                    {sector}
                  </span>
                ))}
              </div>

              {/* Chairman's Message — open editorial blockquote */}
              <blockquote className="border-l border-[#e2ba70]/75 pl-7 sm:pl-9 py-1">
                <p className="text-[10px] tracking-[0.34em] uppercase text-[#e2ba70] mb-4">
                  Chairman&apos;s Message
                </p>
                <div className="space-y-4 font-display italic text-xl sm:text-2xl text-[#f7f2e9] font-light leading-[1.45]">
                  {COMPANY_INFO.chairmanMessage.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
                <footer className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                  <span className="font-display text-xl text-[#f5d48e] leading-none">
                    {COMPANY_INFO.chairmanSignoff}
                  </span>
                  <span className="text-[10px] tracking-[0.24em] uppercase text-white/50">
                    {COMPANY_INFO.chairmanTitle}
                  </span>
                </footer>
              </blockquote>
            </div>

            {/* Right column: layered parallax architectural imagery */}
            <div className="lg:col-span-6 relative pb-12 sm:pb-20">
              <motion.div
                style={{ y: primaryY }}
                className="relative overflow-hidden border border-white/12 bg-[#16120f] aspect-[4/3] w-full sm:w-[92%] ml-auto"
              >
                <img
                  src={COMPANY_INFO.assets.sketch}
                  alt="Shakti Corporation architectural illustration"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b09]/55 via-transparent to-transparent" />
              </motion.div>

              <motion.div
                style={{ y: secondaryY }}
                className="relative sm:absolute sm:bottom-0 sm:left-0 mt-5 sm:mt-0 w-full sm:w-[58%] overflow-hidden border border-[#e2ba70]/35 bg-[#120f0d] aspect-[16/10] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
              >
                <img
                  src="/textures/axiaa/fallback_hero.jpg"
                  alt="Axiaa Avenue golden-hour architectural perspective"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/75 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-4 text-[9px] tracking-[0.28em] uppercase text-[#f2d8a7]">
                  Flagship · Axiaa Avenue
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 2. ANIMATED MILESTONES — Open Hairline Architectural Grid */}
        <motion.div {...reveal}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-5 border-b border-white/10">
            <div>
              <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
                01 — By The Numbers
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                Building Trust · Delivering Excellence
              </h3>
            </div>
            <span className="text-[10px] tracking-[0.22em] uppercase text-white/40">
              Verified Portfolio Metrics
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {MILESTONES.map((m) => (
              <div
                key={m.label}
                className="group border-b border-white/10 pb-8 hover:border-[#e2ba70]/55 transition-colors"
              >
                <p className="font-display text-[clamp(2.6rem,4.6vw,4.35rem)] font-light text-[#f5d48e] leading-none">
                  <AnimatedStat value={m.value} />
                </p>
                <p className="text-xs tracking-[0.22em] uppercase text-[#fffaf2] mt-4">
                  {m.label}
                </p>
                <p className="text-xs text-white/50 font-light mt-1.5">{m.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3. STORY TIMELINE — Horizontal Editorial Progression */}
        <motion.div {...reveal}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
                02 — The Story Behind the Vision
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                From Land to Lasting Value
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/12">
            {STORY_TIMELINE.map((item) => (
              <article
                key={item.step}
                className="group pt-7 pb-6 lg:pr-6 border-b border-white/10 lg:border-b-0 relative"
              >
                <span className="hidden lg:block absolute top-0 left-0 w-0 h-[1px] bg-[#e2ba70] group-hover:w-full transition-all duration-500" />
                <span className="font-display text-3xl text-[#e2ba70] leading-none block mb-4 tabular-nums">
                  {item.step}
                </span>
                <h4 className="font-display text-2xl font-normal text-[#fffaf2] leading-tight mb-3">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/65 font-light leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </motion.div>

        {/* 4. LEADERSHIP — Monumental Editorial Portraits */}
        <motion.div {...reveal}>
          <div className="mb-12 pb-5 border-b border-white/10">
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              03 — Our Leadership
            </p>
            <h3 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
              The People Behind the Journey
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 max-w-5xl">
            {LEADERSHIP.map((leader) => (
              <article key={leader.name} className="group">
                <div className="overflow-hidden bg-[#1a1511] aspect-[4/4.6] border border-white/10 mb-5 relative">
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b09]/70 via-transparent to-transparent" />
                </div>
                <p className="text-[10px] tracking-[0.32em] uppercase text-[#e2ba70] mb-1.5">
                  {leader.role} · Shakti Corporation
                </p>
                <h4 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] leading-tight">
                  {leader.name}
                </h4>
              </article>
            ))}
          </div>
        </motion.div>

        {/* 5. DEVELOPMENT PROCESS & CORE STRENGTHS — Clean Hairline Columns */}
        <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          <div>
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              04 — Development Process
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-2">
              A Seamless Journey
            </h3>
            <p className="text-xs sm:text-sm text-white/55 font-light mb-8">
              From opportunity to a valuable development.
            </p>
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {DEVELOPMENT_PROCESS.map((stage, i) => {
                const Icon = PROCESS_ICONS[i] || Compass;
                return (
                  <div key={stage.step} className="flex items-start gap-5 py-5 group">
                    <Icon className="w-4 h-4 text-[#e2ba70] mt-1.5 shrink-0 opacity-85 group-hover:opacity-100 transition-opacity" />
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <div>
                        <h4 className="font-display text-2xl text-[#fffaf2] leading-snug">
                          {stage.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-white/60 font-light mt-0.5">
                          {stage.description}
                        </p>
                      </div>
                      <span className="text-[10px] tracking-[0.26em] text-[#e2ba70]/75 tabular-nums shrink-0">
                        {stage.step}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              05 — Our Strengths
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-2">
              Built on Experience
            </h3>
            <p className="text-xs sm:text-sm text-white/55 font-light mb-8">
              Six core pillars guiding Shakti Corporation&apos;s growth.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-white/10 pt-8">
              {STRENGTHS.map((st, i) => {
                const Icon = STRENGTH_ICONS[i] || ShieldCheck;
                return (
                  <div key={st.step} className="border-b border-white/8 pb-6">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-4 h-4 text-[#e2ba70]" />
                      <span className="text-[10px] tracking-[0.24em] text-white/35 tabular-nums">
                        {st.step}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl text-[#fffaf2] leading-snug mb-1.5">
                      {st.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* 6. LIVE TESTIMONIALS (Rendered only when Django API returns active records) */}
        {testimonials.length > 0 && (
          <motion.div {...reveal}>
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              06 — Client Voices
            </p>
            <h3 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] leading-tight mb-12 pb-5 border-b border-white/10">
              Trusted Across Gujarat
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="border-l border-[#e2ba70]/45 pl-6 flex flex-col justify-between"
                >
                  <div>
                    <p
                      className="text-xs tracking-[0.2em] text-[#e2ba70] mb-4"
                      aria-label={`Rated ${t.rating} out of 5 stars`}
                    >
                      {'★'.repeat(Math.max(1, Math.min(5, Number(t.rating) || 5)))}
                    </p>
                    <p className="font-display italic text-xl text-white/85 font-light leading-relaxed">
                      &ldquo;{t.review}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 pt-3 border-t border-white/10">
                    <p className="font-display text-xl text-[#f5d48e] leading-none">
                      {t.customer_name}
                    </p>
                    {t.designation && (
                      <p className="text-[10px] tracking-[0.22em] uppercase text-white/50 mt-1">
                        {t.designation}
                      </p>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CompanySection;
