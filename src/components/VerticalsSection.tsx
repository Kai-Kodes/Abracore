import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_VERTICALS } from '../data/abracoreContent';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

interface VerticalsSectionProps {
  onNavigate: (href: string) => void;
}

export function VerticalsSection({ onNavigate }: VerticalsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const stagePanelRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top 55%',
        end: 'bottom 70%',
        scrub: true,
        onUpdate: (self) => {
          if (progressRailRef.current) {
            progressRailRef.current.style.transform = `scaleY(${Math.max(0.08, self.progress)})`;
          }
        },
      });

      BUSINESS_VERTICALS.forEach((vertical, idx) => {
        const el = document.getElementById(vertical.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      if (stagePanelRef.current) {
        const imgs = stagePanelRef.current.querySelectorAll('.sticky-stage-parallax');
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: trackRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop]);

  const activeVertical = BUSINESS_VERTICALS[activeIndex];

  const handleSelectVertical = (idx: number) => {
    setActiveIndex(idx);
    onNavigate(`#${BUSINESS_VERTICALS[idx].id}`);
  };

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="border-t border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#181A1F] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header & Interactive Directory */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E5E2DC] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 text-sm font-medium text-[#3A3F4B]">Our Business Verticals</div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Four Integrated Engineering &amp; Safety Verticals
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          </div>

          <div className="flex flex-wrap gap-2">
            {BUSINESS_VERTICALS.map((v, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectVertical(idx)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[#C89D3C] bg-[#0F233C] text-[#FAF8F5]'
                      : 'border-[#E5E2DC] bg-white text-[#181A1F] hover:border-[#C89D3C]'
                  }`}
                >
                  <span className="tabular-nums opacity-75">{v.index}</span>
                  <span>{v.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Asymmetric Sticky Split-Screen | Mobile Clean Stacked Cards */}
        <div
          ref={trackRef}
          className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Column: Scrollable Vertical Chapters with Gold Progress Rail */}
          <div className="relative lg:col-span-6 lg:pl-8">
            {/* Desktop Vertical Progress Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-0 top-4 hidden w-[2px] bg-[#E5E2DC] lg:block"
            >
              <div
                ref={progressRailRef}
                className="h-full w-full origin-top bg-[#C89D3C] transition-transform duration-150"
                style={{ transform: 'scaleY(0.15)' }}
              />
            </div>

            <div className="space-y-8 lg:space-y-20">
              {BUSINESS_VERTICALS.map((vertical, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={vertical.id}
                    id={vertical.id}
                    onMouseEnter={() => {
                      if (isDesktop) setActiveIndex(idx);
                    }}
                    className={`rounded-sm border bg-white p-6 transition-colors duration-200 sm:p-8 ${
                      isActive
                        ? 'border-[#E5E2DC] border-l-2 border-l-[#C89D3C]'
                        : 'border-[#E5E2DC] hover:border-[#0F233C]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-lg font-semibold tabular-nums text-[#0F233C]">
                          {vertical.index}
                        </span>
                        <span className="text-sm font-medium text-[#3A3F4B]">
                          Business Vertical {vertical.letter}
                        </span>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? 'bg-[#C89D3C]' : 'bg-[#E5E2DC]'
                        }`}
                      />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-3xl">
                      {vertical.letter}. {vertical.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#3A3F4B]">
                      {vertical.summary}
                    </p>

                    {/* Mobile Inline Photography (hidden on desktop where sticky stage handles visuals) */}
                    <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#0F233C] lg:hidden">
                      <img
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(15, 35, 60, 0.72) 0%, transparent 55%)',
                        }}
                      />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="inline-block rounded-sm bg-[#0F233C] px-2.5 py-1 text-xs font-medium text-[#FAF8F5]">
                          {vertical.standardFocus}
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 border-t border-[#E5E2DC] pt-5">
                      <div className="mb-3.5 text-xs font-semibold text-[#181A1F]">
                        Key Capabilities &amp; Scope
                      </div>
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {vertical.services.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-2 text-sm leading-snug text-[#3A3F4B]"
                          >
                            <ArrowDownRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C89D3C]"
                              aria-hidden="true"
                            />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Visual Stage with Clip-Path Wipe & Parallax (Desktop) */}
          {isDesktop && (
            <div className="hidden lg:col-span-6 lg:block">
              <div className="sticky top-24 pb-8">
                <div
                  ref={stagePanelRef}
                  className="relative h-[580px] overflow-hidden rounded-sm border border-[#0F233C]/15 bg-[#0F233C] xl:h-[620px]"
                >
                  {BUSINESS_VERTICALS.map((vertical, idx) => {
                    const isVisible = idx === activeIndex;
                    const isPastOrActive = idx <= activeIndex;
                    return (
                      <div
                        key={vertical.id}
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          zIndex: idx + 1,
                          clipPath: isPastOrActive
                            ? 'inset(0% 0% 0% 0%)'
                            : 'inset(100% 0% 0% 0%)',
                          transition: 'clip-path 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
                          pointerEvents: isVisible ? 'auto' : 'none',
                        }}
                      >
                        <img
                          src={vertical.image}
                          alt={vertical.imageAlt}
                          className="sticky-stage-parallax h-full w-full object-cover object-center"
                        />
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(to top, rgba(15, 35, 60, 0.88) 0%, rgba(15, 35, 60, 0.2) 50%, rgba(15, 35, 60, 0.25) 100%)',
                          }}
                        />
                      </div>
                    );
                  })}

                  {/* Crisp Architectural Caption Badge */}
                  <div className="pointer-events-none absolute inset-x-6 bottom-6 z-20 flex items-end justify-between gap-4">
                    <div className="rounded-sm border border-white/15 bg-[#0F233C] px-5 py-4 text-[#FAF8F5]">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-xs font-semibold tabular-nums text-[#D1D9E6]">
                          {activeVertical.index}
                        </span>
                        <span className="h-[2px] w-6 bg-[#C89D3C]" />
                        <span className="text-xs font-medium text-[#D1D9E6]">
                          {activeVertical.standardFocus}
                        </span>
                      </div>
                      <div className="mt-1.5 font-display text-lg font-semibold text-[#FAF8F5]">
                        {activeVertical.letter}. {activeVertical.title}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
