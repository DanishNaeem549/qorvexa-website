'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Layers3, UsersRound } from 'lucide-react';

const models = [
  {
    number: '01',
    label: 'ENGAGEMENT MODEL 1',
    title: 'Level up my team',
    description: 'Need to fill gaps in your development team or looking for specific skill sets? We can augment your team with the right people for fast, focused progress.',
    action: 'Build my team',
    icon: UsersRound,
    dark: true,
  },
  {
    number: '02',
    label: 'ENGAGEMENT MODEL 2',
    title: 'All-in-one solution',
    description: 'Have the idea but not the team? We bring the full package, from developers to project managers, so you can stay focused on your business goals.',
    action: 'Build my solution',
    icon: Layers3,
    dark: false,
  },
];

export default function EngagementModels() {
  return (
    <section className="bg-[#f2fcf7] px-5 py-16 sm:px-7 md:py-20" id="engagement-models" aria-labelledby="engagement-heading">
      <div className="mx-auto max-w-330">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-8 max-w-245 sm:mb-10"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#087850]">Engagement models</p>
          <h2 id="engagement-heading" className="text-[30px] font-extrabold leading-[1.12] text-[#071b49] sm:text-3xl md:text-[40px]">
            Hire us to cover any skill gaps or project needs.
          </h2>
          <p className="mt-4 max-w-170 text-[15px] leading-6 text-[#526982] sm:text-base sm:leading-7">
            Choose the partnership that fits your team, timeline, and goals.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:gap-7">
          {models.map(({ number, label, title, description, action, icon: Icon, dark }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className={`group relative isolate flex min-h-100 overflow-hidden rounded-lg border p-6 transition-colors duration-300 sm:min-h-110 sm:p-8 lg:min-h-120 lg:p-10 ${
                dark
                  ? 'border-[#071b49] bg-[#071b49] text-white hover:bg-[#0b3472]'
                  : 'border-[#b7f5df] bg-[#eafbf4] text-[#071b49] hover:border-[#071b49] hover:bg-[#071b49] hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-6 top-8 hidden text-[10px] font-bold tracking-[0.28em] [writing-mode:vertical-rl] rotate-180 sm:block lg:left-8 ${
                  dark ? 'text-white/55 group-hover:text-[#8beadf]' : 'text-[#65829e] group-hover:text-[#8beadf]'
                }`}
              >
                {label}
              </span>

              <div className="relative z-10 ml-0 flex max-w-122.5 flex-col pb-24 sm:ml-10 sm:pb-28 lg:ml-12">
                <span className={`mb-4 text-[11px] font-bold tracking-[0.18em] sm:hidden ${dark ? 'text-[#8beadf]' : 'text-[#087850]'}`}>
                  {number} / {label}
                </span>
                <h3 className="text-[25px] font-extrabold leading-tight sm:text-[28px] lg:text-[30px]">{title}</h3>
                <p className={`mt-4 max-w-110 text-[15px] leading-6 transition-colors sm:mt-5 sm:text-base sm:leading-7 ${dark ? 'text-white/80' : 'text-[#294467] group-hover:text-white/80'}`}>
                  {description}
                </p>
                <a
                  href="/contact"
                  aria-label={`${action}: ${title}`}
                  className="mt-6 inline-flex min-h-13 w-fit items-center gap-5 rounded-full bg-[#071b49] px-6 text-[15px] font-semibold text-white no-underline shadow-[7px_7px_0_rgba(7,27,73,0.12)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0ce8b6] hover:text-[#071b49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0ce8b6] group-hover:bg-white group-hover:text-[#071b49] sm:mt-8 sm:min-h-14 sm:gap-7 sm:px-8 sm:text-base"
                >
                  <span>I need this</span>
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-[#0ce8b6] transition-colors group-hover:text-[#087850]" />
                </a>
              </div>

              <div aria-hidden="true" className="absolute bottom-6 right-5 h-24 w-32 opacity-90 transition-transform duration-300 group-hover:translate-x-1 sm:bottom-8 sm:right-8 sm:h-27.5 sm:w-37.5">
                <div className={`absolute right-0 top-0 h-9 w-9 border-2 ${dark ? 'border-[#0ce8b6]' : 'border-[#087850] group-hover:border-[#0ce8b6]'}`} />
                <div className={`absolute right-12 top-0 h-9 w-9 border-2 ${dark ? 'border-[#0ce8b6]' : 'border-[#087850] group-hover:border-[#0ce8b6]'}`} />
                <div className={`absolute right-0 top-12 h-9 w-16 border-2 ${dark ? 'border-[#0ce8b6]' : 'border-[#087850] group-hover:border-[#0ce8b6]'}`} />
                <div className={`absolute bottom-1 left-0 h-7 w-7 rounded-full bg-[#0ce8b6] transition-transform duration-300 group-hover:translate-x-3 ${dark ? '' : 'group-hover:bg-[#0ce8b6]'}`} />
                <Icon className={`absolute bottom-0 left-7 h-12 w-12 stroke-[1.4] ${dark ? 'text-[#0ce8b6]' : 'text-[#087850] group-hover:text-[#0ce8b6]'}`} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}