'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#services', label: 'Service' },
    { href: '/#portfolio', label: 'Portfolio' },
    { href: '/#team', label: 'Team' },
    { href: '/#pricing', label: 'Pricing' },
    { href: '/#blog', label: 'Blog' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 shadow-[0_10px_30px_rgba(23,21,74,0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="shrink-0 no-underline">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[clamp(1.4rem,2vw,2rem)] font-black tracking-[-0.05em]"
              style={{ color: isScrolled ? '#17154A' : '#FFFFFF' }}
            >
              Qorvexa Technologies
            </motion.div>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[0.82rem] font-medium transition-colors duration-200 no-underline"
                style={{ color: isScrolled ? '#171717' : '#FFFFFF' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#45e1b9')}
                onMouseLeave={(e) => (e.currentTarget.style.color = isScrolled ? '#171717' : '#FFFFFF')}
              >
                <span className="relative after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#45e1b9] after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {link.label}
                </span>
              </Link>
            ))}
            <Button href="/#contact" variant="primary" size="md">
              Start a Project
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-full border border-white/20 p-2 transition-colors md:hidden"
            aria-label="Toggle menu"
            style={{ color: isScrolled ? '#171717' : '#FFFFFF', background: isScrolled ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)' }}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="overflow-hidden md:hidden"
        style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid rgba(17, 24, 39, 0.08)' }}
      >
        <div className="mx-auto max-w-[1280px] space-y-1 px-4 pb-4 pt-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-md px-3 py-2 text-base font-medium text-[#171717] transition-colors hover:text-[#45e1b9]"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2">
            <Button href="/#contact" variant="primary" size="md" className="w-full" onClick={() => setIsOpen(false)}>
              Start a Project
            </Button>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
