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
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20"
      style={{ backgroundColor: '#17154A' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(99, 88, 163, 0.82) 0%, rgba(82, 74, 149, 0.72) 30%, rgba(54, 51, 109, 0.8) 100%), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80')",
          backgroundPosition: 'center center',
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(23, 21, 74, 0.22)' }} />
      </div>

      <motion.div
        animate={{ y: [0, -18, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-8 top-20 h-64 w-64 rounded-full blur-3xl md:left-12 md:h-80 md:w-80"
        style={{ backgroundColor: '#00D99A', opacity: 0.1 }}
      />
      <motion.div
        animate={{ y: [0, 18, 0], opacity: [0.18, 0.38, 0.18] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        className="absolute bottom-16 right-8 h-80 w-80 rounded-full blur-3xl md:right-20 md:h-[26rem] md:w-[26rem]"
        style={{ backgroundColor: '#00D99A', opacity: 0.09 }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-[760px] space-y-6 text-center"
        >
          <motion.p
            variants={itemVariants}
            className="text-[0.75rem] font-semibold uppercase tracking-[0.32em] md:text-[0.82rem]"
            style={{ color: '#00D99A' }}
          >
          WEBSITES • AI AUTOMATION • DIGITAL GROWTH
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-[1rem] font-semibold uppercase tracking-[0.32em] md:text-[2rem]"
            style={{ color: '#FFFFFF' }}
          >
            <span className="block">Turn Your Local Business Into a Customer-Generating Machine.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-[680px] text-[clamp(0.95rem,1.8vw,1.2rem)] leading-relaxed text-white/80"
          >
            We build high-converting websites, AI-powered customer systems, and smart automations that help local businesses across the USA, UK & Canada attract more customers, capture more leads, and save time.</motion.p>

          <motion.div variants={itemVariants} className="flex flex-col justify-center gap-4 pt-6 sm:flex-row">
            <Button href="#about" variant="primary" size="lg">
              Explore Our Work
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </motion.div>
        </motion.div>
      </div>

       
    </section>
  );
}
