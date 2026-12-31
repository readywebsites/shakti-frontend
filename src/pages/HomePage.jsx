import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ArrowUpRight, Compass, RotateCcw } from 'lucide-react';

import Loader from '../components/Loader';
import StoryOverlay from '../components/three/StoryOverlay';
import StaticShowcaseFallback from '../components/three/StaticShowcaseFallback';
import CanvasErrorBoundary from '../components/three/CanvasErrorBoundary';
import AnimatedStat from '../components/AnimatedStat';
import SiteFooter from '../components/SiteFooter';
import { STORY_CHAPTERS } from '../data/storyChapters';
import { detectGpuProfile, getQualitySettings } from '../utils/gpuTier';
import { useMediaFlag } from '../hooks/useMediaFlag';

const ArchitecturalWorld = lazy(() => import('../components/three/ArchitecturalWorld'));
const CameraRig = lazy(() => import('../components/three/CameraRig'));

gsap.registerPlugin(ScrollTrigger);

const GATEWAY_LINKS = [
  {
    index: '01',
    to: '/about',
    label: 'About Shakti',
    title: 'Our Legacy & Vision',
    description: 'From our founding in 2007 to 1.52 M+ sq. ft. delivered across Gujarat.',
    image: '/assets/pdf/company/we-make-land-matter.webp',
  },
  {
    index: '02',
    to: '/projects',
    label: 'Portfolio',
    title: 'Curated Developments',
    description: 'Explore Axiaa Avenue, The Capital, Shakti Lake City, and 20+ landmarks.',
    image: '/assets/pdf/projects/04-the-capital.webp',
  },
  {
    index: '03',
    to: '/contact',
    label: 'Enquiries',
    title: 'Begin a Conversation',
    description: 'Connect with our corporate team in Surat for commercial & residential opportunities.',
    image: '/assets/pdf/company/shakti-office-sunset.webp',
  },
];

/**
 * HOME PAGE (/)
 * Restores the exact original Axiaa Avenue 3D cinematic experience (960vh track,
 * untouched GLB, exact CameraRig + ArchitecturalWorld + Lenis/ScrollTrigger sync),
 * followed by a serene closing brand gateway linking cleanly to /about, /projects, and /contact.
 */
