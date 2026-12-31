import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Calendar, Expand, Layers, MapPin, Ruler, X } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import { findProjectBySlug, formatProjectStatus, getProjectSlug } from '../utils/projectSlug';

/**
 * PROJECT DETAIL PAGE (/projects/:slug)
 * Dynamic architectural monograph generated directly from the live API + verified project dataset.
 * Zero duplicate hardcoded project content.
 */
const ProjectDetailPage = ({ projects = [], companyInfo, onOpenEnquiry }) => {
  const { slug } = useParams();
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const dialogRef = useRef(null);

  const project = useMemo(() => findProjectBySlug(projects, slug), [projects, slug]);

  const gallery = useMemo(() => {
    if (!project) return [];
    const items = [];
    if (project.image) {
      items.push({ src: project.image, label: 'Primary Architectural View' });
    }
    if (project.altImage && project.altImage !== project.image) {
      items.push({ src: project.altImage, label: 'Secondary Elevation / Layout View' });
    }
    if (Array.isArray(project.galleryImages)) {
      project.galleryImages.forEach((img, idx) => {
        if (img && !items.some((x) => x.src === img)) {
          items.push({ src: img, label: `Gallery View ${idx + 1}` });
        }
      });
    }
    return items;
  }, [project]);

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject = currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  const related = useMemo(() => {
    if (!project) return [];
    return projects
      .filter((p) => p.id !== project.id && (p.region === project.region || p.type === project.type))
      .slice(0, 3);
  }, [projects, project]);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Shakti Corporation`;
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIdx !== null && !dialog.open) dialog.showModal();
    else if (lightboxIdx === null && dialog.open) dialog.close();
  }, [lightboxIdx]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const onClose = () => {
      dialog.returnValue = '';
      setLightboxIdx(null);
    };
    dialog.addEventListener('close', onClose);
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
        dialog.removeEventListener('close', onClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#0a0807] text-[#faf7f2] flex flex-col justify-between pt-36">
        <div className="max-w-3xl mx-auto text-center px-6 py-24 space-y-6">
          <p className="text-[10px] tracking-[0.42em] uppercase text-[#e2ba70]">404 · Not Found</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-[#fffaf2]">
            Development Not Found
          </h1>
          <p className="text-sm text-white/65 font-light">
            The project you requested could not be located in the Shakti Corporation portfolio.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>
        <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
      </main>
    );
  }

  const highlights = [
    { icon: Building2, label: 'Category', value: project.type },
    { icon: Calendar, label: 'Status', value: formatProjectStatus(project) },
    { icon: Ruler, label: 'Specifications', value: project.specs },
    { icon: MapPin, label: 'Location', value: project.location },
    { icon: Layers, label: 'Region', value: project.region },
  ].filter((h) => Boolean(h.value));

  return (
    <main className="min-h-screen bg-[#0a0807] text-[#faf7f2]">
      {/* ==================== FULL-BLEED PROJECT HERO ==================== */}
      <section className="relative min-h-[78vh] w-full flex flex-col justify-between overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} — ${project.location}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,8,7,0.72) 0%, rgba(10,8,7,0.18) 38%, rgba(10,8,7,0.88) 100%)',
          }}
        />

        <div className="relative z-10 px-6 sm:px-10 md:px-16 pt-28 max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-white/80 hover:text-[#f5d48e] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
          {project.pdfPage && (
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#f0ce86]">
              Profile Page {project.pdfPage}
            </span>
          )}
        </div>

        <div className="relative z-10 px-6 sm:px-10 md:px-16 pb-14 sm:pb-20 max-w-7xl w-full mx-auto">
          <p className="text-[10px] tracking-[0.38em] uppercase text-[#f0ce86] mb-3">
            {formatProjectStatus(project)} · {project.type}
          </p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.2rem)] font-light text-[#fffaf2] leading-[0.9] max-w-4xl">
            {project.name}
          </h1>
          <p className="flex items-center gap-2 text-sm text-white/82 mt-4">
            <MapPin className="w-4 h-4 text-[#e2ba70]" />
            <span>{project.location}</span>
          </p>
        </div>
      </section>

      {/* ==================== OVERVIEW & SPECIFICATIONS ==================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 md:px-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70]">
              Project Overview
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] leading-tight">
              {project.shortDescription || `${project.name} — ${project.type}`}
            </h2>
            <p className="text-sm sm:text-base text-white/75 font-light leading-[1.8] max-w-2xl">
              {project.description ||
                `${project.name} is a ${String(project.type || 'real estate development').toLowerCase()} by Shakti Corporation located in ${project.location}, featuring ${project.specs}.`}
            </p>
            {project.note && (
              <p className="text-xs italic text-white/48 pt-2">{project.note}</p>
            )}

            <div className="flex flex-wrap gap-3 pt-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry?.(project.name)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors cursor-pointer"
              >
                <span>Enquire About {project.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <Link
                to={`/contact?project=${encodeURIComponent(project.name)}`}
                className="px-6 py-3.5 rounded-full border border-white/25 text-[10px] tracking-[0.24em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/12 pt-8 lg:pt-0 lg:pl-10">
            <p className="text-[10px] tracking-[0.38em] uppercase text-[#e2ba70] mb-6">
              Key Highlights
            </p>
            <dl className="divide-y divide-white/10">
              {highlights.map(({ icon: Icon, label, value }) => (
                <div key={label} className="py-4 flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-[11px] tracking-[0.16em] uppercase text-white/50 shrink-0">
                    <Icon className="w-4 h-4 text-[#e2ba70]/85" />
                    <span>{label}</span>
                  </dt>
                  <dd className="text-sm text-[#fffaf2] font-light text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE GALLERY ==================== */}
      {gallery.length > 0 && (
        <section className="py-20 sm:py-28 px-6 sm:px-10 md:px-16 bg-[#0d0a08] border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
              Architectural Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-[#fffaf2] mb-12">
              Visual Documentation
            </h2>

            <div className={`grid grid-cols-1 ${gallery.length > 1 ? 'md:grid-cols-2' : ''} gap-8`}>
              {gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#16120f] mb-3 border border-white/10 group-hover:border-[#e2ba70]/50 transition-colors">
                    <img
                      src={item.src}
                      alt={`${project.name} — ${item.label}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                    <span className="absolute bottom-3 right-3 p-2 rounded-full bg-[#0a0807]/70 border border-white/20 text-white/85 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-[10px] tracking-[0.26em] uppercase text-white/60">
                    0{idx + 1} · {item.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== PREVIOUS / NEXT PROJECT ==================== */}
      {(prevProject || nextProject) && (
        <section className="px-6 sm:px-10 md:px-16 py-14 border-b border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
            {prevProject && (
              <Link
                to={`/projects/${getProjectSlug(prevProject)}`}
                className="group flex flex-col items-start gap-2"
              >
                <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/45 group-hover:text-[#e2ba70] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous Development
                </span>
                <span className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors">
                  {prevProject.name}
                </span>
              </Link>
            )}
            {nextProject && (
              <Link
                to={`/projects/${getProjectSlug(nextProject)}`}
                className="group flex flex-col sm:items-end gap-2"
              >
                <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/45 group-hover:text-[#e2ba70] transition-colors">
                  Next Development
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors">
                  {nextProject.name}
                </span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* ==================== RELATED DEVELOPMENTS ==================== */}
      {related.length > 0 && (
        <section className="py-20 px-6 sm:px-10 md:px-16">
          <div className="max-w-7xl mx-auto">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#e2ba70] mb-3">
              Related Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-[#fffaf2] mb-10">
              Explore More Developments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${getProjectSlug(p)}`}
                  className="group block"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#15120f] mb-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[9px] tracking-[0.26em] uppercase text-[#e2ba70]">
                    {formatProjectStatus(p)}
                  </p>
                  <h3 className="font-display text-2xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors mt-1">
                    {p.name}
                  </h3>
                  <p className="text-xs text-white/55 mt-1">{p.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-label={`${project.name} gallery preview`}
        className="shakti-dialog bg-[#0a0807] border border-[#e2ba70]/35 p-0 max-w-5xl w-[calc(100%-2rem)] m-auto shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
      >
        {lightboxIdx !== null && gallery[lightboxIdx] && (
          <div className="relative">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#0a0807]/85 border border-white/25 flex items-center justify-center text-white hover:border-[#e2ba70] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={gallery[lightboxIdx].src}
              alt={`${project.name} — ${gallery[lightboxIdx].label}`}
              className="w-full max-h-[82vh] object-contain bg-[#090807]"
            />
            <div className="px-6 py-4 flex items-center justify-between text-xs text-white/70 border-t border-white/10">
              <span>{gallery[lightboxIdx].label}</span>
              {gallery.length > 1 && (
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx - 1 + gallery.length) % gallery.length)}
                    className="uppercase tracking-[0.2em] text-[10px] hover:text-[#f5d48e] cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % gallery.length)}
                    className="uppercase tracking-[0.2em] text-[10px] hover:text-[#f5d48e] cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>

      <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
    </main>
  );
};

export default ProjectDetailPage;
