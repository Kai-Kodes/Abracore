import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_CONTENT } from '../data/abracoreContent';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !photoRef.current) return;
      gsap.fromTo(
        photoRef.current,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#FAF8F5] py-20 text-[#181A1F] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy & Three Core Pillars */}
          <div className="lg:col-span-6">
            <div className="mb-2 text-sm font-medium text-[#3A3F4B]">{ABOUT_CONTENT.kicker}</div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />

            <p className="mt-6 font-display text-lg font-medium leading-relaxed text-[#0F233C] sm:text-xl">
              {ABOUT_CONTENT.leadStatement}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3A3F4B]">
              {ABOUT_CONTENT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E5E2DC] pt-6">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <div key={pillar} className="border-l-2 border-[#C89D3C] pl-3">
                  <span className="block text-xs font-medium tabular-nums text-[#3A3F4B]">
                    0{idx + 1}
                  </span>
                  <span className="mt-0.5 block font-display text-base font-semibold text-[#181A1F] sm:text-lg">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Parallax Industrial Photography Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-[360px] overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#0F233C] sm:h-[460px]">
              <img
                ref={photoRef}
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(15, 35, 60, 0.55) 0%, rgba(15, 35, 60, 0.12) 55%, rgba(15, 35, 60, 0.18) 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
