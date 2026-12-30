import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  { name: "Surat", image: "/assets/projects/completed/shree-palace.webp" },
  { name: "Dahej, Bharuch", image: "/assets/projects/ongoing/rajmandir-residency-rahiyad.webp" },
  { name: "Bhavnagar", image: "/assets/projects/completed/the-capital.webp" },
  { name: "Antroli", image: "/assets/projects/ongoing/shiv-shakti-villa.webp" }
];

const ExploreLocations = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".location-card", {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="locations" className="w-full bg-black/30 py-20 md:py-32 px-4 md:px-8">
      <div className="text-center mb-20">
        <p className="text-sm tracking-[0.2em] uppercase text-muted mb-4">Gujarat Presence</p>
        <h2 className="font-display text-4xl lg:text-6xl text-foreground font-light">Explore Locations</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 max-w-screen-2xl mx-auto">
        {locations.map((loc, idx) => (
          <div key={idx} className="location-card relative h-[60vh] lg:h-[70vh] overflow-hidden group cursor-pointer">
            <img 
              src={loc.image} 
              alt={loc.name} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="font-display text-3xl text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{loc.name}</h3>
              <p className="text-white/70 uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                Explore Properties &rarr;
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreLocations;

