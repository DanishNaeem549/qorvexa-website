'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const caseStudies = [
  {
    name: 'Haviqo',
    title: 'Company operations, brought together',
    summary: 'One platform for bookkeeping, tax, payroll, and company records.',
    image: '/images/1.png',
    href: 'https://haviqo.com/',
  },
  {
    name: 'Microthinks',
    title: 'A simpler way to discover and book stays',
    summary: 'A hospitality platform for discovering and booking hotels, apartments, and villas directly.',
    image: '/images/2.png',
    href: 'https://microthinks.com/',
  },
  {
    name: 'Talentlee',
    title: 'Recruitment that connects people and teams',
    summary: 'A recruitment platform helping growing companies connect with talent.',
    image: '/images/4.png',
    href: 'https://talentlee.co/',
  },
];

export default function Blog() {
  return (
    <section className="bg-[#c8f8e5] px-5 py-12 sm:px-8 sm:py-14 lg:py-16" id="blog" aria-labelledby="case-studies-heading">
      <div className="mx-auto max-w-328">
        <div className="mb-7 sm:mb-9">
          <h2 id="case-studies-heading" className="text-[30px] font-extrabold leading-tight text-[#071b49] sm:text-[38px]">
            Featured Case Studies
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
        >
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.name}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="group relative isolate flex h-107.5 flex-col overflow-hidden rounded-[14px] bg-[#071b49] shadow-[10px_10px_0_#86dfbd] sm:h-120 xl:h-128"
            >
              <div className={`relative h-70 shrink-0 overflow-hidden bg-[#0b3472] sm:h-82.5 xl:h-95 ${index === 1 ? 'xl:absolute xl:inset-0 xl:h-full' : ''}`}>
                <img
                  src={study.image}
                  alt={`${study.name} project preview`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {index === 1 && <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-t from-[#071b49]/95 via-[#071b49]/65 to-[#071b49]/20 xl:block" />}
              </div>

              <div className={`relative z-10 flex min-h-0 flex-1 flex-col justify-center bg-[#071b49] px-6 py-5 sm:px-7 ${index === 1 ? 'xl:hidden' : ''}`}>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8beadf]">{study.name}</p>
                <h3 className="max-w-90 text-[20px] font-extrabold leading-tight text-white sm:text-[22px]">
                  {study.title}
                </h3>
                <p className="mt-2 text-[13px] leading-5 text-white/75 sm:text-sm">
                  {study.summary}
                </p>
              </div>

              {index === 1 && (
                <div className="absolute inset-0 z-10 hidden flex-col justify-center p-7 xl:flex xl:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8beadf]">{study.name} / Hospitality Technology</p>
                  <h3 className="mt-4 max-w-85 text-[26px] font-extrabold leading-tight text-white">
                    {study.title}
                  </h3>
                  <p className="mt-4 max-w-90 text-[15px] leading-6 text-white/85">
                    {study.summary}
                  </p>
                  <a
                    href={study.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${study.name} project`}
                    className="mt-7 inline-flex min-h-13.5 w-full items-center justify-between rounded-full bg-white px-6 text-sm font-bold text-[#071b49] no-underline transition-colors hover:bg-[#0ce8b6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8beadf]"
                  >
                    <span className="flex-1 text-center">Read Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#087850]" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
