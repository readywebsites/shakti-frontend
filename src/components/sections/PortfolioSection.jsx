import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, Expand, MapPin, X } from 'lucide-react';
import { projectsData as DEFAULT_PROJECTS } from '../../data/projects';

const FILTERS = ['All', 'Completed', 'Ongoing', 'Upcoming'];

const SPOTLIGHT_NAMES = [
  'Axiaa Avenue',
  'The Capital',
  'Shakti Lake City',
  'Shakti House',
];

/**
 * Full-bleed sticky scroll-controlled flagship showcase transitioning seamlessly
 * between Shakti Corporation's premier architectural visuals.
 */
function SignatureShowcaseBand({ projects, onOpenProject }) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const featured = useMemo(() => {
    const picked = [];
    for (const name of SPOTLIGHT_NAMES) {
      const match = projects.find((p) => p.name.toLowerCase() === name.toLowerCase());
      if (match) picked.push(match);
    }
    return picked.length >= 2 ? picked : projects.slice(0, 4);
  }, [projects]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (prefersReduced || featured.length === 0) return;
    const idx = Math.min(featured.length - 1, Math.floor(v * featured.length));
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  if (featured.length === 0) return null;

  const current = featured[activeIdx] || featured[0];

  // Static accessible stacked showcase for reduced-motion users
  if (prefersReduced) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pb-24 space-y-14">
        {featured.map((proj, idx) => (
          <div
            key={proj.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-12"
          >
            <div className="lg:col-span-8 aspect-[16/9] overflow-hidden bg-[#14110f]">
              <img
                src={proj.image}
                alt={`${proj.name} — ${proj.location}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[10px] tracking-[0.34em] uppercase text-[#e2ba70]">
                0{idx + 1} / 0{featured.length} · {proj.status}
              </p>
              <h3 className="font-display text-4xl font-light text-[#fffaf2]">{proj.name}</h3>
              <p className="text-xs text-white/70">{proj.location} · {proj.specs}</p>
              <button
                type="button"
                onClick={() => onOpenProject(proj)}
                className="inline-flex items-center gap-2 pb-1 border-b border-[#e2ba70]/60 text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] cursor-pointer"
              >
                <span>Inspect Visual</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative mb-24 sm:mb-32"
      style={{ height: `${featured.length * 82}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#090807]">
        {/* Smooth crossfading large-format architectural photographs */}
        {featured.map((proj, idx) => {
          const isActive = idx === activeIdx;
          return (
            <motion.div
              key={proj.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.045,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{ pointerEvents: isActive ? 'auto' : 'none' }}
            >
              <img
                src={proj.image}
                alt={`${proj.name} — ${proj.location}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Atmospheric editorial scrims */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9,8,7,0.62) 0%, rgba(9,8,7,0.08) 38%, rgba(9,8,7,0.22) 66%, rgba(9,8,7,0.92) 100%)',
                }}
              />
            </motion.div>
          );
        })}

        {/* Minimal top index rail */}
        <div className="absolute top-24 sm:top-28 inset-x-0 px-6 sm:px-10 md:px-16 z-10 flex items-center justify-between gap-4 pointer-events-none">
          <p className="flex items-center gap-3 text-[10px] tracking-[0.38em] uppercase text-[#f0ce86]">
            <span className="w-8 h-[1px] bg-[#e2ba70]" />
            Signature Exhibition
          </p>

          <div className="flex items-center gap-3 pointer-events-auto">
            {featured.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Preview ${proj.name}`}
                className={`h-[2px] transition-all duration-500 cursor-pointer ${
                  idx === activeIdx ? 'w-10 bg-[#e2ba70]' : 'w-4 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Minimal bottom editorial overlay */}
        <div className="absolute bottom-10 sm:bottom-14 inset-x-0 px-6 sm:px-10 md:px-16 z-10">
          <div className="max-w-7xl mx-auto border-t border-white/20 pt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#f0ce86] mb-2 tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
                {' · '}
                {current.status}
                {current.year && String(current.year).toLowerCase() !== String(current.status).toLowerCase()
                  ? ` · ${current.year}`
                  : ''}
              </p>
              <h3 className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-light text-[#fffaf2] leading-[0.94]">
                {current.name}
              </h3>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/80 mt-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#e2ba70]" />
                  {current.location}
                </span>
                <span className="text-white/35">·</span>
                <span>{current.type}</span>
                <span className="text-white/35">·</span>
                <span className="text-[#f5d48e]">{current.specs}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(current)}
              className="self-start md:self-end inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#e2ba70]/65 bg-[#0b0908]/45 backdrop-blur-md text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Inspect Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Complete Shakti Corporation Portfolio (23 verified developments + live Django API sync).
 * Combines a scroll-controlled Signature Exhibition band with a minimal open-grid archive
 * and native accessible <dialog> lightbox.
 */
const PortfolioSection = ({ projects = DEFAULT_PROJECTS, onOpenEnquiry }) => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [modalView, setModalView] = useState('main');
  const dialogRef = useRef(null);

  const counts = useMemo(
    () => ({
      All: projects.length,
      Completed: projects.filter((p) => p.status === 'Completed').length,
      Ongoing: projects.filter((p) => p.status === 'Ongoing').length,
      Upcoming: projects.filter((p) => p.status === 'Upcoming').length,
    }),
    [projects]
  );

  const visibleProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.status === filter)),
    [filter, projects]
  );

  const openProject = (project) => {
    setSelected(project);
    setModalView('main');
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      setSelected(null);
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative z-20 scroll-mt-20 bg-[#0b0908] border-t border-white/10 text-[#faf7f2] pt-0 pb-24 sm:pb-32"
    >
      {/* Large-format scroll-controlled signature showcase seamlessly extending the 3D gallery */}
      <SignatureShowcaseBand projects={projects} onOpenProject={openProject} />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/10">
          <div>
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              Complete Archive
            </p>
            <h2
              id="portfolio-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.96]"
            >
              Shakti Developments
            </h2>
            <p className="text-sm text-white/60 font-light mt-3 max-w-2xl">
              Explore all {projects.length} developments across Surat, Bhavnagar, Antroli, and
              Dahej / Bharuch — verified against the official Shakti Corporation profile.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex flex-wrap gap-5 text-[10px] tracking-[0.22em] uppercase"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`relative pb-1.5 transition-colors cursor-pointer ${
                    active ? 'text-[#f5d48e]' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {f} ({counts[f]})
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Open minimal architectural gallery grid (no heavy card chrome) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {visibleProjects.map((project, idx) => (
            <article key={`${project.id}-${project.name}`} className="group flex flex-col">
              <button
                type="button"
                onClick={() => openProject(project)}
                className="relative aspect-[16/10] overflow-hidden bg-[#171310] w-full text-left cursor-pointer mb-4 border border-white/8 group-hover:border-[#e2ba70]/45 transition-colors"
                aria-label={`View details for ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.location}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/65 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[9px] tracking-[0.26em] uppercase text-[#f5d48e]">
                  {project.status === 'Completed' && project.year
                    ? `Completed · ${project.year}`
                    : project.status}
                </span>
                <span className="absolute bottom-3 right-3 p-1.5 rounded-full bg-[#0b0908]/65 border border-white/20 text-white/85 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="flex-1 flex flex-col justify-between border-b border-white/10 pb-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-light text-[#fffaf2] leading-snug group-hover:text-[#f5d48e] transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.2em] text-white/35 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-white/60 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#e2ba70]/85 shrink-0" />
                    <span>{project.location}</span>
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-white/75 font-light">
                  <span className="truncate">{project.specs}</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#e2ba70]/80 shrink-0">
                    {project.type.split(' ')[0]}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native accessible <dialog> lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="modal-project-title"
        className="shakti-dialog bg-[#120f0d] text-[#faf7f2] border border-[#e2ba70]/35 rounded-sm p-0 max-w-4xl w-[calc(100%-2rem)] shadow-[0_30px_90px_rgba(0,0,0,0.75)] m-auto max-h-[92vh] overflow-y-auto"
      >
        {selected && (
          <div className="relative">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#0b0908]/85 border border-white/25 flex items-center justify-center text-white/90 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#090807] aspect-[16/9] max-h-[56vh] w-full flex items-center justify-center overflow-hidden">
              <img
                src={modalView === 'main' ? selected.image : selected.altImage}
                alt={selected.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setModalView('main')}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.2em] uppercase cursor-pointer ${
                      modalView === 'main'
                        ? 'bg-[#e2ba70] text-[#0b0a09] font-semibold'
                        : 'border border-white/20 text-white/75'
                    }`}
                  >
                    Primary Render
                  </button>
                  {selected.altImage && (
                    <button
                      type="button"
                      onClick={() => setModalView('alt')}
                      className={`px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.2em] uppercase cursor-pointer ${
                        modalView === 'alt'
                          ? 'bg-[#e2ba70] text-[#0b0a09] font-semibold'
                          : 'border border-white/20 text-white/75'
                      }`}
                    >
                      Secondary / Layout View
                    </button>
                  )}
                </div>
                {selected.pdfPage && (
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#e2ba70]">
                    PDF Page {selected.pdfPage}
                  </span>
                )}
              </div>

              <h1
                id="modal-project-title"
                className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2]"
              >
                {selected.name}
              </h1>
              <p className="flex items-center gap-2 text-sm text-white/70 mt-1.5">
                <MapPin className="w-4 h-4 text-[#e2ba70]" />
                <span>{selected.location}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-white/10 text-sm">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-white/45">Category</p>
                  <p className="text-white/90 mt-1">{selected.type}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-white/45">Status</p>
                  <p className="text-white/90 mt-1">
                    {selected.status}
                    {selected.status === 'Completed' && selected.year ? ` (${selected.year})` : ''}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-white/45">
                    Specifications
                  </p>
                  <p className="text-white/90 mt-1">{selected.specs}</p>
                </div>
              </div>

              {selected.description && (
                <p className="mt-4 text-sm text-white/75 font-light leading-relaxed">
                  {selected.description}
                </p>
              )}
              {selected.note && (
                <p className="mt-3 text-xs text-white/50 italic">{selected.note}</p>
              )}

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selected.name;
                    dialogRef.current?.close();
                    onOpenEnquiry?.(name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-[#f2d8a7] transition-colors cursor-pointer"
                >
                  <span>Enquire About {selected.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default PortfolioSection;
