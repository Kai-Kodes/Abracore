import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DIFFERENTIATORS, VISION_MISSION } from '../data/abracoreContent';

gsap.registerPlugin(ScrollTrigger);

export function WhyAndVisionSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const items = gridRef.current.querySelectorAll('.diff-cell');
      gsap.fromTo(
        items,
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-abracore"
      className="border-b border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#3A3F4B] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-2 text-sm font-medium text-[#3A3F4B]">
            Why Choose Abracore Global
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Built for Industrial Reliability, Governance &amp; Scale
          </h2>
          <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
        </div>

        {/* 6-Differentiator Clean Architectural Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3"
        >
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.title}
              className="diff-cell flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FAF8F5]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#181A1F]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3A3F4B]">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-[2px] w-10 bg-[#C89D3C]" />
            </div>
          ))}
        </div>

        {/* Vision & Mission Executive Split Block */}
        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-sm border border-[#0F233C]/15 border-t-2 border-t-[#C89D3C] lg:grid-cols-2">
          <div className="bg-[#0F233C] p-8 text-[#FAF8F5] sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              {VISION_MISSION.vision.label}
            </h3>
            <div className="mt-3 h-[2px] w-10 bg-[#C89D3C]" />
            <p className="mt-5 text-base leading-relaxed text-[#D1D9E6] sm:text-lg">
              {VISION_MISSION.vision.statement}
            </p>
          </div>

          <div className="border-t border-white/10 bg-[#173152] p-8 text-[#FAF8F5] sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
              {VISION_MISSION.mission.label}
            </h3>
            <div className="mt-3 h-[2px] w-10 bg-[#C89D3C]" />
            <p className="mt-5 text-base leading-relaxed text-[#D1D9E6] sm:text-lg">
              {VISION_MISSION.mission.statement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
