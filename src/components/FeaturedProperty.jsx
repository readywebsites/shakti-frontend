import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FeaturedProperty = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );

      gsap.fromTo(textRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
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
    <section ref={containerRef} id="properties" className="w-full min-h-screen bg-black/30 py-20 md:py-32 px-4 md:px-8 lg:px-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
      <div className="w-full lg:w-3/5 h-[60vh] lg:h-[80vh] relative overflow-hidden">
        <img 
          ref={imageRef}
          src="/assets/projects/completed/shree-palace.webp" 
          alt="Shree Palace, Katargam, Surat" 
          className="w-full h-full object-cover scale-105"
        />
      </div>
      
      <div ref={textRef} className="w-full lg:w-2/5 flex flex-col justify-center space-y-8 text-foreground">
        <p className="text-sm tracking-[0.2em] uppercase text-muted">Featured Development</p>
        <h2 className="font-display text-4xl lg:text-5xl leading-tight">
          Shree <br/> Palace
        </h2>
        <div className="space-y-2">
          <p className="text-xl">Katargam, Surat</p>
          <p className="text-muted leading-relaxed font-light">
            Luxury residential high-rise comprising 02 residential buildings across 3,00,000 sq. ft. Thoughtfully planned spaces designed to create lasting value.
          </p>
        </div>
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-2xl font-light">Completed 2026</span>
          <a href="#projects" className="text-sm tracking-widest uppercase border-b border-white pb-1 hover:text-accent hover:border-accent transition-colors">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperty;

