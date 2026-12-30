import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.fromTo(textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          ref={bgRef}
          src="/assets/company/future-vision.webp" 
          alt="Shakti Corporation" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div ref={textRef} className="relative z-10 text-center px-4 flex flex-col items-center max-w-3xl mx-auto">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-light mb-8 leading-tight">
          We Make <br/> Land Matter.
        </h2>
        <div className="space-y-2 text-sm md:text-base text-white/80 font-light mb-10">
          <p>Block No. 215, NH-8, Opp. DGVCL, Moje Palsana, Choryasi, Surat, 394315.</p>
          <p>
            <a href="tel:7434910000" className="hover:text-white transition-colors">74349 10000</a>
            {" • "}
            <a href="mailto:info@shaktigroups.net" className="hover:text-white transition-colors">info@shaktigroups.net</a>
          </p>
        </div>
        <a href="tel:7434910000" className="text-sm tracking-[0.2em] uppercase border border-white px-10 py-4 hover:bg-white hover:text-black transition-colors duration-500 text-white">
          Enquire Now
        </a>
      </div>
      
      <footer className="absolute bottom-8 w-full text-center text-xs tracking-widest text-white/50 uppercase">
        © {new Date().getFullYear()} Shakti Corporation. All rights reserved.
      </footer>
    </section>
  );
};

export default FinalCTA;

