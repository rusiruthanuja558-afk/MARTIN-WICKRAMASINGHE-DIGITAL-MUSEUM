import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import type { BiographyChapter, Language } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

const VERIFIED_KEY_DATES = [
  { date: '29 May 1890', en: 'Born in Koggala, Sri Lanka', si: 'කොග්ගලදී උපත' },
  { date: '1914', en: 'First novel: Leela', si: 'ප්‍රථම නවකතාව: ලීලා' },
  { date: '1944', en: 'Gamperaliya', si: 'ගම්පෙරළිය' },
  { date: '1947', en: 'Madol Doova', si: 'මඩොල් දූව' },
  { date: '1949', en: 'Yuganthaya', si: 'යුගාන්තය' },
  { date: '1956', en: 'Viragaya', si: 'විරාගය' },
  { date: '1957', en: 'Kaliyugaya', si: 'කලියුගය' },
  { date: '1973', en: 'Bavatharanaya', si: 'බවතරණය' },
  { date: '23 July 1976', en: 'Passed away (aged 86)', si: 'අභාවප්‍රාප්ත විය (වයස 86)' },
];

export function BiographySection({
  lang,
  chapters,
}: {
  lang: Language;
  chapters: BiographyChapter[];
}) {
  const [selectedId, setSelectedId] = useState<string>(chapters[0]?.id ?? '');
  const active = chapters.find((c) => c.id === selectedId) ?? chapters[0];

  if (!active) return null;

  return (
    <section id="biography" className="ivory-texture py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#795638]">
            {lang === 'si' ? '01 · සම්පූර්ණ ජීවිත කතාව' : '01 · Complete Biography'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
            {lang === 'si' ? 'කොග්ගල සිට ලෝක සාහිත්‍යය දක්වා' : 'From Koggala to World Literature'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
            {lang === 'si'
              ? 'දකුණු ලංකාවේ නිසංසල කලපු ගම්මානයකින් ආරම්භ වී නූතන සිංහල සාහිත්‍යය හැඩගැස්වූ දශක අටක බුද්ධිමය චාරිකාව.'
              : 'An editorial chronicle of eight decades tracing a self-taught writer whose vision shaped modern Sinhala literature, journalism, science, and cultural heritage.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Asymmetric Reading Canvas + Margin Archive Ledger */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Chapter Selector Rail (Left on desktop) */}
          <aside className="lg:col-span-3 space-y-1 border-t border-b lg:border-b-0 lg:border-t-0 lg:border-r border-[#C5A46D]/30 py-4 lg:py-0 lg:pr-6">
            <p className="text-xs tracking-[0.18em] text-[#795638] mb-3 px-2">
              {lang === 'si' ? 'පරිච්ඡේද 12' : 'Twelve Chapters'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-0.5 max-h-[540px] overflow-y-auto museum-scroll">
              {chapters.map((ch) => {
                const isActive = ch.id === active.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedId(ch.id)}
                    className={`w-full text-left px-3 py-2.5 transition-colors border-b border-[#C5A46D]/12 ${
                      isActive
                        ? 'bg-[#4B3021] text-[#FFFFFF]'
                        : 'text-[#2B1B12]/80 hover:bg-[#F3E6CF] hover:text-[#4B3021]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-[#D4AF37]' : 'text-[#795638]'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <span className="text-[13px] font-medium leading-snug">
                        {lang === 'si' ? ch.title.si : ch.title.en}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Chapter Prose Column */}
          <article className="lg:col-span-6">
            <div key={active.id} className="animate-folio-open">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#795638] tracking-[0.12em]">
                <span className="tabular-nums">
                  {lang === 'si' ? `පරිච්ඡේදය ${active.number}` : `Chapter ${active.number}`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{active.period}</span>
              </div>

              <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#4B3021]">
                {lang === 'si' ? active.title.si : active.title.en}
              </h3>

              <p className="mt-4 text-base sm:text-lg italic text-[#795638] leading-relaxed border-b border-[#C5A46D]/30 pb-5">
                {lang === 'si' ? active.summary.si : active.summary.en}
              </p>

              <div className="mt-6 space-y-5 max-w-prose">
                {(lang === 'si' ? active.paragraphs.si : active.paragraphs.en).map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-[15.5px] sm:text-base leading-[1.82] text-[#2B1B12]/90 ${
                      idx === 0 ? 'editorial-dropcap' : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {active.marginNote && (
                <div className="mt-8 border border-[#C5A46D]/35 bg-[#F3E6CF]/75 px-5 py-4 text-sm text-[#5E4431]">
                  <span className="text-xs tracking-[0.16em] text-[#4B3021] font-semibold block mb-1">
                    {lang === 'si' ? 'සංරක්ෂණ සටහන' : 'Archival Note'}
                  </span>
                  {lang === 'si' ? active.marginNote.si : active.marginNote.en}
                </div>
              )}

              {/* Chapter Prev / Next */}
              <div className="mt-8 pt-5 border-t border-[#C5A46D]/25 flex items-center justify-between gap-4">
                {(() => {
                  const idx = chapters.findIndex((c) => c.id === active.id);
                  const prev = chapters[idx - 1];
                  const next = chapters[idx + 1];
                  return (
                    <>
                      <button
                        type="button"
                        disabled={!prev}
                        onClick={() => prev && setSelectedId(prev.id)}
                        className="text-sm text-[#4B3021] hover:text-[#795638] disabled:opacity-35 transition-colors"
                      >
                        ← {prev ? (lang === 'si' ? prev.title.si : prev.title.en) : lang === 'si' ? 'ආරම්භය' : 'Beginning'}
                      </button>
                      <button
                        type="button"
                        disabled={!next}
                        onClick={() => next && setSelectedId(next.id)}
                        className="text-sm text-[#4B3021] hover:text-[#795638] disabled:opacity-35 transition-colors text-right"
                      >
                        {next ? (lang === 'si' ? next.title.si : next.title.en) : lang === 'si' ? 'අවසානය' : 'End'} →
                      </button>
                    </>
                  );
                })()}
              </div>
            </div>
          </article>

          {/* Right Margin: Archival Portrait Plate & Verified Key Dates */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Authentic Ancestral Home Plate */}
            <div className="heritage-frame bg-[#4B3021] text-[#FFFFFF] p-5">
              <p className="text-[11px] tracking-[0.2em] text-[#D4AF37]">
                {lang === 'si' ? 'සැබෑ ඓතිහාසික දසුන' : 'Authentic Heritage Plate'}
              </p>
              <div className="mt-3 aspect-[4/3] overflow-hidden border border-[#C5A46D]/40">
                <SafeHeritageImage
                  src={IMAGE_ASSETS.mw_house_authentic}
                  alt="Martin Wickramasinghe ancestral home in Koggala, Sri Lanka"
                  fallbackTitle="Ancestral Home · Koggala"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#F3E6CF]/90">
                {lang === 'si'
                  ? 'කොග්ගල මාර්ටින් වික්‍රමසිංහ උපන් නිවස. ඡායාරූපය: Gethmaperera (CC BY-SA 4.0 · Wikimedia Commons).'
                  : 'Martin Wickramasinghe’s preserved ancestral home in Koggala. Photo: Gethmaperera (CC BY-SA 4.0 · Wikimedia Commons).'}
              </p>
              <a
                href="https://www.martinwickramasinghe.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:text-[#FFFFFF] underline underline-offset-4"
              >
                <span>{lang === 'si' ? 'නිල සංරක්ෂණාගාරය' : 'Official Trust Archive'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Verified Key Dates Ledger */}
            <div className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-5">
              <h4 className="text-xs tracking-[0.18em] text-[#4B3021] font-semibold pb-3 border-b border-[#C5A46D]/30">
                {lang === 'si' ? 'තහවුරු කළ ප්‍රධාන දින' : 'Verified Key Dates'}
              </h4>
              <dl className="divide-y divide-[#C5A46D]/20 mt-2">
                {VERIFIED_KEY_DATES.map((item) => (
                  <div key={item.date} className="py-2.5 flex items-baseline justify-between gap-3">
                    <dt className="text-xs font-semibold text-[#795638] tabular-nums whitespace-nowrap">
                      {item.date}
                    </dt>
                    <dd className="text-xs text-[#2B1B12]/85 text-right">
                      {lang === 'si' ? item.si : item.en}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
