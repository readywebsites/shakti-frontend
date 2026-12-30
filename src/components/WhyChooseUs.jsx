import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { num: "01", title: "Industry Know-How" },
  { num: "02", title: "Market Awareness" },
  { num: "03", title: "Leadership Continuity" },
  { num: "04", title: "Adaptive Thinking" },
  { num: "05", title: "Multi-Sector Expertise" },
  { num: "06", title: "Entrepreneurial Mindset" }
];

const WhyChooseUs = () => {
  const containerRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(listRef.current.children,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#0f0f0f] py-20 md:py-32 px-4 md:px-8 lg:px-24 border-y border-white/5">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="font-display text-4xl lg:text-5xl text-foreground font-light leading-tight">
            Our <br/> Strengths
          </h2>
        </div>
        <div className="md:w-2/3">
          <ul ref={listRef} className="space-y-8 lg:space-y-12">
            {reasons.map((item, idx) => (
              <li key={idx} className="flex items-center gap-8 border-b border-white/10 pb-8 last:border-0">
                <span className="text-2xl text-accent font-light">{item.num}</span>
                <h3 className="text-xl md:text-2xl tracking-wide font-light text-foreground/90">{item.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

