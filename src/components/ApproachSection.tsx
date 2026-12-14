import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APPROACH_INTRO, APPROACH_STEPS } from '../data/abracoreContent';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const verticalBarRef = useRef<HTMLDivElement>(null);
  const stepsGridRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`;
          }
          if (verticalBarRef.current) {
            verticalBarRef.current.style.transform = `scaleY(${Math.max(0.06, p)})`;
          }
          const idx = Math.min(
            APPROACH_STEPS.length - 1,
            Math.floor(p * APPROACH_STEPS.length)
          );
          setActiveStep(idx);
        },
      });

      if (stepsGridRef.current) {
        const items = stepsGridRef.current.querySelectorAll('.approach-step-card');
        gsap.fromTo(
          items,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsGridRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="border-t border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#3A3F4B] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-2 text-sm font-medium text-[#3A3F4B]">Our Approach</div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Five-Stage Engineering Execution Methodology
          </h2>
          <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          <p className="mt-5 text-base leading-relaxed text-[#3A3F4B]">{APPROACH_INTRO}</p>
        </div>

        {/* Desktop Horizontal Progress Rail */}
        <div className="relative mt-14 hidden lg:block">
          <div className="h-[2px] w-full bg-[#E5E2DC]">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-[#C89D3C] transition-transform duration-150"
              style={{ transform: 'scaleX(0.2)' }}
            />
          </div>

          <div ref={stepsGridRef} className="mt-8 grid grid-cols-5 gap-5">
            {APPROACH_STEPS.map((item, idx) => {
              const isReached = idx <= activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`approach-step-card flex flex-col rounded-sm border p-6 text-left transition-colors duration-200 ${
                    idx === activeStep
                      ? 'border-[#C89D3C] bg-white'
                      : isReached
                      ? 'border-[#0F233C]/20 bg-white hover:border-[#C89D3C]'
                      : 'border-[#E5E2DC] bg-white/80 hover:border-[#0F233C]/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-[#0F233C]">
                      {item.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isReached ? 'bg-[#C89D3C]' : 'bg-[#E5E2DC]'
                      }`}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#181A1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3A3F4B]">
                    {item.description}
                  </p>
                  <div className="mt-5 border-t border-[#E5E2DC] pt-3 text-xs font-medium text-[#0F233C]">
                    {item.deliverable}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-10 pl-7 lg:hidden">
          <div className="absolute bottom-2 left-2 top-2 w-[2px] bg-[#E5E2DC]">
            <div
              ref={verticalBarRef}
              className="h-full w-full origin-top bg-[#C89D3C]"
              style={{ transform: 'scaleY(0.2)' }}
            />
          </div>
          <div className="space-y-5">
            {APPROACH_STEPS.map((item, idx) => {
              const isReached = idx <= activeStep;
              return (
                <div
                  key={item.step}
                  className={`relative rounded-sm border bg-white p-5 ${
                    isReached ? 'border-[#C89D3C]' : 'border-[#E5E2DC]'
                  }`}
                >
                  <span
                    className={`absolute -left-[25px] top-6 h-3 w-3 rounded-full border-2 border-[#FAF8F5] ${
                      isReached ? 'bg-[#C89D3C]' : 'bg-[#E5E2DC]'
                    }`}
                  />
                  <div className="font-display text-sm font-semibold text-[#0F233C]">
                    {item.step}. {item.title}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A3F4B]">{item.description}</p>
                  <div className="mt-3 text-xs font-medium text-[#0F233C]">
                    {item.deliverable}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-sm font-medium text-[#181A1F] sm:text-base">
          Our commitment is to build enduring partnerships and contribute to safer, smarter, and
          more efficient industries.
        </p>
      </div>
    </section>
  );
}
