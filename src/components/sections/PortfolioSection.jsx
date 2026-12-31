import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Expand, MapPin, X } from 'lucide-react';
import { projectsData as DEFAULT_PROJECTS } from '../../data/projects';

const FILTERS = ['All', 'Completed', 'Ongoing', 'Upcoming'];

/**
 * Complete Shakti Corporation Portfolio (23 verified developments + live Django API sync).
 * Uses a native accessible <dialog> lightbox with closedby="any" + pointer light-dismiss fallback.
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
      className="relative z-20 scroll-mt-20 bg-[#0b0908] border-t border-white/10 text-[#faf7f2] py-20 sm:py-28 px-5 sm:px-10 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-3">
              Projects Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#fffaf2] leading-[0.98]"
            >
              Shakti Corporation Developments
            </h2>
            <p className="text-sm text-white/65 font-light mt-3 max-w-2xl">
              Complete archive of {projects.length} developments across Surat, Bhavnagar, Antroli,
              and Dahej / Bharuch — verified against the official Shakti Corporation profile.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by status"
            className="flex flex-wrap gap-2"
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
                  className={`px-4 py-2 rounded-full text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#e2ba70] text-[#0b0a09] font-semibold'
                      : 'border border-white/15 text-white/75 hover:border-[#e2ba70]/60 hover:text-white'
                  }`}
                >
                  {f} ({counts[f]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleProjects.map((project, idx) => (
            <article
              key={`${project.id}-${project.name}`}
              className="group bg-[#13100d] border border-white/10 hover:border-[#e2ba70]/50 transition-colors rounded-sm overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => openProject(project)}
                className="relative aspect-[16/9] overflow-hidden bg-[#1b1612] w-full text-left cursor-pointer"
                aria-label={`View details for ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.location}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0908]/75 via-transparent to-transparent" />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] tracking-[0.2em] uppercase backdrop-blur-md border ${
                    project.status === 'Upcoming'
                      ? 'bg-[#e2ba70]/90 text-[#0b0a09] border-[#e2ba70]'
                      : project.status === 'Ongoing'
                      ? 'bg-[#0c0a09]/75 text-[#f5d48e] border-[#e2ba70]/45'
                      : 'bg-[#0c0a09]/75 text-white/90 border-white/25'
                  }`}
                >
                  {project.status === 'Completed' && project.year
                    ? `Completed · ${project.year}`
                    : project.status}
                </span>
                <span className="absolute bottom-3 right-3 p-1.5 rounded-full bg-[#0b0908]/65 border border-white/20 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-2xl font-normal text-[#fffaf2] leading-snug">
                      {project.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.2em] text-white/35 tabular-nums pt-1 shrink-0">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-white/65 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#e2ba70]/85 shrink-0" />
                    <span>{project.location}</span>
                  </p>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#e2ba70]/85 mt-3">
                    {project.type}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <p className="text-xs text-white/80 font-light">{project.specs}</p>
                  {project.pdfPage && (
                    <span className="text-[9px] tracking-[0.18em] uppercase text-white/35 shrink-0">
                      P{project.pdfPage}
                    </span>
                  )}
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
