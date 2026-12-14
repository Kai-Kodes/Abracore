import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { BUSINESS_VERTICALS } from '../data/abracoreContent';

gsap.registerPlugin(ScrollTrigger);

interface VerticalsSectionProps {
  onNavigate: (href: string) => void;
}

export function VerticalsSection({ onNavigate }: VerticalsSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      const photos = containerRef.current.querySelectorAll('.vertical-parallax-img');
      photos.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.1 },
          {
            yPercent: 7,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      const cards = containerRef.current.querySelectorAll('.vertical-reveal-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="solutions"
      className="border-t border-[#E5E2DC] bg-[#FAF8F5] py-20 text-[#181A1F] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header & Quick-Jump Directory */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E5E2DC] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 text-sm font-medium text-[#3A3F4B]">Our Business Verticals</div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Four Integrated Engineering &amp; Safety Verticals
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          </div>

          <div className="flex flex-wrap gap-2">
            {BUSINESS_VERTICALS.map((v) => (
              <a
                key={v.id}
                href={`#${v.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#${v.id}`);
                }}
                className="inline-flex min-h-[40px] items-center rounded-sm border border-[#E5E2DC] bg-white px-4 py-2 text-xs font-medium text-[#181A1F] transition-colors hover:border-[#C89D3C] hover:bg-[#0F233C] hover:text-[#FAF8F5] sm:text-sm"
              >
                {v.letter}. {v.shortLabel}
              </a>
            ))}
          </div>
        </div>

        {/* Alternating Parallax Photography + White Architectural Cards */}
        <div className="mt-14 space-y-12 lg:space-y-16">
          {BUSINESS_VERTICALS.map((vertical, idx) => {
            const imageFirst = idx % 2 === 1;
            return (
              <article
                key={vertical.id}
                id={vertical.id}
                className="vertical-reveal-card grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-[#E5E2DC] bg-white lg:grid-cols-12"
              >
                {/* Parallax Photography Column */}
                <div
                  className={`relative min-h-[280px] overflow-hidden bg-[#0F233C] sm:min-h-[360px] lg:col-span-5 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={vertical.image}
                    alt={vertical.imageAlt}
                    className="vertical-parallax-img h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(15, 35, 60, 0.55) 0%, rgba(15, 35, 60, 0.14) 55%, rgba(15, 35, 60, 0.22) 100%)',
                    }}
                  />
                </div>

                {/* Editorial Specification Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
                      <span className="font-display text-sm font-semibold text-[#0F233C]">
                        Business Vertical {vertical.letter}
                      </span>
                      <span className="h-[2px] w-10 bg-[#C89D3C]" />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-3xl">
                      {vertical.letter}. {vertical.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#3A3F4B]">
                      {vertical.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#E5E2DC] pt-6">
                    <div className="mb-4 text-xs font-semibold text-[#181A1F]">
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
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
