import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Database,
  FileText,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Workflow,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Projects & FYP Support | Qorvexa Technologies',
  description:
    'Explore final-year project planning, web development, AI and machine-learning projects, debugging, and technical mentorship from Qorvexa Technologies.',
};

const challengeCards = [
  {
    title: 'Choosing the Right Idea',
    description:
      'Need a practical project idea that fits your interests, skills, academic requirements, and available time? We can help you evaluate ideas and define a realistic scope.',
    icon: GraduationCap,
  },
  {
    title: 'Technical Complexity',
    description:
      'Struggling with unfamiliar frameworks, databases, AI models, APIs, or system architecture? Get guidance on choosing and implementing suitable technologies.',
    icon: BrainCircuit,
  },
  {
    title: 'Development and Integration',
    description:
      'Having trouble connecting your frontend, backend, database, or machine-learning components? We can help you understand the architecture and work through technical issues.',
    icon: Workflow,
  },
  {
    title: 'Testing and Presentation',
    description:
      'Need to improve reliability, document your system, prepare a demonstration, or understand your implementation before your project evaluation? We can help you prepare.',
    icon: FileText,
  },
];

const serviceCards = [
  {
    title: 'FYP Idea Development and Planning',
    text:
      'Brainstorm project ideas based on a student’s degree and interests, evaluate feasibility, define scope, identify technologies, and plan a realistic roadmap.',
    cta: 'Discuss Your Idea',
    icon: Sparkles,
  },
  {
    title: 'Web and Full-Stack Development',
    text:
      'Frontend development with React and Next.js, backend development, database design, authentication, dashboards, responsive systems, and deployment guidance.',
    cta: 'Explore Web Projects',
    icon: LayoutDashboard,
  },
  {
    title: 'AI and Machine Learning Projects',
    text:
      'Machine-learning planning, data preprocessing, model evaluation, AI application development, LLM integrations, and practical project implementation support.',
    cta: 'Explore AI Projects',
    icon: Bot,
  },
  {
    title: 'Mobile Apps and Software Systems',
    text:
      'Application planning, architecture, custom software, API integrations, automation, testing, debugging, and deployment support.',
    cta: 'Discuss Software Development',
    icon: Smartphone,
  },
  {
    title: 'Debugging and Technical Mentorship',
    text:
      'Troubleshoot errors, review architecture, explain technical concepts, improve maintainability, and help students understand complex systems.',
    cta: 'Get Technical Guidance',
    icon: ShieldCheck,
  },
  {
    title: 'Documentation and Project Presentation',
    text:
      'Technical documentation guidance, workflow diagrams, UML diagrams, presentation structure, testing explanations, and preparation for demos and viva questions.',
    cta: 'Prepare Your Presentation',
    icon: FileText,
  },
];

const projectCategories = [
  {
    title: 'AI and Machine Learning',
    description:
      'Build practical applications using data analysis, predictive models, classification, computer vision, or natural language processing.',
    icon: BrainCircuit,
  },
  {
    title: 'Generative AI and AI Agents',
    description:
      'Develop AI-powered assistants, knowledge retrieval systems, chatbots, and automated workflows.',
    icon: Bot,
  },
  {
    title: 'Web Applications and SaaS',
    description:
      'Create scalable online platforms, dashboards, admin panels, internal systems, and customer-facing applications.',
    icon: LayoutDashboard,
  },
  {
    title: 'Mobile Applications',
    description:
      'Design and build mobile-first experiences for Android, iOS, or cross-platform business solutions.',
    icon: Smartphone,
  },
  {
    title: 'Data Science and Analytics',
    description:
      'Explore analytics dashboards, reporting workflows, forecasting, and insight-driven business tools.',
    icon: Database,
  },
  {
    title: 'Smart Campus Systems',
    description:
      'Explore digital solutions for campus resource management, attendance, student services, scheduling, or operational efficiency.',
    icon: Rocket,
  },
  {
    title: 'Healthcare Technology',
    description:
      'Support patient-facing systems, service workflows, automation, and data-driven healthcare tools.',
    icon: ShieldCheck,
  },
  {
    title: 'IoT and Smart Systems',
    description:
      'Design connected systems for monitoring, automation, data collection, and real-time device communication.',
    icon: Workflow,
  },
  {
    title: 'Business Automation',
    description:
      'Reduce repetitive tasks with automation, API workflows, integrations, data handling, and reporting systems.',
    icon: MessageSquareText,
  },
  {
    title: 'Custom Software Solutions',
    description:
      'Build tailored software for process management, operations, reporting, dashboards, and business needs.',
    icon: Sparkles,
  },
];

