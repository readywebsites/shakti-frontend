import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import AnimatedStat from '../components/AnimatedStat';
import SiteFooter from '../components/SiteFooter';
import {
  DEVELOPMENT_PROCESS,
  FUTURE_VISION,
  STORY_TIMELINE,
  STRENGTHS,
} from '../data/shaktiProfile';

/**
 * ABOUT PAGE (/about)
 * Independent editorial corporate story — distinct magazine layout, zero 3D canvas overhead.
 */
const AboutPage = ({ companyInfo, milestones, leadership, testimonials = [], onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();
  const [craftTab, setCraftTab] = useState('process');

  const reveal = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  const craftItems = craftTab === 'process' ? DEVELOPMENT_PROCESS : STRENGTHS;

  return (
    <main className="min-h-screen bg-[#0c0a08] text-[#faf7f2]">
      {/* ==================== MAGAZINE SPLIT HERO ==================== */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10 md:px-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#e2ba70]">
              <span className="w-10 h-[1px] bg-[#e2ba70]" />
              Corporate Profile · Since {companyInfo.since}
            </p>
            <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.4rem)] font-light text-[#fffaf2] leading-[0.89] tracking-[-0.02em]">
              {companyInfo.tagline}.
              <span className="block italic text-[#f5d48e] text-[0.5em] mt-4">
                {companyInfo.overviewHeading}
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-white/75 font-light leading-[1.75] max-w-xl pt-2">
              {companyInfo.overviewText}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-[10px] tracking-[0.28em] uppercase text-[#f2d8a7]/90">
              {companyInfo.sectors.map((sector, i) => (
                <span key={sector} className="inline-flex items-center gap-4">
                  {i > 0 && <span className="w-1 h-1 rounded-full bg-[#e2ba70]/60" />}
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative pb-10 sm:pb-14">
            <div className="aspect-[4/3.2] overflow-hidden bg-[#171310] border border-white/10">
              <img
                src={companyInfo.assets.sketch}
                alt="Shakti Corporation architectural concept sketch"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 -left-4 sm:-left-10 w-[56%] aspect-[16/10] overflow-hidden border border-[#e2ba70]/35 bg-[#120f0d] shadow-[0_28px_70px_rgba(0,0,0,0.7)] hidden sm:block">
              <img
                src={companyInfo.contact.officeImage}
                alt="Shakti Corporation corporate headquarters at sunset"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STATISTICS BAND ==================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 md:px-16 bg-[#090807] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
                Achievements &amp; Scale
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2]">
                Building Trust · Delivering Excellence
              </h2>
            </div>
            <span className="text-[10px] tracking-[0.24em] uppercase text-white/40">
              Verified Metrics
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {milestones.map((m) => (
              <div key={m.label} className="border-t border-[#e2ba70]/35 pt-6">
                <p className="font-display text-[clamp(2.5rem,4.8vw,4.4rem)] font-light text-[#f5d48e] leading-none">
                  <AnimatedStat value={m.value} />
                </p>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#fffaf2] mt-4">
                  {m.label}
                </p>
                <p className="text-xs text-white/50 font-light mt-1.5">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CHAIRMAN'S LETTER ==================== */}
      <motion.section {...reveal} className="py-24 sm:py-32 px-6 sm:px-10 md:px-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70]">
              Chairman&apos;s Message
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] leading-tight">
              A Belief Rooted in Land &amp; Longevity
            </h2>
            <div className="pt-4 border-t border-white/12 mt-6">
              <p className="font-display text-2xl text-[#f5d48e]">{companyInfo.chairmanSignoff}</p>
              <p className="text-[10px] tracking-[0.24em] uppercase text-white/50 mt-1">
                {companyInfo.chairmanTitle}
              </p>
            </div>
          </div>

          <blockquote className="lg:col-span-8 space-y-6 font-display italic text-[clamp(1.45rem,2.5vw,2.2rem)] font-light text-[#f6f0e5] leading-[1.48] border-l border-[#e2ba70]/60 pl-7 sm:pl-12">
            {companyInfo.chairmanMessage.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </blockquote>
        </div>
      </motion.section>

      {/* ==================== VISION & MISSION PANORAMA ==================== */}
      <section className="relative py-28 sm:py-36 px-6 sm:px-10 md:px-16 overflow-hidden border-b border-white/10">
        <img
          src={companyInfo.assets.visionPanorama}
          alt="Shakti Corporation future vision skyline"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-28"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,10,8,0.88) 0%, rgba(12,10,8,0.58) 50%, rgba(12,10,8,0.92) 100%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
              Vision &amp; Direction
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-light text-[#fffaf2] leading-[0.95]">
              The Road Ahead
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-white/15 pt-10">
            {FUTURE_VISION.map((item, idx) => (
              <div key={item.title}>
                <span className="text-[10px] tracking-[0.28em] text-[#e2ba70] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-light text-[#fffaf2] mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== VERTICAL LEGACY CHRONOLOGY ==================== */}
      <motion.section {...reveal} className="py-24 sm:py-32 px-6 sm:px-10 md:px-16 bg-[#0b0908] border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
            Our Legacy
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] mb-14">
            From 2007 to Today
          </h2>

          <div className="divide-y divide-white/12 border-t border-b border-white/12">
            {STORY_TIMELINE.map((item) => (
              <div
                key={item.step}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <span className="sm:col-span-2 font-display text-4xl text-[#e2ba70] tabular-nums">
                  {item.step}
                </span>
                <h3 className="sm:col-span-4 font-display text-2xl sm:text-3xl font-light text-[#fffaf2]">
                  {item.title}
                </h3>
                <p className="sm:col-span-6 text-sm text-white/68 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ==================== LEADERSHIP PORTRAITS ==================== */}
      <motion.section {...reveal} className="py-24 sm:py-32 px-6 sm:px-10 md:px-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
            Leadership
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] mb-14">
            The People Behind the Journey
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {leadership.map((leader) => (
              <article key={leader.name} className="group">
                <div className="relative aspect-[4/4.6] overflow-hidden bg-[#16120f] mb-5">
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08]/80 via-transparent to-transparent" />
                </div>
                <p className="text-[10px] tracking-[0.34em] uppercase text-[#e2ba70] mb-1.5">
                  {leader.role} · Shakti Corporation
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2]">
                  {leader.name}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ==================== PROCESS & STRENGTHS ==================== */}
      <section className="py-24 sm:py-32 px-6 sm:px-10 md:px-16 bg-[#0b0908] border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
                Methodology
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2]">
                {craftTab === 'process' ? 'Development Process' : 'Core Strengths'}
              </h2>
            </div>

            <div className="flex items-center gap-7 text-[10px] tracking-[0.26em] uppercase">
              {[
                { id: 'process', label: 'Process (06)' },
                { id: 'strengths', label: 'Strengths (06)' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCraftTab(t.id)}
                  className={`relative pb-1.5 cursor-pointer transition-colors ${
                    craftTab === t.id ? 'text-[#f5d48e]' : 'text-white/45 hover:text-white'
                  }`}
                >
                  {t.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                      craftTab === t.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8 border-t border-white/12 pt-10">
            {craftItems.map((item) => (
              <div key={item.step} className="flex items-baseline gap-5 pb-6 border-b border-white/8">
                <span className="font-display text-2xl text-[#e2ba70] tabular-nums shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-light text-[#fffaf2]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/62 font-light mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== LIVE TESTIMONIALS (API) ==================== */}
      {testimonials.length > 0 && (
        <section className="py-24 px-6 sm:px-10 md:px-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-4">
              Client Voices
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] mb-12">
              Trusted Across Gujarat
            </h2>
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
        </section>
      )}

      {/* ==================== NEXT CHAPTER CTA ==================== */}
      <section className="py-24 px-6 sm:px-10 md:px-16 bg-[#0c0a08]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
              Continue Exploring
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2]">
              Explore Our Developments
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-[10px] tracking-[0.24em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
    </main>
  );
};

export default AboutPage;
