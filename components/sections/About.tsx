'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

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
    <section
      className="w-full overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div
            variants={imageVariants}
            className="relative flex min-w-0 justify-center lg:justify-start"
          >
            <div className="relative aspect-[4/3] w-full max-w-[560px]">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[18px] bg-[#b8f6df] sm:-bottom-6 sm:-right-6" />
              <div
                role="img"
                aria-label="Team collaborating in an office"
                className="absolute inset-0 rounded-[18px] shadow-[0_24px_70px_rgba(6,22,74,0.16)]"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="relative min-w-0 lg:pl-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#087850] sm:text-sm">
              Who we are
            </p>

            <h2 id="about-heading" className="max-w-[680px] text-4xl font-bold leading-[1.08] text-[#071b49] sm:text-5xl lg:text-[2.4rem]">
              Powerful apps, websites, and products. Start to finish.
            </h2>

            <p className="mt-6 max-w-[680px] text-base leading-8 text-[#17345f] sm:text-lg">
              At Qorvexa Technologies, we help local businesses turn technology into a competitive
              advantage. We build high-converting websites, AI-powered customer solutions, business
              automations, and custom digital systems designed around the way your business works.
            </p>

            <p className="mt-4 max-w-[680px] text-base leading-8 text-[#17345f] sm:text-lg">
              Our work is built to help you attract customers, capture leads, respond faster, save
              time, and grow. From a new website to an AI-powered support system, we focus on
              practical solutions that create lasting value.
            </p>

            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.3 }} className="pt-7">
              <Button href="#contact" variant="primary" size="lg" showArrow>
                Get to know us better
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}