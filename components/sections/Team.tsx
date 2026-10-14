'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const blueprintSegments = [
  {
    label: 'PRODUCT STRATEGY',
    position: 'left-1/2 top-[7%] -translate-x-1/2',
  },
  {
    label: 'WEB & MOBILE',
    position: 'left-[70%] top-[20%] -translate-x-1/2',
  },
  {
    label: 'AI & AUTOMATION',
    position: 'left-[79%] top-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    label: 'CUSTOM SOFTWARE',
    position: 'left-[70%] top-[72%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    label: 'INDUSTRY SOLUTIONS',
    position: 'left-1/2 top-[83%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    label: 'DIGITAL GROWTH',
    position: 'left-[30%] top-[72%] -translate-x-1/2 -translate-y-1/2',
  },
  {
    label: 'UX & EXPERIENCE',
    position: 'left-[21%] top-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    label: 'INTEGRATIONS',
    position: 'left-[30%] top-[20%] -translate-x-1/2 -translate-y-1/2',
  },
];

const pillars = [
  {
    number: '01',
    title: 'Partner',
    description: 'Build a clear digital roadmap around your business goals and customer needs.',
    color: 'bg-[#0ce8b6]',
    text: 'text-[#071b49]',
  },
  {
    number: '02',
    title: 'Engineer',
    description: 'Create dependable websites, apps, and software tailored to the way you work.',
    color: 'bg-[#86dfbd]',
    text: 'text-[#071b49]',
  },
  {
    number: '03',
    title: 'Transform',
    description: 'Connect systems, automate routine work, and put practical AI to use.',
    color: 'bg-[#45bb72]',
    text: 'text-[#071b49]',
  },
  {
    number: '04',
    title: 'Pioneering Growth',
    description: 'Keep improving your digital experience as your business and customers evolve.',
    color: 'bg-[#071b49]',
    text: 'text-white',
  },
];

export default function Team() {
  return (
    <section className="relative isolate bg-white pb-16 sm:pb-20" id="team" aria-labelledby="blueprint-heading">
      <div className="bg-[#c8f8e5] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="mx-auto grid max-w-330 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] lg:gap-14">
          <div className="relative">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#25a965] lg:hidden">Success Blueprint</p>
            <p aria-hidden="true" className="absolute -left-8 top-1/2 hidden -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.32em] text-[#25a965] [writing-mode:vertical-rl] rotate-180 lg:block">
              Success Blueprint
            </p>
            <h2 id="blueprint-heading" className="max-w-150 text-[32px] font-extrabold leading-[1.08] text-[#071b49] sm:text-[38px] lg:text-[42px]">
              Guide your business to unmatched growth.
            </h2>
            <p className="mt-5 max-w-140 text-[15px] leading-6 text-[#18365e] sm:text-base sm:leading-7">
              Strong businesses keep adapting. Qorvexa helps you identify what is slowing progress, then brings strategy, design, engineering, and technology together to move your business forward.
            </p>
            <p className="mt-4 max-w-140 text-[15px] leading-6 text-[#18365e] sm:text-base sm:leading-7">
              From a better website to custom software, AI-enabled workflows, and connected systems, we build practical solutions around your customers, operations, and goals.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex min-h-12 items-center gap-5 rounded-full bg-[#071b49] px-6 text-sm font-semibold text-white no-underline shadow-[8px_8px_0_rgba(7,27,73,0.14)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b3472] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087850] sm:mt-7 sm:px-7 sm:text-base"
            >
              Start your growth journey
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#0ce8b6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div
            role="img"
            aria-label="Qorvexa success blueprint: product strategy, web and mobile, AI and automation, custom software, industry solutions, digital growth, user experience, and integrations."
            className="relative mx-auto aspect-square w-full max-w-[340px] rounded-full bg-[#071b49] p-[27px] shadow-[0_18px_36px_rgba(7,27,73,0.18)] sm:max-w-[360px] sm:p-[30px]"
          >
            <span aria-hidden="true" className="absolute left-1/2 top-[8px] z-20 w-[190px] -translate-x-1/2 text-center text-[7px] font-bold uppercase tracking-[0.2em] text-white/85 sm:top-[9px]">
              Strategy / Technology / Growth
            </span>
            <span aria-hidden="true" className="absolute bottom-[8px] left-1/2 z-20 -translate-x-1/2 text-[7px] font-bold uppercase tracking-[0.22em] text-white/85">
              Plan / Build / Grow
            </span>
            <span aria-hidden="true" className="absolute left-[6px] top-1/2 z-20 -translate-y-1/2 -rotate-90 text-[7px] font-bold uppercase tracking-[0.2em] text-white/70">
              Qorvexa
            </span>
            <span aria-hidden="true" className="absolute right-[6px] top-1/2 z-20 -translate-y-1/2 rotate-90 text-[7px] font-bold uppercase tracking-[0.2em] text-white/70">
              Qorvexa
            </span>

            <div
              className="relative h-full w-full overflow-hidden rounded-full"
              style={{
                background: 'conic-gradient(from -22.5deg, #09e8b7 0deg 45deg, #a4f2d5 45deg 90deg, #72e2bd 90deg 135deg, #42bd77 135deg 180deg, #43bd77 180deg 225deg, #08dfb1 225deg 270deg, #8cebc8 270deg 315deg, #b8f6df 315deg 360deg)',
              }}
            >
              <div aria-hidden="true" className="absolute inset-0 rounded-full" style={{ backgroundImage: 'repeating-conic-gradient(from -22.5deg, rgba(7,27,73,0.72) 0deg 1deg, transparent 1deg 45deg)' }} />
              {blueprintSegments.map(({ label, position }) => (
                <span key={label} className={`absolute z-10 w-[58px] -translate-y-1/2 text-center text-[6px] font-extrabold uppercase leading-[1.25] text-[#071b49] sm:w-[64px] sm:text-[7px] ${position}`}>
                  {label}
                </span>
              ))}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/50 bg-[#071b49] text-center text-[9px] font-bold uppercase leading-[1.3] tracking-[0.06em] text-white shadow-[0_4px_14px_rgba(7,27,73,0.22)] sm:h-24 sm:w-24">
                Success
                <span className="text-[#8beadf]">Blueprint</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto -mt-5 grid max-w-330 grid-cols-1 gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-4"
      >
        {pillars.map(({ number, title, description, color, text }, index) => (
          <motion.article
            key={number}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
            className={`relative flex min-h-[150px] flex-col rounded-[4px] p-5 ${color} ${text} sm:min-h-[160px] sm:p-6`}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-75">{number}</p>
            <h3 className="mt-2 text-base font-extrabold leading-tight sm:text-lg">{title}</h3>
            <p className="mt-3 max-w-[240px] text-[13px] leading-[1.55] opacity-90">{description}</p>
            {index < pillars.length - 1 && (
              <span aria-hidden="true" className="absolute -right-3 top-1/2 z-20 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#b8f6df] text-[#087850] lg:flex">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            )}
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
