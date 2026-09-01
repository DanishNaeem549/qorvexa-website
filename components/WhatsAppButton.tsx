'use client';

import React from 'react';
import { MessageCircleMore } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const whatsappNumber = '923057950323';
  const message = "Hi Qorvexa Technologies, I visited your website and I'm interested in your services. I'd like to discuss a project.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center justify-center rounded-full border border-white/20 shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-all duration-300 md:bottom-7 md:right-7"
      style={{
        width: '58px',
        height: '58px',
        background: 'linear-gradient(135deg, #25d366 0%, #1fae57 100%)',
      }}
    >
      <span className="pointer-events-none absolute -top-12 right-0 whitespace-nowrap rounded-full bg-[#0f1d35] px-3 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Chat with us on WhatsApp
      </span>
      <MessageCircleMore size={27} className="text-white drop-shadow-sm" />
    </motion.button>
  );
}
