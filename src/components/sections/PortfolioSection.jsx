import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { projectsData as DEFAULT_PROJECTS } from '../../data/projects';
import { AXIAA_OFFICIAL } from '../../data/shaktiProfile';

const FILTERS = ['All', 'Completed', 'Ongoing', 'Upcoming'];

const FILM_META = {
  'axiaa-avenue': {
    eyebrow: '01 — Flagship Commercial',
    note: 'Vesu’s upcoming signature commercial address pairing dark-bronze rhythm with a terracotta jali corner monolith.',
  },
  'the-capital': {
    eyebrow: '02 — Commercial Landmark',
    note: 'A sculpted business destination in Bhavnagar engineered for enduring presence and tenant value.',
  },
  'shakti-lake-city': {
    eyebrow: '03 — Master-Planned Township',
    note: '460 serene residential plots framed around water, open sky, and long-term community living in Kamrej.',
  },
  'shakti-house': {
    eyebrow: '04 — Corporate Address',
    note: 'A refined five-floor commercial headquarters anchoring the historic Athwagate corridor in Surat.',
  },
  'lacasa-club-resort': {
    eyebrow: '05 — Hospitality Retreat',
    note: 'Sixteen landscaped acres and 150 private rooms redefining leisure architecture in Palsana.',
  },
  'al-noor-residency': {
    eyebrow: '06 — Where It Began · 2007',
    note: 'Our inaugural milestone in Rander — 324 residences establishing a legacy built on trust.',
  },
};

function statusLabel(project) {
  if (
    project.year &&
    String(project.year).toLowerCase() !== String(project.status).toLowerCase()
  ) {
    return `${project.status} · ${project.year}`;
  }
  return project.status;
}

/** Composition 1: Full-Bleed Flagship with live Perspective / Front Elevation crossfade */
function AxiaaHeroReel({ project, onOpenProject, onOpenEnquiry }) {
  const [viewIdx, setViewIdx] = useState(0);
  const renders = AXIAA_OFFICIAL.renders;
  const active = renders[viewIdx] || renders[0];

  return (
    <article className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#090807]">
      {renders.map((r, i) => (
        <motion.img
          key={r.label}
          src={r.src}
          alt={`Axiaa Avenue — ${r.label}`}
          loading="lazy"
          initial={false}
          animate={{ opacity: i === viewIdx ? 1 : 0, scale: i === viewIdx ? 1 : 1.03 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ))}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,8,7,0.68) 0%, rgba(9,8,7,0.12) 34%, rgba(9,8,7,0.28) 65%, rgba(9,8,7,0.92) 100%)',
        }}
      />

      <div className="relative z-10 px-6 sm:px-10 md:px-16 pt-28 flex flex-wrap items-center justify-between gap-4 max-w-7xl w-full mx-auto">
        <p className="flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[#f0ce86]">
          <span className="w-8 h-[1px] bg-[#e2ba70]" />
          {FILM_META['axiaa-avenue'].eyebrow}
        </p>

        <div className="flex items-center gap-6 text-[10px] tracking-[0.24em] uppercase">
          {renders.map((r, i) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setViewIdx(i)}
              className={`relative pb-1.5 cursor-pointer transition-colors ${
                i === viewIdx ? 'text-[#f5d48e]' : 'text-white/55 hover:text-white'
              }`}
            >
              {r.label}
              <span
                className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#e2ba70] transition-transform duration-300 origin-left ${
                  i === viewIdx ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6 sm:px-10 md:px-16 pb-16 sm:pb-20 max-w-7xl w-full mx-auto">
        <div className="border-t border-white/20 pt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#f0ce86] mb-2">
              {statusLabel(project)} · {AXIAA_OFFICIAL.area} · {AXIAA_OFFICIAL.units}
            </p>
            <h3 className="font-display text-[clamp(2.8rem,6.5vw,5.8rem)] font-light text-[#fffaf2] leading-[0.9]">
              {project.name}
            </h3>
            <p className="font-display italic text-xl sm:text-2xl text-[#f5d48e] mt-2">
              {AXIAA_OFFICIAL.tagline}.
            </p>
            <p className="text-xs sm:text-sm text-white/78 font-light mt-3 max-w-lg leading-relaxed">
              {active.caption}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEnquiry?.('Axiaa Avenue')}
              className="px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/28 bg-[#0b0908]/45 backdrop-blur-md text-[10px] tracking-[0.22em] uppercase text-white/90 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors cursor-pointer"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Compositions 2 & 4: Asymmetric Split Bleed (Left or Right reversed rhythm) */
