import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AxiaaAvenue = () => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="axiaa-avenue"
      ref={containerRef}
      className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-black/50 py-24 px-4 md:px-8 lg:px-24 border-t border-white/10"
    >
      <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div ref={contentRef} className="lg:col-span-5 space-y-6 z-10">
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase border border-white/30 px-4 py-1.5 text-white/80">
            Upcoming Landmark
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-white font-light leading-tight">
            Axiaa Avenue
          </h2>
          <p className="text-lg text-white/80 font-light">Vesu, Surat</p>
          <p className="text-muted font-light leading-relaxed">
            A flagship commercial development crafted for modern enterprises and high-value retail in Vesu, Surat.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
            <div>
              <p className="text-2xl font-display text-white">2,67,000</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">Sq. Ft. Area</p>
            </div>
            <div>
              <p className="text-2xl font-display text-white">20</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">Units</p>
            </div>
            <div>
              <p className="text-2xl font-display text-white">Upcoming</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">Commercial</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative h-[50vh] md:h-[70vh] overflow-hidden border border-white/10">
          <img
            ref={imgRef}
            src="/assets/projects/upcoming/axiaa-avenue.webp"
            alt="Axiaa Avenue, Vesu, Surat"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default AxiaaAvenue;
