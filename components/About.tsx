export default function About() {
  return (
    <section id="about" className="bg-[#f5f3f1] py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 md:px-8">
        <div className="grid items-center gap-14 md:grid-cols-[1.06fr_0.94fr]">
          <div className="max-w-[520px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#42dfb2]">Who We Are</p>
            <h2 className="mt-5 text-4xl font-black leading-[1.1] tracking-[-0.04em] text-[#1f2137] md:text-[3rem]">
              Technology Built Around Your Business.
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#5b6170]">
              Qorvexa Technologies is a modern technology company focused on building intelligent, scalable, and high-performing digital solutions for startups, businesses, and entrepreneurs.</p>

            <p className="mt-5 text-[15px] leading-8 text-[#5b6170]">
              From AI-powered applications and business automation to modern websites and custom software platforms, Qorvexa Technologies combines innovative technology with thoughtful design to solve real business challenges.</p>

            <a
              href="#services"
              className="mt-8 inline-flex rounded-full bg-[#42dfb2] px-7 py-3 text-sm font-semibold text-[#0f163f] shadow-[0_8px_20px_rgba(66,223,178,0.2)] transition hover:brightness-105"
            >
              Our mission
            </a>
             <p className="mt-5 text-[15px] leading-8 text-[#5b6170]">
                Turn ideas into powerful digital products that create measurable business value.
             </p>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="relative h-[340px] w-[360px] md:h-[410px] md:w-[440px]">
              <div className="absolute inset-0 rounded-[26%_74%_63%_37%/41%_35%_65%_59%] bg-[#c9f4ea] opacity-80 blur-xl" />
              <div className="absolute inset-[24px_8px_0_8px] overflow-hidden rounded-[28%_72%_61%_39%/38%_34%_66%_62%] shadow-[0_24px_60px_rgba(20,18,31,0.18)]">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
                  alt="Team working in office"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
