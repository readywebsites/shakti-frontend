import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { formatProjectStatus, getProjectSlug } from '../utils/projectSlug';

const STATUS_FILTERS = ['All', 'Completed', 'Ongoing', 'Upcoming'];

/**
 * PROJECTS PAGE (/projects)
 * Independent luxury portfolio experience with large architectural visuals,
 * status & region filtering, varied editorial rhythm, and clickable /projects/:slug links.
 */
const ProjectsPage = ({ projects = [], companyInfo, onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();
  const [statusFilter, setStatusFilter] = useState('All');
  const [regionFilter, setRegionFilter] = useState('All Regions');

  const regions = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.region).filter(Boolean)));
    return ['All Regions', ...unique];
  }, [projects]);

  const counts = useMemo(
    () => ({
      All: projects.length,
      Completed: projects.filter((p) => p.status === 'Completed').length,
      Ongoing: projects.filter((p) => p.status === 'Ongoing').length,
      Upcoming: projects.filter((p) => p.status === 'Upcoming').length,
    }),
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const okStatus = statusFilter === 'All' || p.status === statusFilter;
      const okRegion = regionFilter === 'All Regions' || p.region === regionFilter;
      return okStatus && okRegion;
    });
  }, [projects, statusFilter, regionFilter]);

  const flagship = useMemo(
    () =>
      statusFilter === 'All' && regionFilter === 'All Regions'
        ? projects.find((p) => getProjectSlug(p) === 'axiaa-avenue') || projects[0]
        : null,
    [projects, statusFilter, regionFilter]
  );

  const galleryProjects = useMemo(
    () => (flagship ? filtered.filter((p) => p.id !== flagship.id) : filtered),
    [filtered, flagship]
  );

  return (
    <main className="min-h-screen bg-[#0a0807] text-[#faf7f2]">
      {/* ==================== EDITORIAL PORTFOLIO MASTHEAD ==================== */}
      <section className="pt-32 sm:pt-40 pb-12 px-6 sm:px-10 md:px-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#e2ba70] mb-4">
            <span className="w-10 h-[1px] bg-[#e2ba70]" />
            Portfolio Archive · {projects.length} Developments
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1 className="font-display text-[clamp(3.1rem,6.8vw,6rem)] font-light text-[#fffaf2] leading-[0.9] tracking-[-0.02em]">
              Selected Works
            </h1>
            <p className="text-sm sm:text-base text-white/68 font-light max-w-md leading-relaxed">
              Commercial icons, master-planned townships, high-rise residences, and hospitality
              destinations across Surat, Bhavnagar, Antroli, and Dahej.
            </p>
          </div>

          {/* Filter Rail: Status Underline Tabs + Region Selector */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div
              role="tablist"
              aria-label="Filter projects by status"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.24em] uppercase"
            >
              {STATUS_FILTERS.map((f) => {
                const active = statusFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(f)}
                    className={`relative pb-1.5 whitespace-nowrap cursor-pointer transition-colors ${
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

            <div className="flex flex-wrap items-center gap-2">
              {regions.map((r) => {
                const active = regionFilter === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`px-3.5 py-1.5 rounded-full text-[9px] tracking-[0.2em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#e2ba70] text-[#0b0a09] font-semibold'
                        : 'border border-white/15 text-white/60 hover:border-[#e2ba70]/50 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FLAGSHIP FEATURE (AXIAA AVENUE) ==================== */}
      {flagship && (
        <section className="px-6 sm:px-10 md:px-16 py-16 sm:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <Link
              to={`/projects/${getProjectSlug(flagship)}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end"
            >
              <div className="lg:col-span-8 aspect-[16/9] overflow-hidden bg-[#16120f] relative">
                <img
                  src={flagship.image}
                  alt={`${flagship.name} — ${flagship.location}`}
                  className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807]/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[9px] font-semibold tracking-[0.24em] uppercase">
                  Flagship Feature
                </span>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <p className="text-[10px] tracking-[0.34em] uppercase text-[#e2ba70]">
                  {formatProjectStatus(flagship)} · {flagship.type}
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors leading-[0.96]">
                  {flagship.name}
                </h2>
                <p className="flex items-center gap-2 text-xs text-white/65">
                  <MapPin className="w-3.5 h-3.5 text-[#e2ba70]" />
                  <span>{flagship.location}</span>
                </p>
                <p className="text-sm text-white/75 font-light pt-2 border-t border-white/12">
                  {flagship.specs}
                </p>
                <span className="inline-flex items-center gap-2 pt-2 text-[10px] tracking-[0.26em] uppercase text-[#f5d48e]">
                  <span>View Project Monograph</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ==================== EDITORIAL MOSAIC (Varied 2-col & 3-col rhythm) ==================== */}
      <section className="px-6 sm:px-10 md:px-16 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto">
          {galleryProjects.length === 0 ? (
            <div className="py-24 text-center space-y-4">
              <p className="font-display text-3xl text-white/80">No projects match this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setRegionFilter('All Regions');
                }}
                className="px-6 py-2.5 rounded-full border border-[#e2ba70]/50 text-[10px] tracking-[0.24em] uppercase text-[#f5d48e] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
              {galleryProjects.map((project, idx) => {
                // Alternating editorial spans: wide pair (7/5), then reverse (5/7), then balanced (4/4/4)
                const mod = idx % 7;
                let spanClass = 'md:col-span-6 lg:col-span-4';
                let aspectClass = 'aspect-[16/10]';
                if (mod === 0) {
                  spanClass = 'md:col-span-7';
                  aspectClass = 'aspect-[16/10]';
                } else if (mod === 1) {
                  spanClass = 'md:col-span-5';
                  aspectClass = 'aspect-[4/3.6]';
                } else if (mod === 2) {
                  spanClass = 'md:col-span-5';
                  aspectClass = 'aspect-[4/3.6]';
                } else if (mod === 3) {
                  spanClass = 'md:col-span-7';
                  aspectClass = 'aspect-[16/10]';
                }

                const MotionArticle = prefersReduced ? 'article' : motion.article;
                const motionProps = prefersReduced
                  ? {}
                  : {
                      initial: { opacity: 0, y: 18 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 'some' },
                      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    };

                return (
                  <MotionArticle
                    key={`${project.id}-${project.name}`}
                    className={`${spanClass} group flex flex-col`}
                    {...motionProps}
                  >
                    <Link to={`/projects/${getProjectSlug(project)}`} className="block h-full flex flex-col">
                      <div className={`relative ${aspectClass} overflow-hidden bg-[#15120f] mb-4`}>
                        <img
                          src={project.image}
                          alt={`${project.name} — ${project.location}`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807]/65 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 text-[9px] tracking-[0.26em] uppercase text-[#f5d48e]">
                          {formatProjectStatus(project)}
                        </span>
                      </div>

                      <div className="border-b border-white/10 pb-5 flex-1 flex flex-col justify-between">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-2xl sm:text-3xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors leading-snug">
                            {project.name}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-white/35 group-hover:text-[#e2ba70] shrink-0 transition-colors" />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-white/58 font-light">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-[#e2ba70]/85" />
                            {project.location}
                          </span>
                          <span className="truncate max-w-[60%]">{project.specs}</span>
                        </div>
                      </div>
                    </Link>
                  </MotionArticle>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
    </main>
  );
};

export default ProjectsPage;
