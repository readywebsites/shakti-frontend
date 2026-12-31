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
 * Preserves the complete Axiaa Avenue 3D architectural film experience (GLB untouched),
 * followed by a concise editorial gateway directing visitors cleanly to /about, /projects, and /contact.
 */
const HomePage = ({ companyInfo, milestones, onOpenEnquiry }) => {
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
  const postStoryProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const trackRef = useRef(null);
  const lastUiTickRef = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.35 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    const updateZone = () => {
      const y = window.scrollY;
      const track = trackRef.current;
      const storyEndY = track ? Math.max(0, track.offsetHeight - window.innerHeight * 0.45) : 0;
      const inside = y < storyEndY;
      setInStoryZone((prev) => (prev === inside ? prev : inside));
      if (!inside) {
        setFreeMode(false);
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        postStoryProgressRef.current = Math.min(
          1,
          Math.max(0, (y - storyEndY) / Math.max(1, maxScroll - storyEndY))
        );
      } else {
        postStoryProgressRef.current = 0;
      }
    };

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateZone();
    });
    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const scrubObj = { p: 0 };
    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'axiaa-story-scroll',
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? 0.1 : 1.05,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const now = performance.now();
          if (now - lastUiTickRef.current > 20 || self.progress <= 0.005 || self.progress >= 0.995) {
            lastUiTickRef.current = now;
            setScrollProgress(self.progress);
          }
        },
      },
    });
    tl.to(scrubObj, { p: 1, ease: 'none', duration: 1 });
    window.addEventListener('resize', updateZone, { passive: true });
    updateZone();

    return () => {
      window.removeEventListener('resize', updateZone);
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      delete window.lenis;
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
    const exact = STORY_CHAPTERS.find(
      (ch) => scrollProgress >= ch.visibleRange[0] && scrollProgress <= ch.visibleRange[1]
    );
    if (exact) return exact;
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

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" webglSupported={use3D} onComplete={handleLoaderDone} />
        )}
      </AnimatePresence>

      <main className="relative w-full bg-[#0b0908] text-[#faf7f2]">
        {/* Persistent live 3D Axiaa Avenue world strictly on the Home experience */}
        {use3D ? (
          <CanvasErrorBoundary
            onError={() => setForceFallback(true)}
            fallback={<StaticShowcaseFallback scrollProgress={scrollProgress} />}
          >
            <div
              className="fixed inset-0 z-0 transition-opacity duration-700 pointer-events-none"
              style={{ opacity: inStoryZone ? 1 : 0.38 }}
              aria-hidden="true"
            >
              <Canvas
                shadows={quality.shadows ? 'soft' : false}
                dpr={quality.dpr}
                camera={{
                  position: [19.2, 3.25, 33.8],
                  fov: isMobile ? 64 : 41,
                  near: 0.1,
                  far: 420,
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
                    postStoryProgressRef={postStoryProgressRef}
                    postStoryMode={!inStoryZone}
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
          <div
            className="fixed inset-0 z-0 transition-opacity duration-700 pointer-events-none"
            style={{ opacity: inStoryZone ? 1 : 0.32 }}
          >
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

        {/* ==================== 3D CONTINUOUS ARCHITECTURAL STORY TRACK ==================== */}
        <div ref={trackRef} className="relative w-full h-[1120vh]">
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

        {/* ==================== CONCISE EDITORIAL BRAND GATEWAY (Links to separate pages) ==================== */}
        <section
          aria-labelledby="home-gateway-heading"
          className="relative z-20 border-t border-white/12 px-6 sm:px-10 md:px-16 py-24 sm:py-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,9,8,0.58) 0%, rgba(11,9,8,0.92) 45%, rgba(9,8,7,0.98) 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-white/12 mb-14">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 text-[10px] tracking-[0.42em] uppercase text-[#e2ba70] mb-4">
                  <span className="w-8 h-[1px] bg-[#e2ba70]" />
                  Shakti Corporation · Since {companyInfo.since}
                </p>
                <h2
                  id="home-gateway-heading"
                  className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-light text-[#fffaf2] leading-[0.94]"
                >
                  {companyInfo.tagline}.
                </h2>
                <p className="text-sm sm:text-base text-white/72 font-light leading-relaxed mt-4 max-w-xl">
                  {companyInfo.overviewText}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to="/projects"
                  className="px-7 py-3.5 rounded-full bg-[#e2ba70] text-[#0b0a09] text-[10px] font-semibold tracking-[0.24em] uppercase hover:bg-[#f2d8a7] transition-colors"
                >
                  View Portfolio
                </Link>
                <button
                  type="button"
                  onClick={() => jumpToChapter(0)}
                  className="px-6 py-3.5 rounded-full border border-white/25 text-[10px] tracking-[0.24em] uppercase text-white/85 hover:border-[#e2ba70] hover:text-[#f5d48e] transition-colors cursor-pointer"
                >
                  Replay Film
                </button>
              </div>
            </div>

            {/* 3 distinct portal doorways to /about, /projects, and /contact */}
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
