'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Lightbulb, Palette, Code, CheckCircle, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your business goals, challenges, and target audience.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Design',
    description: 'We create wireframes and designs that align with your vision.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Our team builds your solution using cutting-edge technologies.',
    icon: Code,
  },
  {
    number: '04',
    title: 'Test',
    description: 'Rigorous testing ensures quality, performance, and security.',
    icon: CheckCircle,
  },
  {
    number: '05',
    title: 'Launch',
    description: 'We deploy your product and provide ongoing support.',
    icon: Rocket,
  },
];

export default function Process() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-bg-pale">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="OUR APPROACH"
          title="How We Build"
          description="A proven development process that delivers exceptional results."
        />

        {/* Desktop Timeline */}
        <motion.div
          className="hidden md:block"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent to-accent transform -translate-y-1/2" />

            {/* Steps */}
            <div className="grid grid-cols-5 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.number}
                    variants={itemVariants}
                    className="relative"
                  >
                    {/* Circle */}
                    <motion.div
                      whileInView={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white border-4 border-accent flex items-center justify-center z-10 shadow-lg"
                    >
                      <Icon className="w-12 h-12 text-accent" />
                    </motion.div>

                    {/* Content */}
                    <div className="pt-32 text-center">
                      <p className="text-accent font-bold text-2xl mb-2">
                        {step.number}
                      </p>
                      <h3 className="text-xl font-bold text-text-dark mb-3">
                        {step.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Mobile Timeline */}
        <motion.div
          className="md:hidden space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="relative pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center border-4 border-white shadow-md">
                  <Icon className="w-4 h-4 text-white" />
                </div>

                {/* Timeline line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-3 top-10 bottom-0 w-1 bg-accent" />
                )}

                {/* Content */}
                <div>
                  <p className="text-accent font-bold text-lg mb-1">
                    {step.number}
                  </p>
                  <h3 className="text-lg font-bold text-text-dark mb-2">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {step.description}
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
