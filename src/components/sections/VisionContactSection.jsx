import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO as DEFAULT_COMPANY_INFO, FUTURE_VISION } from '../../data/shaktiProfile';
import { EnquiryForm } from '../EnquiryModal';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Future Vision — The Road Ahead (PDF Page 35) & Official Contact Footer with
 * live Django-backed Enquiry Form (POST /api/v1/enquiries/).
 */
const VisionContactSection = ({ companyInfo = DEFAULT_COMPANY_INFO, onReplayTour }) => {
  const info = companyInfo;

  return (
    <div className="relative z-20 bg-[#100d0b] text-[#faf7f2]">
      {/* FUTURE VISION (PDF P35) */}
      <section
        id="vision"
        aria-labelledby="vision-heading"
        className="relative scroll-mt-20 border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-14 pt-20 sm:pt-28 pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
                Future Vision
              </p>
              <h2
                id="vision-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.98]"
              >
                The Road Ahead
              </h2>
              <p className="font-display italic text-xl sm:text-2xl text-[#f2d397] mt-2">
                A Focused Expansion for Lasting Value.
              </p>
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
              Source: PDF Page 35
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8 border-t border-white/10 pt-8">
            {FUTURE_VISION.map((item, idx) => (
              <div
                key={item.title}
                className="border-b border-white/10 pb-6"
              >
                <span className="text-[10px] tracking-[0.28em] text-[#e2ba70] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-light text-[#fffaf2] mt-2 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/65 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full aspect-[16/5] min-h-[220px] max-h-[420px] overflow-hidden border-y border-white/10">
          <img
            src={info.assets.visionPanorama}
            alt="Shakti Corporation future vision panorama"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908] via-transparent to-[#100d0b]/55" />
        </div>
      </section>

      {/* OFFICIAL CONTACT, ENQUIRY FORM & FOOTER (PDF P36) */}
      <footer
        id="contact-footer"
        className="bg-[#0b0908] pt-20 pb-12 px-5 sm:px-10 md:px-14 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pb-16 border-b border-white/10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/vector.svg"
                  alt="Shakti Corporation"
                  className="w-9 h-9 object-contain"
                />
                <div>
                  <p className="font-display text-2xl tracking-[0.14em] uppercase leading-none">
                    {info.name}
                  </p>
                  <p className="text-[9px] tracking-[0.34em] uppercase text-[#e2ba70] mt-1">
                    Since {info.since} · {info.groupName}
                  </p>
                </div>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] leading-tight mb-5">
                {info.tagline}
              </h2>

              <div className="flex flex-wrap gap-2 mb-8">
                {info.sectors.map((s) => (
                  <span
                    key={s}
                    className="px-3.5 py-1 rounded-full border border-white/15 text-[10px] tracking-[0.2em] uppercase text-white/75"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="space-y-4 text-sm text-white/85 mb-8">
                <a
                  href={info.contact.phoneHref}
                  className="flex items-center gap-3 hover:text-[#f2d397] transition-colors w-fit"
                >
                  <span className="w-9 h-9 rounded-full bg-[#e2ba70]/12 border border-[#e2ba70]/35 flex items-center justify-center text-[#e2ba70]">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="tabular-nums">{info.contact.phoneDisplay}</span>
                </a>

                <a
                  href={info.contact.emailHref}
                  className="flex items-center gap-3 hover:text-[#f2d397] transition-colors w-fit"
                >
                  <span className="w-9 h-9 rounded-full bg-[#e2ba70]/12 border border-[#e2ba70]/35 flex items-center justify-center text-[#e2ba70]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span>{info.contact.email}</span>
                </a>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#e2ba70]/12 border border-[#e2ba70]/35 flex items-center justify-center text-[#e2ba70] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <address className="not-italic text-white/75 leading-relaxed">
                    {info.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="rounded-sm overflow-hidden border border-white/12 aspect-[16/9] max-w-md bg-[#16120f] mb-6">
                <img
                  src={info.contact.officeImage}
                  alt="Shakti Corporation corporate headquarters"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={onReplayTour}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e2ba70]/45 text-[#f2d8a7] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Replay 3D Axiaa Avenue Tour</span>
              </button>
            </div>

            <div className="lg:col-span-6 bg-[#120f0d] border border-[#e2ba70]/22 rounded-sm p-6 sm:p-9">
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70] mb-2">
                Direct Enquiry
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-2">
                Connect With Our Team
              </h3>
              <p className="text-xs sm:text-sm text-white/60 font-light mb-7">
                Interested in Axiaa Avenue or any Shakti Corporation development? Send your
                requirements below.
              </p>
              <EnquiryForm defaultProject="Axiaa Avenue" />
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45">
            <p>© {CURRENT_YEAR} Shakti Corporation. All rights reserved.</p>
            <p>Content verified against official Shakti Corporation profile (Pages 01–36).</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VisionContactSection;
