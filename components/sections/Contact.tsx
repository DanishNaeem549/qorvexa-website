import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Contact() {
  return (
    <section className="bg-[#0f1d35] px-4 py-24 sm:py-28 md:py-32" id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <h2 id="contact-heading" className="text-4xl font-black leading-[1.08] text-white sm:text-5xl md:text-6xl">
          <span className="block">Ready to grow your business?</span>
          <span className="mt-2 block text-[#45e1b9]">Let&apos;s build something smarter.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:mt-7 sm:text-lg sm:leading-8">
          From high-performing websites to AI-powered automation, Qorvexa Technologies helps businesses simplify
          operations, attract more customers, and scale with confidence.
        </p>

        <Button
          href="/contact"
          variant="primary"
          size="lg"
          className="group mt-8 gap-4 text-[#0f1d35]! motion-reduce:transform-none! motion-reduce:transition-none sm:mt-9"
        >
          <span>Let&apos;s Talk</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f1d35] text-[#45e1b9] transition-colors group-hover:bg-[#1a2a45] motion-reduce:transition-none">
            <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
          </span>
        </Button>
      </div>
    </section>
  );
}
