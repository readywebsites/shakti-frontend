import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Compass, RotateCcw } from 'lucide-react';

import Navbar from './components/Navbar';
import Loader from './components/Loader';
import StoryOverlay from './components/three/StoryOverlay';
import StaticShowcaseFallback from './components/three/StaticShowcaseFallback';
import CanvasErrorBoundary from './components/three/CanvasErrorBoundary';
import EnquiryModal from './components/EnquiryModal';
import { STORY_CHAPTERS } from './data/storyChapters';
import { detectGpuProfile, getQualitySettings } from './utils/gpuTier';
import { useShaktiData } from './hooks/useShaktiData';

// Lazy-load 3D world & below-the-fold editorial sections for fast initial boot
const ArchitecturalWorld = lazy(() => import('./components/three/ArchitecturalWorld'));
const CameraRig = lazy(() => import('./components/three/CameraRig'));
const CompanySection = lazy(() => import('./components/sections/CompanySection'));
const PortfolioSection = lazy(() => import('./components/sections/PortfolioSection'));
const VisionContactSection = lazy(() => import('./components/sections/VisionContactSection'));

gsap.registerPlugin(ScrollTrigger);

function useMediaFlag(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function SectionSkeleton() {
  return <div className="min-h-[240px] bg-[#0b0908]" aria-hidden="true" />;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [gpuProfile] = useState(() => detectGpuProfile());
  const [forceFallback, setForceFallback] = useState(() => !gpuProfile.webgl);
  const [contextLost, setContextLost] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [inStoryZone, setInStoryZone] = useState(true);
  const [bgPhase, setBgPhase] = useState('story');
  const [activeNav, setActiveNav] = useState('home');
  const [freeMode, setFreeMode] = useState(false);
  const [enquiryState, setEnquiryState] = useState({ open: false, project: 'Axiaa Avenue' });

  const { projects, companyInfo, milestones, leadership, testimonials } = useShaktiData();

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

  // Unified Lenis + GSAP ScrollTrigger scrub strictly bound to the 960vh 3D story track
  // so below-the-fold sections NEVER alter camera choreography or chapter timing.
  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.35 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    const updateZoneAndNav = () => {
      const y = window.scrollY;
      const track = trackRef.current;
      const storyEndY = track ? Math.max(0, track.offsetHeight - window.innerHeight * 0.45) : 0;
      const inside = y < storyEndY;
      setInStoryZone((prev) => (prev === inside ? prev : inside));
      if (!inside) setFreeMode(false);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (inside) {
        postStoryProgressRef.current = 0;
        setBgPhase((prev) => (prev === 'story' ? prev : 'story'));
        setActiveNav('home');
      } else {
        postStoryProgressRef.current = Math.min(1, Math.max(0, (y - storyEndY) / Math.max(1, maxScroll - storyEndY)));
        const contactEl = document.getElementById('contact-footer');
        const portfolioEl = document.getElementById('portfolio');
        const companyEl = document.getElementById('company');
        const marker = window.innerHeight * 0.55;
        if (contactEl && contactEl.getBoundingClientRect().top <= marker) {
          setActiveNav('contact');
          setBgPhase((prev) => (prev === 'contact' ? prev : 'contact'));
        } else if (portfolioEl && portfolioEl.getBoundingClientRect().top <= marker) {
          setActiveNav('projects');
          setBgPhase((prev) => (prev === 'portfolio' ? prev : 'portfolio'));
        } else if (companyEl && companyEl.getBoundingClientRect().top <= marker) {
          setActiveNav('about');
          setBgPhase((prev) => (prev === 'about' ? prev : 'about'));
        } else {
          setActiveNav('about');
          setBgPhase((prev) => (prev === 'about' ? prev : 'about'));
        }
      }
    };

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateZoneAndNav();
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
    window.addEventListener('resize', updateZoneAndNav, { passive: true });
    updateZoneAndNav();

    return () => {
      window.removeEventListener('resize', updateZoneAndNav);
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      delete window.lenis;
    };
  }, [reducedMotion]);

  // Smooth jump to any normalized chapter inside the 960vh 3D story track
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

  // Smooth jump to below-the-fold sections (#company, #portfolio, #contact-footer)
  const jumpToSection = useCallback(
    (sectionId) => {
      setFreeMode(false);
      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { duration: 1.4, offset: -64 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const openEnquiry = useCallback((project = 'Axiaa Avenue') => {
    setEnquiryState({ open: true, project });
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiryState((prev) => ({ ...prev, open: false }));
  }, []);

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
    // Prefer exact visibleRange match so right-rail indicator always aligns with active overlay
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
          <Loader
            key="loader"
            webglSupported={use3D}
            onComplete={handleLoaderDone}
          />
        )}
      </AnimatePresence>

      <div className="bg-[#0b0908] min-h-screen text-[#faf7f2] w-full">
        <Navbar
          scrollProgress={scrollProgress}
          inStoryZone={inStoryZone}
          activeNav={activeNav}
          onJumpToChapter={jumpToChapter}
          onJumpToSection={jumpToSection}
          onOpenEnquiry={openEnquiry}
        />

        <main className="relative w-full">
          {/* Persistent 3D architectural world staying alive seamlessly across all acts */}
          {use3D ? (
            <CanvasErrorBoundary
              onError={() => setForceFallback(true)}
              fallback={<StaticShowcaseFallback scrollProgress={scrollProgress} />}
            >
              <div
                className="fixed inset-0 z-0 transition-opacity duration-1000 pointer-events-none"
                style={{
                  opacity:
                    bgPhase === 'portfolio'
                      ? 0.16
                      : bgPhase === 'about'
                      ? 0.72
                      : 1,
                }}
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
              className="fixed inset-0 z-0 transition-opacity duration-1000 pointer-events-none"
              style={{ opacity: bgPhase === 'portfolio' ? 0.15 : bgPhase === 'about' ? 0.65 : 1 }}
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

            {/* Minimal Editorial Overlays synchronized with 3D chapters */}
            {inStoryZone && !freeMode && (
              <StoryOverlay
                scrollProgress={scrollProgress}
                onJumpToChapter={jumpToChapter}
                onJumpToSection={jumpToSection}
                onOpenEnquiry={openEnquiry}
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

          {/* ==================== CONTINUOUS CINEMATIC ACTS II–V OVER LIVE 3D WORLD ==================== */}
          <Suspense fallback={<SectionSkeleton />}>
            <CompanySection
              companyInfo={companyInfo}
              milestones={milestones}
              leadership={leadership}
              testimonials={testimonials}
            />
            <PortfolioSection projects={projects} onOpenEnquiry={openEnquiry} />
            <VisionContactSection
              companyInfo={companyInfo}
              onOpenEnquiry={openEnquiry}
              onReplayTour={() => jumpToChapter(0)}
            />
          </Suspense>
        </main>
      </div>

      {/* Native accessible <dialog> enquiry modal */}
      <EnquiryModal
        open={enquiryState.open}
        project={enquiryState.project}
        onClose={closeEnquiry}
      />
    </>
  );
}

export default App;
