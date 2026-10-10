'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Service' },
  { href: '/student-projects', label: 'Student Projects' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#team', label: 'PROBLEMS WE SOLVE' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll state
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when reaching desktop width
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Close on Escape + lock body scroll while menu is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  // Solid (light) navbar when scrolled or when the mobile menu is open
  const solid = isScrolled || isOpen;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white/95 shadow-[0_10px_30px_rgba(23,21,74,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="min-w-0 shrink no-underline" onClick={() => setIsOpen(false)}>
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className={`truncate whitespace-nowrap text-[1.05rem] font-black tracking-[-0.05em] min-[380px]:text-xl sm:text-2xl lg:text-xl xl:text-2xl ${
                solid ? 'text-[#17154A]' : 'text-white'
              }`}
            >
              Qorvexa Technologies
            </motion.div>
          </Link>

          {/* Desktop nav (lg and up) */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative text-[0.82rem] font-medium no-underline transition-colors duration-200 hover:text-[#45e1b9] ${
                  solid ? 'text-[#171717]' : 'text-white'
                }`}
              >
                <span className="relative after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#45e1b9] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                  {link.label}
                </span>
              </Link>
            ))}
            <Button href="/contact" variant="primary" size="md">
             Let's Talk Business
            </Button>
          </div>

          {/* Mobile / tablet toggle (below lg) */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className={`inline-flex shrink-0 items-center justify-center rounded-full border p-2 transition-colors lg:hidden ${
              solid
                ? 'border-black/10 bg-white/60 text-[#171717]'
                : 'border-white/20 bg-white/10 text-white'
            }`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <div className="mx-auto max-h-[calc(100dvh-4rem)] max-w-[1280px] overflow-y-auto overscroll-contain px-4 pb-6 pt-3 sm:max-h-[calc(100dvh-5rem)] sm:px-6">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-x-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-3 text-base font-medium text-[#171717] no-underline transition-colors hover:bg-[#45e1b9]/10 hover:text-[#45e1b9]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                  onClick={() => setIsOpen(false)}
                >
                  Start a Project
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}