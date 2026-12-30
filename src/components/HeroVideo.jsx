import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const HeroVideo = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const bgLayerRef = useRef(null);
  const midLeftRef = useRef(null);
  const midRightRef = useRef(null);
  const fgLayerRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // 1. Initial Cinematic Entrance
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgLayerRef.current,
        { scale: 1.18, opacity: 0.4 },
        { scale: 1.06, opacity: 1, duration: 2.2, ease: 'power3.out' }
      );

      // Continuous subtle breathing zoom on background
      gsap.to(bgLayerRef.current, {
        scale: 1.12,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-controlled 3D camera depth transition
      gsap.to(stageRef.current, {
        scale: 0.92,
        y: 80,
        opacity: 0.25,
        rotateX: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(midLeftRef.current, {
        y: -120,
        x: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(midRightRef.current, {
        y: -160,
        x: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    // 2. 3D Mouse-Driven Camera Parallax
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          rotateY: nx * 3.5,
          rotateX: -ny * 3.5,
          duration: 1.1,
          ease: 'power2.out',
          transformPerspective: 1400,
        });
      }

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          x: -nx * 24,
          y: -ny * 18,
          duration: 1.2,
          ease: 'power2.out',
        });
      }

      if (midLeftRef.current) {
        gsap.to(midLeftRef.current, {
          x: nx * 28,
          y: ny * 20,
          duration: 1.0,
          ease: 'power2.out',
        });
      }

      if (midRightRef.current) {
        gsap.to(midRightRef.current, {
          x: nx * 36,
          y: ny * 24,
          duration: 1.0,
          ease: 'power2.out',
        });
      }

      if (fgLayerRef.current) {
        gsap.to(fgLayerRef.current, {
          x: nx * 12,
          y: ny * 8,
          duration: 0.9,
          ease: 'power2.out',
        });
      }

      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.6,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen min-h-[720px] overflow-hidden bg-[#070708] perspective-1500"
    >
      {/* Dynamic Mouse Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full z-20 opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(201,169,110,0.16) 0%, rgba(201,169,110,0.04) 40%, transparent 70%)',
        }}
      />

      {/* 3D Camera Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-full preserve-3d flex items-center justify-center"
      >
        {/* BACKGROUND LAYER (Deepest Z) */}
        <div
          ref={bgLayerRef}
          className="absolute inset-[-6%] w-[112%] h-[112%] z-0"
          style={{ transform: 'translateZ(-80px)' }}
        >
          <img
            src="/assets/projects/upcoming/axiaa-avenue.webp"
            alt="Shakti Corporation Architectural Landmark"
            className="w-full h-full object-cover object-center brightness-[0.42] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070708]/85 via-[#070708]/35 to-[#070708]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/80 via-transparent to-[#070708]/80" />
        </div>

        {/* MIDDLE-GROUND ARCHITECTURAL DEPTH LAYERS */}
        <div
          ref={midLeftRef}
          className="hidden lg:block absolute left-[5%] bottom-[16%] w-[260px] h-[340px] z-10 rounded-sm overflow-hidden border border-white/10 shadow-2xl opacity-75"
          style={{ transform: 'translateZ(40px)' }}
        >
          <img
            src="/assets/projects/completed/the-capital.webp"
            alt="The Capital by Shakti Corporation"
            className="w-full h-full object-cover brightness-75 hover:brightness-100 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">
              Commercial
            </p>
            <p className="text-sm font-display text-white">The Capital, Bhavnagar</p>
          </div>
        </div>

        <div
          ref={midRightRef}
          className="hidden lg:block absolute right-[5%] top-[18%] w-[250px] h-[320px] z-10 rounded-sm overflow-hidden border border-white/10 shadow-2xl opacity-75"
          style={{ transform: 'translateZ(60px)' }}
        >
          <img
            src="/assets/projects/completed/lacasa-club-resort.webp"
            alt="Lacasa Club & Resort"
            className="w-full h-full object-cover brightness-75 hover:brightness-100 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">
              Hospitality • 16 Acres
            </p>
            <p className="text-sm font-display text-white">Lacasa Club & Resort</p>
          </div>
        </div>

        {/* FOREGROUND LAYER (Brand Identity & Typography) */}
        <div
          ref={fgLayerRef}
          className="relative z-30 max-w-5xl mx-auto px-6 text-center flex flex-col items-center"
          style={{ transform: 'translateZ(100px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#c9a96e]/30 bg-black/40 backdrop-blur-md mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] animate-pulse" />
            <span className="text-[11px] tracking-[0.3em] uppercase text-[#e2cb9f]">
              Established 2007 • Gujarat
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-light tracking-tight leading-[0.95] text-[#f5f3ee]"
          >
            Shakti Corporation
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent my-7"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="font-display italic text-2xl sm:text-3xl md:text-4xl text-[#c9a96e] tracking-wide"
          >
            We Make Land Matter
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="mt-5 max-w-xl text-sm sm:text-base text-[#f5f3ee]/70 font-light leading-relaxed"
          >
            Crafting landmark residential, commercial, industrial, and hospitality
            developments across Surat and Gujarat.
          </motion.p>

          {/* Hero CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-3.5 bg-[#c9a96e] text-[#070708] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#e2cb9f] transition-colors duration-300"
            >
              Explore Projects
            </a>
            <a
              href="#axiaa-avenue"
              className="px-8 py-3.5 border border-white/25 bg-black/30 backdrop-blur-md text-white text-xs font-medium tracking-[0.2em] uppercase hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors duration-300"
            >
              Axiaa Avenue
            </a>
          </motion.div>
        </div>
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase text-white/50">
          Scroll to Explore
        </span>
        <div className="w-[1px] h-10 bg-white/15 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-1/2 bg-[#c9a96e]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroVideo;
