'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, X } from 'lucide-react';

const categories = ['All', 'Expert', 'Consulting', 'Research', 'Video'];

const projects = [
  {
    id: 1,
    title: 'Compliance Management Platform',
    category: 'All',
    image:
      '/images/1.png',
    link: 'https://haviqo.com/',
  },
  {
    id: 2,
    title: 'Hospitality Technology Platform',
    category: 'All',
    image:
      '/images/2.png',
    link: 'https://microthinks.com/',
  },
  {
    id: 3,
    title: 'Recruitment Platform',
    category: 'All',
    image:
      '/images/4.png',
    link: 'https://talentlee.co/',
  },
  {
    id: 4,
    title: 'Painting Company Website',
    category: 'All',
    image:
      '/images/3.png',
    link: 'https://premium-paint-pitch.lovable.app/',
  },
  {
    id: 5,
    title: 'Modern Café & Restaurant Experience',
    category: 'All',
    image:
      '/images/5.png',
    link: 'https://opulent-dining-story.lovable.app/',
  },
  {
    id: 6,
    title: 'Gym & Fitness Website',
    category: 'All',
    image:
      '/images/6.png',
    link: 'https://fitnee.fit/',
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section className="bg-white px-4 py-20 md:py-24" id="portfolio">
      <div className="mx-auto max-w-295">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-tighter text-[#071b49] md:text-[3.5rem]">
            Our <span className="text-[#0ce8b6]">Portfolio</span>
          </h2>

          <p className="mx-auto mt-5 max-w-140 text-[16px] leading-7 text-[#526982]">
           Explore selected projects developed by the Qorvexa Technologies team across AI, web applications, business software, and digital platforms. </p>

          <div className="mx-auto mt-5 h-0.75 w-20 bg-[#0ce8b6]" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {categories.map((category) => {
            const active = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={[
                  'rounded-full border px-7 py-2.5 text-[14px] font-bold transition-all duration-200',
                  active
                    ? 'border-[#0ce8b6] bg-[#0ce8b6] text-[#071b49] shadow-[0_8px_20px_rgba(12,232,182,0.3)]'
                    : 'border-[#9ab6a8] bg-white text-[#18365e] hover:border-[#087850] hover:text-[#087850]',
                ].join(' ')}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedProject(project)}
              className="group relative h-55 cursor-pointer overflow-hidden rounded-[10px] bg-[#e7e7e7] shadow-[0_20px_30px_rgba(0,0,0,0.15)]"
            >
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('${project.image}')`,
                  backgroundPosition: 'center',
                  backgroundSize: 'cover',
                }}
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-linear-to-t from-[#000000]/80 via-[#000000]/40 to-[#000000]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
              {/* Project info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <h3 className="mb-4 text-[20px] font-bold text-white">
                  {project.title}
                </h3>
                
                {/* Icons */}
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0ce8b6] transition-all hover:shadow-[0_0_20px_rgba(12,232,182,0.6)]"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    <Search className="h-6 w-6 text-[#071b49]" />
                  </motion.button>
                  
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0ce8b6] transition-all hover:shadow-[0_0_20px_rgba(12,232,182,0.6)]"
                  >
                    <ExternalLink className="h-6 w-6 text-[#071b49]" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 px-4 py-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-[14px] bg-[#0b3472]"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0ce8b6]/20 transition-all hover:bg-[#0ce8b6]/40"
              >
                <X className="h-6 w-6 text-[#0ce8b6]" />
              </motion.button>

              {/* Image */}
              <div className="relative h-75 overflow-hidden bg-gray-800">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="px-8 py-6">
                <h2 className="mb-4 text-[28px] font-bold text-white">
                  {selectedProject.title}
                </h2>

                <p className="mb-6 text-[16px] leading-7 text-white/70">
                  A modern, professionally designed digital solution focused on delivering an exceptional user experience, strong visual identity, seamless functionality, and business-driven results. The project combines clean UI/UX, responsive design, modern technology, and conversion-focused features to create a powerful digital presence tailored to its audience and business goals.
 </p>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0ce8b6] px-8 py-3 font-bold text-[#071b49] transition-all hover:opacity-90"
                  >
                    <ExternalLink className="h-5 w-5" />
                    Visit Project
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
