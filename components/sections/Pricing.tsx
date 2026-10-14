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
    name: 'PREMIUM',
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
    name: 'Customize Service',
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
    <section className="bg-white px-4 py-20 md:py-24" id="pricing">
      <div className="mx-auto max-w-295">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-tighter text-[#071b49] md:text-[3.5rem]">
            Our <span className="text-[#0ce8b6]">Pricing</span>
          </h2>

          <p className="mx-auto mt-5 max-w-140 text-[16px] leading-7 text-[#526982]">
            Choose the right solution to build your brand, reach more customers, and turn your online presence into real business growth.</p>

          <div className="mx-auto mt-5 h-0.75 w-20 bg-[#0ce8b6]" />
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
              className={`overflow-hidden rounded-2xl border-2 border-[#b7f5df] bg-white shadow-[0_14px_34px_rgba(7,27,73,0.08)] transition-all ${
                plan.highlighted ? 'md:scale-105 md:-mt-6' : ''
              }`}
            >
              {/* Header */}
              <div className="bg-[#0ce8b6] px-8 py-6 text-center">
                <h3 className="text-[24px] font-bold text-[#071b49]">{plan.name}</h3>
                <p className="mt-1 text-[14px] text-[#071b49]/80">{plan.description}</p>
              </div>

              {/* Price Circle */}
              <div className="flex justify-center bg-[#eafbf4] px-8 py-8">
                <div
                  className={`flex h-35 w-35 items-center justify-center rounded-full border-2 ${
                    plan.highlighted
                      ? 'border-0 bg-[#0ce8b6]'
                      : 'border-[#86dfbd]'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-[48px] font-bold ${
                      'text-[#071b49]'
                    }`}>
                      {plan.price}
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="border-t border-[#e2f3ea] bg-white px-8 py-6">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <ChevronRight className="h-5 w-5 shrink-0 text-[#0ce8b6]" />
                      <span className="text-[14px] text-[#18365e]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <div className="bg-white px-8 pb-6 text-center">
                <button className="rounded-full bg-[#0ce8b6] px-8 py-3 font-bold text-[#071b49] transition-all hover:opacity-90">
                  Chat with Us on WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
