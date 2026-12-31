import React from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO as DEFAULT_COMPANY_INFO, FUTURE_VISION } from '../../data/shaktiProfile';
import { EnquiryForm } from '../EnquiryModal';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * ACT V — Future Vision Prelude & Full-Screen Architectural Closing Scene
 * directly over the LIVE returning golden-hour 3D Axiaa Avenue world.
 * Preserves live Django POST /api/v1/enquiries/ form submission and all contact links.
 */
const VisionContactSection = ({
  companyInfo = DEFAULT_COMPANY_INFO,
  onOpenEnquiry,
  onReplayTour,
}) => {
  const info = companyInfo;

  return (
    <div className="relative z-20 text-[#faf7f2]">
      {/* Quiet Future Vision horizon transition leading into the live 3D closing shot */}
      <section
        id="vision"
        aria-labelledby="vision-heading"
        className="relative scroll-mt-20 border-t border-white/10 py-24 sm:py-32 px-6 sm:px-10 md:px-16"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,9,8,0.96) 0%, rgba(11,9,8,0.72) 60%, rgba(11,9,8,0.28) 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#f0ce86] mb-4">
                <span className="w-8 h-[1px] bg-[#e2ba70]" />
                Future Vision
              </p>
              <h2
                id="vision-heading"
                className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light text-[#fffaf2] leading-[0.94]"
              >
                The Road Ahead
              </h2>
            </div>
            <p className="font-display italic text-xl sm:text-2xl text-[#f5d48e] max-w-md">
              A focused expansion for lasting value across Gujarat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8 border-t border-white/15 pt-8">
            {FUTURE_VISION.map((item, idx) => (
              <div key={item.title} className="pb-6 border-b border-white/10">
                <span className="text-[10px] tracking-[0.28em] text-[#e2ba70] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.8rem] font-light text-[#fffaf2] mt-2 mb-1.5">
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

      {/* ==================== FULL-SCREEN ARCHITECTURAL CLOSING SHOT ==================== */}
      <footer
        id="contact-footer"
        className="relative min-h-screen flex flex-col justify-between px-6 sm:px-10 md:px-16 pt-28 pb-10 scroll-mt-20 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,9,8,0.28) 0%, rgba(11,9,8,0.56) 46%, rgba(9,7,6,0.92) 100%)',
        }}
      >
        <div className="relative z-10 max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-end">
          {/* Closing Film Title + Brand Signoff */}
          <div
            className="lg:col-span-6 space-y-7"
            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.82)' }}
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/vector.svg"
                alt="Shakti Corporation"
                className="w-9 h-9 object-contain"
              />
              <div>
                <p className="font-display text-xl tracking-[0.18em] uppercase leading-none text-[#fffaf2]">
                  {info.name}
                </p>
                <p className="text-[9px] tracking-[0.36em] uppercase text-[#e2ba70] mt-1">
                  Since {info.since} · {info.tagline}
                </p>
              </div>
            </div>

            <h2 className="font-display text-[clamp(3.2rem,6.8vw,6.2rem)] font-light text-[#fffaf2] leading-[0.9] tracking-[-0.015em]">
              Shape What
              <span className="block italic text-[#f5d48e] mt-1">Comes Next.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/90 pt-2">
              <a
                href={info.contact.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#f5d48e] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#e2ba70]" />
                <span>{info.contact.phoneDisplay}</span>
              </a>
              <a
                href={info.contact.emailHref}
                className="inline-flex items-center gap-2 hover:text-[#f5d48e] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e2ba70]" />
                <span>{info.contact.email}</span>
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-white/65 max-w-sm leading-relaxed">
              <MapPin className="w-4 h-4 text-[#e2ba70]/85 shrink-0 mt-0.5" />
              <address className="not-italic">
                {info.contact.addressLines.join(' ')}
              </address>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors cursor-pointer"
              >
                <span>Private Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onReplayTour}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/28 bg-[#0b0908]/40 backdrop-blur-md text-[10px] tracking-[0.24em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Replay Film</span>
              </button>
            </div>
          </div>

          {/* Sleek Smoked-Dusk Hairline Enquiry Panel preserving 3D backdrop & full legibility */}
          <div className="lg:col-span-6 bg-[#0a0807]/64 backdrop-blur-md border border-white/12 px-6 sm:px-9 py-8 rounded-sm">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#f0ce86] mb-2">
              Begin a Conversation
            </p>
            <p className="text-xs sm:text-sm text-white/75 font-light mb-6">
              Direct enquiry for Axiaa Avenue or any Shakti Corporation landmark.
            </p>
            <EnquiryForm defaultProject="Axiaa Avenue" variant="cinema" compact />
          </div>
        </div>

        {/* Quiet single-line film end credits */}
        <div className="relative z-10 max-w-7xl w-full mx-auto pt-12 mt-12 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.2em] uppercase text-white/45">
          <p>© {CURRENT_YEAR} Shakti Corporation · Surat, Gujarat</p>
          <p>Residential · Commercial · Industrial · Hospitality</p>
        </div>
      </footer>
    </div>
  );
};

export default VisionContactSection;
