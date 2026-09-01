'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'OryxCFO Client Portal',
    category: 'SaaS',
    image: '📊',
    tech: ['Next.js', 'React', 'Supabase', 'Stripe'],
    description: 'FinTech platform for financial management',
  },
  {
    id: 2,
    title: 'WeatherCast',
    category: 'Web',
    image: '🌤️',
    tech: ['React', 'JavaScript', 'API'],
    description: 'Real-time weather application',
  },
  {
    id: 3,
    title: 'Flight Management System',
    category: 'Web',
    image: '✈️',
    tech: ['C++', 'Database'],
    description: 'Enterprise flight management solution',
  },
  {
    id: 4,
    title: 'Library Management System',
    category: 'Web',
    image: '📚',
    tech: ['C++', 'Database'],
    description: 'Digital library management platform',
  },
  {
    id: 5,
    title: 'Movie Analytics Dashboard',
    category: 'AI',
    image: '🎬',
    tech: ['Python', 'Pandas', 'SQL'],
    description: 'Data analytics for film industry',
  },
  {
    id: 6,
    title: 'AI Business Assistant',
    category: 'AI',
    image: '🤖',
    tech: ['Next.js', 'Python', 'AI APIs'],
    description: 'Intelligent business automation tool',
  },
];

const categories = ['All', 'Web', 'Mobile', 'AI', 'SaaS', 'E-commerce'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-white" id="portfolio">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="OUR WORK"
          title="Our Portfolio"
          description="Explore our recent projects and see how we've helped businesses transform their digital presence."
        />

        {/* Category Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-accent text-primary-navy shadow-lg'
                  : 'bg-gray-100 text-text-dark hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
                  {/* Image/Placeholder */}
                  <div
                    className="w-full h-full bg-linear-to-br from-primary-navy to-primary-dark flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-500"
                  >
                    {project.image}
                  </div>

                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-linear-to-t from-primary-navy via-transparent to-transparent flex flex-col justify-end p-6 text-white"
                  >
                    <div>
                      <p className="text-accent text-sm font-semibold mb-2">
                        {project.category}
                      </p>
                      <h3 className="text-2xl font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs bg-accent bg-opacity-20 text-accent px-2 py-1 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 text-accent font-semibold"
                      >
                        View Project <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
