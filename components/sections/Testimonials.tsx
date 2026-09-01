'use client';

import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiut labore et dolora magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptat',
    author: 'Miss Elina Pool',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-4 py-20 md:py-24" id="testimonials">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#1a1a4d',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a4d]/95 via-[#1a1a4d]/80 to-[#1a1a4d]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Testimonial Quote */}
          <p className="mb-10 text-center text-[16px] leading-relaxed italic text-white/90">
            {testimonials[0].quote}
          </p>

          {/* Avatar and Author */}
          <div className="flex flex-col items-center">
            <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-[#45e1b9] bg-white">
              <img
                src={testimonials[0].image}
                alt={testimonials[0].author}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="text-[20px] font-bold text-[#45e1b9]">
              {testimonials[0].author}
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
