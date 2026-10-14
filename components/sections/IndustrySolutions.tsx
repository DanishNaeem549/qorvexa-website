'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, HeartPulse, House, ShieldCheck, Store } from 'lucide-react';

const industries = [
  {
    title: 'Healthcare',
    description: 'AI for diagnostics, automation, and more personal patient engagement.',
    icon: HeartPulse,
  },
  {
    title: 'Education',
    description: 'AI for personalized learning, smart evaluation, and student engagement.',
    icon: GraduationCap,
  },
  {
    title: 'Real Estate',
    description: 'AI for lead scoring, smarter pricing, and property intelligence.',
    icon: House,
  },
  {
    title: 'Retail',
    description: 'AI for demand forecasting, personalization, and retail automation.',
    icon: Store,
  },
  {
    title: 'Insurance',
    description: 'AI for claims automation, fraud detection, and risk scoring.',
    icon: ShieldCheck,
  },
];

export default function IndustrySolutions() {
  const [activeIndustry, setActiveIndustry] = useState('Education');

  return (
    <section className="bg-white px-5 py-16 sm:px-7 md:py-20" id="industry-solutions" aria-labelledby="industry-solutions-heading">
      <div className="mx-auto grid max-w-330 gap-x-5 sm:grid-cols-[24px_minmax(0,1fr)] md:gap-x-7">
        <div className="hidden items-start justify-center pt-1 sm:flex">
          <span aria-hidden="true" className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#22b765] [writing-mode:vertical-rl] rotate-180">
            AI Solutions
          </span>
        </div>

        <div className="min-w-0">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#22b765] sm:hidden">AI Solutions</p>
          <motion.h2
            id="industry-solutions-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-8 max-w-190 text-[28px] font-extrabold leading-[1.12] text-[#071b49] sm:mb-10 sm:text-3xl md:text-[34px]"
          >
            AI That Delivers Results Across Every Industry
          </motion.h2>

          <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {industries.map(({ title, description, icon: Icon }, index) => {
              const isActive = activeIndustry === title;

              return (
                <motion.button
                  key={title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndustry(title)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={`group flex min-h-56.5 flex-col items-start rounded-2xl border p-6 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087850] sm:min-h-62.5 sm:p-7 ${
                    isActive
                      ? 'border-[#071b49] bg-[#071b49] text-white shadow-[0_14px_28px_rgba(7,27,73,0.14)]'
                      : 'border-[#b7f5df] bg-[#eafbf4] text-[#071b49] hover:-translate-y-1 hover:border-[#77e9c8] hover:shadow-[0_12px_24px_rgba(7,27,73,0.08)]'
                  }`}
                >
                  <span className="mb-5 flex h-17 w-17 items-center justify-center rounded-full bg-[#c9f8e8] text-[#071b49] transition-transform duration-200 group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-9 w-9" strokeWidth={1.6} />
                  </span>
                  <span className={`text-xl font-extrabold leading-tight ${isActive ? 'text-[#8cf2dd]' : ''}`}>{title}</span>
                  <span className={`mt-4 max-w-[320px] text-[15px] leading-6 ${isActive ? 'text-white/90' : 'text-[#18365e]'}`}>
                    {description}
                  </span>
                </motion.button>
              );
            })}

            <motion.a
              href="/contact"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: industries.length * 0.06 }}
              className="group relative flex min-h-56.5 flex-col justify-center overflow-hidden rounded-2xl border border-[#b7f5df] bg-[#eafbf4] p-6 text-[#071b49] no-underline transition duration-200 hover:-translate-y-1 hover:border-[#77e9c8] hover:shadow-[0_12px_24px_rgba(7,27,73,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087850] sm:min-h-62.5 sm:p-7"
            >
              <span className="relative z-10 max-w-62.5 text-[25px] font-extrabold leading-[1.08]">Not seeing your industry?</span>
              <span className="relative z-10 mt-4 text-[15px] leading-6 text-[#18365e]">Let&apos;s explore AI together.</span>
              <span className="relative z-10 mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087850]">
                Talk with our team
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <span aria-hidden="true" className="absolute -bottom-8 -right-7 h-28 w-28 rounded-full border-18 border-[#c9f8e8] transition-transform duration-300 group-hover:scale-110" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}