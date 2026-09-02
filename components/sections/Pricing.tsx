'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const pricingPlans = [
  {
    name: 'STANDARD',
    price: '$299',
    description: 'Growing businesses',
    features: [
      'Professional Website',
      'Responsive Design',
      'Custom UI/UX',
      'Basic SEO',
      'Contact/Lead Form',
    ],
    highlighted: false,
  },
  {
    name: 'BUSINESS',
    price: '$499',
    description: 'Businesses serious about growth',
    features: [
      'Professional Website',
      'Responsive Design',
      'Custom UI/UX',
      'Page SEO',
      'Marketing Strategy',
    ],
    highlighted: true,
  },
  {
    name: 'PREMIUM',
    price: '$799',
    description: 'New businesses',
    features: [
      'Professional Website',
      'Marketing Strategy',
      'Custom UI/UX',
      'Advanced SEO',
      'Lead Generation Setup',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="px-4 py-20 md:py-24" id="pricing" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-[-0.05em] text-white md:text-[3.5rem]">
            Our <span className="text-[#45e1b9]">Pricing</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-7 text-white/70">
            Choose the right solution to build your brand, reach more customers, and turn your online presence into real business growth.</p>

          <div className="mx-auto mt-5 h-[3px] w-[80px] bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid gap-8 md:grid-cols-3"
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: plan.highlighted ? 0 : 8 }}
              className={`overflow-hidden rounded-[16px] border-2 border-[#45e1b9] transition-all ${
                plan.highlighted ? 'md:scale-105 md:-mt-6' : ''
              }`}
            >
              {/* Header */}
              <div className="bg-[#45e1b9] px-8 py-6 text-center">
                <h3 className="text-[24px] font-bold text-[#0f1d35]">{plan.name}</h3>
                <p className="mt-1 text-[14px] text-[#0f1d35]/80">{plan.description}</p>
              </div>

              {/* Price Circle */}
              <div className="flex justify-center bg-[#1a2a45] px-8 py-8">
                <div
                  className={`flex h-[140px] w-[140px] items-center justify-center rounded-full border-2 ${
                    plan.highlighted
                      ? 'border-0 bg-[#45e1b9]'
                      : 'border-white/30'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-[48px] font-bold ${
                      plan.highlighted ? 'text-[#0f1d35]' : 'text-white'
                    }`}>
                      {plan.price}
                    </div>
                    <div className={`text-[12px] font-bold ${
                      plan.highlighted ? 'text-[#0f1d35]' : 'text-white'
                    }`}>
                      {plan.period}
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="border-t border-white/10 bg-[#1a2a45] px-8 py-6">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <ChevronRight className="h-5 w-5 flex-shrink-0 text-[#45e1b9]" />
                      <span className="text-[14px] text-white">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <div className="bg-[#1a2a45] px-8 py-6 text-center">
                <button className="rounded-full bg-[#45e1b9] px-8 py-3 font-bold text-[#0f1d35] transition-all hover:opacity-90">
                  Contact Us
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
