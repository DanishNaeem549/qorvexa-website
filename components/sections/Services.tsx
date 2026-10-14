'use client';

import React from 'react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Globe, PenTool, MonitorSmartphone, MessageSquareText, BarChart3, Headphones } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'AI Solutions',
    description: 'Put practical AI to work across your business with intelligent tools that save time and unlock better decisions.',
    offerings: ['AI strategy and readiness', 'Custom AI assistants', 'Workflow automation', 'RAG and knowledge systems', 'Predictive analytics', 'AI integrations'],
  },
  {
    icon: MonitorSmartphone,
    title: 'Web Development',
    description: 'Fast, thoughtful websites that make your brand clear and turn great first impressions into lasting customers.',
    offerings: ['Custom website design', 'Responsive development', 'Web applications', 'Accessibility and performance', 'E-commerce experiences', 'Ongoing support'],
  },
  {
    icon: PenTool,
    title: 'Mobile App Development',
    description: 'Useful, intuitive mobile products designed around the people who use them and the goals that matter to you.',
    offerings: ['iOS and Android apps', 'Cross-platform development', 'Product discovery and UX', 'API and backend integration', 'App Store launch support', 'Maintenance and updates'],
  },
  {
    icon: MessageSquareText,
    title: 'WordPress Development',
    description: 'Flexible WordPress sites that are simple to manage, built to perform, and ready to grow with your business.',
    offerings: ['Custom WordPress themes', 'Content migrations', 'WooCommerce stores', 'Plugin development', 'Speed and security', 'Care plans'],
  },
  {
    icon: BarChart3,
    title: 'SEO & Digital Growth',
    description: 'A measurable growth strategy that helps the right people find you and makes every visit count.',
    offerings: ['Technical SEO audits', 'On-page optimization', 'Local search strategy', 'Content planning', 'Analytics and reporting', 'Conversion optimization'],
  },
  {
    icon: Headphones,
    title: 'Custom Software',
    description: 'Purpose-built software that brings your workflows together and gives your team better tools for the work ahead.',
    offerings: ['Internal business tools', 'Client portals and dashboards', 'CRM and workflow systems', 'SaaS product development', 'System integrations', 'Long-term product support'],
  },
];

export default function Services() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const activeService = services[activeServiceIndex];

  return (
    <section className="bg-white px-5 py-20 md:px-8 md:py-24" id="services">
      <div className="mx-auto max-w-[1320px]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-3xl font-extrabold text-[#071b49] md:mb-12 md:text-4xl"
        >
          What We Offer
        </motion.h2>

        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5"
            aria-label="Choose a service"
          >
            {services.map(({ icon: Icon, title }, index) => {
              const isActive = index === activeServiceIndex;

              return (
                <button
                  key={title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveServiceIndex(index)}
                  className={`group flex min-h-[156px] flex-col items-center justify-center gap-4 rounded-[18px] border px-3 py-5 text-center transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087850] sm:min-h-[176px] sm:px-4 ${
                    isActive
                      ? 'border-[#087850] bg-[#071b49] text-white shadow-[0_16px_32px_rgba(7,27,73,0.18)]'
                      : 'border-[#9af4e3] bg-[#c8fbf0] text-[#071b49] hover:-translate-y-1 hover:border-[#0ce8b6] hover:shadow-[0_12px_24px_rgba(7,27,73,0.1)]'
                  }`}
                >
                  <span className={`flex h-16 w-16 items-center justify-center rounded-[20px] transition-colors ${isActive ? 'bg-white/15 text-[#79ecdf]' : 'bg-[#0b3472] text-white group-hover:bg-[#087850]'}`}>
                    <Icon aria-hidden="true" className="h-8 w-8" strokeWidth={1.8} />
                  </span>
                  <span className="max-w-[180px] text-base font-bold leading-snug sm:text-[17px]">{title}</span>
                </button>
              );
            })}
          </motion.div>

          <div className="min-h-[390px] lg:py-2" aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.title}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22 }}
              >
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#087850]">Explore our capabilities</p>
                <h3 className="text-2xl font-extrabold leading-tight text-[#071b49] md:text-[30px]">{activeService.title}</h3>
                <p className="mt-5 max-w-[620px] text-[16px] leading-7 text-[#294467] md:text-[17px]">
                  {activeService.description}
                </p>

                <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {activeService.offerings.map((offering) => (
                    <li key={offering} className="flex items-start gap-3 text-[15px] font-semibold leading-6 text-[#102d58]">
                      <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#087850]" strokeWidth={2.5} />
                      <span>{offering}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
