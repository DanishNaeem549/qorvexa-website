'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const questions = [
  {
    question: 'What services does Qorvexa Technologies offer?',
    answer:
      'Qorvexa Technologies provides web development, custom software development, AI solutions, business automation, AI agents, API integrations, dashboards, and digital business systems. We help businesses identify practical technology solutions that fit their needs and goals.',
  },
  {
    question: 'How does your development process work?',
    answer:
      'We begin by understanding your requirements, business objectives, and expected outcomes. We then define the project scope, recommend an appropriate solution, agree on deliverables and timelines, and move through development, testing, and deployment.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      "Pricing depends on the project's complexity, features, integrations, timeline, and ongoing support requirements. We discuss your needs before providing a tailored quote so you understand the expected scope and costs before work begins.",
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'Project timelines depend on the scope and complexity of the work. A smaller website may take less time than a custom software platform or AI automation system. We establish realistic milestones and communicate the expected timeline before development begins.',
  },
  {
    question: 'Do you work with clients in the USA and UK?',
    answer:
      'Yes. Qorvexa Technologies aims to support businesses in the United States, the United Kingdom, and other markets through remote collaboration. We work to keep communication clear and coordinate project discussions across different time zones.',
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggleItem(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <section className="bg-[#0f1d35] px-4 py-20 md:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#45e1b9]">GOT QUESTIONS?</p>
          <h2 id="faq-heading" className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Frequently Asked <span className="text-[#45e1b9]">Questions</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70 sm:text-lg">
            Everything you need to know about working with Qorvexa Technologies, our services, project timelines,
            pricing, and support.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl border-t border-white/15">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openItems.has(index);
            const triggerId = `faq-question-${index + 1}`;
            const panelId = `faq-answer-${index + 1}`;

            return (
              <div key={question} className="border-b border-white/15">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="group flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold text-white transition-colors hover:text-[#45e1b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#45e1b9] sm:text-lg motion-reduce:transition-none"
                  >
                    <span>{question}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#45e1b9] motion-reduce:transition-none ${isOpen ? 'border-[#45e1b9] bg-[#45e1b9] text-[#0f1d35]' : 'text-[#45e1b9]'}`}>
                      {isOpen ? <Minus aria-hidden="true" className="h-4 w-4" /> : <Plus aria-hidden="true" className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-white/70 sm:text-base">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
