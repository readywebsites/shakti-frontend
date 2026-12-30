import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const leaders = [
  {
    name: "Bipinbhai Laljibhai Gadhiya",
    role: "Chairman",
    image: "/assets/leadership/bipinbhai-gadhiya.webp",
  },
  {
    name: "Arunbhai Laljibhai Gadhiya",
    role: "Director",
    image: "/assets/leadership/arunbhai-gadhiya.webp",
  },
];

const Leadership = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".leader-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.25,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full bg-black/40 py-24 md:py-32 px-4 md:px-8 lg:px-24 border-t border-white/5"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-xs tracking-[0.3em] uppercase text-muted mb-4">
            The People Behind The Journey
          </p>
          <h2 className="font-display text-4xl lg:text-6xl text-foreground font-light">
            Our Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 max-w-4xl mx-auto">
          {leaders.map((leader, idx) => (
            <div key={idx} className="leader-card group flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden mb-6 border border-white/10 bg-[#0f0f0f]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-2">
                {leader.role}
              </p>
              <h3 className="font-display text-2xl lg:text-3xl text-white font-light">
                {leader.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