const HomePage = ({ companyInfo, milestones = [], onOpenEnquiry }) => {
  const [loading, setLoading] = useState(true);
  const [gpuProfile] = useState(() => detectGpuProfile());
  const [forceFallback, setForceFallback] = useState(() => !gpuProfile.webgl);
  const [contextLost, setContextLost] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [inStoryZone, setInStoryZone] = useState(true);
  const [freeMode, setFreeMode] = useState(false);

  const isMobile = useMediaFlag('(max-width: 767px)');
  const reducedMotion = useMediaFlag('(prefers-reduced-motion: reduce)');

  const quality = useMemo(
    () => getQualitySettings(gpuProfile.tier, isMobile),
    [gpuProfile.tier, isMobile]
  );

  const use3D = gpuProfile.webgl && !forceFallback && !contextLost;

  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const trackRef = useRef(null);
  const lastUiTickRef = useRef(0);

  // Exact original Lenis + GSAP ScrollTrigger scrub strictly bound to the 960vh story track,
  // with safe cleanup + refresh so returning from /about, /projects, or /contact always resets cleanly.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    // Kill any leftover trigger from a previous mount (StrictMode or route switch)
    ScrollTrigger.getById('axiaa-story-scroll')?.kill();
    window.scrollTo({ top: 0, behavior: 'instant' });
    scrollProgressRef.current = 0;

    const lenis = new Lenis({
      duration: reducedMotion ? 0.35 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;
    lenis.scrollTo(0, { immediate: true });

    const updateZone = () => {
      const y = window.scrollY;
      const el = trackRef.current;
      const storyEndY = el ? Math.max(0, el.offsetHeight - window.innerHeight * 0.45) : 0;
      const inside = y < storyEndY;
      setInStoryZone((prev) => (prev === inside ? prev : inside));
      if (!inside) setFreeMode(false);
    };

    const onLenisScroll = () => {
      ScrollTrigger.update();
      updateZone();
    };
    lenis.on('scroll', onLenisScroll);

    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const scrubObj = { p: 0 };
    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'axiaa-story-scroll',
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? 0.12 : 0.9,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const now = performance.now();
          if (now - lastUiTickRef.current > 24 || self.progress <= 0.005 || self.progress >= 0.995) {
            lastUiTickRef.current = now;
            setScrollProgress(self.progress);
          }
        },
      },
    });
    tl.to(scrubObj, { p: 1, ease: 'none', duration: 1 });

    // Ensure ScrollTrigger measures exact track bounds after route mount settles
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      updateZone();
    });

    window.addEventListener('resize', updateZone, { passive: true });
    updateZone();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateZone);
      tl.scrollTrigger?.kill();
      tl.kill();
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      if (window.lenis === lenis) delete window.lenis;
    };
  }, [reducedMotion]);

  const jumpToChapter = useCallback(
    (normalizedProgress) => {
      setFreeMode(false);
      const track = trackRef.current;
      const trackMax = track
        ? Math.max(0, track.offsetHeight - window.innerHeight)
        : Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = normalizedProgress * trackMax;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(targetY, { duration: normalizedProgress === 0 ? 1.3 : 1.65 });
      } else {
        window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleCanvasCreated = useCallback(({ gl }) => {
    const dom = gl.domElement;
    const onLost = (e) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);
    dom.addEventListener('webglcontextlost', onLost, false);
    dom.addEventListener('webglcontextrestored', onRestored, false);
  }, []);

  const activeChapter = useMemo(() => {
    let best = STORY_CHAPTERS[0];
    let minDist = Infinity;
    for (const ch of STORY_CHAPTERS) {
      const mid = (ch.visibleRange[0] + ch.visibleRange[1]) * 0.5;
      const d = Math.abs(scrollProgress - mid);
      if (d < minDist) {
        minDist = d;
        best = ch;
      }
    }
    return best;
  }, [scrollProgress]);

  const handleLoaderDone = useCallback(() => setLoading(false), []);
  const topMilestones = milestones.slice(0, 4);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" webglSupported={use3D} onComplete={handleLoaderDone} />
        )}
      </AnimatePresence>

      <main className="relative w-full bg-[#0b0908] text-[#faf7f2]">
        {/* ==================== ORIGINAL 960vh 3D CONTINUOUS ARCHITECTURAL STORY TRACK ==================== */}
        <div ref={trackRef} className="relative w-full h-[960vh]">
          {use3D ? (
            <CanvasErrorBoundary
              onError={() => setForceFallback(true)}
              fallback={<StaticShowcaseFallback scrollProgress={scrollProgress} />}
            >
              <div
                className={`fixed inset-0 z-0 transition-opacity duration-500 ${
                  inStoryZone ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                aria-hidden="true"
              >
                <Canvas
                  shadows={quality.shadows ? 'soft' : false}
                  dpr={quality.dpr}
                  camera={{
                    position: [21.0, 2.85, 25.0],
                    fov: isMobile ? 64 : 43,
                    near: 0.1,
                    far: 380,
                  }}
                  gl={{
                    antialias: gpuProfile.tier !== 'low',
                    powerPreference: 'high-performance',
                    toneMapping: 4, // ACESFilmicToneMapping
                    toneMappingExposure: 1.04,
                  }}
                  onCreated={handleCanvasCreated}
                >
                  <Suspense fallback={null}>
                    <ArchitecturalWorld
                      quality={quality}
                      reducedMotion={reducedMotion}
                      progressRef={scrollProgressRef}
                    />
                    <CameraRig
                      progressRef={scrollProgressRef}
                      freeMode={freeMode}
                      isMobile={isMobile}
                      reducedMotion={reducedMotion}
                      allowDrift={gpuProfile.tier !== 'low'}
                    />
                  </Suspense>
                </Canvas>
              </div>
            </CanvasErrorBoundary>
          ) : (
            <div className={inStoryZone ? 'opacity-100' : 'opacity-0 pointer-events-none'}>
              <StaticShowcaseFallback
                scrollProgress={scrollProgress}
                onRetry3D={
                  gpuProfile.webgl
                    ? () => {
                        setContextLost(false);
                        setForceFallback(false);
                      }
                    : undefined
                }
              />
            </div>
          )}

          {/* Minimal Editorial Overlays synchronized with 3D chapters */}
          {inStoryZone && !freeMode && (
            <StoryOverlay
              scrollProgress={scrollProgress}
              onJumpToChapter={jumpToChapter}
              onOpenEnquiry={onOpenEnquiry}
              milestones={milestones}
              companyInfo={companyInfo}
              reducedMotion={reducedMotion}
            />
          )}

          {/* Right-Edge Vertical Chapter Rail (Desktop, story zone only) */}
          {inStoryZone && (
            <aside
              aria-label="Chapter progress"
              className="hidden md:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4"
            >
              {STORY_CHAPTERS.map((ch) => {
                const active = activeChapter.id === ch.id && !freeMode;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.scrollTarget)}
                    aria-label={`Jump to ${ch.navLabel}`}
                    className="group flex items-center gap-3 cursor-pointer"
                  >
                    <span
                      className={`text-[9px] tracking-[0.28em] uppercase transition-all duration-300 ${
                        active
                          ? 'opacity-100 text-[#f2d8a7] translate-x-0'
                          : 'opacity-0 translate-x-2 text-white/75 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                      style={{ textShadow: '0 1px 8px rgba(0,0,0,0.85)' }}
                    >
                      {ch.navLabel}
                    </span>
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        active
                          ? 'w-2 h-2 bg-[#e2ba70] shadow-[0_0_12px_rgba(226,186,112,0.85)]'
                          : 'w-1.5 h-1.5 bg-white/40 group-hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
            </aside>
          )}

          {/* Minimal Bottom Utility Bar */}
          {inStoryZone && (
            <div className="fixed bottom-4 sm:bottom-5 left-4 sm:left-9 right-4 sm:right-9 z-30 flex items-center justify-between pointer-events-none">
              {use3D ? (
                <button
                  type="button"
                  onClick={() => setFreeMode((v) => !v)}
                  className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0a0908]/68 backdrop-blur-md border border-white/15 text-[10px] tracking-[0.2em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f2d8a7] transition-colors cursor-pointer"
                >
                  {freeMode ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5 text-[#e2ba70]" />
                      <span>Resume Tour</span>
                    </>
                  ) : (
                    <>
                      <Compass className="w-3.5 h-3.5 text-[#e2ba70]" />
                      <span>Explore 360°</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#0a0908]/60 backdrop-blur-md border border-white/10 text-[9px] tracking-[0.2em] uppercase text-white/65">
                  Lightweight View
                </span>
              )}

              <div className="flex items-center gap-3 text-[10px] tracking-[0.26em] uppercase text-white/70 tabular-nums bg-[#0a0908]/60 backdrop-blur-sm px-3.5 py-2 rounded-full border border-white/10">
                <span>{freeMode ? 'Drag • Zoom' : `${activeChapter.index} / 05`}</span>
                <div className="w-12 sm:w-16 h-[1.5px] bg-white/20 overflow-hidden rounded-full">
                  <div
                    className="h-full bg-[#e2ba70] transition-all duration-100"
                    style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ==================== CLOSING BRAND SECTION & PAGE GATEWAYS ==================== */}
        <section
          aria-labelledby="home-gateway-heading"
          className="relative z-20 min-h-[85vh] flex flex-col justify-center bg-[#0b0908] border-t border-[#e2ba70]/20 px-6 sm:px-10 md:px-16 py-28 sm:py-36"
        >
          <div className="max-w-7xl mx-auto w-full space-y-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/12">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#e2ba70] mb-4">
                  <span className="w-8 h-[1px] bg-[#e2ba70]" />
                  Shakti Corporation · Since {companyInfo.since}
                </p>
                <h2
                  id="home-gateway-heading"
                  className="font-display text-[clamp(2.9rem,6.4vw,5.6rem)] font-light text-[#fffaf2] leading-[0.92]"
                >
                  {companyInfo.tagline}.
                </h2>
                <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed mt-5 max-w-xl">
                  {companyInfo.overviewText}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/projects"
                  className="px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors"
                >
                  Explore Projects
                </Link>
                <button
                  type="button"
                  onClick={() => jumpToChapter(0)}
                  className="px-6 py-3.5 rounded-full border border-white/25 text-[10px] tracking-[0.24em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors cursor-pointer"
                >
                  Replay 3D Tour
                </button>
              </div>
            </div>

            {topMilestones.length > 0 && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-6">
                {topMilestones.map((m) => (
                  <div key={m.label} className="border-t border-[#e2ba70]/35 pt-5">
                    <p className="font-display text-4xl sm:text-5xl font-light text-[#f5d48e] leading-none">
                      <AnimatedStat value={m.value} />
                    </p>
                    <p className="text-[10px] tracking-[0.24em] uppercase text-white/70 mt-3">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* 3 elegant page portals to /about, /projects, and /contact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {GATEWAY_LINKS.map((item) => (
                <Link key={item.to} to={item.to} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#16120f] mb-5 border border-white/10 group-hover:border-[#e2ba70]/55 transition-colors">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.045] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[10px] tracking-[0.32em] uppercase text-[#f5d48e]">
                      {item.index} · {item.label}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-3xl font-light text-[#fffaf2] group-hover:text-[#f5d48e] transition-colors">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#e2ba70] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-white/60 font-light mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter companyInfo={companyInfo} onOpenEnquiry={onOpenEnquiry} />
      </main>
    </>
  );
};

export default HomePage;
