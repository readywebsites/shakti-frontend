import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO as DEFAULT_COMPANY_INFO } from '../data/shaktiProfile';

const CURRENT_YEAR = new Date().getFullYear();

const SiteFooter = ({ companyInfo = DEFAULT_COMPANY_INFO, onOpenEnquiry }) => {
  const info = companyInfo;

  return (
    <footer className="relative z-20 bg-[#090807] border-t border-white/10 text-[#faf7f2] px-6 sm:px-10 md:px-16 pt-20 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src="/vector.svg"
                alt="Shakti Corporation"
                className="w-8 h-8 object-contain group-hover:opacity-80 transition-opacity"
              />
              <div>
                <p className="font-display text-xl tracking-[0.2em] uppercase leading-none text-[#fffaf2]">
                  {info.name}
                </p>
                <p className="text-[9px] tracking-[0.36em] uppercase text-[#e2ba70] mt-1">
                  Since {info.since} · {info.tagline}
                </p>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-white/60 font-light max-w-sm leading-relaxed">
              {info.overviewText}
            </p>
            <button
              type="button"
              onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#e2ba70]/50 text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors cursor-pointer"
            >
              <span>Private Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70]">Explore</p>
            <nav aria-label="Footer navigation" className="flex flex-col gap-3 text-sm font-light text-white/75">
              <Link to="/" className="hover:text-[#f5d48e] transition-colors w-fit">
                Home — 3D Film
              </Link>
              <Link to="/about" className="hover:text-[#f5d48e] transition-colors w-fit">
                About Shakti
              </Link>
              <Link to="/projects" className="hover:text-[#f5d48e] transition-colors w-fit">
                Projects Portfolio
              </Link>
              <Link to="/projects/axiaa-avenue" className="hover:text-[#f5d48e] transition-colors w-fit">
                Axiaa Avenue
              </Link>
              <Link to="/contact" className="hover:text-[#f5d48e] transition-colors w-fit">
                Contact &amp; Enquiries
              </Link>
            </nav>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[10px] tracking-[0.36em] uppercase text-[#e2ba70]">Corporate Office</p>
            <div className="space-y-3 text-sm font-light text-white/80">
              <a
                href={info.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#f5d48e] transition-colors w-fit tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#e2ba70]" />
                <span>{info.contact.phoneDisplay}</span>
              </a>
              <a
                href={info.contact.emailHref}
                className="flex items-center gap-2.5 hover:text-[#f5d48e] transition-colors w-fit"
              >
                <Mail className="w-3.5 h-3.5 text-[#e2ba70]" />
                <span>{info.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-xs text-white/60 leading-relaxed pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#e2ba70]/85 shrink-0 mt-0.5" />
                <address className="not-italic">{info.contact.addressLines.join(' ')}</address>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.2em] uppercase text-white/40">
          <p>© {CURRENT_YEAR} {info.name}. All rights reserved.</p>
          <p>{info.sectors.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
