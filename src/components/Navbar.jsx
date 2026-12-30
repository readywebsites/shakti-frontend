import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORY_CHAPTERS } from '../data/storyChapters';

const NAV_CHAPTERS = STORY_CHAPTERS.filter((c) => c.id !== 'hero' && c.id !== 'contact');
const CONTACT_CHAPTER = STORY_CHAPTERS.find((c) => c.id === 'contact');

const EXTRA_SECTIONS = [
  { id: 'company', label: 'Company' },
  { id: 'portfolio', label: 'Portfolio' },
];

const Navbar = ({
  scrollProgress = 0,
  inStoryZone = true,
  activeChapterId = 'hero',
  onJumpToChapter,
  onJumpToSection,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = scrollProgress > 0.04 || !inStoryZone;

  const handleNav = (target) => {
    setIsOpen(false);
    onJumpToChapter?.(target);
  };

  const handleSection = (sectionId) => {
    setIsOpen(false);
    onJumpToSection?.(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isOpen
            ? 'bg-transparent'
            : isScrolled
            ? 'bg-[#090807]/88 backdrop-blur-md border-b border-white/12'
            : 'bg-gradient-to-b from-[#090807]/78 via-[#090807]/35 to-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between px-5 sm:px-9 md:px-12 py-4 sm:py-5 text-[#faf7f2]"
        >
          <button
            type="button"
            onClick={() => handleNav(0)}
            className="flex items-center gap-3 group z-50 relative cursor-pointer text-left"
          >
            <img
              src="/vector.svg"
              alt="Shakti Corporation"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain group-hover:opacity-80 transition-opacity"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl tracking-[0.22em] font-display uppercase leading-none">
                Shakti
              </span>
              <span className="text-[9px] tracking-[0.38em] uppercase text-[#e2ba70] mt-1">
                Axiaa Avenue
              </span>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-7 xl:gap-9 text-[11px] tracking-[0.22em] uppercase">
            {NAV_CHAPTERS.map((ch) => {
              const active = inStoryZone && activeChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleNav(ch.scrollTarget)}
                  className={`relative py-1 transition-colors cursor-pointer ${
                    active ? 'text-[#f2d8a7]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {ch.navLabel}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}

            <span className="w-[1px] h-3.5 bg-white/20" aria-hidden="true" />

            {EXTRA_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSection(sec.id)}
                className="relative py-1 text-white/75 hover:text-[#f2d8a7] transition-colors cursor-pointer"
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 z-50 relative">
            <button
              type="button"
              onClick={() =>
                inStoryZone ? handleNav(CONTACT_CHAPTER.scrollTarget) : handleSection('contact-footer')
              }
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full border border-[#e2ba70]/55 text-[10px] tracking-[0.24em] uppercase text-[#f2d8a7] hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors duration-300 cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 cursor-pointer"
            >
              <span
                className={`block w-6 h-[1px] bg-white transition-transform duration-300 ${
                  isOpen ? 'rotate-45 translate-y-[3.5px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-[1px] bg-white transition-transform duration-300 ${
                  isOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#090807]/96 backdrop-blur-xl flex flex-col items-center justify-center gap-5 px-6 overflow-y-auto"
          >
            {STORY_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNav(ch.scrollTarget)}
                className={`font-display text-3xl sm:text-4xl font-light tracking-[0.06em] transition-colors cursor-pointer ${
                  inStoryZone && activeChapterId === ch.id
                    ? 'text-[#e2ba70]'
                    : 'text-[#faf7f2]/85 hover:text-white'
                }`}
              >
                <span className="text-xs font-sans tracking-[0.3em] text-[#e2ba70]/70 mr-3 align-middle">
                  {ch.index}{' '}
                </span>
                {ch.navLabel}
              </button>
            ))}

            <div className="w-16 h-[1px] bg-[#e2ba70]/35 my-2" aria-hidden="true" />

            <button
              type="button"
              onClick={() => handleSection('axiaa-profile')}
              className="text-xs tracking-[0.26em] uppercase text-white/75 hover:text-[#f2d8a7] cursor-pointer"
            >
              Axiaa Avenue Brochure Profile
            </button>
            <button
              type="button"
              onClick={() => handleSection('company')}
              className="text-xs tracking-[0.26em] uppercase text-white/75 hover:text-[#f2d8a7] cursor-pointer"
            >
              Company &amp; Leadership
            </button>
            <button
              type="button"
              onClick={() => handleSection('portfolio')}
              className="text-xs tracking-[0.26em] uppercase text-white/75 hover:text-[#f2d8a7] cursor-pointer"
            >
              Projects Portfolio (23)
            </button>
            <button
              type="button"
              onClick={() => handleSection('vision')}
              className="text-xs tracking-[0.26em] uppercase text-white/75 hover:text-[#f2d8a7] cursor-pointer"
            >
              Future Vision
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
