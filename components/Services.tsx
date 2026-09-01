import {
  Briefcase,
  Code2,
  Globe,
  MessageSquareText,
  MonitorSmartphone,
  PenTool,
} from 'lucide-react';

const cards = [
  { title: 'Web Design', icon: PenTool },
  { title: 'Web Development', icon: Code2 },
  { title: 'Product Design', icon: MonitorSmartphone },
  { title: 'Blog Writing', icon: PenTool },
  { title: 'Social Marketing', icon: Globe },
  { title: 'Fast Support', icon: MessageSquareText },
];

export default function Services() {
  return (
    <section id="service" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 text-center md:px-8">
        <h2 className="text-4xl font-black tracking-[-0.04em] text-[#1f2137] md:text-[3rem]">
          Our <span className="text-[#42dfb2]">Service</span>
        </h2>

        <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-8 text-[#5b6170]">
          What Qorvexa Technologies Does Best</p>

        <div className="mx-auto mt-6 h-[3px] w-[54px] bg-[#42dfb2]" />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map(({ title, icon: Icon }, index) => (
            <div
              key={title}
              className="rounded-[18px] border border-[#ebebef] bg-[#fafaf9] p-6 text-center shadow-[0_10px_24px_rgba(31,33,55,0.02)]"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#42dfb2] text-white shadow-[0_10px_20px_rgba(66,223,178,0.28)]">
                <Icon className="h-7 w-7" />
              </div>

              <h3 className="mt-6 text-[1.1rem] font-bold text-[#1f2137]">{title}</h3>
              <p className="mt-4 text-[14px] leading-7 text-[#5b6170]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ultrices sapien vel quam luctus pulvinar.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
