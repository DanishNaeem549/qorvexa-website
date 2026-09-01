'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'STARTER',
    price: '$299',
    period: '+',
    description: 'For small businesses',
    features: [
      'Responsive website',
      'Up to 5 pages',
      'Contact form',
      'Basic SEO',
      'Mobile optimization',
    ],
    highlighted: false,
  },
  {
    name: 'BUSINESS',
    price: '$799',
    period: '+',
    description: 'For growing businesses',
    badge: 'MOST POPULAR',
    features: [
      'Custom website',
      'Advanced animations',
      'CMS integration',
      'SEO optimization',
      'Analytics',
      'Performance optimization',
    ],
    highlighted: true,
  },
  {
    name: 'CUSTOM',
    price: "Let's Talk",
    period: '',
    description: 'For complex applications',
    features: [
      'Web applications',
      'SaaS platforms',
      'AI integrations',
      'Custom APIs',
      'Database architecture',
      'Cloud deployment',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-bg-pale" id="pricing">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="AFFORDABLE PLANS"
          title="Our Pricing"
          description="Transparent pricing for projects of all sizes. Choose a plan that fits your needs or let's create a custom solution."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              whileHover={{ y: plan.highlighted ? -12 : -8 }}
              transition={{ duration: 0.3 }}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? 'ring-2 ring-accent shadow-2xl md:scale-105'
                  : 'shadow-card hover:shadow-card-hover'
              }`}
            >
              {/* Badge for most popular */}
              {plan.badge && (
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute top-4 right-4 bg-accent text-primary-navy text-xs font-bold px-4 py-1 rounded-full"
                >
                  {plan.badge}
                </motion.div>
              )}

              <div
                className={`${
                  plan.highlighted ? 'bg-white' : 'bg-white'
                } p-8 h-full flex flex-col`}
              >
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-text-dark mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className={`text-5xl font-bold ${
                      plan.highlighted ? 'text-accent' : 'text-text-dark'
                    }`}>
                      {plan.price}
                    </span>
                    <span className="text-text-secondary">{plan.period}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button
                    href="#contact"
                    variant={plan.highlighted ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                  >
                    {plan.name === 'CUSTOM' ? 'Contact Us' : 'Get Started'}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
