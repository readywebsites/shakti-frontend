import React from 'react';
import {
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
  Award,
  Building,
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
 * Complete Company / About section derived verbatim from Shakti Corporation PDF
 * pages 01, 03, 04, 05, 06, 07, and 08 — dynamically hydrated from Django API
 * when VITE_API_BASE_URL is configured.
 */
const CompanySection = ({
  companyInfo = DEFAULT_COMPANY_INFO,
  milestones = DEFAULT_MILESTONES,
  leadership = DEFAULT_LEADERSHIP,
  testimonials = [],
}) => {
  const COMPANY_INFO = companyInfo;
  const MILESTONES = milestones;
  const LEADERSHIP = leadership;
  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="relative z-20 scroll-mt-20 bg-[#100d0b] border-t border-white/10 text-[#faf7f2] py-20 sm:py-28 px-5 sm:px-10 md:px-14"
    >
      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-28">
        {/* 1. WHO WE ARE + CHAIRMAN'S MESSAGE (PDF P01, P03) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              01 — Who We Are · Since {COMPANY_INFO.since}
            </p>
            <h2
              id="company-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.98]"
            >
              {COMPANY_INFO.tagline}
            </h2>
            <p className="font-display italic text-xl sm:text-2xl text-[#f2d397] mt-2 mb-6">
              {COMPANY_INFO.overviewHeading}
            </p>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-2xl mb-6">
              {COMPANY_INFO.overviewText}
            </p>

            {/* Sectors */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {COMPANY_INFO.sectors.map((sector) => (
                <span
                  key={sector}
                  className="px-4 py-1.5 rounded-full border border-[#e2ba70]/40 bg-[#e2ba70]/8 text-[10px] tracking-[0.24em] uppercase text-[#f2d8a7]"
                >
                  {sector}
                </span>
              ))}
            </div>

            {/* Chairman's Message */}
            <blockquote className="border-l-2 border-[#e2ba70] pl-6 py-1 bg-[#16120f]/70 pr-6 py-5 rounded-r-sm">
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#e2ba70] mb-3">
                Chairman&apos;s Message
              </p>
              <div className="space-y-3 text-sm sm:text-[15px] text-white/85 font-light italic leading-relaxed">
                {COMPANY_INFO.chairmanMessage.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <footer className="mt-4 pt-3 border-t border-white/10">
                <p className="font-display text-xl text-[#f5d48e] leading-none">
                  {COMPANY_INFO.chairmanSignoff}
                </p>
                <p className="text-[10px] tracking-[0.24em] uppercase text-white/55 mt-1">
                  {COMPANY_INFO.chairmanTitle}
                </p>
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm overflow-hidden border border-white/12 bg-[#16120f] aspect-[4/3]">
              <img
                src={COMPANY_INFO.assets.sketch}
                alt="Shakti Corporation architectural illustration"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mt-3 text-right">
              Source: PDF Pages 01 &amp; 03
            </p>
          </div>
        </div>

        {/* 2. THE STORY BEHIND THE VISION (PDF P04) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
                02 — The Story Behind the Vision
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                From Land to Lasting Value
              </h3>
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
              Source: PDF Page 04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STORY_TIMELINE.map((item) => (
              <article
                key={item.step}
                className="bg-[#15110e] border border-white/10 hover:border-[#e2ba70]/45 transition-colors rounded-sm p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-3xl text-[#e2ba70] leading-none block mb-3">
                    {item.step}
                  </span>
                  <h4 className="font-display text-2xl font-normal text-[#fffaf2] leading-tight mb-2.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="h-[1px] w-10 bg-[#e2ba70]/45 mt-6" />
              </article>
            ))}
          </div>
        </div>

        {/* 3. OUR MILESTONES (PDF P05) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
                03 — Our Milestones
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                Building Trust · Delivering Excellence
              </h3>
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
              Source: PDF Page 05
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {MILESTONES.map((m) => (
              <div
                key={m.label}
                className="bg-gradient-to-br from-[#171310] to-[#110e0c] border border-[#e2ba70]/20 rounded-sm p-6 sm:p-8"
              >
                <p className="font-display text-3xl sm:text-5xl text-[#f5d48e] leading-none tabular-nums">
                  {m.value}
                </p>
                <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#fffaf2] mt-3">
                  {m.label}
                </p>
                <p className="text-xs text-white/55 font-light mt-1.5">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. OUR LEADERSHIP (PDF P06) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
                04 — Our Leadership
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
                The People Behind the Journey
              </h3>
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
              Source: PDF Page 06
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.name}
                className="group bg-[#15110e] border border-white/10 rounded-sm overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 aspect-[4/5] sm:aspect-auto shrink-0 overflow-hidden bg-[#1e1915]">
                  <img
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#e2ba70] mb-2">
                    {leader.role}
                  </p>
                  <h4 className="font-display text-2xl sm:text-3xl font-light text-[#fffaf2] leading-tight">
                    {leader.name}
                  </h4>
                  <p className="text-xs text-white/50 tracking-[0.14em] uppercase mt-3">
                    Shakti Corporation
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 5. DEVELOPMENT PROCESS & CORE STRENGTHS (PDF P07, P08) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
              05 — Development Process
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-2">
              A Seamless Journey
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light mb-8">
              From opportunity to a valuable development (PDF page 07).
            </p>
            <div className="space-y-3">
              {DEVELOPMENT_PROCESS.map((stage, i) => {
                const Icon = PROCESS_ICONS[i] || Compass;
                return (
                  <div
                    key={stage.step}
                    className="flex items-start gap-4 p-4 rounded-sm bg-[#15110e] border border-white/8"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#e2ba70]/12 border border-[#e2ba70]/35 flex items-center justify-center shrink-0 text-[#f2d397]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.26em] uppercase text-[#e2ba70]">
                        Stage {stage.step}
                      </p>
                      <h4 className="font-display text-xl text-[#fffaf2] leading-snug">
                        {stage.title}
                      </h4>
                      <p className="text-xs text-white/65 font-light mt-0.5">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
              06 — Our Strengths
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-2">
              Built on Experience
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light mb-8">
              Six core pillars guiding Shakti Corporation&apos;s growth (PDF page 08).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {STRENGTHS.map((st, i) => {
                const Icon = STRENGTH_ICONS[i] || ShieldCheck;
                return (
                  <div
                    key={st.step}
                    className="p-5 rounded-sm bg-[#15110e] border border-white/8 hover:border-[#e2ba70]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-4 h-4 text-[#e2ba70]" />
                      <span className="text-[10px] tracking-[0.24em] text-white/40 tabular-nums">
                        {st.step}
                      </span>
                    </div>
                    <h4 className="font-display text-xl text-[#fffaf2] leading-snug mb-1.5">
                      {st.title}
                    </h4>
                    <p className="text-xs text-white/65 font-light leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 7. LIVE TESTIMONIALS (Rendered only when Django API returns active records) */}
        {testimonials.length > 0 && (
          <div>
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
              07 — Client Voices
            </p>
            <h3 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight mb-10">
              Trusted Across Gujarat
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="bg-[#15110e] border border-[#e2ba70]/20 rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs tracking-[0.18em] text-[#e2ba70] mb-3" aria-label={`Rated ${t.rating} out of 5 stars`}>
                      {'★'.repeat(Math.max(1, Math.min(5, Number(t.rating) || 5)))}
                    </p>
                    <p className="text-sm text-white/85 font-light italic leading-relaxed">
                      &ldquo;{t.review}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-5 pt-3 border-t border-white/10">
                    <p className="font-display text-xl text-[#f5d48e] leading-none">
                      {t.customer_name}
                    </p>
                    {t.designation && (
                      <p className="text-[10px] tracking-[0.2em] uppercase text-white/55 mt-1">
                        {t.designation}
                      </p>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CompanySection;
