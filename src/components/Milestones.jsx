import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: "+", label: "Projects Delivered", decimals: 0 },
  { value: 12, suffix: "+", label: "Ongoing Projects", decimals: 0 },
  { value: 1.52, suffix: "M+", label: "Sq. Ft. Developed", decimals: 2 },
  { value: 1.65, suffix: "M+", label: "Sq. Ft. Under Development", decimals: 2 },
  { value: 1500, suffix: "+", label: "Plots Sold", decimals: 0 },
  { value: 1300, suffix: "+", label: "Plots Available", decimals: 0 },
];

const Milestones = () => {
  const containerRef = useRef(null);
  const numberRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            once: true,
          },
          onUpdate: () => {
            el.textContent =
              (stat.decimals > 0 ? counter.val.toFixed(stat.decimals) : Math.round(counter.val)) +
              stat.suffix;
          },
        });
      });

      gsap.fromTo(
        ".milestone-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.9,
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
      className="w-full bg-[#0a0a0a]/90 backdrop-blur-sm py-20 md:py-28 px-4 md:px-8 lg:px-24 border-y border-white/10"
    >
      <div className="max-w-screen-2xl mx-auto">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted mb-3">
              Building Trust • Delivering Excellence
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground font-light">
              Our Milestones
            </h2>
          </div>
          <p className="text-sm text-muted font-light max-w-md">
            Since 2007, Shakti Corporation has shaped skylines and communities across Gujarat with enduring value.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="milestone-card border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between hover:border-white/30 transition-colors duration-500"
            >
              <span
                ref={(el) => (numberRefs.current[idx] = el)}
                className="font-display text-3xl md:text-4xl lg:text-5xl text-white font-light tracking-tight"
              >
                0{stat.suffix}
              </span>
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted mt-4 leading-relaxed">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Milestones;