function AsymmetricSplitReel({ project, meta, indexNum, flip = false, onOpenProject }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [42, -42]);

  return (
    <article
      ref={ref}
      className="relative min-h-[92vh] w-full bg-[#0c0a08] border-t border-white/8 flex items-center py-24 sm:py-32 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Text side */}
        <div className={`lg:col-span-5 relative ${flip ? 'lg:order-2' : 'lg:order-1'}`}>
          <span
            aria-hidden="true"
            className="font-display text-[clamp(6rem,14vw,11rem)] font-light leading-none text-[#e2ba70]/[0.07] absolute -top-20 -left-2 pointer-events-none select-none"
          >
            {indexNum}
          </span>
          <div className="relative">
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-4">
              {meta.eyebrow}
            </p>
            <h3 className="font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-light text-[#fffaf2] leading-[0.94] mb-4">
              {project.name}
            </h3>
            <p className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-white/60 mb-6">
              <MapPin className="w-3.5 h-3.5 text-[#e2ba70]" />
              <span>{project.location}</span>
            </p>
            <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed mb-7 max-w-md">
              {meta.note}
            </p>
            <div className="border-t border-white/15 pt-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#e2ba70]">
                  {statusLabel(project)}
                </p>
                <p className="text-sm text-white/85 font-light mt-1">{project.specs}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                className="inline-flex items-center gap-2 pb-1 border-b border-[#e2ba70]/60 text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] hover:border-[#f5d48e] transition-colors cursor-pointer"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tall atmospheric photo side */}
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : 'lg:order-2'}`}>
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="group relative block w-full aspect-[16/11] overflow-hidden bg-[#14110f] cursor-pointer text-left"
          >
            <motion.img
              src={project.image}
              alt={`${project.name} — ${project.location}`}
              loading="lazy"
              style={{ y: imgY, scale: 1.12 }}
              className="w-full h-full object-cover group-hover:scale-[1.15] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08]/55 via-transparent to-transparent" />
          </button>
        </div>
      </div>
    </article>
  );
}

/** Composition 3: Widescreen Horizontal Cinema Panorama */
function PanoramaReel({ project, meta, onOpenProject }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const panX = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['-2.5%', '2.5%']);

  return (
    <article
      ref={ref}
      className="relative min-h-[88vh] w-full overflow-hidden flex flex-col justify-between bg-[#090807] border-t border-white/8"
    >
      <motion.img
        src={project.image}
        alt={`${project.name} — ${project.location}`}
        loading="lazy"
        style={{ x: panX, scale: 1.09 }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,8,7,0.72) 0%, rgba(9,8,7,0.12) 40%, rgba(9,8,7,0.88) 100%)',
        }}
      />

      <div className="relative z-10 px-6 sm:px-10 md:px-16 pt-20 max-w-7xl w-full mx-auto flex justify-between items-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#f0ce86]">{meta.eyebrow}</p>
        <p className="text-[10px] tracking-[0.28em] uppercase text-white/65">{statusLabel(project)}</p>
      </div>

      <div className="relative z-10 px-6 sm:px-10 md:px-16 pb-16 sm:pb-20 max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="font-display text-[clamp(2.8rem,6.2vw,5.4rem)] font-light text-[#fffaf2] leading-[0.92]">
            {project.name}
          </h3>
          <p className="text-sm text-white/80 font-light mt-3 leading-relaxed max-w-xl">
            {meta.note}
          </p>
        </div>
        <div className="shrink-0 flex flex-col sm:flex-row sm:items-center gap-5">
          <span className="text-xs tracking-[0.16em] uppercase text-[#f5d48e]">{project.specs}</span>
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e2ba70]/60 bg-[#090807]/50 backdrop-blur-md text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] hover:bg-[#e2ba70] hover:text-[#0b0a09] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

/** Composition 5: Dual Layered Diptych showcasing primary + secondary view */
function DiptychReel({ project, meta, onOpenProject }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const secondY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [56, -40]);

  return (
    <article
      ref={ref}
      className="relative min-h-[92vh] w-full bg-[#0b0908] border-t border-white/8 flex items-center py-24 sm:py-32 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/12 pb-8">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#f0ce86] mb-3">{meta.eyebrow}</p>
            <h3 className="font-display text-[clamp(2.6rem,5.4vw,4.8rem)] font-light text-[#fffaf2] leading-[0.94]">
              {project.name}
            </h3>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">{meta.note}</p>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#e2ba70]">
              {project.location} · {project.specs}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="lg:col-span-8 aspect-[16/10] overflow-hidden bg-[#14110f] cursor-pointer group"
          >
            <img
              src={project.image}
              alt={`${project.name} primary render`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
          </button>

          <motion.button
            type="button"
            onClick={() => onOpenProject(project)}
            style={{ y: secondY }}
            className="lg:col-span-4 aspect-[4/3] lg:aspect-[4/4.2] overflow-hidden bg-[#14110f] border border-[#e2ba70]/25 cursor-pointer group"
          >
            <img
              src={project.altImage || project.image}
              alt={`${project.name} architectural view`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
            />
          </motion.button>
        </div>
      </div>
    </article>
  );
}

/** Composition 6: Quiet Minimal Editorial Origin Spotlight */
function SpotlightReel({ project, meta, onOpenProject }) {
  return (
    <article className="relative w-full bg-[#090807] border-t border-white/8 py-28 sm:py-36 px-6 sm:px-10 md:px-16">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <p className="text-[10px] tracking-[0.42em] uppercase text-[#f0ce86]">{meta.eyebrow}</p>
        <h3 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light text-[#fffaf2] leading-[0.94]">
          {project.name}
        </h3>
        <p className="text-sm sm:text-base text-white/75 font-light max-w-xl mx-auto leading-relaxed">
          {meta.note}
        </p>
        <button
          type="button"
          onClick={() => onOpenProject(project)}
          className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#14110f] mx-auto cursor-pointer mt-10"
        >
          <img
            src={project.image}
            alt={`${project.name} — ${project.location}`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/60 via-transparent to-transparent" />
        </button>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.26em] uppercase text-white/65 pt-2">
          <span>{project.location}</span>
          <span className="text-[#e2ba70]">·</span>
          <span>{project.specs}</span>
          <span className="text-[#e2ba70]">·</span>
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="text-[#f5d48e] hover:text-white transition-colors cursor-pointer"
          >
            Inspect Archive →
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * ACT IV — Monumental One-by-One Cinematic Project Showcase + Minimal Architectural Index
 * (replaces the repetitive 23-card grid while preserving 100% of verified projects, filters,
 * API hydration, secondary view toggle, and accessible <dialog> lightbox).
 */
const PortfolioSection = ({ projects = DEFAULT_PROJECTS, onOpenEnquiry }) => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [modalView, setModalView] = useState('main');
  const [hovered, setHovered] = useState(null);
  const dialogRef = useRef(null);

  const pickProject = (name) =>
    projects.find((p) => p.name.toLowerCase() === name.toLowerCase()) || null;

  const axiaa = pickProject('Axiaa Avenue') || projects[projects.length - 1];
  const capital = pickProject('The Capital');
  const lakeCity = pickProject('Shakti Lake City');
  const shaktiHouse = pickProject('Shakti House');
  const lacasa = pickProject('Lacasa Club & Resort');
  const alNoor = pickProject('Al-Noor Residency');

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
    if (selected && !dialog.open) dialog.showModal();
    else if (!selected && dialog.open) dialog.close();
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
      const onDown = (e) => { pressedOutside = outside(e); };
      const onUp = (e) => { if (pressedOutside && outside(e)) dialog.close(); };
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
      className="relative z-20 scroll-mt-20 text-[#faf7f2] bg-[#090807]"
    >
      {/* Monumental varied compositions — NO repetitive card grids */}
      {axiaa && (
        <AxiaaHeroReel
          project={axiaa}
          onOpenProject={openProject}
          onOpenEnquiry={onOpenEnquiry}
        />
      )}
      {capital && (
        <AsymmetricSplitReel
          project={capital}
          meta={FILM_META['the-capital']}
          indexNum="02"
          onOpenProject={openProject}
        />
      )}
      {lakeCity && (
        <PanoramaReel
          project={lakeCity}
          meta={FILM_META['shakti-lake-city']}
          onOpenProject={openProject}
        />
      )}
      {shaktiHouse && (
        <AsymmetricSplitReel
          project={shaktiHouse}
          meta={FILM_META['shakti-house']}
          indexNum="04"
          flip
          onOpenProject={openProject}
        />
      )}
      {lacasa && (
        <DiptychReel
          project={lacasa}
          meta={FILM_META['lacasa-club-resort']}
          onOpenProject={openProject}
        />
      )}
      {alNoor && (
        <SpotlightReel
          project={alNoor}
          meta={FILM_META['al-noor-residency']}
          onOpenProject={openProject}
        />
      )}

      {/* ==================== MINIMAL ARCHITECTURAL INDEX (ALL 23 DEVELOPMENTS) ==================== */}
      <div className="bg-[#0b0908] border-t border-white/10 py-24 sm:py-32 px-6 sm:px-10 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/12">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
                Complete Portfolio Index
              </p>
              <h2
                id="portfolio-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.96]"
              >
                {projects.length} Developments Across Gujarat
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by status"
              className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2 text-[10px] tracking-[0.22em] uppercase shrink-0"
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
                    className={`relative pb-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-[#f5d48e]' : 'text-white/50 hover:text-white'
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Clean single-axis hairline index rows */}
            <ul className="lg:col-span-8 divide-y divide-white/10 border-b border-white/10">
              {visibleProjects.map((project, idx) => {
                const active = hovered?.id === project.id;
                return (
                  <li key={`${project.id}-${project.name}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setHovered(project)}
                      onFocus={() => setHovered(project)}
                      onClick={() => openProject(project)}
                      className={`w-full text-left py-4 sm:py-5 flex items-baseline justify-between gap-4 group cursor-pointer transition-colors ${
                        active ? 'text-[#f5d48e]' : 'text-[#fffaf2]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span className="text-[10px] tracking-[0.24em] text-[#e2ba70]/70 tabular-nums shrink-0 w-6">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <span className="font-display text-2xl sm:text-[1.85rem] font-light leading-tight group-hover:text-[#f5d48e] transition-colors block truncate">
                            {project.name}
                          </span>
                          <span className="text-[11px] text-white/50 font-light sm:hidden block mt-0.5">
                            {project.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 shrink-0">
                        <span className="hidden md:inline text-xs text-white/55 font-light">
                          {project.location}
                        </span>
                        <span className="hidden sm:inline text-[9px] tracking-[0.22em] uppercase text-[#e2ba70]/80 w-36 text-right whitespace-nowrap">
                          {statusLabel(project)}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-white/35 group-hover:text-[#e2ba70] transition-colors" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Sticky minimalist preview frame on desktop */}
            <div className="hidden lg:block lg:col-span-4 sticky top-28">
              {(() => {
                const preview = hovered || visibleProjects[0];
                if (!preview) return null;
                return (
                  <button
                    type="button"
                    onClick={() => openProject(preview)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#15120f] mb-4 border border-white/10">
                      <img
                        key={preview.id}
                        src={preview.image}
                        alt={preview.name}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#e2ba70]">
                      {statusLabel(preview)}
                    </p>
                    <p className="font-display text-2xl text-[#fffaf2] mt-1">{preview.name}</p>
                    <p className="text-xs text-white/60 mt-1">{preview.specs}</p>
                  </button>
                );
              })()}
            </div>
          </div>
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
                  <p className="text-white/90 mt-1">{statusLabel(selected)}</p>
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
