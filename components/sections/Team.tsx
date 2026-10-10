'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, LayoutDashboard, Rocket, Wrench } from 'lucide-react';

const problems = [
  {
    icon: LayoutDashboard,
    tag: 'Web Development',
    problem: 'Your website looks outdated, loads poorly, or fails to turn visitors into potential customers.',
    solution:
      'We design and develop modern, responsive websites that communicate your value, build trust, and make it easier for customers to take action.',
    outcome: 'A stronger online presence and a better customer experience.',
  },
  {
    icon: Bot,
    tag: 'AI & Automation',
    problem:
      'Your team spends valuable time answering repetitive questions, updating spreadsheets, and handling routine tasks manually.',
    solution:
      'We build AI-powered workflows, business automations, and intelligent assistants to reduce repetitive work and streamline everyday operations.',
    outcome: 'More efficient workflows and more time for important work.',
  },
  {
    icon: Wrench,
    tag: 'Custom Software',
    problem:
      'Your tools do not communicate properly, information is scattered, and managing business operations becomes unnecessarily complicated.',
    solution:
      'We develop custom dashboards, management systems, API integrations, and software tailored to your business processes.',
    outcome: 'Better visibility, smoother workflows, and more organized operations.',
  },
  {
    icon: Rocket,
    tag: 'Digital Transformation',
    problem:
      'Your current digital setup cannot keep up with changing customer needs or growing operational complexity.',
    solution:
      'We build scalable digital platforms, integrate suitable technologies, and help modernize your systems as your business evolves.',
    outcome: 'A more adaptable technology foundation for future growth.',
  },
];

export default function Team() {
  return (
    <section className="px-4 py-20 md:py-24" id="team" style={{ backgroundColor: '#0f1d35' }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#45e1b9]">PROBLEMS WE SOLVE</p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl md:text-[3.35rem]">
            Your Business Has Challenges. <span className="text-[#45e1b9]">We Build the Solutions.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
            Disconnected systems, outdated websites, and repetitive manual work can slow business growth.
            Qorvexa Technologies builds modern digital solutions that help businesses simplify operations,
            improve customer experiences, and work more efficiently.
          </p>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#45e1b9]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {problems.map(({ icon: Icon, tag, problem, solution, outcome }, index) => (
            <motion.article
              key={tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col rounded-[26px] border border-white/10 bg-[#111f36] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-[#45e1b9]/60 hover:shadow-[0_16px_36px_rgba(69,225,185,0.12)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#45e1b9]/12 text-[#45e1b9]">
                <Icon className="h-5 w-5" />
              </div>

              <div className="mb-4 inline-flex w-fit rounded-full border border-[#45e1b9]/40 bg-[#45e1b9]/10 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#45e1b9]">
                {tag}
              </div>

              <h3 className="text-xl font-bold tracking-[-0.04em] text-white">Problem</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{problem}</p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#45e1b9]">Solution</p>
                <p className="mt-2 text-sm leading-7 text-white/75">{solution}</p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#45e1b9]">Outcome</p>
                <p className="mt-2 text-sm leading-6 text-white/80">{outcome}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-black tracking-[-0.05em] text-white sm:text-[2.5rem]">
            Let&apos;s Solve Your Next Business Challenge.
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">
            Tell us what is slowing your business down. We&apos;ll explore a practical digital solution that fits your goals.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#45e1b9] px-7 py-3.5 text-base font-semibold text-[#0f1d35] shadow-[0_12px_30px_rgba(69,225,185,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(69,225,185,0.35)]"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#45e1b9] bg-transparent px-7 py-3.5 text-base font-semibold text-[#45e1b9] transition-colors duration-300 hover:bg-[#45e1b9]/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
