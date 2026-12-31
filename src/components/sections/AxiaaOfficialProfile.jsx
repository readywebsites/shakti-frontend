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
      className="relative z-20 scroll-mt-20 bg-[#0b0908] border-t border-[#e2ba70]/15 text-[#faf7f2] py-24 sm:py-32 px-6 sm:px-10 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/10">
          <div>
            <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              <span className="w-8 h-[1px] bg-[#e2ba70]" />
              {AXIAA_OFFICIAL.projectNumber} — Official Profile
            </p>
            <h2
              id="axiaa-profile-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.96]"
            >
              Axiaa Avenue
            </h2>
            <p className="font-display italic text-xl sm:text-2xl text-[#f2d397] mt-2">
              {AXIAA_OFFICIAL.tagline}.
            </p>
          </div>

          <div className="flex items-center gap-6 self-start lg:self-auto text-[10px] tracking-[0.22em] uppercase">
            {AXIAA_OFFICIAL.renders.map((r, i) => (
              <button
                key={r.label}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`relative pb-1.5 transition-colors cursor-pointer ${
                  activeIdx === i ? 'text-[#f5d48e]' : 'text-white/55 hover:text-white'
                }`}
              >
                {r.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                    activeIdx === i ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Primary Original PDF Render Showcase */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden border border-white/10 bg-[#14110f] aspect-[2/1]">
              <img
                src={current.src}
                alt={`Axiaa Avenue — ${current.label}`}
                loading="lazy"
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-3 text-xs text-white/50">
              <span>{current.caption}</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#e2ba70]/75">
                PDF Page {AXIAA_OFFICIAL.pdfPage}
              </span>
            </div>

            {/* Thumbnail Strip of Both Original PDF Views */}
            <div className="grid grid-cols-2 gap-5 mt-6">
              {AXIAA_OFFICIAL.renders.map((r, i) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`group text-left overflow-hidden border-b transition-colors cursor-pointer pb-2.5 ${
                    activeIdx === i
                      ? 'border-[#e2ba70]'
                      : 'border-white/15 hover:border-white/40'
                  }`}
                >
                  <div className="aspect-[2/1] overflow-hidden bg-[#14110f] mb-2">
                    <img
                      src={r.src}
                      alt={r.label}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-white/80">
                    {r.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Open Hairline Brochure Specifications */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#e2ba70] mb-6">
              Verified Specifications
            </p>
            <dl className="divide-y divide-white/10">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="py-4 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-white/55">
                    <Icon className="w-4 h-4 text-[#e2ba70]/85 shrink-0" />
                    <span>{label}</span>
                  </dt>
                  <dd className="text-sm sm:text-base font-light text-[#fffaf2] text-right">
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
