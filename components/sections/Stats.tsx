'use client';

import React from 'react';

const stats = [
  { value: '350+', label: 'Expert Employees' },
  { value: '462K', label: 'Our Happy Client' },
  { value: '100%', label: 'Client-Focused' },
  { value: '24/7', label: 'Digital Solutions' },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="relative h-[260px] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(82, 72, 146, 0.78) 0%, rgba(68, 64, 130, 0.75) 30%, rgba(57, 58, 115, 0.72) 100%), url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-center gap-10 px-6 md:gap-16 lg:gap-20">
          {stats.map((stat) => (
            <div key={stat.label} className="flex min-w-0 flex-1 flex-col items-center text-center">
              <div className="text-[2.2rem] font-bold tracking-[-0.05em] text-[#45e1b9] md:text-[3rem]">
                {stat.value}
              </div>
              <div className="mt-2 text-[16px] font-medium text-white/85 md:text-[18px]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
