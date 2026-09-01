'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  Globe,
  Zap,
  Sparkles,
  Palette,
  Smartphone,
  ShoppingCart,
  Code,
  Cloud,
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Responsive, fast and conversion-focused websites built for performance.',
  },
  {
    icon: Zap,
    title: 'Web Application Development',
    description: 'Custom SaaS platforms, dashboards and business applications.',
  },
  {
    icon: Sparkles,
    title: 'AI & Automation',
    description: 'AI-powered applications, intelligent automation, chatbots and AI agents.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Modern interfaces, design systems and user-centered experiences.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Modern applications for Android and iOS platforms.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Development',
    description: 'Scalable online stores and custom commerce platforms.',
  },
  {
    icon: Code,
    title: 'Backend & API Development',
    description: 'Secure APIs, databases, authentication and integrations.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Deployment',
    description: 'Cloud infrastructure, deployment, optimization and maintenance.',
  },
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 md:py-32 px-4" id="services" style={{ backgroundColor: '#F7F8FA' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="OUR SERVICES"
          title="Our Services"
          description="Qorvexa Technologies provides comprehensive digital solutions to help your business thrive in the digital age."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div 
                  className="rounded-2xl p-8 transition-shadow duration-300 h-full flex flex-col items-center text-center"
                  style={{
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.07)';
                  }}
                >
                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{
                      background: 'linear-gradient(to bottom right, #00D99A, #00E5B0)',
                    }}
                  >
                    <Icon className="w-8 h-8" style={{ color: '#FFFFFF' }} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#171717' }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
