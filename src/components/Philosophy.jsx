import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        y: "20%",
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
          ease: "power2.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="about" className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black/30">
      {/* Parallax Background */}
      <div className="absolute inset-0 opacity-20">
        <img 
          ref={bgRef}
          src="/assets/company/development-process.webp" 
          alt="Shakti Corporation Development Process" 
          className="w-full h-[120%] object-cover -top-[10%]"
        />
        <div className="absolute inset-0 bg-black/30/80" />
      </div>

      <div ref={textRef} className="relative z-10 max-w-4xl px-4 md:px-8 text-center space-y-8 md:space-y-12">
        <h2 className="font-display text-4xl md:text-7xl lg:text-8xl text-foreground font-light leading-tight">
          Understanding Land. <br /> Creating Possibilities.
        </h2>
        <p className="text-lg md:text-xl text-muted font-light max-w-2xl mx-auto leading-relaxed">
          Since our inception in 2007, Shakti Corporation has been guided by one simple belief — that every piece of land holds the potential to become something meaningful.
        </p>
        <p className="text-sm tracking-[0.2em] uppercase text-white/70">
          — Bipinbhai L. Gadhiya, Chairman, Shakti Corporation
        </p>
      </div>
    </section>
  );
};

export default Philosophy;

