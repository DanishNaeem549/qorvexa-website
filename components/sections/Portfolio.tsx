'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, X } from 'lucide-react';

const categories = ['All', 'Expert', 'Consulting', 'Research', 'Video'];

const projects = [
  {
    id: 1,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-1',
  },
  {
    id: 2,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-2',
  },
  {
    id: 3,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-3',
  },
  {
    id: 4,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-4',
  },
  {
    id: 5,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-5',
  },
  {
    id: 6,
    title: 'Project Title',
    category: 'All',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    link: 'https://example.com/project-6',
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section className="px-4 py-20 md:py-24" id="portfolio" style={{ backgroundColor: '#0e1d35' }}>
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-[-0.05em] text-white md:text-[3.5rem]">
            Our <span className="text-[#45e1b9]">Portfolio</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-7 text-white/70">
           Explore selected projects developed by the Qorvexa Technologies team across AI, web applications, business software, and digital platforms. </p>

          <div className="mx-auto mt-5 h-[3px] w-[80px] bg-[#45e1b9]" />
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
                    ? 'border-[#45e1b9] bg-[#45e1b9] text-[#0e1d35] shadow-[0_8px_20px_rgba(69,225,185,0.3)]'
                    : 'border-white/60 bg-transparent text-white hover:border-[#45e1b9] hover:text-[#45e1b9]',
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
              className="group relative h-[220px] cursor-pointer overflow-hidden rounded-[10px] bg-[#e7e7e7] shadow-[0_20px_30px_rgba(0,0,0,0.15)]"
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-[#000000]/40 to-[#000000]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              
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
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#45e1b9] transition-all hover:shadow-[0_0_20px_rgba(69,225,185,0.6)]"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    <Search className="h-6 w-6 text-[#0e1d35]" />
                  </motion.button>
                  
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#45e1b9] transition-all hover:shadow-[0_0_20px_rgba(69,225,185,0.6)]"
                  >
                    <ExternalLink className="h-6 w-6 text-[#0e1d35]" />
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
              className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-[14px] bg-[#1a2a45]"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#45e1b9]/20 transition-all hover:bg-[#45e1b9]/40"
              >
                <X className="h-6 w-6 text-[#45e1b9]" />
              </motion.button>

              {/* Image */}
              <div className="relative h-[300px] overflow-hidden bg-gray-800">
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
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ultrices sapien vel quam luctus pulvinar. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#45e1b9] px-8 py-3 font-bold text-[#0e1d35] transition-all hover:opacity-90"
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
