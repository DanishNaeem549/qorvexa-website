'use client';

import React from 'react';
import { motion } from 'framer-motion';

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
      className="w-full overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      id="about"
      style={{ backgroundColor: '#0f1e3b' }}
    >
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Text column: min-w-0 prevents long words from widening the grid */}
          <motion.div variants={itemVariants} className="min-w-0 space-y-5 sm:space-y-6 lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#43e0b8] sm:text-sm">
              Who We Are
            </p>

            <h3 className="max-w-[620px] break-words text-[2rem] font-black leading-[1.05] tracking-[-0.04em] text-white min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[2.8rem] xl:text-[3.2rem]">
              We Build Digital Systems That Help Businesses Grow
            </h3>

            <p className="max-w-[640px] text-[15px] leading-[1.8] text-white/80 sm:text-base sm:leading-[1.9]">
              At Qorvexa Technologies, we help local businesses turn technology into a competitive
              advantage. We build high-converting websites, AI-powered customer solutions, business
              automations, and custom digital systems designed around the way your business
              actually works.
            </p>

            <p className="max-w-[640px] text-[15px] leading-[1.8] text-white/80 sm:text-base sm:leading-[1.9]">
              We believe technology should do more than make your business look modern. It should
              help you attract customers, capture leads, respond faster, save time, and grow. From
              a new website for a local contractor to an AI-powered customer support system or a
              fully customized business platform, we focus on building practical solutions that
              create real value.
            </p>

            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.3 }} className="pt-2">
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#43e0b8] px-8 py-3.5 text-base font-bold text-[#0d1d34] shadow-[0_10px_25px_rgba(67,224,184,0.35)] transition hover:brightness-105 sm:w-auto sm:py-4 sm:text-[1.08rem]"
              >
                Our mission
              </a>
            </motion.div>
          </motion.div>

          {/* Image column: fluid aspect ratio instead of fixed 560x480 */}
          <motion.div
            variants={imageVariants}
            className="relative flex min-w-0 justify-center lg:justify-end"
          >
            <div className="relative aspect-[4/3] w-full max-w-[560px] sm:aspect-[7/6]">
              <div
                role="img"
                aria-label="Team collaborating in an office"
                className="absolute inset-0 rounded-[38%_62%_58%_42%/36%_36%_64%_64%] border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.25)]"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}