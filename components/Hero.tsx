export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2f2a65]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(31, 26, 78, 0.7), rgba(31, 26, 78, 0.7)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_45%)]" />

      <div className="relative mx-auto flex min-h-[560px] max-w-[1180px] items-center justify-center px-4 md:px-8">
        <div className="max-w-[760px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.38em] text-[#4fe2bb]">
            WELCOME TO
          </p>

          <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-[-0.04em] md:text-[4rem]">
            <span className="text-white">QORVEXA TECHNOLOGIES </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-7 text-white/75 md:text-[15px]">
           We builds AI-powered solutions, modern websites, mobile applications, and custom software that help businesses innovate, automate, and grow. 
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="#about"
              className="rounded-full bg-[#42dfb2] px-8 py-3 text-sm font-semibold text-[#0f163f] shadow-[0_8px_20px_rgba(66,223,178,0.35)] transition hover:brightness-105"
            >
              Explore Our Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/90 bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
