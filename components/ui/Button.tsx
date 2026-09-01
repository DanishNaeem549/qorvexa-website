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
}

const baseStyles =
  'font-semibold rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 hover:shadow-lg';

const variants = {
  primary:
    'bg-[#00D99A] text-[#17154A] hover:bg-[#00c788] hover:scale-105',
  secondary:
    'border-2 border-[#00D99A] text-[#00D99A] bg-transparent hover:bg-[#00D99A] hover:text-[#17154A]',
  ghost:
    'text-[#00D99A] hover:text-white bg-transparent hover:bg-[#00D99A] hover:bg-opacity-10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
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
}: ButtonProps) {
  const buttonClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight className="w-4 h-4" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={buttonClasses}
        style={{
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={buttonClasses}
      style={{
        textDecoration: 'none',
        border: 'none',
      }}
    >
      {content}
    </motion.button>
  );
}
