import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, MapPin, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Completed', 'Ongoing', 'Upcoming'];

const FeaturedProjects = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.status === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 70, rotateX: 8, transformPerspective: 1200 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
            delay: (idx % 2) * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleNavigateModal = (direction) => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative w-full bg-[#070708] py-24 md:py-36 px-4 md:px-8 lg:px-20 border-t border-white/10"
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* Header & Category Filters */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#c9a96e] mb-4">
              Architectural Portfolio ({filteredProjects.length})
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-[#f5f3ee] font-light tracking-tight">
              Signature Developments
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs tracking-[0.22em] uppercase px-5 py-2.5 border transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'border-[#c9a96e] bg-[#c9a96e] text-[#070708] font-semibold'
                    : 'border-white/15 text-[#8c8a85] hover:border-[#c9a96e]/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Large Immersive 2-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => (cardsRef.current[index] = el)}
              onClick={() => setSelectedProject(project)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateZ(10px)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  'perspective(1200px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
              }}
              className="group cursor-pointer flex flex-col transition-transform duration-300 ease-out"
            >
              <div className="relative w-full aspect-[16/11] overflow-hidden mb-6 border border-white/10 group-hover:border-[#c9a96e]/50 transition-colors duration-500">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070708]/85 via-[#070708]/15 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Status Badge */}
                <span className="absolute top-5 left-5 text-[10px] tracking-[0.25em] uppercase bg-[#070708]/80 backdrop-blur-md text-[#e2cb9f] px-3.5 py-1.5 border border-[#c9a96e]/30">
                  {project.status}
                  {project.year !== project.status ? ` • ${project.year}` : ''}
                </span>

                {/* Hover Explore Pill */}
                <span className="absolute bottom-5 right-5 text-[10px] tracking-[0.25em] uppercase bg-[#c9a96e] text-[#070708] font-semibold px-4 py-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  View Residence
                </span>
              </div>

              <div className="flex justify-between items-start gap-4 px-1">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#f5f3ee] group-hover:text-[#c9a96e] transition-colors duration-300 mb-1.5">
                    {project.name}
                  </h3>
                  <p className="text-[#8c8a85] font-light text-sm flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
                    {project.location}
                  </p>
                  <p className="text-white/60 font-light text-xs mt-2">{project.specs}</p>
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e] border border-[#c9a96e]/30 px-3 py-1.5 shrink-0">
                  {project.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#0e0e10] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white hover:border-[#c9a96e] hover:text-[#c9a96e] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="lg:col-span-7 relative aspect-[16/11] lg:aspect-auto lg:min-h-[460px] bg-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[10px] tracking-[0.25em] uppercase text-[#c9a96e] border border-[#c9a96e]/30 px-3 py-1 mb-5">
                    {selectedProject.status}
                    {selectedProject.year !== selectedProject.status
                      ? ` • ${selectedProject.year}`
                      : ''}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-[#f5f3ee] font-light mb-3">
                    {selectedProject.name}
                  </h3>
                  <p className="text-sm text-[#8c8a85] flex items-center gap-2 mb-6">
                    <MapPin className="w-4 h-4 text-[#c9a96e]" />
                    {selectedProject.location}
                  </p>

                  <div className="space-y-4 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-[#8c8a85] mb-1">
                        Development Type
                      </p>
                      <p className="text-sm text-white flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#c9a96e]" />
                        {selectedProject.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-[#8c8a85] mb-1">
                        Key Specifications
                      </p>
                      <p className="text-sm text-white/85 leading-relaxed">
                        {selectedProject.specs}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
                  <button
                    onClick={() => handleNavigateModal(-1)}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8c8a85] hover:text-[#c9a96e] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Prev
                  </button>
                  <button
                    onClick={() => handleNavigateModal(1)}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8c8a85] hover:text-[#c9a96e] transition-colors cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedProjects;
