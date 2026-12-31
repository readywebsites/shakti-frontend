import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

/**
 * Persistent responsive multi-page navigation using React Router <NavLink>.
 * Home (/) · About (/about) · Projects (/projects) · Contact (/contact).
 */
const Navbar = ({ onOpenEnquiry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isOpen
            ? 'bg-transparent'
            : scrolled || !isHome
            ? 'bg-[#090807]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#090807]/72 via-[#090807]/28 to-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between px-5 sm:px-9 md:px-14 py-4 sm:py-5 text-[#faf7f2]"
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 group z-50 relative text-left"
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
                Corporation
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-9 text-[11px] tracking-[0.24em] uppercase">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 transition-colors ${
                    isActive ? 'text-[#f2d8a7]' : 'text-white/75 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3 z-50 relative">
            <button
              type="button"
              onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full border border-[#e2ba70]/55 text-[10px] tracking-[0.24em] uppercase text-[#f2d8a7] hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors duration-300 cursor-pointer"
            >
              Enquire
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 cursor-pointer"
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
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#090807]/96 backdrop-blur-xl flex flex-col items-center justify-center gap-7 px-6"
          >
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-display text-4xl sm:text-5xl font-light tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'text-[#e2ba70]'
                      : 'text-[#faf7f2]/88 hover:text-white'
                  }`
                }
              >
                <span className="text-xs font-sans tracking-[0.3em] text-[#e2ba70]/70 mr-3 align-middle">
                  0{idx + 1}
                </span>
                {item.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenEnquiry?.('Axiaa Avenue');
              }}
              className="mt-4 px-8 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[11px] font-semibold tracking-[0.22em] uppercase cursor-pointer"
            >
              Submit Enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
