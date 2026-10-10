'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Share2, Globe, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: ['About', 'Services', 'Portfolio', 'Contact'],
    },
    {
      title: 'Services',
      links: ['Web Development', 'AI & Automation', 'UI/UX Design', 'Mobile Apps'],
    },
    {
      title: 'Resources',
      links: ['Blog', 'Case Studies', 'FAQ'],
    },
  ];

  const socialLinks = [
    { icon: Mail, href: '#' },
    { icon: Share2, href: '#' },
    { icon: Globe, href: '#' },
    { icon: Heart, href: '#' },
  ];

  return (
    <footer className="px-4 py-16 md:py-20" style={{ backgroundColor: '#101827' }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <h3 className="mb-4 text-[clamp(1.5rem,2vw,2.1rem)] font-bold text-white">Qorvexa Technologies</h3>
            <p className="max-w-[420px] text-[0.95rem] leading-relaxed text-white/70">
              Builds AI-powered solutions, modern websites, mobile applications, and custom software...
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#45e1b9]/60 hover:text-[#45e1b9]"
                    aria-label="Social link"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h4 className="mb-4 text-base font-semibold text-[#45e1b9]">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/70 transition-colors hover:text-[#45e1b9]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <h4 className="mb-4 text-base font-semibold text-[#45e1b9]">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="mailto:hello@qorvexa.com" className="break-all text-sm text-white/70 transition-colors hover:text-[#45e1b9]">
                 info@qorvexatechnologie.tech
                </a>
              </li>
              <li>
                <a href="tel:+1 (505) 585-1973" className="text-sm text-white/70 transition-colors hover:text-[#45e1b9]">
                  +1 (505) 585-1973
                </a>
              </li>
              <li className="text-sm text-white/70">Digital systems that help local businesses attract, convert, and grow.</li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-white/70">
              © {currentYear} Qorvexa Technologies. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:justify-end">
              <a href="#" className="text-sm text-white/70 transition-colors hover:text-[#45e1b9]">
                Privacy Policy
              </a>
              <Link href="/terms-of-service" className="text-sm text-white/70 transition-colors hover:text-[#45e1b9]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
