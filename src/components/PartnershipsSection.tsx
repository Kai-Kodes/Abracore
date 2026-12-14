import { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { PARTNERSHIPS_CONTENT } from '../data/abracoreContent';
import { GlobalCorridorMap } from './GlobalCorridorMap';

export function PartnershipsSection() {
  const [activeCorridorId, setActiveCorridorId] = useState<string>(
    PARTNERSHIPS_CONTENT.corridors[0].id
  );

  return (
    <section
      id="partnerships"
      className="bg-[#0F233C] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative & Interactive Strategic Corridor Cards */}
          <div className="lg:col-span-5">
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

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PARTNERSHIPS_CONTENT.corridors.map((corridor) => {
                const isSelected = corridor.id === activeCorridorId;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setActiveCorridorId(corridor.id)}
                    onMouseEnter={() => setActiveCorridorId(corridor.id)}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#C89D3C] bg-[#173152]'
                        : 'border-white/10 bg-[#173152]/60 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-semibold text-[#FAF8F5]">
                        {corridor.region}
                      </span>
                      <Globe2 className="h-4 w-4 text-[#C89D3C]" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-xs text-[#D1D9E6]">{corridor.focus}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Vector Dot-Matrix Global Technology Corridors Map */}
          <div className="lg:col-span-7">
            <GlobalCorridorMap
              corridors={PARTNERSHIPS_CONTENT.corridors}
              activeCorridorId={activeCorridorId}
              onSelectCorridor={setActiveCorridorId}
              backdropImage={PARTNERSHIPS_CONTENT.backdropImage}
              backdropAlt={PARTNERSHIPS_CONTENT.backdropAlt}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
