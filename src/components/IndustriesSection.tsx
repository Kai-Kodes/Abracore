import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INDUSTRIES, INDUSTRIES_INTRO } from '../data/abracoreContent';
import { IndustrySectorIcon } from './IndustryIcons';
import { prefersReducedMotion } from '../utils/motion';

gsap.registerPlugin(ScrollTrigger);

export function IndustriesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeSectorId, setActiveSectorId] = useState<string>(INDUSTRIES[0].id);

  const activeSector = useMemo(
    () => INDUSTRIES.find((s) => s.id === activeSectorId) ?? INDUSTRIES[0],
    [activeSectorId]
  );

  // Deduplicate curated sector images so only 5 image nodes sit mounted in DOM for smooth opacity cross-fades
  const uniqueImages = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ src: string; alt: string }> = [];
    for (const s of INDUSTRIES) {
      if (!seen.has(s.previewImage)) {
        seen.add(s.previewImage);
        list.push({ src: s.previewImage, alt: s.previewAlt });
      }
    }
    return list;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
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
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#181A1F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Engineered for Core Heavy Industry &amp; National Infrastructure
            </h2>
            <div className="mt-4 h-[2px] w-14 bg-[#C89D3C]" />
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#3A3F4B]">{INDUSTRIES_INTRO}</p>
          </div>
        </div>

        {/* Interactive 9-Sector Grid Paired with Cross-Fading Visual Preview Panel */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3"
          >
            {INDUSTRIES.map((sector) => {
              const isSelected = sector.id === activeSectorId;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveSectorId(sector.id)}
                  onMouseEnter={() => setActiveSectorId(sector.id)}
                  aria-pressed={isSelected}
                  className={`sector-cell group flex flex-col justify-between p-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#0F233C] text-[#FAF8F5]'
                      : 'bg-white text-[#181A1F] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-sm border transition-colors ${
                        isSelected
                          ? 'border-[#C89D3C] bg-[#173152] text-[#C89D3C]'
                          : 'border-[#E5E2DC] bg-[#FAF8F5] text-[#0F233C] group-hover:border-[#C89D3C] group-hover:bg-[#0F233C] group-hover:text-[#C89D3C]'
                      }`}
                    >
                      <IndustrySectorIcon sectorId={sector.id} />
                    </div>

                    <h3
                      className={`mt-4 font-display text-base font-semibold leading-snug ${
                        isSelected ? 'text-[#FAF8F5]' : 'text-[#181A1F]'
                      }`}
                    >
                      {sector.name}
                    </h3>
                  </div>

                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isSelected ? 'text-[#D1D9E6]' : 'text-[#3A3F4B]'
                    }`}
                  >
                    {sector.context}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Sticky / Aligned Sector Visual Preview Panel */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#0F233C]/15 bg-[#0F233C] text-[#FAF8F5]">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0F233C] lg:min-h-[320px] lg:flex-1">
                {uniqueImages.map((img) => {
                  const isCurrent = img.src === activeSector.previewImage;
                  return (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={isCurrent ? activeSector.previewAlt : img.alt}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                        isCurrent ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  );
                })}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(15, 35, 60, 0.94) 0%, rgba(15, 35, 60, 0.35) 55%, rgba(15, 35, 60, 0.25) 100%)',
                  }}
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C89D3C]/60 bg-[#0F233C] text-[#C89D3C]">
                    <IndustrySectorIcon sectorId={activeSector.id} />
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-[#FAF8F5]">
                      {activeSector.name}
                    </div>
                    <div className="text-xs text-[#D1D9E6]">{activeSector.context}</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 bg-[#173152] px-6 py-5">
                <div className="text-xs font-medium text-[#D1D9E6]">Sector Intervention Focus</div>
                <div className="mt-1.5 border-l-2 border-[#C89D3C] pl-3 font-display text-sm font-semibold text-[#FAF8F5] sm:text-base">
                  {activeSector.focusArea}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-l-2 border-[#C89D3C] pl-4 text-sm leading-relaxed text-[#181A1F] sm:text-base">
          We align every technical intervention with sector-specific regulatory standards, operational
          requirements, safety expectations, and long-term business objectives.
        </p>
      </div>
    </section>
  );
}
