'use client';

import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface StatItemProps {
  number: number;
  label: string;
  suffix?: string;
  delay?: number;
}

function StatItem({ number, label, suffix = '', delay = 0 }: StatItemProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startValue = 0;
    const duration = 2; // seconds
    const increment = number / (duration * 60); // 60 fps
    let currentValue = startValue;

    const interval = setInterval(() => {
      currentValue += increment;
      if (currentValue >= number) {
        setDisplayValue(number);
        clearInterval(interval);
      } else {
        setDisplayValue(Math.floor(currentValue));
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [isInView, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <motion.div
        className="text-5xl md:text-6xl font-bold text-accent mb-2"
        initial={{ scale: 0.5 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        viewport={{ once: true }}
      >
        {displayValue}
        {suffix}
      </motion.div>
      <p className="text-white text-lg font-medium">{label}</p>
    </motion.div>
  );
}

export default function Statistics() {
  const stats = [
    { number: 50, label: 'Projects Delivered', suffix: '+' },
    { number: 30, label: 'Happy Clients', suffix: '+' },
    { number: 15, label: 'Technologies', suffix: '+' },
    { number: 99, label: 'Client Satisfaction', suffix: '%' },
  ];

  return (
    <section className="relative py-20 md:py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-dark to-primary-navy" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%2300D99A%22 width=%221%22 height=%221%22/%3E%3C/svg%3E")',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              number={stat.number}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
