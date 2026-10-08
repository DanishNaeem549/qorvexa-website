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
    <section className="px-4 py-20 md:py-28" id="about" style={{ backgroundColor: '#0f1e3b' }}>
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          className="grid items-center gap-12 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className="space-y-6 pl-0 md:pl-6">
            <p className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#43e0b8]">
              Who We Are
            </p>

            <h3 className="max-w-[620px] text-[3rem] font-black leading-[0.96] tracking-[-0.05em] text-white md:text-[2.1rem]">
             We Build Digital Systems That Help Businesses Grow
            </h3>

            <p className="max-w-[640px] text-[16px] leading-[1.9] text-white/80">
             At Qorvexa Technologies, we help local businesses turn technology into a competitive advantage.

We build high-converting websites, AI-powered customer solutions, business automations, and custom digital systems designed around the way your business actually works.</p>

            <p className="max-w-[640px] text-[16px] leading-[1.9] text-white/80">
              We believe technology should do more than make your business look modern. It should help you attract customers, capture leads, respond faster, save time, and grow.

From a new website for a local contractor to an AI-powered customer support system or a fully customized business platform, we focus on building practical solutions that create real value.</p>

            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
              <a
                href="#contact"
                className="inline-flex rounded-full bg-[#43e0b8] px-8 py-4 text-[1.08rem] font-bold text-[#0d1d34] shadow-[0_10px_25px_rgba(67,224,184,0.35)] transition hover:brightness-105"
              >
                Our mission
              </a>
            </motion.div>
          </motion.div>

          <motion.div variants={imageVariants} className="relative flex justify-center md:justify-end">
            <div className="relative h-[480px] w-[560px] max-w-full">
              <div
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
