'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Star, Share2, Mail } from 'lucide-react';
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
    { icon: Heart, href: '#' },
    { icon: Star, href: '#' },
    { icon: Share2, href: '#' },
    { icon: Mail, href: '#' },
  ];

  return (
    <footer className="bg-primary-navy text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <h3 className="text-2xl font-bold mb-3">Qorvexa Technologies</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building modern digital products, intelligent software and scalable technology solutions.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2, color: '#00D99A' }}
                    className="text-gray-400 hover:text-accent transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="font-semibold mb-4 text-accent">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-accent transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4 text-accent">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@qorvexa.com"
                  className="text-gray-400 hover:text-accent transition-colors text-sm break-all"
                >
                  hello@qorvexa.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="text-gray-400 text-sm">
                Tech Hub, Innovation City
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Qorvexa Technologies. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
