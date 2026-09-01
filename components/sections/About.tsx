'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 md:py-32 px-4" id="about" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Left Content */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#00D99A' }}>
                WHO WE ARE
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-8 leading-tight" style={{ color: '#171717' }}>
                Building Technology That Creates Real Business
                <span style={{ color: '#00D99A' }}> Value</span>
              </h2>
            </div>

            <p className="text-lg leading-relaxed" style={{ color: '#6B7280' }}>
              Qorvexa Technologies is a team of passionate engineers, designers, and strategists dedicated to creating digital solutions that drive business growth. With expertise spanning web development, AI, mobile applications, and cloud infrastructure, we partner with businesses to transform their digital vision into reality.
            </p>

            <p className="text-lg leading-relaxed" style={{ color: '#6B7280' }}>
              Our approach combines cutting-edge technology with user-centered design, ensuring every project delivers exceptional results and measurable business impact.
            </p>

            <motion.div
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                href="#contact"
                variant="primary"
                size="lg"
              >
                Learn More
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={imageVariants}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
              {/* Blob shape background */}
              <div className="absolute inset-0 rounded-3xl transform -rotate-3" style={{ backgroundColor: '#00D99A', opacity: 0.2 }} />
              
              {/* Image container with rounded shape */}
              <div className="relative overflow-hidden rounded-3xl" style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                <div
                  className="w-full h-96 md:h-full flex items-center justify-center min-h-96"
                  style={{
                    background: 'linear-gradient(to bottom right, #17154A, #24215F)',
                  }}
                >
                  {/* Placeholder team image */}
                  <div className="text-center text-white">
                    <p className="text-sm" style={{ color: '#9CA3AF' }}>Team Image</p>
                    <p className="text-3xl font-bold mt-2" style={{ color: '#00D99A' }}>👥</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating card */}
            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 rounded-2xl p-6 max-w-xs"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg" style={{ backgroundColor: '#00D99A', color: '#17154A' }}>
                  ✓
                </div>
                <div>
                  <p className="font-semibold" style={{ color: '#171717' }}>Quality Guaranteed</p>
                  <p className="text-sm" style={{ color: '#6B7280' }}>99% Client Satisfaction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
