import React, { useState } from 'react';
import { Building2, CalendarClock, LayoutGrid, MapPin, Ruler } from 'lucide-react';
import { AXIAA_OFFICIAL } from '../../data/shaktiProfile';

/**
 * Official PDF Profile & Original Architectural Renders for Axiaa Avenue (PDF Page 34).
 * Uses ONLY the original high-resolution renders extracted directly from the PDF.
 */
const AxiaaOfficialProfile = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = AXIAA_OFFICIAL.renders[activeIdx];

  const specs = [
    { icon: Building2, label: 'Category', value: AXIAA_OFFICIAL.type },
    { icon: CalendarClock, label: 'Status', value: AXIAA_OFFICIAL.status },
    { icon: Ruler, label: 'Total Area', value: AXIAA_OFFICIAL.area },
    { icon: LayoutGrid, label: 'Configuration', value: AXIAA_OFFICIAL.units },
    { icon: MapPin, label: 'Location', value: AXIAA_OFFICIAL.location },
  ];

  return (
    <section
      id="axiaa-profile"
      aria-labelledby="axiaa-profile-heading"
      className="relative z-20 scroll-mt-20 bg-[#0b0908] border-t border-[#e2ba70]/20 text-[#faf7f2] py-20 sm:py-28 px-5 sm:px-10 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-3">
              {AXIAA_OFFICIAL.projectNumber} — Official Brochure Profile
            </p>
            <h2
              id="axiaa-profile-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.98]"
            >
              Axiaa Avenue
            </h2>
            <p className="font-display italic text-xl sm:text-2xl text-[#f2d397] mt-2">
              {AXIAA_OFFICIAL.tagline}.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto bg-white/5 border border-white/10 p-1 rounded-full">
            {AXIAA_OFFICIAL.renders.map((r, i) => (
              <button
                key={r.label}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`px-4 py-2 rounded-full text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                  activeIdx === i
                    ? 'bg-[#e2ba70] text-[#0b0a09] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary Original PDF Render Showcase */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-sm border border-white/12 bg-[#14110f] aspect-[2/1]">
              <img
                src={current.src}
                alt={`Axiaa Avenue — ${current.label}`}
                loading="lazy"
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-3 text-xs text-white/55">
              <span>{current.caption}</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#e2ba70]/80">
                Source: PDF Page {AXIAA_OFFICIAL.pdfPage}
              </span>
            </div>

            {/* Thumbnail Strip of Both Original PDF Views */}
            <div className="grid grid-cols-2 gap-4 mt-5">
              {AXIAA_OFFICIAL.renders.map((r, i) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`group text-left rounded-sm overflow-hidden border transition-colors cursor-pointer ${
                    activeIdx === i
                      ? 'border-[#e2ba70]'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="aspect-[2/1] overflow-hidden bg-[#14110f]">
                    <img
                      src={r.src}
                      alt={r.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <p className="px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-white/80 bg-[#120f0d]">
                    {r.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Verified Brochure Specifications */}
          <div className="lg:col-span-4 bg-[#120f0d] border border-white/10 rounded-sm p-6 sm:p-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#e2ba70] mb-5">
              Verified Specifications
            </p>
            <dl className="divide-y divide-white/10">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="py-4 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-white/55">
                    <Icon className="w-4 h-4 text-[#e2ba70]/85 shrink-0" />
                    <span>{label}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[#fffaf2] text-right">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[11px] leading-relaxed text-white/45">
              Specifications listed exactly as published in the official Shakti Corporation
              corporate profile (PDF page 34). No additional amenities or unit dimensions are
              specified in the source document.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AxiaaOfficialProfile;
