import { useState } from 'react';
import { IMAGE_ASSETS } from '../data/assets';
import type { Language, MuseumRoom } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

export function VirtualMuseumSection({
  lang,
  rooms,
}: {
  lang: Language;
  rooms: MuseumRoom[];
}) {
  const [activeId, setActiveId] = useState<string>(rooms[0]?.id ?? '');
  const room = rooms.find((r) => r.id === activeId) ?? rooms[0];

  if (!room) return null;

  return (
    <section id="museum" className="vintage-brown-texture museum-spotlight text-[#FFFFFF] py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#D4AF37]">
            {lang === 'si' ? '06 · අතථ්‍ය කෞතුකාගාරය' : '06 · Virtual Folk Museum'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
            {lang === 'si'
              ? 'කොග්ගල ජන කෞතුකාගාර අත්දැකීම'
              : 'Inspired by the Folk Museum in Koggala'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#F3E6CF]/88">
            {lang === 'si'
              ? 'සැබෑ ඡායාරූප සහ කලාත්මක දෘශ්‍ය නිරූපණ පැහැදිලිව වෙන් කර දක්වා ඇති කොග්ගල ජන කෞතුකාගාර අත්දැකීම.'
              : 'Walk through five curated exhibition halls blending authentic Wikimedia Commons photography with clearly labeled artistic visualizations honoring the Koggala Folk Museum Complex.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Room Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Virtual museum rooms"
          className="mt-12 flex flex-wrap justify-center gap-2"
        >
          {rooms.map((r) => {
            const active = r.id === room.id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(r.id)}
                className={`px-4 py-2.5 text-xs sm:text-[13px] transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#C5A46D] text-[#2B1B12] border-[#C5A46D] font-semibold'
                    : 'bg-[#3D2619]/65 text-[#FFFFFF]/85 border-[#C5A46D]/30 hover:border-[#C5A46D]/75'
                }`}
              >
                <span className="tabular-nums mr-1.5 opacity-75">{r.number}.</span>
                <span>{lang === 'si' ? r.title.si : r.title.en}</span>
              </button>
            );
          })}
        </div>

        {/* Active Exhibition Hall */}
        <div
          key={room.id}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border border-[#C5A46D]/35 bg-[#3D2619]/65 p-6 sm:p-10 animate-folio-open"
        >
          <figure className="lg:col-span-6 flex flex-col group">
            <div className="p-2.5 bg-[#2B1B12]/55 border border-[#D4AF37]/45 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] flex-1 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden border border-[#C5A46D]/35 flex-1">
                <SafeHeritageImage
                  src={IMAGE_ASSETS[room.imageKey]}
                  alt={lang === 'si' ? room.title.si : room.title.en}
                  fallbackTitle={room.title.en}
                  className="group-hover:scale-[1.035] transition-transform duration-700"
                />
              </div>
            </div>
            <figcaption className="mt-3 text-xs text-[#D4AF37]/90 italic leading-relaxed">
              {room.imageKind === 'archival-photo'
                ? lang === 'si'
                  ? 'සැබෑ ඡායාරූපය · '
                  : 'Authentic Photograph · '
                : room.imageKind === 'artistic-visualization'
                  ? lang === 'si'
                    ? 'කලාත්මක නිරූපණය · '
                    : 'Artistic Visualization · '
                  : lang === 'si'
                    ? 'සංරක්ෂණ යොමුව · '
                    : 'Archival Reference · '}
              {lang === 'si' ? room.imageCaption.si : room.imageCaption.en}
            </figcaption>
          </figure>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#D4AF37] tabular-nums">
                {lang === 'si' ? `ශාලාව ${room.number}` : `Exhibition Hall ${room.number}`} ·{' '}
                {lang === 'si' ? room.subtitle.si : room.subtitle.en}
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                {lang === 'si' ? room.title.si : room.title.en}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#FFFFFF]/88">
                {lang === 'si' ? room.description.si : room.description.en}
              </p>

              {/* Artifact Accession Labels */}
              <div className="mt-8 space-y-5">
                <h4 className="text-xs tracking-[0.18em] text-[#C5A46D] border-b border-[#C5A46D]/25 pb-2">
                  {lang === 'si' ? 'ප්‍රදර්ශිත සංස්කෘතික අංග' : 'Featured Exhibit Plates'}
                </h4>
                {room.artifacts.map((art) => (
                  <div key={art.id} className="pb-4 border-b border-[#C5A46D]/18 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="font-editorial text-xl font-medium text-[#FFFFFF]">
                        {lang === 'si' ? art.name.si : art.name.en}
                      </h5>
                      <span className="text-[11px] text-[#D4AF37] tabular-nums tracking-wider">
                        {art.accession}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#FFFFFF]/78 leading-relaxed">
                      {lang === 'si' ? art.description.si : art.description.en}
                    </p>
                    <p className="mt-1.5 text-xs text-[#D4AF37]/75">
                      {lang === 'si' ? art.material.si : art.material.en}
                      <span aria-hidden="true"> · </span>
                      {lang === 'si' ? art.origin.si : art.origin.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
