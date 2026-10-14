'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/student-projects', label: 'Student Projects' },
  { href: '/#team', label: 'What We Solve' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const solid = isScrolled || isOpen;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-white/95 shadow-[0_10px_30px_rgba(6,22,74,0.10)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#071b49]/35 to-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-3 sm:h-20 sm:gap-4">
          <Link href="/" className="min-w-0 shrink no-underline" onClick={() => setIsOpen(false)}>
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className={`truncate whitespace-nowrap text-[1.05rem] font-black tracking-[-0.04em] min-[380px]:text-xl sm:text-2xl lg:text-xl xl:text-2xl ${
                solid ? 'text-[#071b49]' : 'text-white'
              }`}
            >
              Qorvexa<span className="text-[#0ce8b6]">.</span>
            </motion.div>
          </Link>

          <div className="hidden items-center gap-2 lg:flex xl:gap-4">
            <Link
              href="/#services"
              className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] no-underline transition-colors ${
                solid ? 'bg-[#071b49] text-white' : 'bg-white text-[#071b49]'
              }`}
            >
              Services
            </Link>
            <Link href="/student-projects" className={`px-3 py-2 text-[0.9rem] font-medium no-underline transition-colors hover:text-[#0ce8b6] ${solid ? 'text-[#071b49]' : 'text-white'}`}>
            Student Projects
            </Link>
            <Link href="/#engagement-models" className={`px-3 py-2 text-[0.9rem] font-medium no-underline transition-colors hover:text-[#0ce8b6] ${solid ? 'text-[#071b49]' : 'text-white'}`}>
              Engagement Models
            </Link>
            <Button href="/contact" variant="primary" size="md">
              Talk to Sales
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className={`inline-flex shrink-0 items-center justify-center border-0 bg-transparent p-2 transition-colors ${
              solid
                ? 'text-[#071b49]'
                : 'text-white'
            }`}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6 sm:h-7 sm:w-7" /> : <Menu className="h-6 w-6 sm:h-7 sm:w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full overflow-hidden border-t border-[#071b49]/10 bg-white shadow-xl"
          >
            <div className="mx-auto max-h-[calc(100dvh-5rem)] max-w-7xl overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block border-b border-[#071b49]/10 px-3 py-3 text-base font-medium text-[#071b49] no-underline transition-colors hover:text-[#087850]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-1 pt-1 sm:grid-cols-2 sm:gap-x-8">
                <Link href="/#services" onClick={() => setIsOpen(false)} className="block border-b border-[#071b49]/10 px-3 py-3 text-base font-medium text-[#071b49] no-underline hover:text-[#087850]">Services</Link>
                <Link href="/#portfolio" onClick={() => setIsOpen(false)} className="block border-b border-[#071b49]/10 px-3 py-3 text-base font-medium text-[#071b49] no-underline hover:text-[#087850]">Products</Link>
                <Link href="/#engagement-models" onClick={() => setIsOpen(false)} className="block border-b border-[#071b49]/10 px-3 py-3 text-base font-medium text-[#071b49] no-underline hover:text-[#087850]">Engagement Models</Link>
                <div className="pt-4 sm:col-span-2">
                  <Button href="/contact" variant="primary" size="md" className="w-full sm:w-auto" onClick={() => setIsOpen(false)}>
                    Talk to Sales
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}