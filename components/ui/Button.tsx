'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45e1b9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17154A] active:scale-[0.98]';

const variants = {
  primary:
    'bg-[#45e1b9] text-[#0f1d35] shadow-[0_12px_30px_rgba(69,225,185,0.25)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(69,225,185,0.35)]',
  secondary:
    'border border-[#45e1b9] bg-transparent text-[#45e1b9] hover:-translate-y-0.5 hover:bg-[#45e1b9] hover:text-[#0f1d35]',
  ghost:
    'text-[#45e1b9] bg-transparent hover:text-white hover:bg-[#45e1b9]/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-3.5 text-base md:text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const buttonClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'cursor-not-allowed opacity-60' : ''}`;

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={disabled ? undefined : { scale: 1.03 }}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        className={buttonClasses}
        style={{ textDecoration: 'none', color: 'inherit', pointerEvents: disabled ? 'none' : 'auto' }}
        aria-disabled={disabled}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={buttonClasses}
      style={{ textDecoration: 'none', border: 'none' }}
      disabled={disabled}
    >
      {content}
    </motion.button>
  );
}
