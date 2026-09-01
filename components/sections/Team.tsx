'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Heart, Star, Share2 } from 'lucide-react';

const team = [
  {
    name: 'Muhammad Danish',
    position: 'Founder & Technology Lead',
    image: '👨‍💼',
  },
  {
    name: 'Ahmed Khan',
    position: 'Full Stack Developer',
    image: '👨‍💻',
  },
  {
    name: 'Hassan Ali',
    position: 'UI/UX Designer',
    image: '👨‍🎨',
  },
  {
    name: 'Usman Raza',
    position: 'AI & Software Engineer',
    image: '🧑‍🔬',
  },
];

const socialIcons = [
  { icon: Heart, href: '#' },
  { icon: Star, href: '#' },
  { icon: Share2, href: '#' },
];

export default function Team() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section className="py-20 md:py-32 px-4 bg-white" id="team">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="OUR EXPERTS"
          title="Our Team"
          description="Meet the talented professionals who make Qorvexa Technologies a leader in digital innovation."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
                {/* Image Section */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-64 bg-gradient-to-br from-primary-navy to-primary-dark flex items-center justify-center text-7xl"
                >
                  {member.image}
                </motion.div>

                {/* Info Overlay */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-dark to-transparent flex flex-col justify-end p-6 text-white"
                >
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-accent text-sm font-semibold mb-4">
                    {member.position}
                  </p>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    {socialIcons.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <motion.a
                          key={index}
                          href={social.href}
                          whileHover={{ scale: 1.2, y: -2 }}
                          className="text-white hover:text-accent transition-colors"
                        >
                          <Icon className="w-5 h-5" />
                        </motion.a>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
