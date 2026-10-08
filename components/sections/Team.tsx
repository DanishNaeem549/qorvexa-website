'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MessageCircle, Mail, Star } from 'lucide-react';

const team = [
  {
    name: 'Danish Naeem',
    position: 'Founder & Full-Stack Developer',
    image:
      '/images/Founder.jfif',
  },
  {
    name: 'Ahmad Noor',
    position: 'Co-Founder & Sales Specialist',
    image:
      '/images/10.png',
  },
  {
    name: 'Abbas',
    position: 'AI Automation & Digital Growth',
    image:
      '/images/7.png',
  },
  {
    name: 'Ali Hamza',
    position: 'Full-Stack Developer',
    image:
      '/images/8.png',
  },
  {
    name: 'Shah Zaib',
    position: 'Head Of Sales Specialists',
    image:
      '/images/9.png',
  },
];

const socialIcons = [
  { icon: Globe, href: '#' },
  { icon: MessageCircle, href: '#' },
  { icon: Mail, href: '#' },
  { icon: Star, href: '#' },
];

export default function Team() {
  return (
    <section className="px-4 py-20 md:py-24" id="team" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-295">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-tighter text-white md:text-[3.5rem]">
            Our <span className="text-[#45e1b9]">Team</span>
          </h2>

          <p className="mx-auto mt-5 max-w-140 text-[16px] leading-7 text-white/70">
            A passionate team of developers, designers, AI specialists, and digital strategists working together to build the next generation of digital products.</p>

          <div className="mx-auto mt-5 h-0.75 w-20 bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="group overflow-hidden rounded-[14px] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            >
              <div className="relative h-90 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${member.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#0f1d35] via-[#0f1d35]/20 to-transparent" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-6 text-center text-white"
                >
                  <div className="mb-2 flex gap-3">
                    {socialIcons.map(({ icon: Icon }, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.25, delay: idx * 0.05 }}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#45e1b9] bg-[#0f1d35]/80 shadow-lg backdrop-blur-sm"
                      >
                        <Icon className="h-4 w-4 text-[#45e1b9]" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center justify-center bg-[#1d2a4b] px-6 py-5 text-center">
                <div>
                  <div className="text-[2rem] font-bold tracking-tighter text-white">{member.name}</div>
                  <div className="mt-1 text-[14px] text-[#45e1b9]">{member.position}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
