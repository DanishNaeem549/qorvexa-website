'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, PenTool, MonitorSmartphone, MessageSquareText, BarChart3, Headphones } from 'lucide-react';

const services = [
  { icon: Globe, title: 'AI Solutions', description: 'AI agents, chatbots, RAG applications, automation, and intelligent business systems.' },
  { icon: MonitorSmartphone, title: 'Web Development', description: 'We design and develop fast, modern, mobile-first websites built around your customers and your business goals.' },
  { icon: PenTool, title: 'Mobile App Development', description: 'Scalable mobile applications designed around your customers' },
  { icon: MessageSquareText, title: 'WordPress Development', description: 'Professional, fast, responsive WordPress websites.' },
  { icon: BarChart3, title: 'SEO & Digital Growth', description: 'Technical SEO, content strategy, local SEO, and website optimization.' },
  { icon: Headphones, title: 'Custom Software', description: 'CRM systems, client portals, dashboards, management systems, and SaaS platforms.' },
];

export default function Services() {
  return (
    <section className="px-4 py-20 md:py-24" id="services" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <h2 className="text-[2.8rem] font-black tracking-[-0.05em] text-white md:text-[3.5rem]">
            Our <span className="text-[#45e1b9]">Service</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-7 text-white/70">
            What Qorvexa Technologies Does Best</p>

          <div className="mx-auto mt-5 h-[3px] w-[80px] bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-12 grid max-w-[1000px] gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex min-h-[270px] flex-col items-center rounded-[14px] border border-white/8 bg-[#162b45] px-6 pb-8 pt-8 text-center shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
            >
              <div className="mb-7 flex h-[74px] w-[74px] items-center justify-center rounded-full border-[3px] border-[#45e1b9] bg-transparent text-[#45e1b9]">
                <Icon className="h-8 w-8" />
              </div>

              <h3 className="text-[2rem] font-bold leading-tight text-white">{title}</h3>

              <p className="mt-4 max-w-[240px] text-[14px] leading-[1.8] text-white/70">
                {description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
