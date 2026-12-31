import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryModal';
import SiteFooter from '../components/SiteFooter';

/**
 * CONTACT PAGE (/contact)
 * Dedicated 50/50 split architectural consultation page with corporate headquarters
 * photography, contact rail, location card, and live Django-backed EnquiryForm.
 */
const ContactPage = ({ companyInfo, onOpenEnquiry }) => {
  const [searchParams] = useSearchParams();
  const initialProject = searchParams.get('project') || 'Axiaa Avenue';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    companyInfo.contact.addressLines.join(' ')
  )}`;

  return (
    <main className="min-h-screen bg-[#0a0807] text-[#faf7f2]">
      {/* ==================== 50/50 ARCHITECTURAL SPLIT ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[92vh]">
        {/* Left Visual & Direct Contact Panel */}
        <div className="lg:col-span-6 relative flex flex-col justify-between px-6 sm:px-10 md:px-16 pt-32 sm:pt-36 pb-14 overflow-hidden min-h-[540px]">
          <img
            src={companyInfo.contact.officeImage}
            alt="Shakti Corporation corporate headquarters at sunset"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,7,6,0.78) 0%, rgba(9,7,6,0.52) 44%, rgba(9,7,6,0.92) 100%)',
            }}
          />

          <div className="relative z-10 max-w-lg space-y-5">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#f0ce86]">
              <span className="w-8 h-[1px] bg-[#e2ba70]" />
              Contact &amp; Enquiries
            </p>
            <h1 className="font-display text-[clamp(3rem,6vw,5.4rem)] font-light text-[#fffaf2] leading-[0.9] tracking-[-0.015em]">
              Let&apos;s Build
              <span className="block italic text-[#f5d48e] mt-1">What Endures.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/78 font-light leading-relaxed max-w-md pt-1">
              Reach our Surat team to arrange a private presentation for Axiaa Avenue or discuss
              commercial, residential, industrial, and plotted opportunities across Gujarat.
            </p>
          </div>

          <div className="relative z-10 space-y-5 pt-12 border-t border-white/15 mt-12">
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/92">
              <a
                href={companyInfo.contact.phoneHref}
                className="inline-flex items-center gap-2.5 hover:text-[#f5d48e] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#e2ba70]" />
                <span>{companyInfo.contact.phoneDisplay}</span>
              </a>
              <a
                href={companyInfo.contact.emailHref}
                className="inline-flex items-center gap-2.5 hover:text-[#f5d48e] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e2ba70]" />
                <span>{companyInfo.contact.email}</span>
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-white/72 max-w-md leading-relaxed">
              <MapPin className="w-4 h-4 text-[#e2ba70] shrink-0 mt-0.5" />
              <div>
                <address className="not-italic">
                  {companyInfo.contact.addressLines.join(' ')}
                </address>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] hover:text-white transition-colors mt-3"
                >
                  <span>Open Location in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Refined Enquiry Form Panel */}
        <div className="lg:col-span-6 bg-[#0d0a08] border-t lg:border-t-0 lg:border-l border-white/10 flex items-center px-6 sm:px-10 md:px-16 py-20 lg:pt-36">
          <div className="w-full max-w-xl mx-auto">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
              Direct Enquiry
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight mb-3">
              Begin a Conversation
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light mb-10">
              Share your requirements below and our advisory team will respond directly.
            </p>

            <EnquiryForm key={initialProject} defaultProject={initialProject} variant="cinema" />

            <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.24em] uppercase text-white/45">
              <span>Shakti Corporation · Surat</span>
              <Link to="/projects" className="text-[#f5d48e] hover:text-white transition-colors">
                Browse Portfolio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
    </main>
  );
};

export default ContactPage;
