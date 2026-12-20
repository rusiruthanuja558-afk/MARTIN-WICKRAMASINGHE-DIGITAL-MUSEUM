import { useState } from 'react';
import { IMAGE_ASSETS } from '../data/assets';
import type { Language, PhilosophyTheme } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

export function PhilosophyHeritageSection({
  lang,
  themes,
}: {
  lang: Language;
  themes: PhilosophyTheme[];
}) {
  const [activeId, setActiveId] = useState<string>(themes[0]?.id ?? '');
  const active = themes.find((t) => t.id === activeId) ?? themes[0];

  return (
    <>
      {/* Literary Philosophy Section */}
      <section id="philosophy" className="paper-texture py-24 sm:py-28 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto reveal-section">
            <p className="text-xs tracking-[0.22em] text-[#795638]">
              {lang === 'si' ? '08 · සාහිත්‍ය දර්ශනය' : '08 · Literary Philosophy'}
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
              {lang === 'si'
                ? 'මානවවාදය, විද්‍යාව සහ සංස්කෘතික චින්තනය'
                : 'Humanism, Science & Critical Thought'}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
              {lang === 'si'
                ? 'ව්‍යාජ උපුටා දැක්වීම් වෙනුවට ඔහුගේ කෘති ඇසුරෙන් සකස් කළ මුල් අධ්‍යාපනික විවරණයන් නවයක් මෙහි ඇතුළත් වේ.'
                : 'Original educational commentary examining nine core intellectual pillars across Martin Wickramasinghe’s novels, essays, and scientific writing—without invented quotations.'}
            </p>
            <LotusDivider tone="gold" className="mt-7" />
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30">
              {themes.map((th) => {
                const isActive = active?.id === th.id;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setActiveId(th.id)}
                    className={`w-full text-left px-4 py-3.5 transition-colors flex items-baseline gap-3 ${
                      isActive
                        ? 'bg-[#4B3021] text-[#FFFFFF]'
                        : 'hover:bg-[#F3E6CF] text-[#2B1B12]/85'
                    }`}
                  >
                    <span
                      className={`text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-[#D4AF37]' : 'text-[#795638]'
                      }`}
                    >
                      {th.number}
                    </span>
                    <span className="font-editorial text-xl font-medium">
                      {lang === 'si' ? th.title.si : th.title.en}
                    </span>
                  </button>
                );
              })}
            </div>

            {active && (
              <article
                key={active.id}
                className="lg:col-span-7 border border-[#C5A46D]/35 bg-[#FFFFFF] p-8 sm:p-10 animate-folio-open"
              >
                <p className="text-xs tracking-[0.2em] text-[#795638] tabular-nums">
                  {lang === 'si' ? `තේමාව ${active.number}` : `Principle ${active.number}`}
                </p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#4B3021]">
                  {lang === 'si' ? active.title.si : active.title.en}
                </h3>
                <p className="mt-5 font-editorial text-xl italic text-[#795638] leading-relaxed border-y border-[#C5A46D]/25 py-5">
                  {lang === 'si' ? active.summary.si : active.summary.en}
                </p>
                <p className="mt-6 text-[15.5px] leading-[1.85] text-[#2B1B12]/90">
                  {lang === 'si' ? active.analysis.si : active.analysis.en}
                </p>
                <div className="mt-7 pt-4 border-t border-[#C5A46D]/25 text-xs text-[#795638]">
                  <span className="font-semibold text-[#4B3021]">
                    {lang === 'si' ? 'සබැඳි කෘති: ' : 'Key Works: '}
                  </span>
                  {active.connectedWorks.join(' · ')}
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section id="heritage" className="vintage-brown-texture text-[#FFFFFF] py-24 sm:py-28 border-b border-[#C5A46D]/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.22em] text-[#D4AF37]">
              {lang === 'si' ? '09 · සංස්කෘතික උරුමය' : '09 · Cultural Heritage'}
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
              {lang === 'si'
                ? 'කොග්ගල සහ ශ්‍රී ලාංකික ජන උරුමය'
                : 'Safeguarding Living Folk Traditions'}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.82] text-[#FFFFFF]/85">
              {lang === 'si'
                ? 'මාර්ටින් වික්‍රමසිංහයන් පොතපතට පමණක් සීමා නොවී, වේගයෙන් නැතිවී යන ශ්‍රී ලංකාවේ ගැමි කර්මාන්ත, වෙස්මුහුණු කලාව, කෘෂිකාර්මික මෙවලම්, මැටි කර්මාන්තය සහ ජන නාට්‍ය අනාගත පරපුර වෙනුවෙන් රැකගැනීමට පදනමක් තැබීය.'
                : 'Beyond literature, Wickramasinghe helped preserve Sri Lanka’s vanishing material heritage. The Folk Museum Complex in Koggala safeguards rural agricultural implements, coastal fishing vessels, Ambalangoda wooden masks, puppetry, pottery, brassware, and folk dance traditions.'}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#C5A46D]/30">
              <div>
                <h3 className="font-editorial text-xl text-[#D4AF37]">
                  {lang === 'si' ? 'ජීවමාන භාෂාව' : 'Living Language'}
                </h3>
                <p className="mt-1.5 text-sm text-[#FFFFFF]/78 leading-relaxed">
                  {lang === 'si'
                    ? 'එදිනෙදා කතාබහේ බසට සම්භාව්‍ය ගරුත්වය ලබා දෙමින් නූතන සිංහල ගද්‍යය පෝෂණය කළේය.'
                    : 'Elevated everyday spoken Sinhala idioms into a supple medium for modern novels and science.'}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl text-[#D4AF37]">
                  {lang === 'si' ? 'ගැමි කලා උරුමය' : 'Material Folk Art'}
                </h3>
                <p className="mt-1.5 text-sm text-[#FFFFFF]/78 leading-relaxed">
                  {lang === 'si'
                    ? 'වෙස්මුහුණු, මැටි භාණ්ඩ, පන් පැදුරු සහ ඔරු තාක්ෂණය සංරක්ෂණයට දායක විය.'
                    : 'Championed preservation of carved masks, terracotta ware, woven mats, and maritime craft.'}
                </p>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="heritage-frame overflow-hidden flex-1 min-h-[300px]">
              <SafeHeritageImage
                src={IMAGE_ASSETS.koggala_coastal_heritage}
                alt="Traditional southern Sri Lankan wooden outrigger boats along Koggala shore"
                fallbackTitle="Koggala Coastal Heritage"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#D4AF37]/80 italic">
              {lang === 'si'
                ? 'කලාත්මක නිරූපණය · දකුණු ලංකාවේ කොග්ගල වෙරළබඩ ධීවර උරුමය.'
                : 'Artistic Visualization · Coastal fishing heritage inspired by Koggala’s southern shoreline.'}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
