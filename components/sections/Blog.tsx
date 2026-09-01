'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'We Have Creative Team',
    date: 'August 30, 2024',
    author: 'Admin',
    excerpt: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
  },
  {
    id: 2,
    title: 'We Have Creative Team',
    date: 'August 30, 2024',
    author: 'Admin',
    excerpt: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
  },
  {
    id: 3,
    title: 'We Have Creative Team',
    date: 'August 30, 2024',
    author: 'Admin',
    excerpt: 'Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry\'s standard.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
  },
];

export default function Blog() {
  return (
    <section className="px-4 py-20 md:py-24" id="blog" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-[-0.05em] text-white md:text-[3.5rem]">
            Our <span className="text-[#45e1b9]">Blog</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-7 text-white/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ultrices sapien vel quam luctus pulvinar.
          </p>

          <div className="mx-auto mt-5 h-[3px] w-[80px] bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid gap-8 md:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-[14px] border border-white/10 bg-[#1a2a45]"
            >
              {/* Featured Image with Author Avatar */}
              <div className="relative h-[240px] overflow-hidden bg-gray-800">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
                
                {/* Author Avatar */}
                <div className="absolute right-4 top-4 h-12 w-12 overflow-hidden rounded-full border-2 border-[#45e1b9] bg-white">
                  <img
                    src={post.authorImage}
                    alt={post.author}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="border-t border-white/10 p-6">
                {/* Title */}
                <h3 className="mb-4 text-[20px] font-bold text-white">
                  {post.title}
                </h3>

                {/* Meta Info */}
                <div className="mb-4 flex items-center gap-4 text-[13px]">
                  <div className="flex items-center gap-1 text-[#45e1b9]">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1 text-[#45e1b9]">
                    <User className="h-4 w-4" />
                    {post.author}
                  </div>
                </div>

                {/* Excerpt */}
                <p className="mb-5 text-[14px] leading-6 text-white/70">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <motion.a
                  href="#"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2 font-bold text-[#45e1b9] hover:text-opacity-80 transition-colors"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
