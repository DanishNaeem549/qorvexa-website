import Button from '@/components/ui/Button';

export default function Contact() {
  return (
    <section className="bg-[#071b49] px-5 py-14 sm:px-8 sm:py-16 md:py-17" id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-290 items-center gap-8 md:grid-cols-2 md:gap-12">
        <h2 id="contact-heading" className="max-w-140 text-[34px] font-extrabold leading-[1.12] text-white sm:text-[40px] md:text-[42px]">
          Schedule your free 30-minute call with one of our experts today.
        </h2>

        <div className="md:pl-2">
          <p className="max-w-130 font-mono text-[16px] leading-6 tracking-[0.08em] text-[#b8f6df] sm:text-[17px] sm:leading-7">
            We value long-term business relationships, and we&apos;re guessing you do too.
          </p>

          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="mt-5 min-h-13.5 min-w-62.5 bg-[#0ce8b6]! px-8 py-3 text-[#071b49]! shadow-[10px_9px_0_rgba(12,232,182,0.35)]! hover:-translate-y-0.5! hover:bg-[#b8f6df]! hover:shadow-[10px_12px_0_rgba(12,232,182,0.35)]!"
          >
            LET&apos;S TALK
          </Button>
        </div>
      </div>
    </section>
  );
}
