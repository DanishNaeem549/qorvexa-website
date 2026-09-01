'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20" style={{ backgroundColor: '#17154A' }}>
      {/* Background with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          background: 'linear-gradient(135deg, #17154A 0%, #24215F 50%, #17154A 100%)',
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(23, 21, 74, 0.5)' }} />
      </div>

      {/* Animated background elements */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-10 w-72 h-72 rounded-full filter blur-3xl"
        style={{
          backgroundColor: '#00D99A',
          opacity: 0.1,
        }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full filter blur-3xl"
        style={{
          backgroundColor: '#00D99A',
          opacity: 0.1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Label */}
          <motion.p
            variants={itemVariants}
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: '#00D99A' }}
          >
            Welcome to Qorvexa Technologies
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
            style={{ color: '#FFFFFF' }}
          >
            We Build Digital Products That
            <span className="block" style={{ color: '#00D99A' }}>Move Businesses Forward</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: '#E5E7EB' }}
          >
            Qorvexa Technologies helps businesses transform ideas into high-performance websites, web applications, AI solutions, and custom software.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              showArrow
            >
              Start a Project
            </Button>
            <Button
              href="#portfolio"
              variant="secondary"
              size="lg"
              showArrow
            >
              View Our Work
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-center justify-center">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
