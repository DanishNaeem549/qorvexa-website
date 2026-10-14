'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      {label && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-sm font-semibold uppercase tracking-wider mb-2"
          style={{ color: '#0ce8b6' }}
        >
          {label}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
        style={{ color: '#071b49' }}
      >
        {/* Highlight the last word in green */}
        {title.split(' ').map((word, index, words) => (
          <span key={word + index}>
            {index === words.length - 1 ? (
              <span style={{ color: '#0ce8b6' }}>{word}</span>
            ) : (
              word + ' '
            )}
          </span>
        ))}
      </motion.h2>
      
      {/* Decorative line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '60px' }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="h-1 mx-auto mb-6 rounded-full"
        style={{ backgroundColor: '#0ce8b6' }}
      />

      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-lg"
          style={{ color: '#6B7280' }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
