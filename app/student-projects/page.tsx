import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import { ArrowRight, Code2, Lightbulb, Presentation } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Projects & FYP Support | Qorvexa Technologies',
  description:
    'Get practical guidance for planning, building, testing, and presenting your final-year software project.',
};

const supportOptions = [
  {
    title: 'Plan your idea',
    description: 'Choose a realistic project, define what it should do, and pick the right tools to build it.',
    icon: Lightbulb,
  },
  {
    title: 'Build and solve problems',
    description: 'Get help with web, mobile, AI, databases, APIs, and bugs that are holding you back.',
    icon: Code2,
  },
  {
    title: 'Get ready to present',
    description: 'Test your project, organize your documentation, and practice explaining how it works.',
    icon: Presentation,
  },
];

const projectAreas = [
  'Web applications',
  'AI and machine learning',
  'Mobile apps',
  'Data and analytics',
  'Business automation',
  'Custom software',
];

const steps = [
  { title: 'Tell us about it', description: 'Share your idea, course requirements, and deadline.' },
  { title: 'Agree on a plan', description: 'Choose the right scope and the support you need.' },
  { title: 'Work through it', description: 'Make progress step by step and understand your project.' },
];

export default function StudentProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f2fcf7] text-[#071b49]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
        <section className="grid items-center gap-8 rounded-3xl bg-[#c8f8e5] p-5 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087850]">Student project support</p>
            <h1 className="mt-4 max-w-3xl text-[34px] font-extrabold leading-[1.08] text-[#071b49] sm:text-5xl lg:text-[56px]">
              Make your final-year project feel manageable.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#18365e] sm:text-lg">
              Get practical help planning your idea, building your software, fixing problems, and preparing your presentation.
              You stay involved and learn how your project works.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/contact?context=student-projects" variant="primary" size="lg" showArrow className="w-full sm:w-auto">
                Talk about your project
              </Button>
              <Button href="#student-support" variant="secondary" size="lg" className="w-full border-[#071b49]! text-[#071b49]! hover:bg-[#071b49]! hover:text-white! sm:w-auto">
                See how we help
              </Button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#071b49] p-5 text-white sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8beadf]">A clear path forward</p>
            <ol className="mt-5 space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0ce8b6] text-sm font-bold text-[#071b49]">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-white/75">{step.description}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="student-support" className="scroll-mt-24 py-14 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087850]">How we can help</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#071b49] sm:text-4xl">
              Choose the support you need.
            </h2>
            <p className="mt-3 text-base leading-7 text-[#526982]">
              Start with one challenge. We&apos;ll help you work out the next step.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {supportOptions.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-lg border border-[#d7eee4] bg-white p-5 sm:p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#c8f8e5] text-[#071b49]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#071b49]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#526982]">{description}</p>
                <a
                  href="/contact?context=student-projects"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#087850] transition-colors hover:text-[#071b49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087850]"
                >
                  Ask us about this <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[#d7eee4] py-10 sm:py-12" aria-labelledby="project-areas-heading">
          <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <h2 id="project-areas-heading" className="text-2xl font-extrabold text-[#071b49] sm:text-3xl">Project areas</h2>
              <p className="mt-2 text-sm leading-6 text-[#526982]">Examples of the work we can guide you through.</p>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {projectAreas.map((area) => (
                <li key={area} className="rounded-full border border-[#b7f5df] bg-white px-3.5 py-2 text-sm font-medium text-[#18365e]">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-10 flex flex-col gap-6 rounded-2xl bg-[#071b49] p-5 text-white sm:mt-12 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to take the next step?</h2>
            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
              Tell us what you&apos;re studying, what you&apos;re building, and when it&apos;s due. We&apos;ll discuss a practical way to help.
            </p>
            <p className="mt-3 text-xs leading-5 text-white/60">
              You stay involved in your work and should follow your university&apos;s academic integrity rules.
            </p>
          </div>
          <Button href="/contact?context=student-projects" variant="primary" size="lg" showArrow className="w-full shrink-0 sm:w-auto">
            Contact our team
          </Button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
