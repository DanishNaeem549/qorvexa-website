'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Tech Startup Inc',
    role: 'CEO',
    rating: 5,
    text: 'Qorvexa Technologies transformed our digital presence. Their team understood our vision and delivered an exceptional web platform that increased our conversions by 40%.',
    image: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    company: 'Financial Solutions Ltd',
    role: 'CTO',
    rating: 5,
    text: 'The AI integration project was completed on time and exceeded expectations. Their technical expertise and problem-solving abilities are outstanding.',
    image: '👨‍💼',
  },
  {
    name: 'Emma Davis',
    company: 'E-Commerce Ventures',
    role: 'Founder',
    rating: 5,
    text: 'Working with Qorvexa was a game-changer for our business. They built a scalable e-commerce platform that supports millions in annual revenue.',
    image: '👩‍🦰',
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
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
    hidden: { opacity: 0, y: 30 },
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
          label="SUCCESS STORIES"
          title="What Our Clients Say"
          description="Hear from businesses that have transformed with our solutions."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Rating */}
              <div className="mb-4">
                <RatingStars rating={testimonial.rating} />
              </div>

              {/* Testimonial Text */}
              <p className="text-text-secondary mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-navy to-primary-dark flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-bold text-text-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
