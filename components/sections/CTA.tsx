'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function CTA() {
  return (
    <section className="relative py-20 md:py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-dark to-primary-navy" />

      {/* Animated Background Elements */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-10 right-10 w-96 h-96 bg-accent rounded-full filter blur-3xl opacity-10"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        className="absolute bottom-10 left-10 w-96 h-96 bg-accent rounded-full filter blur-3xl opacity-10"
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Have an Idea?
            <br />
            <span className="text-accent">Let's Build It</span>
          </h2>

          <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Tell us what you're building and we'll help turn your idea into a reliable digital product that drives real business value.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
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
              href="#contact"
              variant="secondary"
              size="lg"
              showArrow
            >
              Contact Us
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
