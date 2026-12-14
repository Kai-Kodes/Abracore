import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  Cpu,
  Factory,
  Flame,
  FlaskConical,
  HardHat,
  Landmark,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { INDUSTRIES, INDUSTRIES_INTRO } from '../data/abracoreContent';

gsap.registerPlugin(ScrollTrigger);

const SECTOR_ICONS = [
  Flame,
  Factory,
  FlaskConical,
  ShieldAlert,
  Zap,
  HardHat,
  Cpu,
  Building2,
  Landmark,
];

export function IndustriesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll('.sector-cell');
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="industries"
      className="border-t border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#3A3F4B] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-2 text-sm font-medium text-[#3A3F4B]">Industries We Serve</div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Engineered for Core Heavy Industry &amp; National Infrastructure
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#3A3F4B]">{INDUSTRIES_INTRO}</p>
          </div>
        </div>

        {/* Clean Structural Grid */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3"
        >
          {INDUSTRIES.map((sector, index) => {
            const Icon = SECTOR_ICONS[index] ?? Factory;
            return (
              <div
                key={sector.id}
                className="sector-cell group bg-white p-7 transition-colors duration-200 hover:bg-[#FAF8F5]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E2DC] bg-[#FAF8F5] text-[#0F233C] transition-colors group-hover:border-[#C89D3C] group-hover:bg-[#0F233C] group-hover:text-[#FAF8F5]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold text-[#181A1F]">
                  {sector.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3A3F4B]">{sector.context}</p>
              </div>
            );
          })}
        </div>

        <p className="mt-10 border-l-2 border-[#C89D3C] pl-4 text-sm leading-relaxed text-[#181A1F] sm:text-base">
          We align every technical intervention with sector-specific regulatory standards, operational
          requirements, safety expectations, and long-term business objectives.
        </p>
      </div>
    </section>
  );
}
