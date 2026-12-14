import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import { COMPANY, HERO_CONTENT } from '../data/abracoreContent';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      if (!bgImgRef.current || !sectionRef.current) return;
      gsap.fromTo(
        bgImgRef.current,
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 10,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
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
      id="home"
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#0F233C] text-[#FAF8F5]"
    >
      {/* Full-bleed Twilight Refinery Photography with #0F233C Navy Color Grade & Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(15, 35, 60, 0.94) 0%, rgba(15, 35, 60, 0.78) 48%, rgba(15, 35, 60, 0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(to top, rgba(15, 35, 60, 0.96) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-10 pt-16 sm:px-6 lg:px-10 lg:pb-12 lg:pt-24">
        <div className="my-auto max-w-3xl py-6">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-[#FAF8F5] sm:text-5xl lg:text-[4rem]">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-7 max-w-2xl border-l-2 border-[#C89D3C] pl-4 text-base font-medium leading-relaxed text-[#FAF8F5] sm:text-lg">
            {COMPANY.tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D1D9E6]">
            {HERO_CONTENT.description}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D1D9E6]/90 sm:text-base">
            {HERO_CONTENT.subDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#solutions"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#solutions');
              }}
              className="btn-gold-sheen inline-flex min-h-[46px] items-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold text-[#0F233C]"
            >
              Explore Our Solutions
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-white/25 bg-[#173152]/90 px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:border-[#C89D3C]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Bottom Commitment Strip */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <span className="font-display text-sm font-semibold text-[#FAF8F5]">
              Our Commitment
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2.5">
              {HERO_CONTENT.commitments.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#D1D9E6]">
                  <Check className="h-4 w-4 shrink-0 text-[#C89D3C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
