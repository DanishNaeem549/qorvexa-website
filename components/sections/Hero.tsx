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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#071b49] pt-20"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-0 bg-cover bg-[center_42%] bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4, 20, 58, 0.96) 0%, rgba(5, 36, 83, 0.84) 38%, rgba(5, 36, 83, 0.28) 100%), url('/images/group.jfif')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b49]/15" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[760px] space-y-6 text-left"
        >
          <motion.p
            variants={itemVariants}
            className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#0ce8b6] sm:text-sm"
          >
            <span className="h-px w-9 bg-[#0ce8b6]" />
            Websites · AI automation · digital growth
          </motion.p>

          <motion.h1
            variants={itemVariants}
            id="hero-heading"
            className="max-w-[720px] text-[clamp(2.65rem,6vw,5.75rem)] font-bold leading-[0.99] text-white"
          >
            Turn your business into a <span className="text-[#0ce8b6]">customer-generating machine.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-[610px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8"
          >
            We build high-converting websites, AI-powered customer systems, and smart automations that help local businesses attract more customers, capture more leads, and save time.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col gap-4 pt-3 sm:flex-row">
            <Button href="#portfolio" variant="primary" size="lg" showArrow>
              Read our story
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
