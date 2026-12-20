import { useState } from 'react';
import { IMAGE_ASSETS } from '../data/assets';
import { MADOL_DOOVA_CONTENT } from '../data/museumAndCulture';
import type { Language } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

type MadolTab = 'overview' | 'characters' | 'setting' | 'themes' | 'significance' | 'analysis';

const TAB_LABELS: { id: MadolTab; en: string; si: string }[] = [
  { id: 'overview', en: 'Overview', si: 'හැඳින්වීම' },
  { id: 'characters', en: 'Characters', si: 'චරිත' },
  { id: 'setting', en: 'Setting', si: 'පසුබිම' },
  { id: 'themes', en: 'Themes', si: 'තේමා' },
  { id: 'significance', en: 'Cultural Impact', si: 'සංස්කෘතික අගය' },
  { id: 'analysis', en: 'Study Notes', si: 'අධ්‍යාපනික විවරණය' },
];

export function MadolDoovaSection({ lang }: { lang: Language }) {
  const [tab, setTab] = useState<MadolTab>('overview');

  return (
    <section id="madol-doova" className="paper-texture py-24 sm:py-28 border-b border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#795638] tabular-nums">
            {lang === 'si' ? '05 · විශේෂ අත්දැකීම · 1947' : '05 · Special Literary Feature · 1947'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
            {lang === 'si' ? 'මඩොල් දූව' : 'Madol Doova'}
          </h2>
          <p className="mt-2 font-editorial text-xl italic text-[#795638]">
            {lang === 'si'
              ? 'යෞවන ධෛර්යය, මිත්‍රත්වය සහ කොග්ගල කලපුවේ අමරණීය වීර චාරිකාව'
              : 'An island of resilience, companionship, and youthful freedom in the Koggala lagoon'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Illustrated Island Artwork */}
          <figure className="lg:col-span-6 flex flex-col">
            <div className="heritage-frame overflow-hidden flex-1 min-h-[290px]">
              <SafeHeritageImage
                src={IMAGE_ASSETS.madol_doova_island}
                alt="Artistic storybook illustration of the fictional mangrove island setting of Madol Doova"
                fallbackTitle="Madol Doova Illustration"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#795638] italic leading-relaxed">
              {lang === 'si'
                ? 'කලාත්මක නිරූපණයකි: මඩොල් දූව නවකතාවේ කඩොලාන දූපත සහ කුඩා නිවහන ඇසුරෙන් නිර්මාණය කළ චිත්‍රයකි (සැබෑ ඡායාරූපයක් නොවේ).'
                : 'Artistic Interpretation: Original illustration evoking the mangrove island sanctuary in Madol Doova (not a historical photograph).'}
            </figcaption>
          </figure>

          {/* Interactive Literary Study Panel */}
          <div className="lg:col-span-6 flex flex-col border border-[#C5A46D]/35 bg-[#FFFFFF] p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="Madol Doova exploration tabs"
              className="flex flex-wrap gap-1.5 border-b border-[#C5A46D]/30 pb-4"
            >
              {TAB_LABELS.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#4B3021] text-[#FFFFFF]'
                        : 'text-[#5E4431] hover:bg-[#F3E6CF] hover:text-[#4B3021]'
                    }`}
                  >
                    {lang === 'si' ? item.si : item.en}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 flex-1 animate-folio-open" key={tab}>
              {tab === 'overview' && (
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'කෘතිය පිළිබඳ හැඳින්වීම' : 'A Timeless Coming-of-Age Classic'}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.82] text-[#2B1B12]/90">
                    {lang === 'si' ? MADOL_DOOVA_CONTENT.overview.si : MADOL_DOOVA_CONTENT.overview.en}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#C5A46D]/25 text-xs">
                    <div>
                      <span className="text-[#795638] block">{lang === 'si' ? 'පළමු ප්‍රකාශනය' : 'First Published'}</span>
                      <span className="text-base font-semibold text-[#4B3021] tabular-nums">1947</span>
                    </div>
                    <div>
                      <span className="text-[#795638] block">{lang === 'si' ? 'සිනමා අනුවර්තනය' : 'Film Adaptation'}</span>
                      <span className="text-base font-semibold text-[#4B3021] tabular-nums">1976</span>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'characters' && (
                <div className="space-y-4">
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'ප්‍රධාන චරිත' : 'Key Characters'}
                  </h3>
                  {MADOL_DOOVA_CONTENT.characters.map((ch) => (
                    <div key={ch.name.en} className="pb-4 border-b border-[#C5A46D]/20 last:border-b-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="font-editorial text-xl font-semibold text-[#4B3021]">
                          {lang === 'si' ? ch.name.si : ch.name.en}
                        </h4>
                        <span className="text-xs text-[#795638]">
                          · {lang === 'si' ? ch.role.si : ch.role.en}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5E4431]">
                        {lang === 'si' ? ch.description.si : ch.description.en}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'setting' && (
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'කොග්ගල කලපුව සහ දූපත' : 'The Koggala Lagoon & Island'}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.82] text-[#2B1B12]/90">
                    {lang === 'si' ? MADOL_DOOVA_CONTENT.setting.si : MADOL_DOOVA_CONTENT.setting.en}
                  </p>
                </div>
              )}

              {tab === 'themes' && (
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'ප්‍රධාන තේමාවන්' : 'Major Literary Themes'}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {MADOL_DOOVA_CONTENT.themes.map((th, i) => (
                      <li key={i} className="flex items-baseline gap-3 pb-3 border-b border-[#C5A46D]/20 text-[15px] text-[#2B1B12]/90">
                        <span className="text-xs tabular-nums text-[#795638] shrink-0">0{i + 1}.</span>
                        <span>{lang === 'si' ? th.si : th.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === 'significance' && (
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'සංස්කෘතික හා ජාත්‍යන්තර වැදගත්කම' : 'Cultural Significance'}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.82] text-[#2B1B12]/90">
                    {lang === 'si' ? MADOL_DOOVA_CONTENT.significance.si : MADOL_DOOVA_CONTENT.significance.en}
                  </p>
                </div>
              )}

              {tab === 'analysis' && (
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'අධ්‍යාපනික විවරණය' : 'Educational Analysis'}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.82] text-[#2B1B12]/90">
                    {lang === 'si' ? MADOL_DOOVA_CONTENT.analysis.si : MADOL_DOOVA_CONTENT.analysis.en}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
