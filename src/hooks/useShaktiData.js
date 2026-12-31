import { useEffect, useState } from 'react';
import { shaktiApi } from '../services/api';
import { projectsData as STATIC_PROJECTS } from '../data/projects';
import {
  COMPANY_INFO as STATIC_COMPANY,
  LEADERSHIP as STATIC_LEADERSHIP,
  MILESTONES as STATIC_MILESTONES,
} from '../data/shaktiProfile';

const HAS_API = Boolean((import.meta.env.VITE_API_BASE_URL || '').trim());

function normalizeApiProject(p, idx) {
  const localMatch = STATIC_PROJECTS.find(
    (s) => s.name.toLowerCase() === String(p.name || '').toLowerCase()
  );
  const galleryImages = Array.isArray(p.gallery_images)
    ? p.gallery_images.map((g) => (typeof g === 'string' ? g : g?.image)).filter(Boolean)
    : [];
  const altImage = galleryImages[0] || localMatch?.altImage || null;

  return {
    id: p.id ?? localMatch?.id ?? idx + 1,
    slug: p.slug,
    pdfPage: localMatch?.pdfPage ?? null,
    name: p.name || localMatch?.name || 'Shakti Project',
    location: p.location || localMatch?.location || 'Gujarat',
    region: p.region || localMatch?.region || 'Surat',
    type: p.category || localMatch?.type || 'Real Estate Development',
    status: p.status || localMatch?.status || 'Completed',
    year: p.year || localMatch?.year || '',
    specs: p.specifications || p.area || localMatch?.specs || '',
    shortDescription: p.short_description || '',
    description: p.description || '',
    image: p.image || p.featured_image_url || localMatch?.image || '',
    altImage,
    galleryImages,
    note: localMatch?.note || null,
    isFeatured: Boolean(p.is_featured),
  };
}

function upsertMeta(attr, key, value) {
  if (!value) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Hydrates Projects, Company Overview, Testimonials, and SEO meta tags from the
 * existing Django REST API when VITE_API_BASE_URL is configured, while falling back
 * cleanly to the verified official Shakti Corporation PDF data with zero errors.
 */
export function useShaktiData() {
  const [projects, setProjects] = useState(STATIC_PROJECTS);
  const [companyInfo, setCompanyInfo] = useState(STATIC_COMPANY);
  const [milestones, setMilestones] = useState(STATIC_MILESTONES);
  const [leadership, setLeadership] = useState(STATIC_LEADERSHIP);
  const [testimonials, setTestimonials] = useState([]);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    if (!HAS_API) return undefined;
    let cancelled = false;

    async function load() {
      const [projRes, compRes, testRes, seoRes] = await Promise.allSettled([
        shaktiApi.getProjects(),
        shaktiApi.getCompanyOverview(),
        shaktiApi.getTestimonials(),
        shaktiApi.getPageSEO('home'),
      ]);

      if (cancelled) return;
      let anySuccess = false;

      if (projRes.status === 'fulfilled') {
        const list = Array.isArray(projRes.value)
          ? projRes.value
          : Array.isArray(projRes.value?.results)
          ? projRes.value.results
          : [];
        if (list.length > 0) {
          anySuccess = true;
          // Merge API records with static archive so existing PDF projects remain visible if backend only holds a subset
          const mapped = list.map(normalizeApiProject);
          const apiNames = new Set(mapped.map((m) => m.name.toLowerCase()));
          const remainingStatic = STATIC_PROJECTS.filter(
            (sp) => !apiNames.has(sp.name.toLowerCase())
          );
          setProjects([...mapped, ...remainingStatic]);
        }
      }

      if (compRes.status === 'fulfilled' && compRes.value) {
        anySuccess = true;
        const { profile, leadership: apiLeaders, milestones: apiMilestones } = compRes.value;
        if (profile) {
          setCompanyInfo((prev) => ({
            ...prev,
            name: profile.company_name || prev.name,
            tagline: profile.tagline || prev.tagline,
            overviewText: profile.about_us || prev.overviewText,
            contact: {
              ...prev.contact,
              phoneDisplay: profile.phone || prev.contact.phoneDisplay,
              phoneHref: profile.phone
                ? `tel:${String(profile.phone).replace(/\s+/g, '')}`
                : prev.contact.phoneHref,
              email: profile.email || prev.contact.email,
              emailHref: profile.email ? `mailto:${profile.email}` : prev.contact.emailHref,
              addressLines: profile.address
                ? String(profile.address).split(',').map((s) => s.trim()).filter(Boolean)
                : prev.contact.addressLines,
            },
          }));
        }
        if (Array.isArray(apiLeaders) && apiLeaders.length > 0) {
          setLeadership(
            apiLeaders.map((l, idx) => ({
              name: l.name,
              role: l.role,
              image:
                l.profile_image ||
                l.image_url ||
                STATIC_LEADERSHIP[idx]?.image ||
                '/assets/pdf/company/bipinbhai-gadhiya.webp',
              pdfPage: STATIC_LEADERSHIP[idx]?.pdfPage ?? 6,
            }))
          );
        }
        if (Array.isArray(apiMilestones) && apiMilestones.length > 0) {
          setMilestones(
            apiMilestones.map((m, idx) => ({
              value: m.value,
              label: m.label,
              sub: STATIC_MILESTONES[idx]?.sub || 'Verified milestone',
              pdfPage: STATIC_MILESTONES[idx]?.pdfPage ?? 5,
            }))
          );
        }
      }

      if (testRes.status === 'fulfilled') {
        const list = Array.isArray(testRes.value)
          ? testRes.value
          : Array.isArray(testRes.value?.results)
          ? testRes.value.results
          : [];
        if (list.length > 0) {
          anySuccess = true;
          setTestimonials(list);
        }
      }

      if (seoRes.status === 'fulfilled' && seoRes.value) {
        anySuccess = true;
        const seo = seoRes.value;
        if (seo.meta_title) document.title = seo.meta_title;
        upsertMeta('name', 'description', seo.meta_description);
        upsertMeta('name', 'keywords', seo.keywords);
        upsertMeta('property', 'og:title', seo.og_title || seo.meta_title);
        upsertMeta('property', 'og:description', seo.og_description || seo.meta_description);
        if (seo.og_image) upsertMeta('property', 'og:image', seo.og_image);
        if (seo.robots) upsertMeta('name', 'robots', seo.robots);
      }

      if (anySuccess) setApiConnected(true);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    projects,
    companyInfo,
    milestones,
    leadership,
    testimonials,
    apiConnected,
    hasApiConfigured: HAS_API,
  };
}