const processSteps = [
  {
    title: 'Understand Your Idea',
    description:
      'We discuss your degree, project concept, university requirements, deadline, current progress, and areas where you need support.',
  },
  {
    title: 'Plan the Solution',
    description:
      'We help define the scope, system architecture, technology stack, milestones, and realistic deliverables.',
  },
  {
    title: 'Build and Guide',
    description:
      'We work through the agreed development tasks, explain important technical decisions, and help resolve implementation challenges.',
  },
  {
    title: 'Test and Refine',
    description:
      'We review functionality, fix issues within the agreed scope, and improve the quality and reliability of the implementation.',
  },
  {
    title: 'Prepare to Present',
    description:
      'We help you understand your system, organize documentation, demonstrate its functionality, and prepare to explain your own work.',
  },
];

const differentiators = [
  'Personalized Guidance: Support tailored to the student’s project scope, skill level, and academic goals.',
  'Modern Technologies: Practical experience with web development, databases, APIs, AI, and automation.',
  'Clear Communication: Understand what is being built, why it is needed, and how the components work together.',
  'Structured Development: Break complicated requirements into manageable tasks and milestones.',
  'Project-Focused Support: Get assistance with planning, implementation, testing, debugging, and presentation preparation.',
  'Transparent Scope: Discuss deliverables, timelines, responsibilities, and pricing before work begins.',
];

