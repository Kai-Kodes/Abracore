import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe2 } from 'lucide-react';
import { PARTNERSHIPS_CONTENT } from '../data/abracoreContent';

gsap.registerPlugin(ScrollTrigger);

export function PartnershipsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !imgRef.current) return;
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8, scale: 1.1 },
        {
          yPercent: 8,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: imgRef.current.parentElement,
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
      id="partnerships"
      className="bg-[#0F233C] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative & Strategic Corridors */}
          <div className="lg:col-span-6">
            <div className="mb-2 text-sm font-medium text-[#D1D9E6]">
              {PARTNERSHIPS_CONTENT.kicker}
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#FAF8F5] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              {PARTNERSHIPS_CONTENT.heading}
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D1D9E6]">
              {PARTNERSHIPS_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PARTNERSHIPS_CONTENT.corridors.map((corridor) => (
                <div
                  key={corridor.region}
                  className="rounded-sm border border-white/10 bg-[#173152] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-[#FAF8F5]">
                      {corridor.region}
                    </span>
                    <Globe2 className="h-4 w-4 text-[#C89D3C]" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-xs text-[#D1D9E6]">{corridor.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Parallax Global Logistics & Energy Infrastructure Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-[380px] overflow-hidden rounded-sm border border-white/10 bg-[#173152] sm:h-[460px]">
              <img
                ref={imgRef}
                src={PARTNERSHIPS_CONTENT.image}
                alt={PARTNERSHIPS_CONTENT.imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(15, 35, 60, 0.85) 0%, rgba(15, 35, 60, 0.25) 55%, rgba(15, 35, 60, 0.35) 100%)',
                }}
              />
              <div className="absolute inset-x-6 bottom-6 border-t border-white/20 pt-4">
                <p className="text-sm font-medium text-[#FAF8F5]">
                  Facilitating cross-border deployment of proven global safety and engineering
                  technologies across Indian industry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
