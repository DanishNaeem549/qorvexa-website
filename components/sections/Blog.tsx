'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'How AI Is Transforming Modern Businesses',
    category: 'Technology',
    categoryColor: 'bg-blue-100 text-blue-800',
    date: 'August 20, 2024',
    excerpt: 'Explore how artificial intelligence is revolutionizing business operations and creating new opportunities for growth and innovation.',
    image: '🤖',
    author: 'Admin',
  },
  {
    id: 2,
    title: 'How to Build a Scalable Web Application',
    category: 'Development',
    categoryColor: 'bg-green-100 text-green-800',
    date: 'August 15, 2024',
    excerpt: 'Learn the best practices and architectural patterns for building web applications that can handle millions of users.',
    image: '🚀',
    author: 'Admin',
  },
  {
    id: 3,
    title: 'Why UX Matters for Business Growth',
    category: 'UI/UX',
    categoryColor: 'bg-purple-100 text-purple-800',
    date: 'August 10, 2024',
    excerpt: 'Discover why user experience is a critical factor in business success and how good design drives conversions.',
    image: '🎨',
    author: 'Admin',
  },
];

export default function Blog() {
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
    <section className="py-20 md:py-32 px-4 bg-white" id="blog">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="INSIGHTS & UPDATES"
          title="Our Blog"
          description="Read our latest articles about technology, development, and digital innovation."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 bg-white"
            >
              {/* Featured Image */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="h-56 bg-gradient-to-br from-primary-navy to-primary-dark flex items-center justify-center text-7xl overflow-hidden"
              >
                {post.image}
              </motion.div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                {/* Meta Info */}
                <div className="flex items-center justify-between gap-3 mb-3 text-sm">
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${post.categoryColor}`}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text-dark mb-3 leading-tight">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-text-secondary text-sm mb-6 flex-grow">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2 text-accent font-semibold text-sm hover:text-opacity-80 transition-colors"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 text-accent font-semibold hover:text-opacity-80 transition-colors"
          >
            View All Articles <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