export default function StudentProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f5f3f1] text-[#171717]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-[#0f1d35] px-5 py-8 shadow-[0_16px_42px_rgba(15,29,53,0.18)] sm:px-8 lg:px-10 lg:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#45e1b9]">BUILT FOR UNIVERSITY STUDENTS</p>
              <h1 className="mt-5 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl lg:text-[4rem]">
                Turn Your Final Year Project Idea Into Reality.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                Have an ambitious FYP idea but need technical direction? We help university students plan,
                build, test, and understand software and AI projects through practical guidance tailored to
                their academic goals.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href="/contact" variant="primary" size="lg" showArrow>
                  Discuss Your Project
                </Button>
                <Button href="#student-services" variant="secondary" size="lg">
                  Explore Our Services
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-[#101d34] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
              <div className="rounded-[22px] border border-white/10 bg-[#111f36] p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#45e1b9]">Project Flow</p>
                    <p className="mt-2 text-xl font-bold text-white">FYP System</p>
                  </div>
                  <div className="rounded-full bg-[#45e1b9]/12 px-3 py-1 text-xs font-medium text-[#45e1b9]">
                    Active
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/3 p-3">
                    <div className="mb-2 flex items-center justify-between text-xs text-white/60">
                      <span>Research & Scope</span>
                      <span>80%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-[80%] rounded-full bg-[#45e1b9]" />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-[#0f1d35] p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#45e1b9]">Frontend</p>
                      <p className="mt-2 text-lg font-bold text-white">Next.js</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#0f1d35] p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#45e1b9]">AI Layer</p>
                      <p className="mt-2 text-lg font-bold text-white">Models</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0f1d35] p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#45e1b9]">Development Path</p>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                        <span>Idea Validation</span>
                        <span className="text-[#45e1b9]">✓</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                        <span>Build & Integrate</span>
                        <span className="text-[#45e1b9]">✓</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm text-white/80">
                        <span>Test & Present</span>
                        <span className="text-[#45e1b9]">✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 md:py-24" id="student-challenges">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0f1d35]/65">WE UNDERSTAND THE CHALLENGE</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#0f1d35] sm:text-5xl">
              Big Ideas. Tight Deadlines. Complex Technology.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#0f1d35]/70 sm:text-lg">
              A final-year project involves more than writing code. Choosing the right scope, selecting a
              suitable technology stack, integrating components, testing the system, and preparing for your
              final presentation can all be challenging.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {challengeCards.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[26px] border border-[#dfe3e8] bg-white p-5 shadow-[0_12px_32px_rgba(15,29,53,0.06)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#45e1b9]/12 text-[#0f1d35]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold tracking-[-0.04em] text-[#0f1d35]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#0f1d35]/72">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="student-services" className="rounded-[32px] bg-[#0f1d35] px-5 py-16 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#45e1b9]">HOW WE CAN HELP</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">
              Everything You Need to Move Your Project Forward.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
              From refining an early concept to improving an existing implementation, our support focuses on
              practical development, technical understanding, and building a project you can confidently explain.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceCards.map(({ title, text, cta, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[26px] border border-white/10 bg-[#111f36] p-5 shadow-[0_12px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45e1b9]/60"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#45e1b9]/12 text-[#45e1b9]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold tracking-[-0.04em] text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{text}</p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#45e1b9] transition-colors hover:text-white"
                >
                  {cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#0f1d35] sm:text-5xl">What Are You Building?</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {projectCategories.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[22px] border border-[#dfe3e8] bg-white p-4 shadow-[0_12px_28px_rgba(15,29,53,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45e1b9]/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#45e1b9]/12 text-[#0f1d35]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.04em] text-[#0f1d35]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#0f1d35]/70">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] bg-white px-5 py-16 shadow-[0_12px_32px_rgba(15,29,53,0.06)] sm:px-8 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#0f1d35] sm:text-5xl">From Idea to Implementation.</h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div key={step.title} className="rounded-[22px] border border-[#dfe3e8] bg-[#f5f3f1] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#45e1b9] text-sm font-bold text-[#0f1d35]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0f1d35]/60">Step</span>
                </div>
                <h3 className="text-lg font-bold tracking-[-0.04em] text-[#0f1d35]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#0f1d35]/72">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#0f1d35] sm:text-5xl">
              Practical Technical Support. Clear Communication. Real Understanding.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {differentiators.map((item) => (
              <div key={item} className="rounded-[22px] border border-[#dfe3e8] bg-white p-5 shadow-[0_12px_28px_rgba(15,29,53,0.05)]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#45e1b9]/12 text-[#0f1d35]">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <p className="text-sm leading-7 text-[#0f1d35]/75">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-[#dfe3e8] bg-[#f5f3f1] px-5 py-16 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black tracking-[-0.06em] text-[#0f1d35] sm:text-5xl">
              Build It. Understand It. Present It With Confidence.
            </h2>
          </div>

          <div className="mx-auto mt-8 max-w-4xl space-y-5 rounded-[26px] border border-[#dfe3e8] bg-white p-6">
            <p className="text-base leading-8 text-[#0f1d35]/75">
              Our goal is to help students develop technical skills and understand the systems they work on.
              We encourage students to participate in development, follow their university&apos;s academic integrity policies,
              and ensure that submitted work accurately reflects their own contribution and understanding.
            </p>
            <p className="text-base leading-8 text-[#0f1d35]/75">
              Whether you need mentorship, debugging support, implementation assistance, or guidance on a
              complex technical component, we aim to make the development process clearer and more manageable.
            </p>
          </div>
        </section>

        <section className="mt-20 rounded-[32px] bg-[#0f1d35] px-6 py-12 text-center sm:px-8 lg:px-12">
          <h2 className="text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">
            Tell Us About Your FYP.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            Share your project idea, degree program, technology requirements, and deadline. We&apos;ll review your
            needs and discuss the most suitable next steps.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/contact?context=student-projects" variant="primary" size="lg" showArrow>
              Discuss Your Project
            </Button>
            <Button
              href="https://wa.me/15055851973?text=Hi%20Qorvexa%20Technologies%2C%20I%27m%20a%20university%20student%20looking%20for%20guidance%20and%20technical%20support%20with%20my%20final-year%20project.%20I%27d%20like%20to%20discuss%20my%20requirements."
              variant="secondary"
              size="lg"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
